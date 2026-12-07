((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Lx(d,e){var x=0,w=A.n(y.o),v,u,t
var $async$Lx=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=J
x=3
return A.c(A.kk("cd_clientes",new B.axf(d,e),null,null,!0),$async$Lx)
case 3:u=t.eg(g,new B.axg(e))
u=A.H(u,u.$ti.i("u.E"))
v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$Lx,w)},
a1I(d,e){return B.c8K(d,e)},
c8K(d,e){var x=0,w=A.n(y.i),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k
var $async$a1I=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l=A.aK("https://api-omnilog.omnyatech.com.br/api/clis/"+e,0,null)
u=4
r=new A.ai(Date.now(),0,!1)
n=y.g
x=7
return A.c(A.dC(l,A.C(["Authorization","Bearer "+d],n,n)),$async$a1I)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bn(r)
if(q.b===200){n=q
o=C.N.fc(0,A.b5(A.b4(n.e)).al(0,n.w),null)
n=y.i
if(n.b(o))if(J.dA(o,"success")&&J.f(J.e(o,"success"),!0))if(J.dA(o,"data")){n=n.a(J.e(o,"data"))
v=n
s=[1]
x=5
break}else{n=A.at('Estrutura de resposta inv\xe1lida: campo "data" n\xe3o encontrado')
throw A.i(n)}else if(J.dA(o,"nome")){v=o
s=[1]
x=5
break}else{n=A.at("Formato de resposta desconhecido")
throw A.i(n)}else{n=A.at("Resposta n\xe3o \xe9 um JSON v\xe1lido")
throw A.i(n)}}else{n=A.at("Erro ao buscar cliente (status: "+q.b+") - "+J.dU(q))
throw A.i(n)}s.push(6)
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
return A.m($async$a1I,w)},
awN(d,e){return B.c8y(d,e)},
c8y(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$awN=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aK("https://api-omnilog.omnyatech.com.br/api/cds/s",0,null)
u=4
r=new A.ai(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dC(g,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$awN)
case 7:q=a1
p=new A.ai(Date.now(),0,!1)
p.bn(r)
if(q.b===200){k=q
o=C.N.al(0,A.b5(A.b4(k.e)).al(0,k.w))
if(!J.f(J.e(o,"success"),!0)){k=A.at(J.e(o,"message"))
throw A.i(k)}n=J.e(o,"data")
k=J.eC(n,y.i)
j=A.x(k).i("au<aJ.E>")
i=A.H(new A.au(k,new B.awO(e),j),j.i("u.E"))
m=i
v=m
s=[1]
x=5
break}else{k=A.at("Falha ao buscar CDs: "+J.dU(q))
throw A.i(k)}s.push(6)
x=5
break
case 4:u=3
f=t.pop()
l=A.J(f)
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
return A.m($async$awN,w)},
axf:function axf(d,e){this.a=d
this.b=e},
axg:function axg(d){this.a=d},
awO:function awO(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[34],B)
var z=a.updateTypes([])
B.axf.prototype={
$0(){return B.awN(this.a,this.b)},
$S:17}
B.axg.prototype={
$1(d){var x="cliente_id",w=J.S(d)
return w.h(d,x)==null||A.d(w.h(d,x))===this.a},
$S:2}
B.awO.prototype={
$1(d){return J.L(J.e(d,"cliente_id"))===this.a},
$S:2};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.axf,A.d2)
w(A.db,[B.axg,B.awO])})()
var y={o:A.W("K<Z<h,@>>"),i:A.W("Z<h,@>"),g:A.W("h")}};
(a=>{a["z99HM+ZRTVEYIgO38OAtw2yLy6E="]=a.current})($__dart_deferred_initializers__);