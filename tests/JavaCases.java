import java.io.*;
import java.lang.ref.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.*;
import java.util.function.*;
import java.util.stream.*;

// Author-owned examples only. No source text, arguments or data from the app.
public class JavaCases {
    static int checks;
    static void eq(Object actual, Object expected) {
        if (!Objects.deepEquals(actual, expected))
            throw new AssertionError("Expected " + expected + " but got " + actual);
        checks++;
    }
    interface Action { void call() throws Throwable; }
    static Throwable fails(Class<? extends Throwable> expected, Action action) {
        try { action.call(); }
        catch (Throwable t) {
            eq(t.getClass(), expected);
            return t;
        }
        throw new AssertionError("Expected " + expected);
    }
    static class Broken {
        static int n = init();
        static int init() { throw new RuntimeException(); }
    }
    static void core() {
        fails(ExceptionInInitializerError.class, () -> System.out.print(Broken.n));
        fails(NoClassDefFoundError.class, () -> System.out.print(Broken.n));
        eq(new boolean[2], new boolean[]{false,false});
        byte b=127;
        b+=1;
        eq(b,Byte.MIN_VALUE);
        float f=16777216f;
        eq(f+1==f,true);
        eq(-17%5,-2);
        int i=0;
        boolean hit=i>0 && ++i<3;
        eq(i,0);
        int n=50000;
        eq((long)n*n,2500000000L);
        eq((long)(n*n),-1794967296L);
        int[] a={3,7};
        a[i++]+=a[i]++;
        eq(a,new int[]{10,8});
        n=0;
        switch (2) { case 2: n++; case 3: n+=4; break; default:n=9; }
        eq(n,5);
        int hits=0;
        outer: for(int k=1;k<=3;k++) for(int j=0;j<4;j++) {
            if(j==k) continue outer;
            hits++;
        }
        eq(hits,6);
        eq("banana".indexOf("n"),2);
        eq("a,,b,".split(",",-1).length,4);
        eq("a,,b,".split(",").length,3);
        eq("A😀B".length(),4);
        final String constant="no";
        String variable="no";
        eq(("note"==constant+"te")+" "+("note"==variable+"te"),"true false");
        eq(new StringBuilder("stone").delete(1,4).insert(1,"i").toString(),"sie");
        StringBuilder builder=new StringBuilder(8);
        builder.append("hi"); builder.setLength(4);
        eq((int)builder.charAt(3),0);
        StringBuffer log=new StringBuffer();
        log.append("A"); log.append("B"); log.append("1"); log.append("2");
        eq(log.toString(),"AB12"); // a valid interleaving without an outer lock
        eq(1<<33,2);
        eq(2+3+"x"+4+5,"5x45");
        n=5; do { n-=2; } while(n<0);
        eq(n,3);
    }
    static class C {
        static int a=read();
        static int b=6;
        static int read(){return b;}
    }
    interface I { static int size(){return 1;} }
    interface A { default int rank(){return 1;} }
    interface B { default int rank(){return 2;} }
    static class Choice implements A,B { public int rank(){return A.super.rank();} }
    sealed interface Shape permits Disk {}
    static non-sealed class Disk implements Shape {}
    static class Small extends Disk {}
    static abstract class Root { Root(int n){} int cost(){return 1;} }
    static abstract class Mid extends Root { Mid(){super(3);} abstract int cost(); }
    static class Leaf extends Mid { int cost(){return 2;} }
    interface IO { void load() throws IOException; }
    interface SQL { void load() throws java.sql.SQLException; }
    static class Loader implements IO,SQL { public void load() {} }
    static class Outer { class Page {} }
    static String pick(long n){return "long";}
    static String pick(Integer n){return "Integer";}
    static void types() {
        class Box { int n; }
        Box x=new Box(), y=x;
        y.n=6;
        eq(x.n,6);
        class Meter { int v=2; Meter(int v){v=v;} }
        eq(new Meter(7).v,2);
        record Batch(int[] ids) {}
        int[] a={8}; Batch batch=new Batch(a); a[0]=9;
        eq(batch.ids()[0],9);
        eq(C.a,0);
        eq(I.size(),1);
        eq(new Choice().rank(),1);
        eq(new Leaf().cost(),2);
        new Loader().load();
        eq(Integer.parseInt("42"),42);
        eq(Integer.valueOf("11",16).intValue(),17);
        eq(Integer.valueOf(3).equals(Long.valueOf(3)),false);
        eq(Integer.toUnsignedLong(-1),4294967295L);
        List<Integer> xs=new ArrayList<>();
        xs.add(5);
        eq(xs.get(0).getClass(),Integer.class);
        Integer count=null;
        fails(NullPointerException.class,()->{int next=count+1;});
        eq(pick(4),"long");
        fails(NullPointerException.class,()->{boolean use=true;Integer r=use?count:0;});
        List<? extends Number> values=List.of(1.5);
        Number num=values.get(0);
        eq(num,1.5);
        fails(ArrayStoreException.class,()->{Object[] arr=new String[1]; arr[0]=4;});
        Outer o=new Outer();
        eq(o.new Page().getClass(),Outer.Page.class);
    }
    static int result(){int n=2; try{return n++;}finally{n+=10;}}
    static void read() throws IOException {throw new IOException();}
    static void rethrow() throws IOException {try{read();}catch(Exception e){throw e;}}
    static class SeatTaken extends Exception {SeatTaken(String m,Throwable t){super(m,t);}}
    record Resource(String id, List<String> closed, boolean bad) implements AutoCloseable {
        public void close() throws IOException {
            closed.add(id);
            if (bad) throw new IOException(id);
        }
    }
    static Resource failOpen() throws IOException {throw new IOException("open");}
    static void exceptions() throws Exception {
        fails(IOException.class,JavaCases::rethrow);
        fails(ArrayIndexOutOfBoundsException.class,()->{int n=new int[]{5}[1];});
        fails(NumberFormatException.class,()->Integer.parseInt(" 8 "));
        eq(1/0.0,Double.POSITIVE_INFINITY);
        fails(AssertionError.class,()->{try{throw new AssertionError();}catch(Exception e){}finally{}});
        eq(result(),2);
        var closed=new ArrayList<String>();
        try(var x=new Resource("x",closed,false);var y=new Resource("y",closed,false)){}
        eq(closed,List.of("y","x"));
        closed.clear();
        var t=fails(IOException.class,()->{
            try(var a=new Resource("A",closed,true);var b=new Resource("B",closed,true)){
                throw new IOException("X");
            }
        });
        eq(t.getMessage(),"X");
        eq(Arrays.stream(t.getSuppressed()).map(Throwable::getMessage).toList(),List.of("B","A"));
        fails(NullPointerException.class,()->{throw null;});
        var last=fails(IllegalStateException.class,()->{
            try{throw new IOException();}finally{throw new IllegalStateException();}
        });
        eq(last.getCause(),null);
        eq(last.getSuppressed().length,0);
        var domain=new SeatTaken("seat",t);
        eq(domain.getCause(),t);
        eq(domain.getMessage(),"seat");
        closed.clear();
        fails(IOException.class,()->{
            try(var a=new Resource("a",closed,false);var b=failOpen()){}
        });
        eq(closed,List.of("a"));
        int i=0; assert ++i>0;
        eq(i,JavaCases.class.desiredAssertionStatus()?1:0);
    }
    record Collide(int n) {public int hashCode(){return 1;}}
    static void collections() {
        var list=new ArrayList<>(List.of(1,4,1));
        list.remove(1);
        eq(list,List.of(1,1));
        int moved=0;
        for(int k=0;k<9;k++) moved+=k;
        eq(moved,9*8/2);
        var x=new ArrayList<>(List.of(2,4,6));
        x.reversed().addFirst(8);
        eq(x,List.of(2,4,6,8));
        var linked=new LinkedList<>(List.of("A","B"));
        var it=linked.listIterator(1);
        it.add("X");
        eq(it.next(),"B");
        linked.clear(); linked.addFirst(null);
        eq(linked.removeFirst(),null);
        fails(NoSuchElementException.class,linked::removeFirst);
        eq(new HashSet<>(List.of(new Collide(1),new Collide(2))).size(),2);
        var tree=new TreeSet<String>(Comparator.comparingInt(String::length));
        tree.addAll(List.of("go","up","now"));
        eq(tree.size(),2);
        record Job(int priority,int id) {}
        var jobs=new TreeSet<>(Comparator.comparingInt(Job::priority).thenComparingInt(Job::id));
        jobs.addAll(List.of(new Job(1,2),new Job(1,1)));
        eq(jobs.size(),2);
        eq(jobs.first().id(),1);
        var map=new HashMap<String,Integer>();
        map.put("x",2);
        eq(map.put("x",5),2);
        map.put("nil",null);
        eq(map.containsKey("nil"),true);
        map.clear();
        map.merge("x",3,(a,b)->null);
        eq(map.get("x"),3);
        map.merge("x",5,(a,b)->null);
        eq(map.containsKey("x"),false);
        var m=new TreeMap<Integer,String>();
        for (int n:List.of(4,9,20)) m.put(n,"v");
        eq(m.ceilingKey(10),20);
        for(int n=1;n<=5;n++) m.put(n,"v");
        eq(List.copyOf(m.subMap(2,5).keySet()),List.of(2,3,4));
        var descending=new TreeMap<Integer,String>(Comparator.reverseOrder());
        for(int n:List.of(2,5,8)) descending.put(n,"v");
        eq(descending.higherKey(5),2);
        fails(IllegalArgumentException.class,()->m.headMap(10,false).put(10,"ten"));
        var counts=new ConcurrentHashMap<String,Integer>();
        fails(NullPointerException.class,()->counts.put("x",null));
        counts.merge("k",1,Integer::sum);
        eq(counts.merge("k",1,Integer::sum),2);
        counts.put("a",10); counts.put("b",0);
        counts.compute("a",(k,v)->v-1);
        eq(counts.get("a")+counts.get("b"),9);
        counts.compute("b",(k,v)->v+1);
        eq(counts.get("a")+counts.get("b"),10);
        var q=new PriorityQueue<>(List.of(6,1,4));
        eq(q.peek(),1);
        eq(q.poll(),1);
        var full=new ArrayBlockingQueue<Integer>(1);
        full.add(1);
        eq(full.offer(2),false);
        fails(IllegalStateException.class,()->full.add(2));
        eq(Integer.MAX_VALUE-(-1)<0,true);
        eq(Integer.compare(Integer.MAX_VALUE,-1),1);
        Comparator<Job> order=Comparator.comparingInt(Job::priority).reversed().thenComparingInt(Job::id);
        eq(jobs.stream().sorted(order).findFirst().get().id(),1);
        var src=new ArrayList<>(List.of(1,2,3,4));
        src.subList(1,3).clear();
        eq(src,List.of(1,4));
        var original=new ArrayList<>(List.of("a"));
        var copy=List.copyOf(original);
        var view=Collections.unmodifiableList(original);
        original.add("b");
        eq(List.of(copy.size(),view.size()),List.of(1,2));
        List<? super Integer> out=new ArrayList<Number>();
        out.add(4);
        eq(out.get(0),4);
    }
    // Enumerate all order-preserving interleavings of two read/write pairs.
    static Set<Integer> increments(int n, Integer a, Integer b, boolean doneA, boolean doneB) {
        if(doneA && doneB) return Set.of(n);
        var results=new HashSet<Integer>();
        if(!doneA) results.addAll(a==null?increments(n,n,b,false,doneB):increments(a+1,a,b,true,doneB));
        if(!doneB) results.addAll(b==null?increments(n,a,n,doneA,false):increments(b+1,a,b,doneA,true));
        return results;
    }
    static class Shared {int data; volatile boolean ready;}
    static void threads() throws Exception {
        var caller=Thread.currentThread();
        Thread t=new Thread(()->eq(Thread.currentThread(),caller));
        eq(t.getState(),Thread.State.NEW);
        t.run();
        eq(t.getState(),Thread.State.NEW);
        var state=new Shared();
        Thread worker=new Thread(()->state.data=9);
        worker.start();
        worker.join();
        eq(state.data,9);
        eq(worker.getState(),Thread.State.TERMINATED);
        fails(IllegalThreadStateException.class,worker::start);
        synchronized(state){synchronized(state){eq(Thread.holdsLock(state),true);}}
        eq(increments(0,null,null,false,false),Set.of(1,2));
        state.data=0; state.ready=true;
        eq(state.ready && state.data==0,true);
        state.data=42;
        eq(state.ready && state.data==42,true);
        try(var pool=Executors.newSingleThreadExecutor()) {
            eq(pool.submit(()->7).get(),7);
            var failure=pool.submit(()->{throw new IllegalArgumentException();});
            eq(fails(ExecutionException.class,failure::get).getCause().getClass(),IllegalArgumentException.class);
            pool.shutdown();
            fails(RejectedExecutionException.class,()->pool.submit(()->7));
        }
        var lock=new ReentrantLock(true);
        lock.lock();
        try {
            lock.lock();
            try { eq(lock.getHoldCount(),2); } finally {lock.unlock();}
            eq(lock.getHoldCount(),1);
        } finally {lock.unlock();}
        fails(IllegalMonitorStateException.class,lock.newCondition()::signal);
        var gate=new CountDownLatch(3);
        for(int i=0;i<3;i++) gate.countDown();
        eq(gate.getCount(),0L);
        var f=new FutureTask<>(()->1);
        f.cancel(false);
        fails(CancellationException.class,f::get);
    }
    interface Meter {int read();default int twice(){return 2*read();}static int zero(){return 0;}}
    interface Label {boolean equals(Object x);String text();}
    static int compute(){return 5;}
    static int choose(Runnable r){return 0;}
    static int choose(Supplier<Integer> s){return s.get();}
    static void functions() {
        IntUnaryOperator square=x->x*x+1;
        eq(square.applyAsInt(4),17);
        eq(choose(()->{return compute();}),5);
        eq(choose(()->{compute();}),0);
        Meter meter=()->3; Label label=()->"yes";
        eq(meter.twice(),6);
        eq(label.text(),"yes");
        Function<Integer,Integer> f=x->x+2,g=x->x*x;
        eq(f.andThen(g).apply(3),25);
        eq(f.compose(g).apply(3),11);
        eq(Stream.of(2,5,8).filter(n->n>3).count(),2L);
        eq(Stream.of(1,1,2,3).limit(2).distinct().toList(),List.of(1));
        eq(IntStream.of(3,4,5).parallel().reduce(0,Integer::sum),12);
        eq(Optional.ofNullable(null).isPresent(),false);
        int[] calls={0};
        Supplier<String> expensive=()->{calls[0]++;return "x";};
        var opt=Optional.of("ok");
        opt.orElseGet(expensive);
        eq(calls[0],0);
        opt.orElse(expensive.get());
        eq(calls[0],1);
        eq(Optional.of("yes").map(v->(String)null).orElse("no"),"no");
        eq(opt.flatMap(s->Optional.of(s.length())),Optional.of(2));
        ToIntFunction<String> parse=Integer::parseInt;
        eq(parse.applyAsInt("23"),23);
        Predicate<String> starts="abc"::startsWith;
        eq(starts.test("ab"),true);
        BiFunction<String,Integer,String> part=String::substring;
        eq(part.apply("abc",1),"bc");
        fails(NullPointerException.class,()->{String s=null;Supplier<Integer> n=s::length;});
        Predicate<String> a=s->!s.isEmpty();
        eq(a.and(s->s.charAt(0)=='A').test(""),false);
        eq(Stream.of(List.of(1,2),List.of(3)).flatMap(List::stream).count(),3L);
    }
    static int depth(int n){return n==0?1:1+depth(n-1);}
    static Set<String> mark(Map<String,List<String>> edges, String root) {
        var seen=new HashSet<String>();
        var todo=new ArrayDeque<>(List.of(root));
        while(!todo.isEmpty()){
            var current=todo.pop();
            if(seen.add(current)) todo.addAll(edges.getOrDefault(current,List.of()));
        }
        return seen;
    }
    static void memory() {
        eq(depth(3),4);
        var graph=Map.of("root",List.of("old"),"old",List.of("young"),
                "x",List.of("y"),"y",List.of("x"));
        eq(mark(graph,"root"),Set.of("root","old","young"));
        eq(mark(Map.of("map",List.of("value"),"value",List.of("key")),"map").contains("key"),true);
        Object object=new Object();
        WeakReference<Object> ref=new WeakReference<>(object);
        ref.clear();
        eq(ref.get(),null);
        Reference.reachabilityFence(object);
        ThreadLocal<String> request=new ThreadLocal<>();
        try {request.set("one");} finally {request.remove();}
        eq(request.get(),null);
        request.remove();
    }
    public static void main(String[] args) throws Exception {
        core(); types(); exceptions(); collections(); threads(); functions(); memory();
        System.out.println(checks+" Java checks passed, assertions enabled = "+JavaCases.class.desiredAssertionStatus());
    }
}
