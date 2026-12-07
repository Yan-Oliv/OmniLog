((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D={
t5(d,e){var x=0,w=A.n(y.E),v,u,t,s,r,q,p,o,n,m
var $async$t5=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=A.aH("https://api-omnilog.omnyatech.com.br/api"+d,0,null)
o=y.w
n=y.b
m=A.kP(B.mj,o,n)
m.n(0,"pagina","1")
m.n(0,"por_pagina","100")
u=p.a8y(0,m)
x=3
return A.c(A.dv(u,A.D(["Authorization","Bearer "+e,"Accept","application/json"],o,o)).jX(0,E.lh),$async$t5)
case 3:t=g
p=t.b
if(p!==200)throw A.i(A.a4X("Primeira p\xe1gina: HTTP "+p,u))
s=B.O.al(0,A.b3(A.b2(t.e)).al(0,t.w))
p=y.B
r=p.b(s)?J.e(s,"data"):null
if(!y.i.b(r)||!p.b(J.e(s,"meta")))throw A.i(C.ae4)
m=A.a([],y.k)
for(q=J.b7(r);q.v();)m.push(A.dJ(p.a(q.gN(q)),o,n))
v=m
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$t5,w)}},C,E
J=c[1]
A=c[0]
B=c[2]
D=a.updateHolder(c[75],D)
C=c[250]
E=c[81]
var z=a.updateTypes([])
var y={k:A.X("w<V<f,@>>"),E:A.X("L<V<f,@>>"),i:A.X("L<@>"),B:A.X("V<@,@>"),w:A.X("f"),b:A.X("@")};(function constants(){C.ae4=new A.i_("A API n\xe3o devolveu a listagem paginada.",null,null)})()};
(a=>{a["ORu1Na5iBSt2wxPCZ+z5ZdFGELo="]=a.current})($__dart_deferred_initializers__);