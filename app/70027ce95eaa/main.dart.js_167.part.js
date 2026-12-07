((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,E,P,G,H,Q,R,S,B={
ckZ(d){return A.pW("links",new B.b37(d),null,"links",new B.b38(d))},
b2X(d){return B.ckP(d)},
ckP(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b2X=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/links/s",0,null)
t=4
q=new A.ai(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b2X)
case 7:p=f
o=new A.ai(Date.now(),0,!1)
o.bh(q)
if(p.b===200){k=p
n=C.N.al(0,A.b5(A.b4(k.e)).al(0,k.w))
if(!J.f(J.e(n,"success"),!0)){k=A.at(J.e(n,"message"))
throw A.i(k)}m=J.e(n,"data")
k=J.eC(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.at("Falha ao buscar links: "+J.dU(p))
throw A.i(k)}r.push(6)
w=5
break
case 4:t=3
h=s.pop()
l=A.J(h)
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
return A.m($async$b2X,v)},
b36(d,e){return B.ckY(d,e)},
ckY(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b36=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b36)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){m=q
o=C.N.al(0,A.b5(A.b4(m.e)).al(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dB(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dB(o,"id")){u=o
w=1
break}else{m=A.at("Formato de resposta inv\xe1lido")
throw A.i(m)}}else{m=A.at("Link n\xe3o encontrado: "+J.dU(q))
throw A.i(m)}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.J(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b36,v)},
b2Z(d,e){return B.ckR(d,e)},
ckR(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i
var $async$b2Z=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d,0,null)
j=null
t=4
q=new A.ai(Date.now(),0,!1)
m=x.N
m=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)
w=7
return A.c(A.f3(k,C.N.hq(d),m),$async$b2Z)
case 7:j=g
p=new A.ai(Date.now(),0,!1)
p.bh(q)
if(j.b!==201&&j.b!==200){m=A.at("Erro ao cadastrar link: "+j.gnL(0))
throw A.i(m)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
o=A.J(i)
A.d(o)
if(j!=null)try{m=j
n=C.N.al(0,A.b5(A.b4(m.e)).al(0,m.w))
A.d(n)}catch(h){m=j
A.b5(A.b4(m.e)).al(0,m.w)
m=j
A.b5(A.b4(m.e)).al(0,m.w)}u=!1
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
return A.m($async$b2Z,v)},
b32(d,e,f){return B.ckV(d,e,f)},
ckV(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b32=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d+f,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.ne(l,C.N.hq(d),n),$async$b32)
case 7:k=h
p=new A.ai(Date.now(),0,!1)
p.bh(q)
if(k.b!==200){n=A.at("Erro ao atualizar link: "+k.gnL(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.J(j)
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
return A.m($async$b32,v)},
b30(d,e){return B.ckT(d,e)},
ckT(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b30=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.d+e,0,null)
u=3
r=new A.ai(Date.now(),0,!1)
n=x.N
w=6
return A.c(X.je(l,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b30)
case 6:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b5(A.b4(n.e)).al(0,n.w)
n=q
A.b5(A.b4(n.e)).al(0,n.w)
n=A.at("Erro "+q.b+": "+J.dU(q))
throw A.i(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.J(k)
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
return A.m($async$b30,v)},
b37:function b37(d){this.a=d},
b38:function b38(d){this.a=d},
zg:function zg(d,e,f){this.c=d
this.d=e
this.a=f},
UC:function UC(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
baX:function baX(d){this.a=d},
baY:function baY(){},
baZ:function baZ(d){this.a=d},
bb_:function bb_(d){this.a=d},
bb0:function bb0(){},
Aa:function Aa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VR:function VR(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bmA:function bmA(d,e){this.a=d
this.b=e},
bmB:function bmB(d){this.a=d},
bmC:function bmC(){},
bmD:function bmD(d){this.a=d},
bmE:function bmE(d){this.a=d},
bmF:function bmF(){},
cfJ(d,e,f){return new B.wt(e,d,f,null)},
wt:function wt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WQ:function WQ(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.x=_.w=!1
_.fq$=g
_.fs$=h
_.cM$=i
_.a9$=j
_.c=_.a=null},
buI:function buI(d){this.a=d},
buu:function buu(d,e){this.a=d
this.b=e},
but:function but(){},
buv:function buv(d){this.a=d},
buA:function buA(d,e){this.a=d
this.b=e},
buz:function buz(d){this.a=d},
buy:function buy(){},
buw:function buw(d){this.a=d},
bux:function bux(d){this.a=d},
bul:function bul(){},
bus:function bus(d){this.a=d},
bur:function bur(d,e){this.a=d
this.b=e},
bup:function bup(d,e){this.a=d
this.b=e},
bum:function bum(d,e){this.a=d
this.b=e},
bun:function bun(d){this.a=d},
buo:function buo(){},
buq:function buq(d,e){this.a=d
this.b=e},
buF:function buF(d){this.a=d},
buE:function buE(d){this.a=d},
buG:function buG(d,e){this.a=d
this.b=e},
buC:function buC(d){this.a=d},
buD:function buD(d){this.a=d},
buH:function buH(d){this.a=d},
buB:function buB(d){this.a=d},
a_Z:function a_Z(){},
a0_:function a0_(){}},D,T,U,V,W,X,F,Y
J=c[1]
A=c[0]
C=c[2]
I=c[74]
K=c[73]
L=c[151]
M=c[90]
N=c[170]
O=c[78]
E=c[237]
P=c[180]
G=c[221]
H=c[215]
Q=c[224]
R=c[197]
S=c[117]
B=a.updateHolder(c[11],B)
D=c[239]
T=c[76]
U=c[95]
V=c[114]
W=c[127]
X=c[79]
F=c[122]
Y=c[121]
B.zg.prototype={
a1(){var w=$.ag()
return new B.UC(new A.aT(null,x.w),new A.ad(C.q,w),new A.ad(C.q,w),new A.ad(C.q,w))}}
B.UC.prototype={
MH(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MH=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a7(t.e)
r=t.f
r=r==null?null:C.c.a7(r)
w=3
return A.c(B.b2Z(A.C(["title",s,"desc",r,"link",C.c.a7(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$MH)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFx)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFv)}case 1:return A.l(u,v)}})
return A.m($async$MH,v)},
I(d){var w=this,v=null
return A.cj(A.cB(v,v,v,v,v,v,v,v,D.aOu,v),v,new A.a0(C.E,A.eb(v,A.nB(A.a([A.cH(!0,!1,w.w,E.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.baX(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.baY()),C.S,A.cH(!0,!1,w.x,E.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.baZ(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,v),C.S,A.cH(!0,!1,w.y,D.In,!0,v,!1,v,v,v,v,C.oq,v,1,v,!1,new B.bb_(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.bb0()),C.bu,A.dV(G.f2,H.mr,w.gaHV(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eY,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.Aa.prototype={
a1(){var w=$.ag()
return new B.VR(new A.aT(null,x.w),new A.ad(C.q,w),new A.ad(C.q,w),new A.ad(C.q,w))}}
B.VR.prototype={
am(){this.aH()
this.Na()},
l(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.ao()},
Na(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Na=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b36(o.c,o.e),$async$Na)
case 7:q=e
r.t(new B.bmA(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c1(null,null,null,null,null,C.x,null,A.p("Erro ao carregar link: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ap,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).aB(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Na,v)},
PW(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$PW=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a7(t.e)
r=t.f
r=r==null?null:C.c.a7(r)
q=A.C(["title",s,"desc",r,"link",C.c.a7(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b32(q,r.c,r.e),$async$PW)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFz)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFC)}case 1:return A.l(u,v)}})
return A.m($async$PW,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aNh,v)
return A.cj(u,v,w.z?C.bd:new A.a0(C.E,A.eb(v,A.nB(A.a([A.cH(!0,!1,w.w,E.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bmB(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.bmC()),C.S,A.cH(!0,!1,w.x,E.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bmD(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,v),C.S,A.cH(!0,!1,w.y,D.In,!0,v,!1,v,v,v,v,C.oq,v,1,v,!1,new B.bmE(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.bmF()),C.bu,A.dV(G.f2,H.mr,w.gb1I(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eY,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.wt.prototype={
a1(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.WQ(u,v,new A.ad(C.q,$.ag()),w,w,w,w)}}
B.WQ.prototype={
am(){var w,v=this
v.aH()
v.uU()
v.lD(A.cR(["links"],x.N),new B.buI(v))
w=A.bl(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bY()
v.r=w
v.f.ae(0,v.gah1())},
l(){var w=this.f
w.O(0,this.gah1())
w.B$=$.ag()
w.E$=0
this.aCw()},
aWR(){if(this.c==null)return
this.aeg()},
uU(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uU=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.ckZ(r.a.c),$async$uU)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.buu(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
if(r.c!=null)r.OT("Erro ao carregar links: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.buv(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uU,v)},
OT(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?C.aw:C.b2,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c1(u,u,u,v,C.an,C.x,u,w,u,C.ap,u,u,u,u,u,u,u,new A.am(A.t(8),C.o),u,u))},
aWQ(d){return this.OT(d,!1)},
aeg(){this.t(new B.buA(this,this.f.a.a.toLowerCase()))},
a0H(){var w=this.a.d
return w==="ADM"||w==="L4_MNG"||w==="L5_GER"},
A9(d){return this.aEA(d)},
aEA(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$A9=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.agI(d)
r=s!=null
if(r){w=6
break}else f=r
w=7
break
case 6:w=8
return A.c(K.kL(s),$async$A9)
case 8:case 7:w=f?3:5
break
case 3:w=9
return A.c(T.jB(s,U.e7),$async$A9)
case 9:w=4
break
case 5:if(t.c==null){w=1
break}t.OT("N\xe3o foi poss\xedvel abrir o link",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$A9,v)},
Az(d){return this.aLH(d)},
aLH(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Az=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dt(null,null,!0,null,new B.buy(),o,null,!0,x.y),$async$Az)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b30(r.a.c,d),$async$Az)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uU(),$async$Az)
case 11:r.aWQ("Link exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
if(r.c==null){w=1
break}r.OT("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Az,v)},
aWO(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.P)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.L(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aD(0,q))l.m(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bU<1>")
p=A.H(new A.bU(l,w),w.i("u.E"))
C.d.iG(p)
o=A.D(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.P)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.d.eW(m,new B.bul())
o.m(0,q,m)}return o},
aWP(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,C.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),C.aK,10)],x.V)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(C.be,r,p,p)
return A.io(p,A.h8(p,C.aX,!1,p,!0,C.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,C.a7,p,M.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar links...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(V.d8,r,p,p),p,p,new B.bus(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a8,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aGQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.c
g.toString
t=A.w(g)
g=J.S(d)
s=g.h(d,"title")
if(s==null)s="Sem t\xedtulo"
r=g.h(d,"desc")
if(r==null)r=""
q=g.h(d,"link")
w=q==null?"":q
v=null
try{u=A.aK(w,0,h)
v=C.c.jM(J.c8a(u),"www.","")}catch(p){}g=A.t(16)
o=A.t(16)
n=C.e.R(25.5)
m=A.A(h,D.afv,C.j,h,h,new A.G(A.T(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255),h,h,A.t(12),h,h,C.m),h,50,h,h,h,h,50)
l=t.ok
k=l.w
j=x.p
k=A.a([A.p(s,h,h,h,h,h,k==null?h:k.mL(C.am),h,h,h)],j)
if(J.ep(r)){l=l.z
C.d.U(k,A.a([C.bv,A.p(r,h,2,C.av,h,h,l==null?h:l.aN(t.cy),h,h,h)],j))}if(v!=null){n=A.T(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
l=A.t(12)
C.d.U(k,A.a([C.a4,A.A(h,A.M(A.a([D.aeS,C.aL,A.p(v,h,h,h,h,h,D.aKq,h,h,h)],j),C.k,C.f,C.T,0,h),C.j,h,h,new A.G(n,h,h,l,h,h,C.m),h,h,h,C.cb,h,h,h)],j))}n=A.a([m,C.bI,A.ae(A.Z(k,C.z,C.f,C.i,0,C.n),1)],j)
if(i.a0H())n.push(A.wY(h,Q.Ap,h,new B.buo(),new B.bup(i,d),new A.am(A.t(12),C.o),h,x.N))
else n.push(A.bj(h,h,h,A.B(D.ady,C.l,h,h),h,h,new B.buq(i,w),h,h,h,"Abrir link"))
return A.A(h,A.cL(!1,C.P,!0,g,A.cO(!1,o,!0,A.A(h,A.M(n,C.z,C.f,C.i,0,h),C.j,h,h,h,h,h,h,C.E,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.bur(i,w),h,h,h,h,h,h,h),C.j,t.at,2,h,h,h,h,h,C.aQ),C.j,h,h,h,h,h,C.W,h,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.cj(k,j.fx,C.bd,k,k,k)
w=j.ax.a===C.u
v=w?C.aE:C.h
u=l.x?C.cG:C.be
t=x.p
u=A.a([A.bj(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.buF(l),k,k,k,k)],t)
if(l.a0H())u.push(A.bj(k,k,k,A.B(L.q1,w?C.h:C.l,k,k),k,k,new B.buG(l,d),k,k,k,"Adicionar link"))
w=A.cB(u,v,k,k,0,k,k,k,D.aLU,k)
v=A.a([],t)
if(l.x)v.push(l.aWP())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?N.f0:D.aeb
p=s.cy
q=A.B(q,A.T(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum link encontrado":"Nenhum link dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.S,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a4],t)
if(u&&l.a0H()){u=n.z
t.push(A.p("Comece adicionando seu primeiro link",k,k,k,k,k,u==null?k:u.aN(A.T(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.bx(A.Z(t,C.k,C.aB,C.i,0,C.n),k,k)}else{u=l.aWO(u)
t=A.x(u).i("cD<1,2>")
t=A.ft(new A.cD(u,t),new B.buH(l),t.i("u.E"),x.I)
u=A.H(t,A.x(t).i("u.E"))
u=A.nB(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cj(w,j.fx,A.Z(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a_Z.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
B.a0_.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCv()}}
var z=a.updateTypes(["ah<~>()","~()","Aa(Q)","zg(Q)"])
B.b37.prototype={
$0(){return B.b2X(this.a)},
$S:17}
B.b38.prototype={
$0(){return I.rq("/links/s",this.a)},
$S:17}
B.baX.prototype={
$1(d){return this.a.e=d},
$S:7}
B.baY.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.baZ.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bb_.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bb0.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bmA.prototype={
$0(){var w=this.a,v=this.b,u=J.S(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"link")
w.r=v==null?"":v
w.w.sag(0,w.e)
v=w.f
if(v==null)v=""
w.x.sag(0,v)
w.y.sag(0,w.r)
w.z=!1},
$S:0}
B.bmB.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bmC.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bmD.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bmE.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bmF.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.buI.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uU(),$async$$0)
case 3:if(s.c==null){w=1
break}s.aeg()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.buu.prototype={
$0(){var w=this.a,v=x.P,u=A.by(this.b,!0,v)
w.d=u
v=A.by(u,!0,v)
w.e=v
C.d.eW(v,new B.but())
w.w=!0},
$S:0}
B.but.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.buv.prototype={
$0(){return this.a.w=!0},
$S:0}
B.buA.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.by(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
v=A.H(new A.au(t,new B.buz(v),w),w.i("u.E"))
u.e=v}},
$S:0}
B.buz.prototype={
$1(d){var w=J.S(d),v=w.h(d,"title"),u=this.a
if(!C.c.p(J.L(v==null?"":v).toLowerCase(),u)){w=w.h(d,"desc")
w=C.c.p(J.L(w==null?"":w).toLowerCase(),u)}else w=!0
return w},
$S:2}
B.buy.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Y.d9,C.t,w,w),C.Z,F.dy],u),C.k,C.f,C.i,0,w)
return A.dD(A.a([A.cE(C.bo,new B.buw(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(F.cL,new B.bux(d),A.c4(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.t(8),C.o),w,w,w,w,w))],u),w,D.aM1,new A.am(v,C.o),t)},
$S:13}
B.buw.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
B.bux.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
B.bul.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.bus.prototype={
$0(){this.a.f.be(0,C.a_)},
$S:0}
B.bur.prototype={
$0(){return this.a.A9(this.b)},
$S:0}
B.bup.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.dq(new B.bum(w,t.b),null,x.z)
A.an(v,!1).eh(u).bG(new B.bun(w),x.a)}else if(d==="delete")t.a.Az(J.e(t.b,"id"))},
$S:7}
B.bum.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.Aa(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bun.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uU()},
$S:22}
B.buo.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l5(A.M(A.a([A.B(W.f1,C.l,w,w),C.Z,R.x9],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l5(A.M(A.a([A.B(S.el,C.t,w,w),C.Z,F.cL],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.O)},
$S:72}
B.buq.prototype={
$0(){return this.a.A9(this.b)},
$S:0}
B.buF.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.buE(w))},
$S:0}
B.buE.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.a_)},
$S:0}
B.buG.prototype={
$0(){var w=this.a,v=A.dq(new B.buC(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new B.buD(w),x.a)},
$S:0}
B.buC.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zg(v,w,null)},
$S:z+3}
B.buD.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uU()},
$S:22}
B.buH.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.T(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.t(8)
v=x.p
v=A.a([new A.a0(P.z2,A.M(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.R(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.U(v,J.cP(d.b,new B.buB(t),x.l))
v.push(C.a4)
return A.Z(v,C.z,C.f,C.i,0,C.n)},
$S:190}
B.buB.prototype={
$1(d){return this.a.aGQ(d)},
$S:117};(function aliases(){var w=B.a_Z.prototype
w.aCv=w.l
w=B.a0_.prototype
w.aCw=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.UC.prototype,"gaHV","MH",0)
w(B.VR.prototype,"gb1I","PW",0)
w(B.WQ.prototype,"gah1","aWR",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d2,[B.b37,B.b38,B.bmA,B.buI,B.buu,B.buv,B.buA,B.buw,B.bux,B.bus,B.bur,B.buq,B.buF,B.buE,B.buG])
v(A.Y,[B.zg,B.Aa,B.wt])
v(A.a9,[B.UC,B.VR,B.a_Z])
v(A.db,[B.baX,B.baY,B.baZ,B.bb_,B.bb0,B.bmB,B.bmC,B.bmD,B.bmE,B.bmF,B.buz,B.buy,B.bup,B.bum,B.bun,B.buo,B.buC,B.buD,B.buH,B.buB])
u(B.a0_,B.a_Z)
u(B.WQ,B.a0_)
v(A.f5,[B.but,B.bul])
w(B.a_Z,A.cl)
w(B.a0_,O.j_)})()
A.dz(b.typeUniverse,JSON.parse('{"zg":{"Y":[],"o":[]},"UC":{"a9":["zg"]},"Aa":{"Y":[],"o":[]},"VR":{"a9":["Aa"]},"wt":{"Y":[],"o":[]},"WQ":{"a9":["wt"]}}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/links/"}
var x=(function rtii(){var w=A.W
return{I:w("ki"),V:w("v<aQ>"),t:w("v<X<h,@>>"),O:w("v<kt<h>>"),p:w("v<o>"),w:w("aT<fj>"),D:w("K<X<h,@>>"),P:w("X<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.ady=new A.ab(58460,"MaterialIcons",!0)
D.aeb=new A.ab(61800,"MaterialIcons",!1)
D.adC=new A.ab(58608,"MaterialIcons",!1)
D.aeS=new A.bu(D.adC,12,C.l,null,null)
D.afv=new A.bu(C.q4,28,C.l,null,null)
D.In=new A.it(null,null,null,"URL / Link",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aNn=new A.a7("Erro ao cadastrar link.",null,null,null,null,null,null,null,null,null,null)
D.aFv=new A.fE(D.aNn,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aNz=new A.a7("Link cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFx=new A.fE(D.aNz,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aPh=new A.a7("Link atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFz=new A.fE(D.aPh,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aP1=new A.a7("Erro ao atualizar link.",null,null,null,null,null,null,null,null,null,null)
D.aFC=new A.fE(D.aP1,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aKq=new A.V(!0,C.l,null,null,null,null,11,C.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLU=new A.a7("Links \xdateis",null,C.b1,null,null,null,null,null,null,null,null)
D.aM1=new A.a7("Deseja realmente excluir este link?",null,null,null,null,null,null,null,null,null,null)
D.aNh=new A.a7("Editar Link",null,null,null,null,null,null,null,null,null,null)
D.aOu=new A.a7("Cadastrar Link",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["QNLDtQt7zh03npeQtS9c/QioPYY="]=a.current})($__dart_deferred_initializers__);