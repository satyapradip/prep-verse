import java.io.IOException;
import java.net.URI;
import java.nio.file.*;
import java.util.*;
import javax.tools.*;

// Compile each fixed author example in isolation. Never accept source arguments.
public class JavaCompileCases {
    private static int total;
    static void verify(String id, String diagnostic, String... units) throws IOException {
        var compiler = ToolProvider.getSystemJavaCompiler();
        var errors = new DiagnosticCollector<JavaFileObject>();
        var sources = new ArrayList<SimpleJavaFileObject>();
        for (String unit : units) {
            String[] parts = unit.split(":", 2);
            sources.add(new SimpleJavaFileObject(URI.create("string:///" + parts[0] + ".java"),
                    JavaFileObject.Kind.SOURCE) {
                public CharSequence getCharContent(boolean ignore) { return parts[1]; }
            });
        }
        Path dest = Path.of("output/java14", id);
        Files.createDirectories(dest);
        var options = List.of("--release","21","-proc:none","-classpath",dest.toString(),"-d",dest.toString());
        try (var manager = compiler.getStandardFileManager(errors, Locale.ROOT, null)) {
            boolean ok = compiler.getTask(null,manager,errors,options,null,sources).call();
            var codes = errors.getDiagnostics().stream()
                    .filter(d -> d.getKind() == Diagnostic.Kind.ERROR)
                    .map(Diagnostic::getCode).toList();
            if (ok != (diagnostic == null) || (!ok && !codes.contains("compiler.err." + diagnostic)))
                throw new AssertionError(id + " " + codes + " " + errors.getDiagnostics());
            total++;
            System.out.println(id + " " + (ok ? "accepted" : codes));
        }
    }
    static void reject(String id, String diagnostic, String body) throws IOException {
        verify(id,diagnostic,"T:import java.io.*;import java.util.*;import java.util.function.*;class T {"+body+"}");
    }
    public static void main(String[] args) throws Exception {
        reject("types-i","var.might.not.have.been.initialized","int f(boolean ok){int n;if(ok)n=4;return n;}");
        reject("types-a","prob.found.req","void f(byte b){b=b+1;}");
        reject("flow-p","pattern.dominated","int f(Object x){return switch(x){case CharSequence c -> 1;case String s -> 2;default -> 3;};}");
        reject("contract-b","cant.assign.val.to.var","interface Config{int LIMIT=4;} void f(){Config.LIMIT=8;}");
        reject("contract-i","cant.resolve.location.args","interface I {static int size(){return 1;}} class C implements I{} int n=C.size();");
        reject("contract-a","types.incompatible","interface A{default int rank(){return 1;}} interface B{default int rank(){return 2;}} class C implements A,B{}");
        reject("abstract-b","cant.apply.symbol","abstract class A {A(int n){}} class B extends A {B(){}}");
        reject("abstract-a","does.not.override.abstract","class Root{int cost(){return 1;}} abstract class Mid extends Root{abstract int cost();} class Leaf extends Mid{}");
        String box="p/Box:package p; public class Box{void read(){}}";
        verify("package-b",null,box,"p/Reader:package p; class Reader{void f(Box b){b.read();}}");
        verify("package-sub","not.def.public.cant.access",box,"p/tools/Reader:package p.tools; class Reader{void f(p.Box b){b.read();}}");
        verify("package-i","ref.ambiguous","T:import java.sql.*;import java.util.*;class T{Date date;}");
        String base="a/Base:package a; public class Base{protected int x;}";
        verify("package-a",null,base,"b/Sub:package b; class Sub extends a.Base{int f(Sub peer){return peer.x;}}");
        verify("package-other","report.access",base,"b/Sub:package b; class Sub extends a.Base{int f(a.Base other){return other.x;}}");
        reject("bounds-r","prob.found.req","void f(List<? extends Number> v){v.add(1);}");
        reject("checked-b","unreported.exception.need.to.catch.or.throw","void f(){Thread.sleep(2);}");
        reject("checked-a","except.never.thrown.in.try","void f(){try{int k=1;}catch(IOException e){}}");
        reject("domain-a","except.already.caught","void f() throws IOException{try{throw new FileNotFoundException();}catch(IOException e){}catch(FileNotFoundException e){}}");
        reject("domain-p","generic.throwable","static class Fault<U> extends Exception {}");
        reject("union-r","multicatch.parameter.may.not.be.assigned","void f(){try{}catch(IllegalArgumentException | IllegalStateException e){e=null;}}");
        reject("variance-r","prob.found.req","Integer f(List<? super Integer> v){return v.get(0);}");
        reject("lambda-i","cant.ref.non.effectively.final.var","void f(){int n=1;Runnable r=()->System.out.print(n);n++;}");
        reject("lambda-a","already.defined","void f(int k){IntUnaryOperator op=k->k+1;}");
        reject("mapper-r","cant.infer.local.var.type","void f(){var inc=x->x+1;}");
        System.out.println(total+" separate compilation outcomes verified");
    }
}
