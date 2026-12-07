((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
zE(d,e){var x=0,w=A.n(y.o),v,u,t
var $async$zE=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=J
x=3
return A.c(A.kG("cd_clientes",new B.azX(d,e),null,null,!0),$async$zE)
case 3:u=t.ee(g,new B.azY(e))
u=A.G(u,u.$ti.i("r.E"))
v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$zE,w)},
azt(d,e){return B.cgq(d,e)},
cgq(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$azt=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:g=A.aH("https://api-omnilog.omnyatech.com.br/api/cds/s",0,null)
u=4
r=new A.aj(Date.now(),0,!1)
k=y.g
x=7
return A.c(A.dv(g,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$azt)
case 7:q=a1
p=new A.aj(Date.now(),0,!1)
p.bk(r)
if(q.b===200){k=q
o=C.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
if(!J.h(J.e(o,"success"),!0)){k=A.at(J.e(o,"message"))
throw A.i(k)}n=J.e(o,"data")
k=J.eK(n,y.i)
j=A.x(k).i("av<aL.E>")
i=A.G(new A.av(k,new B.azu(e),j),j.i("r.E"))
m=i
v=m
s=[1]
x=5
break}else{k=A.at("Falha ao buscar CDs: "+J.e0(q))
throw A.i(k)}s.push(6)
x=5
break
case 4:u=3
f=t.pop()
l=A.M(f)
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
return A.m($async$azt,w)},
azX:function azX(d,e){this.a=d
this.b=e},
azY:function azY(d){this.a=d},
azu:function azu(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[47],B)
var z=a.updateTypes([])
B.azX.prototype={
$0(){return B.azt(this.a,this.b)},
$S:17}
B.azY.prototype={
$1(d){var x="cliente_id",w=J.R(d)
return w.h(d,x)==null||A.d(w.h(d,x))===this.a},
$S:2}
B.azu.prototype={
$1(d){return J.K(J.e(d,"cliente_id"))===this.a},
$S:2};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.azX,A.d9)
w(A.dg,[B.azY,B.azu])})()
var y={o:A.X("L<V<f,@>>"),i:A.X("V<f,@>"),g:A.X("f")}};
(a=>{a["uImtP0J4zWJ1UhFmiX2QzSQ5In4="]=a.current})($__dart_deferred_initializers__);