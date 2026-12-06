((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
a5t(d,e,f){var x=0,w=A.n(y.y),v,u,t,s,r,q,p,o
var $async$a5t=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:if(e!=="lembretes"){v=f
x=1
break}u=f.h(0,"visivel_users")
x=y.i.b(u)?3:4
break
case 3:t=A.a([],y.k)
s=J.ba(u),r=y.w,q=y.b
case 5:if(!s.v()){x=6
break}p=s.gN(s)
o=A.bu(A.d(p),null)
x=7
return A.c(d.wn("usuarios",o==null?0:o),$async$a5t)
case 7:o=h
t.push(A.A(["id",p,"name",o==null?null:J.e(o,"name")],r,q))
x=5
break
case 6:f.n(0,"visivel_para",t)
case 4:f.d4(0,"feito",new B.aE4())
v=f
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$a5t,w)},
fN(d,e,f,g,h){return B.ca5(d,e,f,g,h)},
ca5(a3,a4,a5,a6,a7){var x=0,w=A.n(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$fN=A.j(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:e=$.fX()
x=e.a===C.bZ?3:4
break
case 3:u=6
x=9
return A.c(a6.$0(),$async$fN)
case 9:s=a9
a0=s
if(a0)a9=a0
else{x=10
break}x=11
break
case 10:x=12
return A.c(e.ps(),$async$fN)
case 12:case 11:if(a9){v=s
x=1
break}u=2
x=8
break
case 6:u=5
d=t.pop()
x=13
return A.c(e.ps(),$async$fN)
case 13:if(a9)throw d
x=8
break
case 5:x=2
break
case 8:case 4:x=14
return A.c(A.mW(),$async$fN)
case 14:q=a9
if(q==null)throw A.h(A.av("Sess\xe3o n\xe3o encontrada para o modo offline."))
x=15
return A.c(q.zI(),$async$fN)
case 15:if(!a9)throw A.h(new A.Q2())
p=a4==null
x=p?16:18
break
case 16:a9=null
x=17
break
case 18:x=19
return A.c(q.wn(a5,a4),$async$fN)
case 19:case 17:o=a9
n=y.w
m=y.b
l=A.D(n,m)
l.n(0,"client_uuid",C.oV.wF())
l.n(0,"modulo",a5)
l.n(0,"tipo",a7)
p=!p
if(p)l.n(0,"registro_id",a4)
k=o==null
if((k?null:J.e(o,"last_update"))!=null){o.toString
l.n(0,"base_last_update",J.U(J.e(o,"last_update")))}j=a3!=null
if(j)l.n(0,"dados",a3)
x=a7==="criar"?20:22
break
case 20:i=-(1000*Date.now()%2147483648)
l.n(0,"local_id",i)
p=A.D(n,m)
if(j)p.U(0,a3)
p.n(0,"id",i)
p.n(0,"user_id",q.a)
p.n(0,"_pendente",!0)
a0=q
a1=a5
a2=A
x=24
return A.c(B.a5t(q,a5,p),$async$fN)
case 24:x=23
return A.c(a0.Ep(a1,a2.a([a9],y.k)),$async$fN)
case 23:x=21
break
case 22:x=a7==="editar"&&p?25:27
break
case 25:p=A.D(n,m)
if(!k)p.U(0,o)
if(j)p.U(0,a3)
p.n(0,"id",a4)
p.n(0,"_pendente",!0)
a0=q
a1=a5
a2=A
x=29
return A.c(B.a5t(q,a5,p),$async$fN)
case 29:x=28
return A.c(a0.Ep(a1,a2.a([a9],y.k)),$async$fN)
case 28:x=26
break
case 27:x=a7==="excluir"&&p?30:31
break
case 30:x=32
return A.c(q.zd(a5,A.a([a4],y.r)),$async$fN)
case 32:x=a4<0?33:34
break
case 33:a0=J
x=35
return A.c(q.wm(1e5),$async$fN)
case 35:p=a0.ba(a9),n=q.f,m=n.$ti.i("j2<1,2>"),l=q.b,k=y.B,j=y.l
case 36:if(!p.v()){x=37
break}h=p.gN(p)
g=h.b
f=J.Q(g)
x=J.f(f.h(g,"local_id"),a4)||J.f(f.h(g,"registro_id"),a4)?38:39
break
case 38:h=h.a
g=new A.j2($,$,m)
g.fW$=n
g.jY$=h
x=40
return A.c(A.aZP(g,l,k,j),$async$fN)
case 40:case 39:x=36
break
case 37:v=!0
x=1
break
case 34:case 31:case 26:case 21:x=41
return A.c(q.S4(l),$async$fN)
case 41:A.bSb(a5)
x=42
return A.c($.E1().vu(),$async$fN)
case 42:v=!0
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$fN,w)},
aE4:function aE4(){}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[44],B)
var z=a.updateTypes([])
B.aE4.prototype={
$0(){return!1},
$S:87};(function inheritance(){var x=a.inherit
x(B.aE4,A.d_)})()
var y={k:A.Y("v<X<i,@>>"),r:A.Y("v<z>"),i:A.Y("J<@>"),y:A.Y("X<i,@>"),l:A.Y("X<i,H?>"),w:A.Y("i"),e:A.Y("L"),b:A.Y("@"),B:A.Y("z")}};
(a=>{a["gHVDW9dugPSbVvc1u9GEstl1tuU="]=a.current})($__dart_deferred_initializers__);