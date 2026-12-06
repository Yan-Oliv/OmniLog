((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B={
bSv(d){return A.ki("motoristas",new B.aD6(d),null,new B.aD7(d),!0)},
aCy(d){return B.c8V(d)},
c8V(d){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aCy=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aK("https://api-omnilog.omnyatech.com.br/api/motoristas/s",0,null)
u=4
s=new A.ak(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dD(g,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$aCy)
case 7:r=a1
q=new A.ak(Date.now(),0,!1)
q.bF(s)
k=r
p=C.jD(A.be(A.bd(k.e)).ao(0,k.w))
k=r.b
if(k>=200&&k<300&&C.Ef(p))try{j=J.e(p,"data")
o=j==null?[]:j
k=A.by(o,!0,y.i)
v=k
x=1
break}catch(e){n=A.K(e)
k=A.au("Erro ao converter dados de motoristas: "+A.d(n))
throw A.h(k)}else{if(p!=null&&J.e(p,"message")!=null)h=J.e(p,"message")
else{k=r
h="Falha ao buscar motoristas: "+A.be(A.bd(k.e)).ao(0,k.w)}m=h
k=A.au(m)
throw A.h(k)}u=2
x=6
break
case 4:u=3
f=t.pop()
l=A.K(f)
A.d(l)
throw f
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aCy,w)},
aD6:function aD6(d){this.a=d},
aD7:function aD7(d){this.a=d}},C,D
J=c[1]
A=c[0]
B=a.updateHolder(c[63],B)
C=c[67]
D=c[71]
var z=a.updateTypes([])
B.aD6.prototype={
$0(){return B.aCy(this.a)},
$S:17}
B.aD7.prototype={
$0(){return D.rk("/motoristas/s",this.a)},
$S:17};(function inheritance(){var x=a.inheritMany
x(A.d_,[B.aD6,B.aD7])})()
var y={o:A.Y("J<X<i,@>>"),i:A.Y("X<i,@>"),g:A.Y("i")}};
(a=>{a["7nY0iYsVTD7EgrPbIr7GErJplNQ="]=a.current})($__dart_deferred_initializers__);