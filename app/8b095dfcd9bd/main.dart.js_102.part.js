((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B={
c0X(d){return A.kG("motoristas",new B.aG9(d),null,new B.aGa(d),!0)},
aFx(d){return B.ciK(d)},
ciK(d){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aFx=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aH("https://api-omnilog.omnyatech.com.br/api/motoristas/s",0,null)
u=4
s=new A.aj(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dv(g,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$aFx)
case 7:r=a1
q=new A.aj(Date.now(),0,!1)
q.bk(s)
k=r
p=C.jz(A.b3(A.b2(k.e)).al(0,k.w))
k=r.b
if(k>=200&&k<300&&C.Fl(p))try{j=J.e(p,"data")
o=j==null?[]:j
k=A.bA(o,!0,y.i)
v=k
x=1
break}catch(e){n=A.M(e)
k=A.at("Erro ao converter dados de motoristas: "+A.d(n))
throw A.i(k)}else{if(p!=null&&J.e(p,"message")!=null)h=J.e(p,"message")
else{k=r
h="Falha ao buscar motoristas: "+A.b3(A.b2(k.e)).al(0,k.w)}m=h
k=A.at(m)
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
return A.m($async$aFx,w)},
aG9:function aG9(d){this.a=d},
aGa:function aGa(d){this.a=d}},C,D
J=c[1]
A=c[0]
B=a.updateHolder(c[67],B)
C=c[71]
D=c[75]
var z=a.updateTypes([])
B.aG9.prototype={
$0(){return B.aFx(this.a)},
$S:17}
B.aGa.prototype={
$0(){return D.t5("/motoristas/s",this.a)},
$S:17};(function inheritance(){var x=a.inheritMany
x(A.d9,[B.aG9,B.aGa])})()
var y={o:A.X("L<V<f,@>>"),i:A.X("V<f,@>"),g:A.X("f")}};
(a=>{a["poFiazsb3hGmxk8hkweTfbTtm28="]=a.current})($__dart_deferred_initializers__);