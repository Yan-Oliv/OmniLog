((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bUY(d){return A.kk("motoristas",new B.aDs(d),null,new B.aDt(d),!0)},
aCQ(d){return B.cbn(d)},
cbn(d){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aCQ=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aK("https://api-omnilog.omnyatech.com.br/api/motoristas/s",0,null)
u=4
s=new A.ai(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dC(g,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$aCQ)
case 7:r=a1
q=new A.ai(Date.now(),0,!1)
q.bh(s)
k=r
p=C.jg(A.b4(A.b3(k.e)).ak(0,k.w))
k=r.b
if(k>=200&&k<300&&C.El(p))try{j=J.e(p,"data")
o=j==null?[]:j
k=A.bz(o,!0,y.i)
v=k
x=1
break}catch(e){n=A.J(e)
k=A.at("Erro ao converter dados de motoristas: "+A.d(n))
throw A.i(k)}else{if(p!=null&&J.e(p,"message")!=null)h=J.e(p,"message")
else{k=r
h="Falha ao buscar motoristas: "+A.b4(A.b3(k.e)).ak(0,k.w)}m=h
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
return A.m($async$aCQ,w)},
aDs:function aDs(d){this.a=d},
aDt:function aDt(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[74]
B=a.updateHolder(c[66],B)
C=c[70]
var z=a.updateTypes([])
B.aDs.prototype={
$0(){return B.aCQ(this.a)},
$S:17}
B.aDt.prototype={
$0(){return D.rq("/motoristas/s",this.a)},
$S:17};(function inheritance(){var x=a.inheritMany
x(A.d3,[B.aDs,B.aDt])})()
var y={o:A.X("K<V<h,@>>"),i:A.X("V<h,@>"),g:A.X("h")}};
(a=>{a["s+2cdUuBUmr40yIRS3T80weHkV8="]=a.current})($__dart_deferred_initializers__);