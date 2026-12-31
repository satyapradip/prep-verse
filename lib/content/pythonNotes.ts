// Examples and traps in Python concept-card order.
export const pyNotes = [
  [
    "if paid:\n    ship()\nlog()  # runs either way",
    "Indentation defines the block. Four spaces is a convention, not a required width.",
  ],
  [
    "a = b = []\na = 3  # b is still a list",
    "Rebinding replaces a name’s target. Mutation changes the shared object.",
  ],
  [
    "-7 // 3 == -3 and -7 % 3 == 2",
    "Use == for equal values. Reserve is for the very same object, such as None.",
  ],
  [
    "for x in rows:\n    if x.bad: break\nelse: publish()",
    "Even an empty input reaches this else. A break bypasses it.",
  ],
  [
    "def log(x, out=None):\n    if out is None: out = []\n    out.append(x)\n    return out",
    "Testing if not out would also replace a caller’s empty list.",
  ],
  [
    'def send(msg, /, *, urgent=False): ...\nsend("hi", urgent=True)',
    "Before / use position. After a bare * use a keyword.",
  ],
  [
    "a = [3, 1]\nb = sorted(a)  # a stays [3, 1]",
    "a.sort() mutates a and returns None. Assigning its result loses the list binding.",
  ],
  [
    "pair = ([], 2)\npair[0].append(8)",
    "A tuple can hold mutable objects. Such a tuple may be unhashable.",
  ],
  [
    "{1, 2}.difference({2, 3}) == {1}",
    "An empty set is set(). Empty braces make a dictionary.",
  ],
  [
    'm = dict.fromkeys("ab", 0)\nm["a"] += 1',
    "Use a comprehension to give each key its own mutable value.",
  ],
  [
    "{x: x*x for x in range(5) if x % 2}",
    "The trailing if filters. An if/else before for chooses a result for each item.",
  ],
  [
    "class Task:\n    def __init__(self): self.tags = []",
    "A mutable class attribute would share one container across instances.",
  ],
  [
    "class Cup:\n    def empty(self): self.ml = 0",
    "cup.empty already carries its receiver. Supplying cup again adds an argument.",
  ],
  [
    'def __repr__(self): return f"Point({self.x!r})"',
    "repr targets debugging. str targets readers and falls back to repr.",
  ],
  [
    "class C(A, B): pass\nprint(C.__mro__)",
    "super() follows the next class in this order, which may be a sibling.",
  ],
  [
    '@classmethod\ndef blank(cls): return cls("")',
    "Hardcoding the base class loses the calling subclass.",
  ],
  [
    "@staticmethod\ndef valid(n): return n >= 0",
    "No automatic receiver. Choose a class method when subclass settings matter.",
  ],
  [
    "@property\ndef minutes(self): return self.seconds / 60",
    "Read obj.minutes without parentheses. Assigning needs a setter.",
  ],
  [
    "it = iter([0])\nnext(it, -1)  # 0\nnext(it, -1)  # -1",
    "A default avoids StopIteration. Choose a unique sentinel if all values are valid.",
  ],
  [
    "def ticks():\n    yield 1\n    yield 2",
    "Calling ticks() creates a generator. Execution waits for consumption.",
  ],
  [
    "@outer\n@inner\ndef work(): pass",
    "Application goes inside out. The resulting callable is outer(inner(work)).",
  ],
  [
    'with open(path, encoding="utf-8") as f:\n    text = f.read()',
    "The name f survives the block but the stream closes.",
  ],
  [
    'sorted(["za", "ab"], key=lambda s: s[-1])',
    "Equal keys keep their input order. Use def for multi-statement logic.",
  ],
  [
    "from functools import reduce\nreduce(max, map(abs, [-3, 2]), 0)",
    "The initializer also supplies a result for an empty iterable.",
  ],
  [
    "try: n = int(raw)\nexcept ValueError: retry()\nelse: use(n)",
    "A failure in use escapes this except. Keep the protected region small.",
  ],
  [
    'class BadRow(ValueError): pass\nraise BadRow("missing id")',
    "Put specific handlers before parent handlers or they will never run.",
  ],
  [
    'with open(path, "rb") as f: header = f.read(4)',
    "Binary reads count bytes. A text character may need multiple bytes.",
  ],
  [
    "import json\njson.loads('[true, null]')  # [True, None]",
    'For CSV files use newline="" and csv.reader so quoted line breaks survive.',
  ],
  [
    "from store import prices\nprices.tax(30)",
    "A package may span directories. Namespace packages can omit __init__.py.",
  ],
  [
    "python -m pip --version",
    "Inspect the reported installation path. Activating a venv changes shell lookup.",
  ],
  [
    "import os, sys\nprint(sys.executable, os.getcwd())",
    "The running interpreter and working directory answer different questions.",
  ],
  [
    "from collections import Counter\nCounter(\"pep\").most_common(1)  # [('p', 2)]",
    "Reading a missing count gives zero. A plain dict subscript would raise KeyError.",
  ],
  [
    "from itertools import pairwise\nlist(pairwise(\"abc\"))  # [('a','b'), ('b','c')]",
    "Adjacent pairs differ from all combinations. A singleton gives no pairs.",
  ],
  [
    "from datetime import datetime, UTC\nnow = datetime.now(UTC)",
    "Attaching a zone with replace labels a wall time. astimezone converts an instant.",
  ],
  [
    "import sys\nprint(sys._is_gil_enabled())  # CPython 3.14",
    "Build capability and current GIL state can differ. The GIL gives no transaction guarantee.",
  ],
  [
    "with lock:\n    stock[item] -= 1",
    "Every participant needs the same lock. join waits for completion.",
  ],
  [
    'if __name__ == "__main__":\n    main()',
    "With spawn, workers import the main module. Keep process creation behind the guard.",
  ],
  [
    "task = asyncio.create_task(fetch())\nresult = await task",
    "In a running loop, create_task schedules work. Calling an async function alone creates a coroutine.",
  ],
  [
    "a = []\nb = a\ndel a  # b still holds the list",
    "CPython reference counts are implementation details. Use with for timely cleanup.",
  ],
  [
    "a = []\na.append(a)\ndel a",
    "A cycle can be unreachable. A global cache holding it would still keep it reachable.",
  ],
] as const;
