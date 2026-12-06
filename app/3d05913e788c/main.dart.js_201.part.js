((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Ed(d,e){return A.ki("usuarios",new B.axg(d,e),"usuarios|desativados="+e,null,!1)},
awJ(d,e){return B.c6I(d,e)},
c6I(d,e){var x=0,w=A.n(y.o),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$awJ=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=A.aK("https://api-omnilog.omnyatech.com.br/api/users/s"+(e?"?include_deleted=true":""),0,null)
u=4
o=y.g
x=7
return A.c(A.dD(m,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$awJ)
case 7:s=g
if(s.b===200){o=s
r=C.O.ao(0,A.be(A.bd(o.e)).ao(0,o.w))
if(!J.f(J.e(r,"success"),!0)){o=A.au(J.e(r,"message"))
throw A.h(o)}q=J.e(r,"data")
o=J.eB(q,y.i)
v=o
x=1
break}else{o=A.au("Falha ao buscar usu\xe1rios: "+J.dQ(s))
throw A.h(o)}u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.K(l)
A.d(p)
throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$awJ,w)},
axg:function axg(d,e){this.a=d
this.b=e}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[51],B)
var z=a.updateTypes([])
B.axg.prototype={
$0(){return B.awJ(this.a,this.b)},
$S:17};(function inheritance(){var x=a.inherit
x(B.axg,A.d_)})()
var y={o:A.Y("J<X<i,@>>"),i:A.Y("X<i,@>"),g:A.Y("i")}};
(a=>{a["Yx1SP9+LbBIISmz+mhmKgw1zjU4="]=a.current})($__dart_deferred_initializers__);