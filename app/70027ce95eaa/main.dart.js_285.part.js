((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bTW(d){var x="requisitos"
return A.pW(x,new B.axl(d),null,x,null)},
awR(d){return B.c8O(d)},
c8O(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$awR=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aK("https://api-omnilog.omnyatech.com.br/api/req/s",0,null)
u=4
r=new A.ai(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dC(j,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$awR)
case 7:q=f
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){l=q
o=C.N.al(0,A.b5(A.b4(l.e)).al(0,l.w))
if(!J.f(J.e(o,"success"),!0)){l=A.at(J.e(o,"message"))
throw A.i(l)}n=J.e(o,"data")
l=J.eC(n,y.i)
v=l
s=[1]
x=5
break}else{l=A.at("Falha ao buscar requisitos: "+J.dU(q))
throw A.i(l)}s.push(6)
x=5
break
case 4:u=3
i=t.pop()
m=A.J(i)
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
return A.m($async$awR,w)},
axl:function axl(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[39],B)
var z=a.updateTypes([])
B.axl.prototype={
$0(){return B.awR(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axl,A.d2)})()
var y={o:A.W("K<X<h,@>>"),i:A.W("X<h,@>"),g:A.W("h")}};
(a=>{a["QbftvkiM+2IWr42eWgg9ANrBKKM="]=a.current})($__dart_deferred_initializers__);