((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Lr(d,e){var x=0,w=A.n(y.o),v,u,t
var $async$Lr=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=J
x=3
return A.c(A.ki("cd_clientes",new B.ax6(d,e),null,null,!0),$async$Lr)
case 3:u=t.ee(g,new B.ax7(e))
u=A.I(u,u.$ti.i("t.E"))
v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lr,w)},
a1z(d,e){return B.c6P(d,e)},
c6P(d,e){var x=0,w=A.n(y.i),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k
var $async$a1z=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l=A.aK("https://api-omnilog.omnyatech.com.br/api/clis/"+e,0,null)
u=4
r=new A.ak(Date.now(),0,!1)
n=y.g
x=7
return A.c(A.dD(l,A.A(["Authorization","Bearer "+d],n,n)),$async$a1z)
case 7:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
if(q.b===200){n=q
o=C.O.fI(0,A.be(A.bd(n.e)).ao(0,n.w),null)
n=y.i
if(n.b(o))if(J.ed(o,"success")&&J.f(J.e(o,"success"),!0))if(J.ed(o,"data")){n=n.a(J.e(o,"data"))
v=n
s=[1]
x=5
break}else{n=A.au('Estrutura de resposta inv\xe1lida: campo "data" n\xe3o encontrado')
throw A.h(n)}else if(J.ed(o,"nome")){v=o
s=[1]
x=5
break}else{n=A.au("Formato de resposta desconhecido")
throw A.h(n)}else{n=A.au("Resposta n\xe3o \xe9 um JSON v\xe1lido")
throw A.h(n)}}else{n=A.au("Erro ao buscar cliente (status: "+q.b+") - "+J.dQ(q))
throw A.h(n)}s.push(6)
x=5
break
case 4:u=3
k=t.pop()
throw k
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a1z,w)},
awD(d,e){return B.c6D(d,e)},
c6D(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$awD=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aK("https://api-omnilog.omnyatech.com.br/api/cds/s",0,null)
u=4
r=new A.ak(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dD(g,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$awD)
case 7:q=a1
p=new A.ak(Date.now(),0,!1)
p.bF(r)
if(q.b===200){k=q
o=C.O.ao(0,A.be(A.bd(k.e)).ao(0,k.w))
if(!J.f(J.e(o,"success"),!0)){k=A.au(J.e(o,"message"))
throw A.h(k)}n=J.e(o,"data")
k=J.eB(n,y.i)
j=A.x(k).i("at<aJ.E>")
i=A.I(new A.at(k,new B.awE(e),j),j.i("t.E"))
m=i
v=m
s=[1]
x=5
break}else{k=A.au("Falha ao buscar CDs: "+J.dQ(q))
throw A.h(k)}s.push(6)
x=5
break
case 4:u=3
f=t.pop()
l=A.K(f)
A.d(l)
throw f
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$awD,w)},
ax6:function ax6(d,e){this.a=d
this.b=e},
ax7:function ax7(d){this.a=d},
awE:function awE(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[33],B)
var z=a.updateTypes([])
B.ax6.prototype={
$0(){return B.awD(this.a,this.b)},
$S:17}
B.ax7.prototype={
$1(d){var x="cliente_id",w=J.Q(d)
return w.h(d,x)==null||A.d(w.h(d,x))===this.a},
$S:2}
B.awE.prototype={
$1(d){return J.U(J.e(d,"cliente_id"))===this.a},
$S:2};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ax6,A.d_)
w(A.d9,[B.ax7,B.awE])})()
var y={o:A.Y("J<X<i,@>>"),i:A.Y("X<i,@>"),g:A.Y("i")}};
(a=>{a["1sHtMXEToGM6b8KgGGO74yt+X88="]=a.current})($__dart_deferred_initializers__);