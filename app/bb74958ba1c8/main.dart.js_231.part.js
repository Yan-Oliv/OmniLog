((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
zE(d,e){var x=0,w=A.n(y.o),v,u,t
var $async$zE=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=J
x=3
return A.c(A.kE("cd_clientes",new B.azW(d,e),null,null,!0),$async$zE)
case 3:u=t.ee(g,new B.azX(e))
u=A.G(u,u.$ti.i("r.E"))
v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$zE,w)},
azs(d,e){return B.cg4(d,e)},
cg4(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$azs=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aH("https://api-omnilog.omnyatech.com.br/api/cds/s",0,null)
u=4
r=new A.aj(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dv(g,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$azs)
case 7:q=a1
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b===200){k=q
o=C.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
if(!J.f(J.e(o,"success"),!0)){k=A.at(J.e(o,"message"))
throw A.i(k)}n=J.e(o,"data")
k=J.eK(n,y.i)
j=A.x(k).i("av<aL.E>")
i=A.G(new A.av(k,new B.azt(e),j),j.i("r.E"))
m=i
v=m
s=[1]
x=5
break}else{k=A.at("Falha ao buscar CDs: "+J.e0(q))
throw A.i(k)}s.push(6)
x=5
break
case 4:u=3
f=t.pop()
l=A.M(f)
A.d(l)
throw f
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$azs,w)},
azW:function azW(d,e){this.a=d
this.b=e},
azX:function azX(d){this.a=d},
azt:function azt(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[48],B)
var z=a.updateTypes([])
B.azW.prototype={
$0(){return B.azs(this.a,this.b)},
$S:17}
B.azX.prototype={
$1(d){var x="cliente_id",w=J.R(d)
return w.h(d,x)==null||A.d(w.h(d,x))===this.a},
$S:2}
B.azt.prototype={
$1(d){return J.K(J.e(d,"cliente_id"))===this.a},
$S:2};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.azW,A.d8)
w(A.dg,[B.azX,B.azt])})()
var y={o:A.Y("L<V<h,@>>"),i:A.Y("V<h,@>"),g:A.Y("h")}};
(a=>{a["RNKguqUW2EQciHYE/inIu2v0DcY="]=a.current})($__dart_deferred_initializers__);