((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Fj(d,e){return A.kG("usuarios",new B.aA6(d,e),"usuarios|desativados="+e,null,!1)},
azz(d,e){return B.cgv(d,e)},
cgv(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$azz=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=A.aH("https://api-omnilog.omnyatech.com.br/api/users/s"+(e?"?include_deleted=true":""),0,null)
u=4
o=y.g
x=7
return A.c(A.dv(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$azz)
case 7:s=g
if(s.b===200){o=s
r=C.O.al(0,A.b3(A.b2(o.e)).al(0,o.w))
if(!J.h(J.e(r,"success"),!0)){o=A.at(J.e(r,"message"))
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
p=A.M(l)
A.d(p)
throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$azz,w)},
aA6:function aA6(d,e){this.a=d
this.b=e}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[52],B)
var z=a.updateTypes([])
B.aA6.prototype={
$0(){return B.azz(this.a,this.b)},
$S:17};(function inheritance(){var x=a.inherit
x(B.aA6,A.d9)})()
var y={o:A.X("L<V<f,@>>"),i:A.X("V<f,@>"),g:A.X("f")}};
(a=>{a["0Y0sj6J9a6doKv15a3WGB2bYLUU="]=a.current})($__dart_deferred_initializers__);