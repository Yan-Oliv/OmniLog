((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Lx(d){return A.kk("carrocerias",new B.axj(d),null,null,!0)},
awQ(d){return B.c95(d)},
c95(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$awQ=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aK("https://api-omnilog.omnyatech.com.br/api/car/s",0,null)
u=4
r=new A.ai(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dC(j,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$awQ)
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
break}else{l=A.at("Falha ao buscar carrocerias: "+J.dU(q))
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
return A.m($async$awQ,w)},
axj:function axj(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[47],B)
var z=a.updateTypes([])
B.axj.prototype={
$0(){return B.awQ(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axj,A.d3)})()
var y={o:A.X("K<V<h,@>>"),i:A.X("V<h,@>"),g:A.X("h")}};
(a=>{a["rMepa0BJMGrcFO1tyLVuC1GA1Fk="]=a.current})($__dart_deferred_initializers__);