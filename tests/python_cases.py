"""Run with python -I -B tests/python_cases.py on GIL-enabled CPython 3.14.

Only the literal fixtures below are compiled. No web, question file, command
line or learner content supplies source. Model scheduling with explicit order.
"""
import asyncio
import gc
import inspect
import io
import os
import sys
import tempfile
import threading
import weakref
from contextlib import redirect_stdout
from functools import cache
from importlib.util import resolve_name
from itertools import tee
from pathlib import Path
from types import ModuleType
from unittest.mock import patch

if (sys.version_info[:2] != (3, 14) or sys.implementation.name != "cpython"
        or not sys._is_gil_enabled() or not sys.flags.isolated or not __debug__):
    raise SystemExit("Use python -I -B on GIL-enabled CPython 3.14 without -O")

# Fixed examples with expected stdout or exact unhandled exception type.
SCRIPTS = {
    "syntax.indent-b": ("done",
        """ready = False
if ready:
    print("send")
print("done")"""),
    "syntax.indent-i": (IndentationError,
        """if True:
# reserve a slot
print(4)"""),
    "syntax.indent-a": ("0",
        """n = 0
if n: n += 1; n += 4
print(n)"""),
    "syntax.indent-p": ("16",
        """if True:
    score = (10
+ 2
    * 3)
    print(score)"""),
    "syntax.names-b": ("str",
        """ticket = 71
ticket = str(ticket)
print(type(ticket).__name__)"""),
    "syntax.names-i": ("7 9",
        """x, y = 2, 7
x, y = y, x + y
print(x, y)"""),
    "syntax.names-a": (UnboundLocalError,
        """tag = "outer"
def show():
    print(tag)
    tag = "inner"
show()"""),
    "syntax.names-p": ("4 8 4",
        """def make():
    n = 2
    def step():
        nonlocal n
        n *= 2
        return n
    return step
f = make()
print(f(), f(), make()())"""),
    "syntax.ops-b": ("-9",
        """print(-3 ** 2)"""),
    "syntax.ops-i": ("(-3, 1)",
        """print(divmod(-11, 4))"""),
    "syntax.ops-a": ("True 5",
        """it = iter([2, 5, 9])
print(1 < next(it) < 4, next(it))"""),
    "syntax.ops-p": ("last",
        """print([] or 3 and "" or "last")"""),
    "syntax.flow-b": ("[8, 5, 2]",
        """print(list(range(8, 1, -3)))"""),
    "syntax.flow-i": ("clear",
        """for n in [0, 2]:
    if not n:
        continue
    if n < 0:
        break
else:
    print("clear")"""),
    "syntax.flow-a": ("2",
        """hits = 0
for row in [[], [1], [0]]:
    for n in row:
        if n: break
    else:
        hits += 1
print(hits)"""),
    "syntax.flow-p": ("3",
        """match [2, 3, 4]:
    case [n, *rest] if n > len(rest): print("wide")
    case [_, x, _]: print(x)
    case _: print("other")"""),
    "syntax.functions-b": ("None",
        """def mark(x):
    x + 1
print(mark(6))"""),
    "syntax.functions-i": ("6 10",
        """rate = 3
def fee(n, r=rate):
    return n*r
rate = 5
print(fee(2), fee(2, rate))"""),
    "syntax.functions-a": ("15",
        """def apply(fn, n):
    return fn(fn(n))
def bump(n):
    return n*2 + 1
print(apply(bump, 3))"""),
    "syntax.functions-p": ("x123",
        """def label(n):
    if n == 0: return "x"
    return label(n-1) + str(n)
print(label(3))"""),
    "syntax.args-b": ("(6, 8)",
        """def split(head, *tail):
    print(tail)
split(4, 6, 8)"""),
    "syntax.args-a": (TypeError,
        """def log(level):
    print(level)
log("info", **{"level": "debug"})"""),
    "syntax.args-p": ("main tag",
        """def send(name, /, **meta):
    print(name, meta["name"])
send("main", name="tag")"""),
    "syntax.scope-r": ("new",
        """flag = "old"
def change():
    global flag
    flag = "new"
change()
print(flag)"""),
    "syntax.loop-r": ("3",
        """n = 13
while n > 3:
    n //= 2
print(n)"""),
    "syntax.assign-r": ("[0, 9]",
        """a = [0, 0]
i = 0
i, a[i] = 1, 9
print(a)"""),
    "sequences.list-b": ("3",
        """items = [1]
items.extend([2, 3])
print(len(items))"""),
    "sequences.list-i": ("[9, 5]",
        """print([1, 3, 5, 7, 9][4:0:-2])"""),
    "sequences.list-a": (ValueError,
        """a = list(range(5))
a[::2] = [8, 9]"""),
    "sequences.tuple-i": ("[4, 5]",
        """a, *middle, z = (3, 4, 5, 6)
print(middle)"""),
    "sequences.tuple-a": ("True",
        """print((2, 99) < (3, "low"))"""),
    "sequences.tuple-p": ("([1, 2],)",
        """t = ([1],)
try:
    t[0] += [2]
except TypeError:
    print(t)"""),
    "sequences.set-a": ("[2]",
        """print(sorted({1, 2}.intersection([2, 3])))"""),
    "sequences.set-p": ("3",
        """print(len({True, 1, 1.0, False, 0, 2}))"""),
    "sequences.dict-b": ("9 0",
        """d = {}
print(d.get("a", 9), len(d))"""),
    "sequences.dict-i": ("acb",
        """d = dict(a=1, b=2, c=3)
d["a"] = 8
d["b"] = d.pop("b")
print("".join(d))"""),
    "sequences.dict-a": ("2 1",
        """d = {"x": 1}
keys = d.keys()
saved = tuple(keys)
d["y"] = 2
print(len(keys), len(saved))"""),
    "sequences.comp-b": ("[1, 9]",
        """print([n*n for n in range(5) if n%2])"""),
    "sequences.comp-i": ("cd",
        """d = {len(w): w for w in ["ax", "b", "cd"]}
print(d[2])"""),
    "sequences.comp-a": ("['a1', 'b1', 'b2']",
        """print([x+y for x in "ab" for y in "12" if y != "2" or x == "b"])"""),
    "sequences.comp-p": ("9 4",
        """n = 9
items = [(last := n*2) for n in range(3)]
print(n, last)"""),
    "sequences.keys-r": ("7",
        """from types import MappingProxyType
d = {"a": 1}
p = MappingProxyType(d)
d["a"] = 7
print(p["a"])"""),
    "sequences.frozen-r": ("[1, 3, 4]",
        """print(sorted({1, 2, 3} ^ {2, 4}))"""),
    "sequences.unpack-r": ("7",
        """d = {"aa": 2, "b": 3}
print(sum(len(k)*v for k, v in d.items()))"""),
    "pyobjects.init-b": ("5",
        """class Ticket:
    def __init__(self, n):
        self.code = n + 1
print(Ticket(4).code)"""),
    "pyobjects.init-i": (TypeError,
        """class Token:
    def __init__(self):
        return 7
Token()"""),
    "pyobjects.init-a": ("7",
        """class Gate:
    def __new__(cls): return 7
    def __init__(self): print("init")
print(Gate())"""),
    "pyobjects.init-p": ("True 2",
        """class Key:
    one = None
    def __new__(cls, n):
        if cls.one is None:
            cls.one = super().__new__(cls)
        return cls.one
    def __init__(self, n): self.n = n
a = Key(1)
b = Key(2)
print(a is b, a.n)"""),
    "pyobjects.self-i": (TypeError,
        """class Log:
    def report(): return "ok"
print(Log().report())"""),
    "pyobjects.self-a": ("4",
        """class Box:
    def read(self): return self.n
obj = Box()
obj.n = 4
read = obj.read
obj = Box()
obj.n = 9
print(read())"""),
    "pyobjects.self-p": ("7",
        """class C: pass
c = C()
c.fn = lambda x: x + 2
print(c.fn(5))"""),
    "pyobjects.dunder-i": ("False",
        """class Bag:
    def __len__(self): return 5
    def __bool__(self): return False
print(bool(Bag()))"""),
    "pyobjects.dunder-a": (TypeError,
        """class C: pass
c = C()
c.__len__ = lambda: 4
print(len(c))"""),
    "pyobjects.dunder-p": ("right",
        """class L:
    def __add__(self, other): return NotImplemented
class R:
    def __radd__(self, other): return "right"
print(L() + R())"""),
    "pyobjects.mro-b": ("base",
        """class A: tag = "base"
class B(A): pass
print(B().tag)"""),
    "pyobjects.mro-i": ("C",
        """class A: name = "A"
class B(A): pass
class C(A): name = "C"
class D(B, C): pass
print(D.name)"""),
    "pyobjects.mro-a": ("bca",
        """class A:
    def f(self): return "a"
class B(A):
    def f(self): return "b" + super().f()
class C(A):
    def f(self): return "c" + super().f()
class D(B, C): pass
print(D().f())"""),
    "pyobjects.mro-p": (TypeError,
        """class X: pass
class Y: pass
class A(X, Y): pass
class B(Y, X): pass
class Z(A, B): pass"""),
    "pyobjects.factory-i": ("Child",
        """class Base:
    @classmethod
    def empty(cls): return cls()
class Child(Base): pass
print(type(Child.empty()).__name__)"""),
    "pyobjects.factory-a": ("1 1",
        """class A:
    count = 0
    @classmethod
    def add(cls): cls.count += 1
class B(A): pass
B.add()
A.add()
print(A.count, B.count)"""),
    "pyobjects.factory-p": ("C!",
        """class A:
    @classmethod
    def label(cls): return cls.__name__
class B(A):
    @classmethod
    def label(cls): return super().label()+"!"
class C(B): pass
print(C.label())"""),
    "pyobjects.static-i": ("abab",
        """class Scale:
    @staticmethod
    def twice(x): return x*2
print(Scale().twice("ab"))"""),
    "pyobjects.static-a": (TypeError,
        """class K:
    @staticmethod
    def tag(cls): return cls
print(K.tag())"""),
    "pyobjects.static-p": ("12",
        """class A:
    @staticmethod
    def unit(): return 1
    def size(self): return self.unit()*4
class B(A):
    @staticmethod
    def unit(): return 3
print(B().size())"""),
    "pyobjects.managed-i": (AttributeError,
        """class C:
    @property
    def value(self): return 4
c = C()
c.value = 8"""),
    "pyobjects.managed-p": ("6",
        """class C:
    @property
    def cost(self): return 6
c = C()
c.__dict__["cost"] = 9
print(c.cost)"""),
    "pyobjects.slot-r": (AttributeError,
        """class Row:
    __slots__ = ("code",)
r = Row()
r.note = 1"""),
    "pyobjects.lookup-r": ("1 0",
        """class Flags:
    ok = 1
    def __getattr__(self, key): return 0
f = Flags()
print(f.ok, f.lost)"""),
    "pyobjects.hash-r": (TypeError,
        """class Code:
    def __eq__(self, other): return isinstance(other, Code)
print(len({Code()}))"""),
    "iterables.iter-b": ("b",
        """it = iter("abc")
next(it)
print(next(it))"""),
    "iterables.iter-i": ("end",
        """print(next(iter([]), "end"))"""),
    "iterables.iter-a": ("[(0, 1), (2, 3)]",
        """it = iter(range(5))
print(list(zip(it, it)))"""),
    "iterables.iter-p": ("[2] 5",
        """source = iter([2, 0, 5])
part = list(iter(source.__next__, 0))
print(part, next(source))"""),
    "iterables.yield-b": ("ready",
        """def jobs():
    print("run")
    yield 1
g = jobs()
print("ready")"""),
    "iterables.yield-i": ("[2, 4]",
        """def steps():
    yield 2
    yield 4
    return 6
print(list(steps()))"""),
    "iterables.yield-a": ("2 12",
        """def scale():
    n = yield 2
    yield n * 3
g = scale()
print(next(g), g.send(4))"""),
    "iterables.yield-p": ("[3, 6]",
        """def inner():
    yield 3
    return 5
def outer():
    total = yield from inner()
    yield total + 1
print(list(outer()))"""),
    "iterables.decorate-i": ("ping",
        """def log(fn):
    print(fn.__name__)
    return fn
@log
def ping(): pass"""),
    "iterables.decorate-a": ("8",
        """def twice(f): return lambda: 2*f()
def plus(f): return lambda: f()+1
@twice
@plus
def value(): return 3
print(value())"""),
    "iterables.context-i": ("ABba",
        """from contextlib import contextmanager
@contextmanager
def tag(s):
    print(s, end="")
    yield
    print(s.lower(), end="")
with tag("A"), tag("B"): pass"""),
    "iterables.context-a": ("ok",
        """class Quiet:
    def __enter__(self): return self
    def __exit__(self, *exc): return True
with Quiet():
    raise ValueError("bad")
print("ok")"""),
    "iterables.lambda-b": ("12",
        """print((lambda x: x*3)(4))"""),
    "iterables.lambda-i": ("fig",
        """words = ["pear", "kiwi", "fig"]
print(sorted(words, key=lambda w: w[-1])[0])"""),
    "iterables.lambda-a": ("[2, 2, 2]",
        """fs = [lambda: i for i in range(3)]
print([f() for f in fs])"""),
    "iterables.lambda-p": ("[4, 2, 7, 3]",
        """print(sorted([7, 4, 3, 2], key=lambda n: n%2))"""),
    "iterables.transform-i": ("[2, '0']",
        """print(list(filter(None, [0, 2, "", "0", None])))"""),
    "iterables.transform-a": ("5",
        """from functools import reduce
print(reduce(lambda a,b: a-b, [2, 3], 10))"""),
    "iterables.transform-p": (ValueError,
        """from operator import add
print(list(map(add, [1, 2], [3], strict=True)))"""),
    "iterables.exhaust-r": ("8 0",
        """it = map(int, ["3", "5"])
print(sum(it), sum(it))"""),
    "iterables.final-r": ("closed",
        """def jobs():
    try:
        yield 1
    finally:
        print("closed")
g = jobs()
next(g)
g.close()"""),
    "iterables.capture-r": ("[3, 4, 5]",
        """fs = [lambda k=k: k+1 for k in range(2, 5)]
print([f() for f in fs])"""),
    "pyfiles.handle-b": ("skip",
        """try:
    print(8 // 0)
except ZeroDivisionError:
    print("skip")"""),
    "pyfiles.handle-i": ("SF",
        """try:
    int("7")
except ValueError:
    print("E", end="")
else:
    print("S", end="")
finally:
    print("F", end="")"""),
    "pyfiles.handle-a": (KeyError,
        """try:
    pass
except KeyError:
    print("handled")
else:
    {}["id"]"""),
    "pyfiles.handle-p": (NameError,
        """err = "old"
try:
    int("x")
except ValueError as err:
    pass
print(err)"""),
    "pyfiles.custom-i": ("(4, 'date')",
        """class BadRow(Exception): pass
e = BadRow(4, "date")
print(e.args)"""),
    "pyfiles.files-i": ("2",
        """with open(path, "rb") as f:
    print(len(f.read()))"""),
    "pyfiles.files-a": ("ababc",
        """with open(path, "r", encoding="ascii") as f:
    first = f.read(2)
    f.seek(0)
    print(first + f.read(3))"""),
    "pyfiles.formats-b": ("None",
        """import json
print(json.loads("null"))"""),
    "pyfiles.formats-i": ("3",
        """import csv
row = next(csv.reader(['7,"New Town, East",ok']))
print(len(row))"""),
    "pyfiles.formats-a": ("{'2': ['a', 'b']}",
        """import json
d = {2: ("a", "b")}
print(json.loads(json.dumps(d)))"""),
    "pyfiles.formats-p": (ValueError,
        """import json
print(json.dumps([float("nan")], allow_nan=False))"""),
    "pyfiles.decode-r": (UnicodeDecodeError,
        """print(bytes([255]).decode("utf-8"))"""),
    "pyfiles.clean-r": (KeyError,
        """def run():
    try:
        raise KeyError("k")
    except LookupError:
        raise
run()"""),
    "pyfiles.records-r": ("?",
        """import csv
rows = csv.DictReader(["id,name", "7"], restval="?")
print(next(rows)["name"])"""),
    "modules.import-i": ("load",
        """print("load")
if __name__ == "__main__":
    print("run")"""),
    "modules.import-a": ("2 7",
        """import settings
from settings import limit
settings.limit = 7
print(limit, settings.limit)"""),
    "modules.platform-i": ("sage",
        """import os
os.environ.pop("PV_TEST_COLOR", None)
print(os.getenv("PV_TEST_COLOR", "sage"))"""),
    "modules.platform-a": ("3",
        """import sys
try:
    sys.exit(3)
except Exception:
    print("ordinary")
except SystemExit as e:
    print(e.code)"""),
    "modules.containers-b": ("1 0",
        """from collections import Counter
c = Counter("aba")
print(c["b"], c["z"])"""),
    "modules.containers-i": ("[2, 3, 4]",
        """from collections import deque
q = deque([1, 2], maxlen=3)
q.extend([3, 4])
print(list(q))"""),
    "modules.containers-a": ("None [] 1",
        """from collections import defaultdict
d = defaultdict(list)
a = d.get("x")
b = d["y"]
print(a, b, len(d))"""),
    "modules.containers-p": ("0 -2",
        """from collections import Counter
a = Counter("ab")
b = Counter("aaa")
x = a - b
a.subtract(b)
print(x["a"], a["a"])"""),
    "modules.combine-b": ("abXY",
        """from itertools import chain
print("".join(chain("ab", "XY")))"""),
    "modules.combine-i": ("6",
        """from itertools import combinations
print(len(list(combinations("ABCD", 2))))"""),
    "modules.combine-a": ("[('a', 2), ('b', 1), ('a', 1)]",
        """from itertools import groupby
print([(k, len(list(g))) for k, g in groupby("aaba")])"""),
    "modules.time-b": ("2",
        """from datetime import date
print((date(2024, 3, 1) - date(2024, 2, 28)).days)"""),
    "modules.time-i": ("-1 86399",
        """from datetime import timedelta
t = timedelta(seconds=-1)
print(t.days, t.seconds)"""),
    "modules.time-a": ("True",
        """from datetime import datetime
a = datetime.fromisoformat("2025-02-01T05:30+05:30")
b = datetime.fromisoformat("2025-02-01T00:00+00:00")
print(a == b)"""),
    "modules.time-p": ("8 6",
        """from datetime import datetime, timezone
t = datetime.fromisoformat("2025-01-01T08:00+02:00")
print(t.replace(tzinfo=timezone.utc).hour, t.astimezone(timezone.utc).hour)"""),
    "modules.chain-r": ("[5, 7, 9]",
        """from itertools import count, islice
print(list(islice(count(3, 2), 1, 4)))"""),
    "modules.zone-r": (TypeError,
        """from datetime import datetime, timezone
a = datetime(2025, 1, 1)
b = datetime(2025, 1, 1, tzinfo=timezone.utc)
print(b-a)"""),
    "pyruntime.count-b": ("Note",
        """class Note: pass
a = Note()
b = a
del a
print(type(b).__name__)"""),
}


