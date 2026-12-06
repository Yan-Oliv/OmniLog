((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,E={
rk(d,e){var x=0,w=A.n(y.E),v,u,t,s,r,q,p,o,n,m
var $async$rk=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=A.aK("https://api-omnilog.omnyatech.com.br/api"+d,0,null)
o=y.w
n=y.b
m=A.kp(B.BH,o,n)
m.n(0,"pagina","1")
m.n(0,"por_pagina","100")
u=p.a6f(0,m)
x=3
return A.c(A.dD(u,A.A(["Authorization","Bearer "+e,"Accept","application/json"],o,o)).n7(0,D.yL),$async$rk)
case 3:t=g
p=t.b
if(p!==200)throw A.h(A.a2Y("Primeira p\xe1gina: HTTP "+p,u))
s=B.O.ao(0,A.be(A.bd(t.e)).ao(0,t.w))
p=y.B
r=p.b(s)?J.e(s,"data"):null
if(!y.i.b(r)||!p.b(J.e(s,"meta")))throw A.h(C.acw)
m=A.a([],y.k)
for(q=J.ba(r);q.v();)m.push(A.ef(p.a(q.gN(q)),o,n))
v=m
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rk,w)}},C
J=c[1]
A=c[0]
B=c[2]
D=c[77]
E=a.updateHolder(c[71],E)
C=c[238]
var z=a.updateTypes([])
var y={k:A.Y("v<X<i,@>>"),E:A.Y("J<X<i,@>>"),i:A.Y("J<@>"),B:A.Y("X<@,@>"),w:A.Y("i"),b:A.Y("@")};(function constants(){C.acw=new A.i3("A API n\xe3o devolveu a listagem paginada.",null,null)})()};
(a=>{a["Ux9HjJ+fPuMgMcbfSQM9yhzD6C8="]=a.current})($__dart_deferred_initializers__);