((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Ek(d,e){return A.kk("usuarios",new B.axA(d,e),"usuarios|desativados="+e,null,!1)},
ax0(d,e){return B.c9d(d,e)},
c9d(d,e){var x=0,w=A.n(y.i),v,u=2,t=[],s,r,q,p,o,n,m
var $async$ax0=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=A.aK("https://api-omnilog.omnyatech.com.br/api/users/s"+(e?"?include_deleted=true":""),0,null)
u=4
p=y.g
x=7
return A.c(A.dC(n,A.C(["Authorization","Bearer "+d],p,p)),$async$ax0)
case 7:s=g
if(s.b===200){p=s
r=C.O.f6(0,A.b4(A.b3(p.e)).ak(0,p.w),null)
if(y.l.b(r)&&J.dD(r,"data")){q=J.e(r,"data")
if(y.i.b(q)){v=q
x=1
break}else{v=[]
x=1
break}}else if(y.i.b(r)){v=r
x=1
break}else{v=[]
x=1
break}}else{p=A.at("Erro ao listar usu\xe1rios. C\xf3digo: "+s.b)
throw A.i(p)}u=2
x=6
break
case 4:u=3
m=t.pop()
throw m
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$ax0,w)},
axA:function axA(d,e){this.a=d
this.b=e}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[51],B)
var z=a.updateTypes([])
B.axA.prototype={
$0(){var x=0,w=A.n(y.o),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=A
x=3
return A.c(B.ax0(u.a,u.b),$async$$0)
case 3:v=t.bz(e,!0,y.p)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$0,w)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axA,A.d3)})()
var y={o:A.X("K<V<h,@>>"),i:A.X("K<@>"),p:A.X("V<h,@>"),l:A.X("V<@,@>"),g:A.X("h")}};
(a=>{a["wRVMG/0z5hqvyu18uzj8UZqHXk8="]=a.current})($__dart_deferred_initializers__);