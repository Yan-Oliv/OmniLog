((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
c0b(d){var x="requisitos"
return A.qC(x,new B.aA2(d),null,x,null)},
azx(d){return B.cgt(d)},
cgt(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$azx=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aH("https://api-omnilog.omnyatech.com.br/api/req/s",0,null)
u=4
r=new A.aj(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dv(j,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$azx)
case 7:q=f
p=new A.aj(Date.now(),0,!1)
p.bk(r)
if(q.b===200){l=q
o=C.O.al(0,A.b3(A.b2(l.e)).al(0,l.w))
if(!J.h(J.e(o,"success"),!0)){l=A.at(J.e(o,"message"))
throw A.i(l)}n=J.e(o,"data")
l=J.eK(n,y.i)
v=l
s=[1]
x=5
break}else{l=A.at("Falha ao buscar requisitos: "+J.e0(q))
throw A.i(l)}s.push(6)
x=5
break
case 4:u=3
i=t.pop()
m=A.M(i)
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
return A.m($async$azx,w)},
aA2:function aA2(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[38],B)
var z=a.updateTypes([])
B.aA2.prototype={
$0(){return B.azx(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.aA2,A.d9)})()
var y={o:A.X("L<V<f,@>>"),i:A.X("V<f,@>"),g:A.X("f")}};
(a=>{a["BGMgf4o8SW7xZnDEzkgAebWPBhU="]=a.current})($__dart_deferred_initializers__);