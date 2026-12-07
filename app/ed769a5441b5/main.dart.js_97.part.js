((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
oT(d){return A.kE("clientes",new B.azX(d),null,null,!0)},
azt(d){return B.cg5(d)},
cg5(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$azt=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aH("https://api-omnilog.omnyatech.com.br/api/clis/s",0,null)
u=4
r=new A.aj(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dv(j,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$azt)
case 7:q=f
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b===200){l=q
o=C.O.al(0,A.b3(A.b2(l.e)).al(0,l.w))
if(!J.f(J.e(o,"success"),!0)){l=A.at(J.e(o,"message"))
throw A.i(l)}n=J.e(o,"data")
l=J.eK(n,y.i)
v=l
s=[1]
x=5
break}else{l=A.at("Falha ao buscar clientes: "+J.e0(q))
throw A.i(l)}s.push(6)
x=5
break
case 4:u=3
i=t.pop()
m=A.L(i)
A.d(m)
throw i
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$azt,w)},
azX:function azX(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[64],B)
var z=a.updateTypes([])
B.azX.prototype={
$0(){return B.azt(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.azX,A.d8)})()
var y={o:A.Y("K<V<h,@>>"),i:A.Y("V<h,@>"),g:A.Y("h")}};
(a=>{a["Hnj7hcL5HqZ3R6Qp0GokcL7blG4="]=a.current})($__dart_deferred_initializers__);