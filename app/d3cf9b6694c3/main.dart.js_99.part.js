((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,E={
rq(d,e){var x=0,w=A.n(y.E),v,u,t,s,r,q,p,o,n,m
var $async$rq=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=A.aK("https://api-omnilog.omnyatech.com.br/api"+d,0,null)
o=y.w
n=y.b
m=A.kr(B.BP,o,n)
m.m(0,"pagina","1")
m.m(0,"por_pagina","100")
u=p.a6H(0,m)
x=3
return A.c(A.dC(u,A.C(["Authorization","Bearer "+e,"Accept","application/json"],o,o)).n8(0,D.yU),$async$rq)
case 3:t=g
p=t.b
if(p!==200)throw A.i(A.a35("Primeira p\xe1gina: HTTP "+p,u))
s=B.N.al(0,A.b5(A.b4(t.e)).al(0,t.w))
p=y.B
r=p.b(s)?J.e(s,"data"):null
if(!y.i.b(r)||!p.b(J.e(s,"meta")))throw A.i(C.acF)
m=A.a([],y.k)
for(q=J.bd(r);q.v();)m.push(A.ed(p.a(q.gN(q)),o,n))
v=m
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$rq,w)}},C
J=c[1]
A=c[0]
B=c[2]
D=c[79]
E=a.updateHolder(c[73],E)
C=c[242]
var z=a.updateTypes([])
var y={k:A.W("v<Z<h,@>>"),E:A.W("K<Z<h,@>>"),i:A.W("K<@>"),B:A.W("Z<@,@>"),w:A.W("h"),b:A.W("@")};(function constants(){C.acF=new A.i5("A API n\xe3o devolveu a listagem paginada.",null,null)})()};
(a=>{a["8CzEnA0g+WmScSCwYJwWaUmwC4Y="]=a.current})($__dart_deferred_initializers__);