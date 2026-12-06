((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
oj(d){return A.ki("clientes",new B.ax8(d),null,null,!0)},
awF(d){return B.c6E(d)},
c6E(d){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i
var $async$awF=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:j=A.aK("https://api-omnilog.omnyatech.com.br/api/clis/s",0,null)
u=4
r=new A.ak(Date.now(),0,!1)
l=y.g
x=7
return A.c(A.dD(j,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],l,l)),$async$awF)
case 7:q=f
p=new A.ak(Date.now(),0,!1)
p.bF(r)
if(q.b===200){l=q
o=C.O.ao(0,A.be(A.bd(l.e)).ao(0,l.w))
if(!J.f(J.e(o,"success"),!0)){l=A.au(J.e(o,"message"))
throw A.h(l)}n=J.e(o,"data")
l=J.eB(n,y.i)
v=l
s=[1]
x=5
break}else{l=A.au("Falha ao buscar clientes: "+J.dQ(q))
throw A.h(l)}s.push(6)
x=5
break
case 4:u=3
i=t.pop()
m=A.K(i)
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
return A.m($async$awF,w)},
ax8:function ax8(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[61],B)
var z=a.updateTypes([])
B.ax8.prototype={
$0(){return B.awF(this.a)},
$S:17};(function inheritance(){var x=a.inherit
x(B.ax8,A.d_)})()
var y={o:A.Y("J<X<i,@>>"),i:A.Y("X<i,@>"),g:A.Y("i")}};
(a=>{a["Pzr0jIIFAcOuZyYOLEtnSyzLoUk="]=a.current})($__dart_deferred_initializers__);