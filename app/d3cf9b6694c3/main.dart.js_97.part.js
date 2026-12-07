((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B={
bUs(d){return A.kk("motoristas",new B.aDj(d),null,new B.aDk(d),!0)},
aCH(d){return B.caQ(d)},
caQ(d){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aCH=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aK("https://api-omnilog.omnyatech.com.br/api/motoristas/s",0,null)
u=4
s=new A.ai(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dC(g,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$aCH)
case 7:r=a1
q=new A.ai(Date.now(),0,!1)
q.bn(s)
k=r
p=C.jg(A.b5(A.b4(k.e)).al(0,k.w))
k=r.b
if(k>=200&&k<300&&C.Ej(p))try{j=J.e(p,"data")
o=j==null?[]:j
k=A.by(o,!0,y.i)
v=k
x=1
break}catch(e){n=A.J(e)
k=A.at("Erro ao converter dados de motoristas: "+A.d(n))
throw A.i(k)}else{if(p!=null&&J.e(p,"message")!=null)h=J.e(p,"message")
else{k=r
h="Falha ao buscar motoristas: "+A.b5(A.b4(k.e)).al(0,k.w)}m=h
k=A.at(m)
throw A.i(k)}u=2
x=6
break
case 4:u=3
f=t.pop()
l=A.J(f)
A.d(l)
throw f
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aCH,w)},
aDj:function aDj(d){this.a=d},
aDk:function aDk(d){this.a=d}},C,D
J=c[1]
A=c[0]
B=a.updateHolder(c[65],B)
C=c[69]
D=c[73]
var z=a.updateTypes([])
B.aDj.prototype={
$0(){return B.aCH(this.a)},
$S:17}
B.aDk.prototype={
$0(){return D.rq("/motoristas/s",this.a)},
$S:17};(function inheritance(){var x=a.inheritMany
x(A.d2,[B.aDj,B.aDk])})()
var y={o:A.W("K<Z<h,@>>"),i:A.W("Z<h,@>"),g:A.W("h")}};
(a=>{a["dv4k+Jyx2JGQWDo3pcn7VjYkRCg="]=a.current})($__dart_deferred_initializers__);