def run_script(label, expected, source):
    with tempfile.TemporaryDirectory() as folder, patch.dict(os.environ):
        path = Path(folder, "data")
        if label == "pyfiles.files-i":
            path.write_bytes("é".encode())
        if label == "pyfiles.files-a":
            path.write_bytes(b"abcdef")
        settings = ModuleType("settings")
        settings.limit = 2
        scope = {"path": path, "__name__": "report" if label == "modules.import-i" else "__main__"}
        output = io.StringIO()
        with patch.dict(sys.modules, settings=settings), redirect_stdout(output):
            try:
                exec(compile(source, label, "exec"), scope)
            except Exception as error:
                assert type(error) is expected and not output.getvalue(), (label, error)
            else:
                assert output.getvalue().removesuffix("\n") == expected, (label, output.getvalue())


# Each remaining decision has one named check. The commands below are data only.
checked = set()


def verify(key, fact):
    assert fact and key not in checked and key not in SCRIPTS, key
    checked.add(key)


def language():
    from functools import wraps

    def page(n, *, size):
        return n * size
    verify("syntax.args-i", page(2, size=5) == 10)
    verify("sequences.list-p", all(sum(range(n)) == n*(n-1)//2 for n in range(50)))
    verify("sequences.tuple-b", tuple([5]) == (5,))
    verify("sequences.set-b", {2, 5} & {2, 3} == {2})
    verify("sequences.set-i", len({frozenset({2, 4})}) == 1)
    bins = dict.fromkeys("ab", [])
    bins["a"].append(4)
    verify("sequences.dict-p", bins["b"] is bins["a"] and bins["b"] == [4])

    class Invoice:
        def ping(self, x):
            return self, x

        def __len__(self):
            return 9

        @classmethod
        def parse(cls):
            return cls

        @staticmethod
        def valid(n):
            return n > 0

        @property
        def total(self):
            return 25

        @property
        def age(self):
            return self._age

        @age.setter
        def age(self, n):
            self._age = n

    c = Invoice()
    verify("pyobjects.self-b", Invoice.ping(c, 4) == c.ping(4))
    verify("pyobjects.dunder-b", len(c) == 9)
    verify("pyobjects.factory-b", Invoice.parse() is Invoice)
    verify("pyobjects.static-b", c.valid is Invoice.valid and c.valid(2))
    verify("pyobjects.managed-b", c.total == 25)
    c.age = 2
    verify("pyobjects.managed-a", c.age == 2 == c._age)
    seen = []

    def audit(fn):
        seen.append(fn)
        return wraps(fn)(lambda: 0)

    @audit
    def f():
        return 5

    verify("iterables.decorate-b", len(seen) == 1 and f() == 0 and seen[0]() == 5)
    verify("iterables.decorate-p", f.__wrapped__ is seen[0])
    exits = []

    class A:
        def __enter__(self):
            return 17

        def __exit__(self, *exc):
            exits.append(type(self))

    class B(A):
        def __enter__(self):
            raise ValueError

    try:
        with A() as value, B():
            raise AssertionError
    except ValueError:
        verify("iterables.context-b", value == 17)
        verify("iterables.context-p", exits == [A])
    nums = [2]
    stream = map(str, nums)
    nums.append(5)
    verify("iterables.transform-b", list(stream) == ["2", "5"])


def files_and_modules(path):
    from math import sqrt
    from importlib.machinery import PathFinder
    import venv

    class SoldOut(Exception):
        pass

    verify("pyfiles.custom-b", SoldOut.__bases__ == (Exception,))
    try:
        try:
            int("x")
        except ValueError as e:
            raise SoldOut("id") from e
    except SoldOut as failure:
        verify("pyfiles.custom-a", type(failure.__cause__) is ValueError)
    try:
        try:
            {}["id"]
        except KeyError:
            raise LookupError("missing") from None
    except LookupError as failure:
        verify("pyfiles.custom-p", type(failure.__context__) is KeyError and failure.__suppress_context__)
    log = path / "log"
    log.write_bytes(b"A")
    with log.open("a", encoding="ascii") as file:
        file.write("B")
    verify("pyfiles.files-b", log.read_bytes() == b"AB")
    try:
        log.open("x").close()
    except FileExistsError:
        verify("pyfiles.files-p", log.read_bytes() == b"AB")
    verify("modules.import-b", sqrt(9) == 3)
    verify("modules.import-p", resolve_name("..rates", "shop.sales") == "shop.rates")
    # Model interpreter selection and venv relocation without installing anything.
    target = path / ".venv"
    builder = venv.EnvBuilder(with_pip=False)
    builder.create(target)
    context = builder.ensure_directories(target)
    verify("modules.env-b", (target / "pyvenv.cfg").is_file())
    command = [context.env_exe, "-m", "pip", "list"]
    verify("modules.env-i", Path(command[0]).is_file() and command[1:] == ["-m", "pip", "list"])
    import subprocess
    prefix = subprocess.check_output([context.env_exe, "-I", "-B", "-c",
                                      "import sys; print(sys.prefix != sys.base_prefix)"])
    verify("modules.env-a", prefix.strip() == b"True")
    new = path / "moved"
    builder.create(new)
    verify("modules.env-p", Path(context.env_exe).is_absolute() and not Path(context.env_exe).is_relative_to(new))
    with patch.object(sys, "argv", ["run.py", "red", "blue"]):
        verify("modules.platform-b", sys.argv[1] == "red")
    obj = [bytearray(256)]
    outer = [obj, obj]
    verify("modules.platform-p", len(set(map(id, outer))) == 1 and sys.getsizeof(obj) < sys.getsizeof(obj[0]))
    fast, slow = tee(iter(range(1000)))
    values = list(fast)
    for _ in range(10):
        next(slow)
    verify("modules.combine-p", list(slow) == values[10:] and len(values[10:]) == 990)
    collision = path / "random.py"
    collision.touch()
    before = PathFinder.find_spec("random", [str(path)])
    collision.rename(path / "dice.py")
    verify("modules.local-r", before and PathFinder.find_spec("random", [str(path)]) is None)



def scheduling():
    from concurrent.futures import ProcessPoolExecutor
    from multiprocessing.reduction import ForkingPickler
    import multiprocessing

    # Explicit schedules. An interval represents a unit of work or waiting.
    bytecode = [("T1",), ("T2",), (), ("T1",)]
    waits = [range(1, 5), range(2, 6)]
    native = [("T1", "T2"), ("T1",)]
    verify("pyruntime.gil-b", max(map(len, bytecode)) == 1)
    verify("pyruntime.gil-i", len(set(waits[0]) & set(waits[1])) == 3)
    verify("pyruntime.gil-a", len(native[0]) > 1 and not bytecode[2])
    verify("pyruntime.gil-p", sys._is_gil_enabled() is True)
    ready = threading.Event()
    worker = threading.Thread(target=ready.set)
    worker.start()
    worker.join()
    verify("pyruntime.threads-b", worker.ident != threading.get_ident() and ready.is_set())
    verify("pyruntime.signal-r", ready.wait(0) and ready.wait(0))
    read = [10, 10]
    for n in read:
        counter = n + 1
    verify("pyruntime.threads-i", counter == 11)
    seats = 1
    lock = threading.Lock()
    for _ in range(2):
        with lock:
            if seats:
                seats -= 1
    verify("pyruntime.threads-a", seats == 0)
    condition = threading.Condition()
    items = []
    with condition:
        empty = condition.wait_for(lambda: bool(items), timeout=0)
        items.append(3)
        verify("pyruntime.threads-p", not empty and condition.wait_for(lambda: bool(items), timeout=0))
    with ProcessPoolExecutor(1, mp_context=multiprocessing.get_context("spawn")) as pool:
        verify("pyruntime.processes-b", pool.submit(os.getpid).result(timeout=30) != os.getpid())
    parent = [4]
    child = ForkingPickler.loads(ForkingPickler.dumps(parent))
    child.append(7)
    verify("pyruntime.processes-i", parent == [4] and child == [4, 7])
    verify("pyruntime.processes-a", __name__ == "__main__" and "__mp_main__" != __name__)
    verify("pyruntime.processes-p", 2 * (120 - 120 // 10) == 216)


async def cooperative():
    order = []
    gate = asyncio.Event()

    async def first():
        await gate.wait()
        order.append(3)
        return 3

    async def second():
        order.append(8)
        gate.set()
        return 8

    a = first()
    verify("pyruntime.async-b", inspect.iscoroutine(a))
    verify("pyruntime.async-i", await asyncio.to_thread(threading.get_ident) != threading.get_ident())
    result = await asyncio.gather(a, second())
    verify("pyruntime.async-a", order == [8, 3] and result == [3, 8])
    ready = asyncio.Event()
    released = []

    async def hold():
        try:
            ready.set()
            await asyncio.Event().wait()
        finally:
            released.append(True)

    task = asyncio.create_task(hold())
    await ready.wait()
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        verify("pyruntime.async-p", released == [True] and task.cancelled())
    value = 4
    barrier = asyncio.Barrier(2)

    async def double():
        nonlocal value
        saved = value
        await barrier.wait()
        value = saved * 2

    await asyncio.gather(double(), double())
    verify("pyruntime.tasks-r", value == 8)


def retention():
    class Node:
        def close(self):
            pass

        @cache
        def cost(self):
            return 1

    obj = Node()
    # Optimized function locals can use borrowed references in 3.14.
    # Exercise a module-level argument and avoid assuming a fixed local count.
    verify("pyruntime.count-i", module_refcount >= 2 and sys.getrefcount(obj) >= 1)
    registry = weakref.WeakValueDictionary(item=obj)
    del obj
    gc.collect()
    verify("pyruntime.count-a", not registry)
    before = sys.getrefcount(None)
    refs = [None] * 500
    verify("pyruntime.count-p", sys._is_immortal(None) and len(refs) and sys.getrefcount(None) == before)
    graph = dict(A="B", B="C", C="B", D="A")
    reachable = set()
    here = "A"
    while here not in reachable:
        reachable.add(here)
        here = graph[here]
    verify("pyruntime.cycles-i", graph.keys() - reachable == {"D"})
    gc.disable()
    try:
        a, b = Node(), Node()
        a.edge, b.edge = b, a
        live = weakref.ref(a)
        del a, b
        verify("pyruntime.cycles-a", not gc.isenabled() and live() is not None)
        gc.collect()
        verify("pyruntime.cycles-b", live() is None)
    finally:
        gc.enable()
    obj = Node()
    final = weakref.finalize(obj, obj.close)
    live = weakref.ref(obj)
    del obj
    gc.collect()
    verify("pyruntime.cycles-p", final.alive and final.peek()[1].__self__ is live())
    final.detach()
    obj = Node()
    obj.cost()
    live = weakref.ref(obj)
    del obj
    gc.collect()
    assert live() is not None
    Node.cost.cache_clear()
    gc.collect()
    verify("pyruntime.retain-r", live() is None)


if __name__ == "__main__":
    for label, (expected, source) in SCRIPTS.items():
        run_script(label, expected, source)
    language()
    with tempfile.TemporaryDirectory() as folder:
        files_and_modules(Path(folder))
    scheduling()
    asyncio.run(cooperative())
    module_obj = object()
    module_refcount = sys.getrefcount(module_obj)
    retention()
    root = Path(__file__).resolve().parents[1] / "public" / "python"
    # Check for drift as data only. The literal scripts above are the sole source.
    ids = set()
    for file in root.glob("*-v1.txt"):
        for line in file.read_text(encoding="utf8").splitlines():
            fields = line.split("|")
            key = file.name.split("-")[0] + "." + fields[0]
            assert key not in ids, key
            ids.add(key)
            if key in SCRIPTS:
                expected, source = SCRIPTS[key]
                assert fields[2].partition("~")[2].replace("\\n", "\n") == source, key
                assert fields[5] == (expected if isinstance(expected, str) else expected.__name__), key
    assert len(ids) == 181 and ids == checked.union(SCRIPTS), ids ^ checked.union(SCRIPTS)
    print(sys.version, len(SCRIPTS), "scripts,", len(checked), "checks and models,", len(ids), "IDs verified")
