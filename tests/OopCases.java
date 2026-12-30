// Author-owned, offline Java SE 21 traces. No user input or dependencies.
import java.util.*;
final class OopCases {
    static class A {
        int x = 2;
        int n() { return 3; }
        int read() { return n()*2; }
        private int tag() { return 2; }
        int privateCall() { return tag(); }
        int f(Object ignored) { return 1; }
        int test() { return f("x"); }
        static String name() { return "A"; }
        int g(Number n) { return 2; }
    }
    static class B extends A {
        int x = 5;
        @Override int n() { return 5; }
        @Override int read() { return super.read()+1; }
        int tag() { return 9; }
        int f(String ignored) { return 6; }
        static String name() { return "B"; }
        @Override int g(Number n) { return 7; }
        int g(Integer n) { return 9; }
    }
    interface Left { default int rate() { return 4; } }
    interface Right { default int rate() { return 8; } }
    static class Both implements Left, Right {
        public int rate() { return Left.super.rate(); }
    }
    static class Meter {
        int n=2;
        Meter() { this(4); n++; }
        Meter(int x) { n*=x; }
        int take() { return n++; }
        int run() { return 10*take()+take(); }
    }
    static class Base {
        final int observed;
        Base() { observed = capacity(); }
        int capacity() { return 1; }
    }
    static class Child extends Base {
        int limit = 12;
        @Override int capacity() { return limit; }
    }
    static int f(long n) { return 1; }
    static int f(Integer n) { return 2; }
    static int f(int... n) { return 3; }
    static String inspect(Object x) { return "Object"; }
    static String inspect(String x) { return "String"; }
    static void change(A a) { a.x++; a=new A(); a.x=9; }
    public static void main(String[] args) {
        A a=new B();
        assert a.x+((B)a).x==7;
        assert a.read()==11;
        assert a.privateCall()==2;
        assert a.test()==1;
        assert a.g(Integer.valueOf(1))==7;
        assert f(3)==1;
        assert new Both().rate()==4;
        Object v="ok";
        assert inspect(v).equals("Object");
        assert inspect(null).equals("String");
        assert new Meter().n==9;
        assert new Meter(1).run()==23;
        Child child=new Child();
        assert child.observed==0 && child.capacity()==12;
        A x=null;
        assert x.name().equals("A") && B.name().equals("B");
        A y=new A();
        y.x=4;
        change(y);
        assert y.x==5;
        int[][] grid={{3}};
        int[][] view=grid.clone();
        view[0][0]=8;
        assert grid[0][0]==8;
        var names=new ArrayList<>(List.of("one"));
        var copy=List.copyOf(names);
        var live=Collections.unmodifiableList(names);
        names.add("two");
        assert copy.size()==1 && live.size()==2;
        System.out.println("16 Java assertions passed with -ea");
    }
}
