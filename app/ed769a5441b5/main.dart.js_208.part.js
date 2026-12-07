((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Fj(d,e){return A.kE("usuarios",new B.aA4(d,e),"usuarios|desativados="+e,null,!1)},
azx(d,e){return B.cg9(d,e)},
cg9(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$azx=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=A.aH("https://api-omnilog.omnyatech.com.br/api/users/s"+(e?"?include_deleted=true":""),0,null)
u=4
o=y.g
x=7
return A.c(A.dv(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$azx)
case 7:s=g
if(s.b===200){o=s
r=C.O.al(0,A.b3(A.b2(o.e)).al(0,o.w))
if(!J.f(J.e(r,"success"),!0)){o=A.at(J.e(r,"message"))
throw A.i(o)}q=J.e(r,"data")
o=J.eK(q,y.i)
v=o
x=1
break}else{o=A.at("Falha ao buscar usu\xe1rios: "+J.e0(s))
throw A.i(o)}u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.L(l)
A.d(p)
throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$azx,w)},
aA4:function aA4(d,e){this.a=d
this.b=e}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[53],B)
var z=a.updateTypes([])
B.aA4.prototype={
$0(){return B.azx(this.a,this.b)},
$S:17};(function inheritance(){var x=a.inherit
x(B.aA4,A.d8)})()
var y={o:A.Y("K<V<h,@>>"),i:A.Y("V<h,@>"),g:A.Y("h")}};
(a=>{a["qLSWtvlmq1oUp1gToIFqUrQHoKg="]=a.current})($__dart_deferred_initializers__);