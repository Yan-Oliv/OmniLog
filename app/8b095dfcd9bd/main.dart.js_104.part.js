((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B={
c12(d){return A.kH("motoristas",new B.aGf(d),null,new B.aGg(d),!0)},
aFD(d){return B.ciS(d)},
ciS(d){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aFD=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aH("https://api-omnilog.omnyatech.com.br/api/motoristas/s",0,null)
u=4
s=new A.aj(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dv(g,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$aFD)
case 7:r=a1
q=new A.aj(Date.now(),0,!1)
q.bk(s)
k=r
p=C.jz(A.b3(A.b2(k.e)).al(0,k.w))
k=r.b
if(k>=200&&k<300&&C.Fn(p))try{j=J.e(p,"data")
o=j==null?[]:j
k=A.bA(o,!0,y.i)
v=k
x=1
break}catch(e){n=A.M(e)
k=A.au("Erro ao converter dados de motoristas: "+A.d(n))
throw A.i(k)}else{if(p!=null&&J.e(p,"message")!=null)h=J.e(p,"message")
else{k=r
h="Falha ao buscar motoristas: "+A.b3(A.b2(k.e)).al(0,k.w)}m=h
k=A.au(m)
throw A.i(k)}u=2
x=6
break
case 4:u=3
f=t.pop()
l=A.M(f)
A.d(l)
throw f
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aFD,w)},
aGf:function aGf(d){this.a=d},
aGg:function aGg(d){this.a=d}},C,D
J=c[1]
A=c[0]
B=a.updateHolder(c[67],B)
C=c[71]
D=c[75]
var z=a.updateTypes([])
B.aGf.prototype={
$0(){return B.aFD(this.a)},
$S:17}
B.aGg.prototype={
$0(){return D.t5("/motoristas/s",this.a)},
$S:17};(function inheritance(){var x=a.inheritMany
x(A.d9,[B.aGf,B.aGg])})()
var y={o:A.Y("L<V<f,@>>"),i:A.Y("V<f,@>"),g:A.Y("f")}};
(a=>{a["oN4T+g8/c5vgMPq5lWOXyyj3lQs="]=a.current})($__dart_deferred_initializers__);