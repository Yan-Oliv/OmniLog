((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,L,M,N,O,E,P,Q,G,H,R,S,T,B={
csu(d){return A.qA("links",new B.b81(d),null,"links",new B.b82(d))},
b7R(d){return B.csk(d)},
csk(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b7R=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aH("https://api-omnilog.omnyatech.com.br/api/links/s",0,null)
t=4
q=new A.aj(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dv(i,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b7R)
case 7:p=f
o=new A.aj(Date.now(),0,!1)
o.bl(q)
if(p.b===200){k=p
n=C.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
if(!J.f(J.e(n,"success"),!0)){k=A.at(J.e(n,"message"))
throw A.i(k)}m=J.e(n,"data")
k=J.eK(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.at("Falha ao buscar links: "+J.e0(p))
throw A.i(k)}r.push(6)
w=5
break
case 4:t=3
h=s.pop()
l=A.L(h)
A.d(l)
throw h
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7R,v)},
b80(d,e){return B.cst(d,e)},
cst(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b80=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.d+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b80)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b===200){m=q
o=C.O.al(0,A.b3(A.b2(m.e)).al(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dG(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dG(o,"id")){u=o
w=1
break}else{m=A.at("Formato de resposta inv\xe1lido")
throw A.i(m)}}else{m=A.at("Link n\xe3o encontrado: "+J.e0(q))
throw A.i(m)}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.L(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b80,v)},
b7T(d,e){return B.csm(d,e)},
csm(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i
var $async$b7T=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.d,0,null)
j=null
t=4
q=new A.aj(Date.now(),0,!1)
m=x.N
m=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)
w=7
return A.c(A.f4(k,C.O.hC(d),m),$async$b7T)
case 7:j=g
p=new A.aj(Date.now(),0,!1)
p.bl(q)
if(j.b!==201&&j.b!==200){m=A.at("Erro ao cadastrar link: "+j.go_(0))
throw A.i(m)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
o=A.L(i)
A.d(o)
if(j!=null)try{m=j
n=C.O.al(0,A.b3(A.b2(m.e)).al(0,m.w))
A.d(n)}catch(h){m=j
A.b3(A.b2(m.e)).al(0,m.w)
m=j
A.b3(A.b2(m.e)).al(0,m.w)}u=!1
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7T,v)},
b7X(d,e,f){return B.csq(d,e,f)},
csq(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b7X=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aH(y.d+f,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.nB(l,C.O.hC(d),n),$async$b7X)
case 7:k=h
p=new A.aj(Date.now(),0,!1)
p.bl(q)
if(k.b!==200){n=A.at("Erro ao atualizar link: "+k.go_(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.L(j)
A.d(o)
u=!1
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7X,v)},
b7V(d,e){return B.cso(d,e)},
cso(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b7V=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aH(y.d+e,0,null)
u=3
r=new A.aj(Date.now(),0,!1)
n=x.N
w=6
return A.c(Y.jx(l,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b7V)
case 6:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=A.at("Erro "+q.b+": "+J.e0(q))
throw A.i(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.L(k)
n=A.at("Erro ao deletar link: "+A.d(o))
throw A.i(n)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
w=s.pop()
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$b7V,v)},
b81:function b81(d){this.a=d},
b82:function b82(d){this.a=d},
A_:function A_(d,e,f){this.c=d
this.d=e
this.a=f},
W2:function W2(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bgk:function bgk(d){this.a=d},
bgl:function bgl(){},
bgm:function bgm(d){this.a=d},
bgn:function bgn(d){this.a=d},
bgo:function bgo(){},
AW:function AW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xh:function Xh(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bs6:function bs6(d,e){this.a=d
this.b=e},
bs7:function bs7(d){this.a=d},
bs8:function bs8(){},
bs9:function bs9(d){this.a=d},
bsa:function bsa(d){this.a=d},
bsb:function bsb(){},
cn6(d,e,f){return new B.x9(e,d,f,null)},
x9:function x9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Yj:function Yj(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.x=_.w=!1
_.fD$=g
_.fE$=h
_.cC$=i
_.a6$=j
_.c=_.a=null},
bAi:function bAi(d){this.a=d},
bA4:function bA4(d,e){this.a=d
this.b=e},
bA3:function bA3(){},
bA5:function bA5(d){this.a=d},
bAa:function bAa(d,e){this.a=d
this.b=e},
bA9:function bA9(d){this.a=d},
bA8:function bA8(){},
bA6:function bA6(d){this.a=d},
bA7:function bA7(d){this.a=d},
bzW:function bzW(){},
bA2:function bA2(d){this.a=d},
bA1:function bA1(d,e){this.a=d
this.b=e},
bA_:function bA_(d,e){this.a=d
this.b=e},
bzX:function bzX(d,e){this.a=d
this.b=e},
bzY:function bzY(d){this.a=d},
bzZ:function bzZ(){},
bA0:function bA0(d,e){this.a=d
this.b=e},
bAf:function bAf(d){this.a=d},
bAe:function bAe(d){this.a=d},
bAg:function bAg(d,e){this.a=d
this.b=e},
bAc:function bAc(d){this.a=d},
bAd:function bAd(d){this.a=d},
bAh:function bAh(d){this.a=d},
bAb:function bAb(d){this.a=d},
a1G:function a1G(){},
a1H:function a1H(){}},D,I,U,V,W,X,Y,F,Z
J=c[1]
A=c[0]
C=c[2]
K=c[75]
L=c[74]
M=c[92]
N=c[173]
O=c[78]
E=c[242]
P=c[154]
Q=c[183]
G=c[227]
H=c[217]
R=c[230]
S=c[200]
T=c[119]
B=a.updateHolder(c[11],B)
D=c[244]
I=c[221]
U=c[79]
V=c[97]
W=c[116]
X=c[130]
Y=c[80]
F=c[124]
Z=c[123]
B.A_.prototype={
a_(){var w=$.ag()
return new B.W2(new A.aY(null,x.w),new A.ac(C.p,w),new A.ac(C.p,w),new A.ac(C.p,w))}}
B.W2.prototype={
NH(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NH=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a5(t.e)
r=t.f
r=r==null?null:C.c.a5(r)
w=3
return A.c(B.b7T(A.D(["title",s,"desc",r,"link",C.c.a5(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$NH)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHg)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHe)}case 1:return A.l(u,v)}})
return A.m($async$NH,v)},
I(d){var w=this,v=null
return A.cm(A.cB(v,v,v,v,v,v,v,v,D.aQl,v),v,new A.a_(C.E,A.eh(v,A.n0(A.a([A.cy(!0,!1,w.w,E.qO,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bgk(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bgl()),C.T,A.cy(!0,!1,w.x,E.qP,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bgm(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.Jr,!0,v,!1,v,v,v,v,C.oS,v,1,v,!1,new B.bgn(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bgo()),C.bx,A.e1(G.f7,H.mO,w.gaLv(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f0,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.AW.prototype={
a_(){var w=$.ag()
return new B.Xh(new A.aY(null,x.w),new A.ac(C.p,w),new A.ac(C.p,w),new A.ac(C.p,w))}}
B.Xh.prototype={
ai(){this.aG()
this.Ob()},
k(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.am()},
Ob(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Ob=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b80(o.c,o.e),$async$Ob)
case 7:q=e
r.t(new B.bs6(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.L(m)
o=r.c
if(o==null){w=1
break}o.W(x.q).f.bH(A.c2(null,null,null,null,null,C.w,null,A.p("Erro ao carregar link: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ao,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).av(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ob,v)},
R1(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$R1=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a5(t.e)
r=t.f
r=r==null?null:C.c.a5(r)
q=A.D(["title",s,"desc",r,"link",C.c.a5(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b7X(q,r.c,r.e),$async$R1)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHi)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHl)}case 1:return A.l(u,v)}})
return A.m($async$R1,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aP6,v)
return A.cm(u,v,w.z?C.bf:new A.a_(C.E,A.eh(v,A.n0(A.a([A.cy(!0,!1,w.w,E.qO,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bs7(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bs8()),C.T,A.cy(!0,!1,w.x,E.qP,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bs9(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.Jr,!0,v,!1,v,v,v,v,C.oS,v,1,v,!1,new B.bsa(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bsb()),C.bx,A.e1(G.f7,H.mO,w.gb6T(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f0,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.x9.prototype={
a_(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.Yj(u,v,new A.ac(C.p,$.ag()),w,w,w,w)}}
B.Yj.prototype={
ai(){var w,v=this
v.aG()
v.vm()
v.lX(A.cS(["links"],x.N),new B.bAi(v))
w=A.bp(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bS()
v.r=w
v.f.ac(0,v.gajg())},
k(){var w=this.f
w.O(0,this.gajg())
w.B$=$.ag()
w.E$=0
this.aFR()},
b0g(){if(this.c==null)return
this.agm()},
vm(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$vm=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.csu(r.a.c),$async$vm)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bA4(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.L(n)
if(r.c!=null)r.Q_("Erro ao carregar links: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bA5(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$vm,v)},
Q_(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?C.aw:C.b6,C.h,u,u),C.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.w,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.v(8),C.o),u,u))},
b0f(d){return this.Q_(d,!1)},
agm(){this.t(new B.bAa(this,this.f.a.a.toLowerCase()))},
a2c(){var w=this.a.d
return w==="ADM"||w==="L4_MNG"||w==="L5_GER"},
AR(d){return this.aHY(d)},
aHY(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$AR=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aj1(d)
r=s!=null
if(r){w=6
break}else f=r
w=7
break
case 6:w=8
return A.c(L.l5(s),$async$AR)
case 8:case 7:w=f?3:5
break
case 3:w=9
return A.c(U.iC(s,V.dM),$async$AR)
case 9:w=4
break
case 5:if(t.c==null){w=1
break}t.Q_("N\xe3o foi poss\xedvel abrir o link",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$AR,v)},
Be(d){return this.aPp(d)},
aPp(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Be=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bA8(),o,null,!0,x.y),$async$Be)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b7V(r.a.c,d),$async$Be)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.vm(),$async$Be)
case 11:r.b0f("Link exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.L(n)
if(r.c==null){w=1
break}r.Q_("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Be,v)},
b0d(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.B(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.P)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.M(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aE(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bP<1>")
p=A.G(new A.bP(l,w),w.i("r.E"))
C.d.iP(p)
o=A.B(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.P)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.d.eW(m,new B.bzW())
o.n(0,q,m)}return o},
b0e(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aS(0,C.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),C.aK,10)],x.V)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(C.bg,r,p,p)
return A.iH(p,A.h7(p,C.aS,!1,p,!0,C.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,C.a8,p,M.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar links...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(W.dc,r,p,p),p,p,new B.bA2(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a5,p,p,p,p),p,C.ah,new A.H(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aKm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.c
g.toString
t=A.y(g)
g=J.R(d)
s=g.h(d,"title")
if(s==null)s="Sem t\xedtulo"
r=g.h(d,"desc")
if(r==null)r=""
q=g.h(d,"link")
w=q==null?"":q
v=null
try{u=A.aH(w,0,h)
v=C.c.iJ(J.cfq(u),"www.","")}catch(p){}g=A.v(16)
o=A.v(16)
n=C.e.R(25.5)
m=A.A(h,D.agX,C.j,h,h,new A.H(A.U(n,C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255),h,h,A.v(12),h,h,C.m),h,50,h,h,h,h,50)
l=t.ok
k=l.w
j=x.p
k=A.a([A.p(s,h,h,h,h,h,k==null?h:k.n3(C.am),h,h,h)],j)
if(J.eu(r)){l=l.z
C.d.S(k,A.a([C.bv,A.p(r,h,2,C.au,h,h,l==null?h:l.aO(t.cy),h,h,h)],j))}if(v!=null){n=A.U(n,C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
l=A.v(12)
C.d.S(k,A.a([C.a2,A.A(h,A.N(A.a([D.agd,C.aM,A.p(v,h,h,h,h,h,D.aMb,h,h,h)],j),C.k,C.f,C.S,0,h),C.j,h,h,new A.H(n,h,h,l,h,h,C.m),h,h,h,C.ce,h,h,h)],j))}n=A.a([m,C.bM,A.ae(A.W(k,C.y,C.f,C.i,0,C.n),1)],j)
if(i.a2c())n.push(A.xF(h,R.B6,h,new B.bzZ(),new B.bA_(i,d),new A.am(A.v(12),C.o),h,x.N))
else n.push(A.bh(h,h,h,A.C(I.Is,C.l,h,h),h,h,new B.bA0(i,w),h,h,h,"Abrir link"))
return A.A(h,A.cJ(!1,C.P,!0,g,A.cN(!1,o,!0,A.A(h,A.N(n,C.y,C.f,C.i,0,h),C.j,h,h,h,h,h,h,C.E,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.bA1(i,w),h,h,h,h,h,h,h),C.j,t.at,2,h,h,h,h,h,C.aP),C.j,h,h,h,h,h,C.X,h,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d)
if(!l.w)return A.cm(k,j.fx,C.bf,k,k,k)
w=j.ax.a===C.v
v=w?C.aF:C.h
u=l.x?C.cM:C.bg
t=x.p
u=A.a([A.bh(k,k,k,A.C(u,w?C.h:C.l,k,k),k,k,new B.bAf(l),k,k,k,k)],t)
if(l.a2c())u.push(A.bh(k,k,k,A.C(P.qw,w?C.h:C.l,k,k),k,k,new B.bAg(l,d),k,k,k,"Adicionar link"))
w=A.cB(u,v,k,k,0,k,k,k,D.aNG,k)
v=A.a([],t)
if(l.x)v.push(l.b0e())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.y(u)
u=l.f.a.a.length===0
r=!u
q=r?N.f5:D.afv
p=s.cy
q=A.C(q,A.U(C.e.R(76.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255),k,80)
o=r?"Nenhum link encontrado":"Nenhum link dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.T,A.p(o,k,k,k,k,k,m==null?k:m.aO(p),k,k,k),C.a2],t)
if(u&&l.a2c()){u=n.z
t.push(A.p("Comece adicionando seu primeiro link",k,k,k,k,k,u==null?k:u.aO(A.U(C.e.R(178.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255)),k,k,k))}u=A.bx(A.W(t,C.k,C.aD,C.i,0,C.n),k,k)}else{u=l.b0d(u)
t=A.x(u).i("cG<1,2>")
t=A.eQ(new A.cG(u,t),new B.bAh(l),t.i("r.E"),x.I)
u=A.G(t,A.x(t).i("r.E"))
u=A.n0(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cm(w,j.fx,A.W(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a1G.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
B.a1H.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFQ()}}
var z=a.updateTypes(["ah<~>()","~()","AW(O)","A_(O)"])
B.b81.prototype={
$0(){return B.b7R(this.a)},
$S:17}
B.b82.prototype={
$0(){return K.t4("/links/s",this.a)},
$S:17}
B.bgk.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bgl.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bgm.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bgn.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bgo.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bs6.prototype={
$0(){var w=this.a,v=this.b,u=J.R(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"link")
w.r=v==null?"":v
w.w.sae(0,w.e)
v=w.f
if(v==null)v=""
w.x.sae(0,v)
w.y.sae(0,w.r)
w.z=!1},
$S:0}
B.bs7.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bs8.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bs9.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bsa.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bsb.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bAi.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.vm(),$async$$0)
case 3:if(s.c==null){w=1
break}s.agm()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bA4.prototype={
$0(){var w=this.a,v=x.P,u=A.bA(this.b,!0,v)
w.d=u
v=A.bA(u,!0,v)
w.e=v
C.d.eW(v,new B.bA3())
w.w=!0},
$S:0}
B.bA3.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.M(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.M(w==null?"":w).toLowerCase())},
$S:21}
B.bA5.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bAa.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bA(t,!0,x.P)
else{w=A.a9(t).i("au<1>")
v=A.G(new A.au(t,new B.bA9(v),w),w.i("r.E"))
u.e=v}},
$S:0}
B.bA9.prototype={
$1(d){var w=J.R(d),v=w.h(d,"title"),u=this.a
if(!C.c.p(J.M(v==null?"":v).toLowerCase(),u)){w=w.h(d,"desc")
w=C.c.p(J.M(w==null?"":w).toLowerCase(),u)}else w=!0
return w},
$S:2}
B.bA8.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(Z.dd,C.t,w,w),C.W,F.dG],u),C.k,C.f,C.i,0,w)
return A.dH(A.a([A.cF(C.bo,new B.bA6(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(F.cS,new B.bA7(d),A.c6(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.v(8),C.o),w,w,w,w,w))],u),w,D.aNO,w,new A.am(v,C.o),t)},
$S:12}
B.bA6.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
B.bA7.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
B.bzW.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.M(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.M(w==null?"":w).toLowerCase())},
$S:21}
B.bA2.prototype={
$0(){this.a.f.ba(0,C.a_)},
$S:0}
B.bA1.prototype={
$0(){return this.a.AR(this.b)},
$S:0}
B.bA_.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.di(new B.bzX(w,t.b),null,x.z)
A.an(v,!1).eb(u).bg(new B.bzY(w),x.a)}else if(d==="delete")t.a.Be(J.e(t.b,"id"))},
$S:7}
B.bzX.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.AW(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bzY.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vm()},
$S:20}
B.bzZ.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.lr(A.N(A.a([A.C(X.f6,C.l,w,w),C.W,S.xO],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.lr(A.N(A.a([A.C(T.eq,C.t,w,w),C.W,F.cS],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.O)},
$S:71}
B.bA0.prototype={
$0(){return this.a.AR(this.b)},
$S:0}
B.bAf.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bAe(w))},
$S:0}
B.bAe.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.ba(0,C.a_)},
$S:0}
B.bAg.prototype={
$0(){var w=this.a,v=A.di(new B.bAc(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new B.bAd(w),x.a)},
$S:0}
B.bAc.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A_(v,w,null)},
$S:z+3}
B.bAd.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vm()},
$S:20}
B.bAh.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.y(s)
s=A.U(C.e.R(25.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
w=A.v(8)
v=x.p
v=A.a([new A.a_(Q.zH,A.N(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.H(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.S(v,J.cU(d.b,new B.bAb(t),x.l))
v.push(C.a2)
return A.W(v,C.y,C.f,C.i,0,C.n)},
$S:208}
B.bAb.prototype={
$1(d){return this.a.aKm(d)},
$S:107};(function aliases(){var w=B.a1G.prototype
w.aFQ=w.k
w=B.a1H.prototype
w.aFR=w.k})();(function installTearOffs(){var w=a._instance_0u
w(B.W2.prototype,"gaLv","NH",0)
w(B.Xh.prototype,"gb6T","R1",0)
w(B.Yj.prototype,"gajg","b0g",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d8,[B.b81,B.b82,B.bs6,B.bAi,B.bA4,B.bA5,B.bAa,B.bA6,B.bA7,B.bA2,B.bA1,B.bA0,B.bAf,B.bAe,B.bAg])
v(A.X,[B.A_,B.AW,B.x9])
v(A.aa,[B.W2,B.Xh,B.a1G])
v(A.dg,[B.bgk,B.bgl,B.bgm,B.bgn,B.bgo,B.bs7,B.bs8,B.bs9,B.bsa,B.bsb,B.bA9,B.bA8,B.bA_,B.bzX,B.bzY,B.bzZ,B.bAc,B.bAd,B.bAh,B.bAb])
u(B.a1H,B.a1G)
u(B.Yj,B.a1H)
v(A.fd,[B.bA3,B.bzW])
w(B.a1G,A.cn)
w(B.a1H,O.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A_":{"X":[],"o":[]},"W2":{"aa":["A_"]},"AW":{"X":[],"o":[]},"Xh":{"aa":["AW"]},"x9":{"X":[],"o":[]},"Yj":{"aa":["x9"]}}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/links/"}
var x=(function rtii(){var w=A.Y
return{I:w("kC"),V:w("w<aS>"),t:w("w<V<h,@>>"),O:w("w<kO<h>>"),p:w("w<o>"),w:w("aY<ft>"),D:w("K<V<h,@>>"),P:w("V<h,@>"),a:w("bC"),N:w("h"),l:w("o"),q:w("fb"),y:w("J"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.afv=new A.ab(61800,"MaterialIcons",!1)
D.agd=new A.bl(I.Iu,12,C.l,null,null)
D.agX=new A.bl(C.qz,28,C.l,null,null)
D.Jr=new A.iM(null,null,null,"URL / Link",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aPd=new A.a6("Erro ao cadastrar link.",null,null,null,null,null,null,null,null,null,null)
D.aHe=new A.fP(D.aPd,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aPp=new A.a6("Link cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHg=new A.fP(D.aPp,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aRb=new A.a6("Link atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHi=new A.fP(D.aRb,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aQW=new A.a6("Erro ao atualizar link.",null,null,null,null,null,null,null,null,null,null)
D.aHl=new A.fP(D.aQW,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aMb=new A.Z(!0,C.l,null,null,null,null,11,C.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNG=new A.a6("Links \xdateis",null,C.b0,null,null,null,null,null,null,null,null)
D.aNO=new A.a6("Deseja realmente excluir este link?",null,null,null,null,null,null,null,null,null,null)
D.aP6=new A.a6("Editar Link",null,null,null,null,null,null,null,null,null,null)
D.aQl=new A.a6("Cadastrar Link",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["EvcLTCwbDOydNDQV5td1F8Ol268="]=a.current})($__dart_deferred_initializers__);