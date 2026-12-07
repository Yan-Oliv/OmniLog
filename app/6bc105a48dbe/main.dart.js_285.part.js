((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bUd(d){var x="requisitos"
return A.pX(x,new B.axq(d),null,x,null)},
awV(d){return B.c97(d)},
c97(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$awV=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aK("https://api-omnilog.omnyatech.com.br/api/req/s",0,null)
u=4
r=new A.ai(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dC(j,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$awV)
case 7:q=f
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){l=q
o=C.O.ak(0,A.b4(A.b3(l.e)).ak(0,l.w))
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
return A.m($async$awV,w)},
axq:function axq(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[39],B)
var z=a.updateTypes([])
B.axq.prototype={
$0(){return B.awV(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axq,A.d3)})()
var y={o:A.X("K<V<h,@>>"),i:A.X("V<h,@>"),g:A.X("h")}};
(a=>{a["+VV6ZKyOJjAYePBht/UNvs6Q9m4="]=a.current})($__dart_deferred_initializers__);