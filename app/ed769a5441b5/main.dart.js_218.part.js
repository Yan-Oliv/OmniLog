((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
qu(d){return A.kE("veiculos",new B.aA5(d),null,null,!0)},
azy(d){return B.cga(d)},
cga(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$azy=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aH("https://api-omnilog.omnyatech.com.br/api/vei/s",0,null)
u=4
r=new A.aj(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dv(j,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$azy)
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
break}else{l=A.at("Falha ao buscar ve\xedculos: "+J.e0(q))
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
return A.m($async$azy,w)},
aA5:function aA5(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[59],B)
var z=a.updateTypes([])
B.aA5.prototype={
$0(){return B.azy(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.aA5,A.d8)})()
var y={o:A.Y("K<V<h,@>>"),i:A.Y("V<h,@>"),g:A.Y("h")}};
(a=>{a["N4W0HGzcpwYO5yztI/mw3Nhtxbk="]=a.current})($__dart_deferred_initializers__);