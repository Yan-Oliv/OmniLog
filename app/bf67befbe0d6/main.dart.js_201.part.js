((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Eh(d,e){return A.kk("usuarios",new B.axp(d,e),"usuarios|desativados="+e,null,!1)},
awT(d,e){return B.c8D(d,e)},
c8D(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$awT=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=A.aK("https://api-omnilog.omnyatech.com.br/api/users/s"+(e?"?include_deleted=true":""),0,null)
u=4
o=y.g
x=7
return A.c(A.dC(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$awT)
case 7:s=g
if(s.b===200){o=s
r=C.N.al(0,A.b5(A.b4(o.e)).al(0,o.w))
if(!J.f(J.e(r,"success"),!0)){o=A.at(J.e(r,"message"))
throw A.i(o)}q=J.e(r,"data")
o=J.eC(q,y.i)
v=o
x=1
break}else{o=A.at("Falha ao buscar usu\xe1rios: "+J.dU(s))
throw A.i(o)}u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.J(l)
A.d(p)
throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$awT,w)},
axp:function axp(d,e){this.a=d
this.b=e}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[51],B)
var z=a.updateTypes([])
B.axp.prototype={
$0(){return B.awT(this.a,this.b)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axp,A.d2)})()
var y={o:A.W("K<Z<h,@>>"),i:A.W("Z<h,@>"),g:A.W("h")}};
(a=>{a["JllunMfTHHCodW0Q8AhLlhM6qsY="]=a.current})($__dart_deferred_initializers__);