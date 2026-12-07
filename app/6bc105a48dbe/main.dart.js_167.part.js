((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,E,P,G,H,Q,R,S,B={
clj(d){return A.pX("links",new B.b3i(d),null,"links",new B.b3j(d))},
b37(d){return B.cl9(d)},
cl9(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b37=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/links/s",0,null)
t=4
q=new A.ai(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b37)
case 7:p=f
o=new A.ai(Date.now(),0,!1)
o.bh(q)
if(p.b===200){k=p
n=C.O.ak(0,A.b4(A.b3(k.e)).ak(0,k.w))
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
return A.m($async$b37,v)},
b3h(d,e){return B.cli(d,e)},
cli(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b3h=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b3h)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){m=q
o=C.O.ak(0,A.b4(A.b3(m.e)).ak(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dD(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dD(o,"id")){u=o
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
return A.m($async$b3h,v)},
b39(d,e){return B.clb(d,e)},
clb(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i
var $async$b39=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d,0,null)
j=null
t=4
q=new A.ai(Date.now(),0,!1)
m=x.N
m=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)
w=7
return A.c(A.f3(k,C.O.hq(d),m),$async$b39)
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
n=C.O.ak(0,A.b4(A.b3(m.e)).ak(0,m.w))
A.d(n)}catch(h){m=j
A.b4(A.b3(m.e)).ak(0,m.w)
m=j
A.b4(A.b3(m.e)).ak(0,m.w)}u=!1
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
return A.m($async$b39,v)},
b3d(d,e,f){return B.clf(d,e,f)},
clf(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b3d=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d+f,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.ne(l,C.O.hq(d),n),$async$b3d)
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
return A.m($async$b3d,v)},
b3b(d,e){return B.cld(d,e)},
cld(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b3b=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.d+e,0,null)
u=3
r=new A.ai(Date.now(),0,!1)
n=x.N
w=6
return A.c(X.je(l,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b3b)
case 6:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b4(A.b3(n.e)).ak(0,n.w)
n=q
A.b4(A.b3(n.e)).ak(0,n.w)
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
return A.m($async$b3b,v)},
b3i:function b3i(d){this.a=d},
b3j:function b3j(d){this.a=d},
zg:function zg(d,e,f){this.c=d
this.d=e
this.a=f},
UF:function UF(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bba:function bba(d){this.a=d},
bbb:function bbb(){},
bbc:function bbc(d){this.a=d},
bbd:function bbd(d){this.a=d},
bbe:function bbe(){},
Aa:function Aa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VU:function VU(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bmR:function bmR(d,e){this.a=d
this.b=e},
bmS:function bmS(d){this.a=d},
bmT:function bmT(){},
bmU:function bmU(d){this.a=d},
bmV:function bmV(d){this.a=d},
bmW:function bmW(){},
cg3(d,e,f){return new B.wt(e,d,f,null)},
wt:function wt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WT:function WT(d,e,f,g,h,i,j){var _=this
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
buZ:function buZ(d){this.a=d},
buL:function buL(d,e){this.a=d
this.b=e},
buK:function buK(){},
buM:function buM(d){this.a=d},
buR:function buR(d,e){this.a=d
this.b=e},
buQ:function buQ(d){this.a=d},
buP:function buP(){},
buN:function buN(d){this.a=d},
buO:function buO(d){this.a=d},
buC:function buC(){},
buJ:function buJ(d){this.a=d},
buI:function buI(d,e){this.a=d
this.b=e},
buG:function buG(d,e){this.a=d
this.b=e},
buD:function buD(d,e){this.a=d
this.b=e},
buE:function buE(d){this.a=d},
buF:function buF(){},
buH:function buH(d,e){this.a=d
this.b=e},
buW:function buW(d){this.a=d},
buV:function buV(d){this.a=d},
buX:function buX(d,e){this.a=d
this.b=e},
buT:function buT(d){this.a=d},
buU:function buU(d){this.a=d},
buY:function buY(d){this.a=d},
buS:function buS(d){this.a=d},
a01:function a01(){},
a02:function a02(){}},D,T,U,V,W,X,F,Y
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
H=c[214]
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
return new B.UF(new A.aU(null,x.w),new A.ab(C.p,w),new A.ab(C.p,w),new A.ab(C.p,w))}}
B.UF.prototype={
MK(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MK=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a4(t.e)
r=t.f
r=r==null?null:C.c.a4(r)
w=3
return A.c(B.b39(A.C(["title",s,"desc",r,"link",C.c.a4(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$MK)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFx)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFv)}case 1:return A.l(u,v)}})
return A.m($async$MK,v)},
I(d){var w=this,v=null
return A.ck(A.cC(v,v,v,v,v,v,v,v,D.aOu,v),v,new A.a0(C.E,A.ec(v,A.nB(A.a([A.cx(!0,!1,w.w,E.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bba(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bbb()),C.R,A.cx(!0,!1,w.x,E.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bbc(w),v,v,v,v,!1,v,v,C.N,C.a5,v,v),C.R,A.cx(!0,!1,w.y,D.Io,!0,v,!1,v,v,v,v,C.or,v,1,v,!1,new B.bbd(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bbe()),C.bu,A.dV(G.f3,H.mr,w.gaI4(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eZ,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.Aa.prototype={
a1(){var w=$.ag()
return new B.VU(new A.aU(null,x.w),new A.ab(C.p,w),new A.ab(C.p,w),new A.ab(C.p,w))}}
B.VU.prototype={
am(){this.aH()
this.Nc()},
l(){var w=this,v=w.w,u=v.A$=$.ag()
v.E$=0
v=w.x
v.A$=u
v.E$=0
v=w.y
v.A$=u
v.E$=0
w.ao()},
Nc(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Nc=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b3h(o.c,o.e),$async$Nc)
case 7:q=e
r.t(new B.bmR(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c2(null,null,null,null,null,C.x,null,A.p("Erro ao carregar link: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ap,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).aB(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Nc,v)},
PZ(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$PZ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a4(t.e)
r=t.f
r=r==null?null:C.c.a4(r)
q=A.C(["title",s,"desc",r,"link",C.c.a4(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b3d(q,r.c,r.e),$async$PZ)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFz)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFC)}case 1:return A.l(u,v)}})
return A.m($async$PZ,v)},
I(d){var w=this,v=null,u=A.cC(v,v,v,v,v,v,v,v,D.aNh,v)
return A.ck(u,v,w.z?C.bd:new A.a0(C.E,A.ec(v,A.nB(A.a([A.cx(!0,!1,w.w,E.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bmS(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bmT()),C.R,A.cx(!0,!1,w.x,E.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bmU(w),v,v,v,v,!1,v,v,C.N,C.a5,v,v),C.R,A.cx(!0,!1,w.y,D.Io,!0,v,!1,v,v,v,v,C.or,v,1,v,!1,new B.bmV(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bmW()),C.bu,A.dV(G.f3,H.mr,w.gb1T(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eZ,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.wt.prototype={
a1(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.WT(u,v,new A.ab(C.p,$.ag()),w,w,w,w)}}
B.WT.prototype={
am(){var w,v=this
v.aH()
v.uU()
v.lD(A.cR(["links"],x.N),new B.buZ(v))
w=A.bl(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bY()
v.r=w
v.f.ag(0,v.gah5())},
l(){var w=this.f
w.O(0,this.gah5())
w.A$=$.ag()
w.E$=0
this.aCB()},
aX1(){if(this.c==null)return
this.aek()},
uU(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uU=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.clj(r.a.c),$async$uU)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.buL(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
if(r.c!=null)r.OW("Erro ao carregar links: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.buM(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uU,v)},
OW(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?C.aw:C.b2,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.x,u,w,u,C.ap,u,u,u,u,u,u,u,new A.am(A.t(8),C.o),u,u))},
aX0(d){return this.OW(d,!1)},
aek(){this.t(new B.buR(this,this.f.a.a.toLowerCase()))},
a0L(){var w=this.a.d
return w==="ADM"||w==="L4_MNG"||w==="L5_GER"},
A9(d){return this.aEF(d)},
aEF(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$A9=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.agL(d)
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
return A.c(T.jB(s,U.e8),$async$A9)
case 9:w=4
break
case 5:if(t.c==null){w=1
break}t.OW("N\xe3o foi poss\xedvel abrir o link",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$A9,v)},
Az(d){return this.aLR(d)},
aLR(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Az=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.du(null,null,!0,null,new B.buP(),o,null,!0,x.y),$async$Az)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b3b(r.a.c,d),$async$Az)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uU(),$async$Az)
case 11:r.aX0("Link exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
if(r.c==null){w=1
break}r.OW("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Az,v)},
aWZ(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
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
C.d.eW(m,new B.buC())
o.m(0,q,m)}return o},
aX_(){var w,v,u,t,s,r,q,p=null,o=this.c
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
return A.io(p,A.h8(p,C.aX,!1,p,!0,C.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,C.a8,p,M.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar links...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(V.d8,r,p,p),p,p,new B.buJ(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.N,p,C.a5,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.Q,p,p,C.E,p)},
aGY(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.c
g.toString
t=A.w(g)
g=J.R(d)
s=g.h(d,"title")
if(s==null)s="Sem t\xedtulo"
r=g.h(d,"desc")
if(r==null)r=""
q=g.h(d,"link")
w=q==null?"":q
v=null
try{u=A.aK(w,0,h)
v=C.c.jz(J.c8u(u),"www.","")}catch(p){}g=A.t(16)
o=A.t(16)
n=C.e.R(25.5)
m=A.A(h,D.afv,C.j,h,h,new A.G(A.T(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255),h,h,A.t(12),h,h,C.m),h,50,h,h,h,h,50)
l=t.ok
k=l.w
j=x.p
k=A.a([A.p(s,h,h,h,h,h,k==null?h:k.mM(C.am),h,h,h)],j)
if(J.ep(r)){l=l.z
C.d.U(k,A.a([C.bv,A.p(r,h,2,C.av,h,h,l==null?h:l.aN(t.cy),h,h,h)],j))}if(v!=null){n=A.T(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
l=A.t(12)
C.d.U(k,A.a([C.a4,A.A(h,A.M(A.a([D.aeS,C.aL,A.p(v,h,h,h,h,h,D.aKq,h,h,h)],j),C.k,C.f,C.T,0,h),C.j,h,h,new A.G(n,h,h,l,h,h,C.m),h,h,h,C.cb,h,h,h)],j))}n=A.a([m,C.bI,A.ae(A.Y(k,C.z,C.f,C.i,0,C.n),1)],j)
if(i.a0L())n.push(A.wY(h,Q.Ap,h,new B.buF(),new B.buG(i,d),new A.am(A.t(12),C.o),h,x.N))
else n.push(A.bh(h,h,h,A.B(D.ady,C.l,h,h),h,h,new B.buH(i,w),h,h,h,"Abrir link"))
return A.A(h,A.cL(!1,C.Q,!0,g,A.cO(!1,o,!0,A.A(h,A.M(n,C.z,C.f,C.i,0,h),C.j,h,h,h,h,h,h,C.E,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.buI(i,w),h,h,h,h,h,h,h),C.j,t.at,2,h,h,h,h,h,C.aR),C.j,h,h,h,h,h,C.W,h,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.ck(k,j.fx,C.bd,k,k,k)
w=j.ax.a===C.u
v=w?C.aE:C.h
u=l.x?C.cG:C.be
t=x.p
u=A.a([A.bh(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.buW(l),k,k,k,k)],t)
if(l.a0L())u.push(A.bh(k,k,k,A.B(L.q2,w?C.h:C.l,k,k),k,k,new B.buX(l,d),k,k,k,"Adicionar link"))
w=A.cC(u,v,k,k,0,k,k,k,D.aLU,k)
v=A.a([],t)
if(l.x)v.push(l.aX_())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?N.f1:D.aeb
p=s.cy
q=A.B(q,A.T(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum link encontrado":"Nenhum link dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.R,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a4],t)
if(u&&l.a0L()){u=n.z
t.push(A.p("Comece adicionando seu primeiro link",k,k,k,k,k,u==null?k:u.aN(A.T(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.by(A.Y(t,C.k,C.aB,C.i,0,C.n),k,k)}else{u=l.aWZ(u)
t=A.x(u).i("cE<1,2>")
t=A.ft(new A.cE(u,t),new B.buY(l),t.i("u.E"),x.I)
u=A.H(t,A.x(t).i("u.E"))
u=A.nB(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.ck(w,j.fx,A.Y(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a01.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
B.a02.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCA()}}
var z=a.updateTypes(["ah<~>()","~()","Aa(Q)","zg(Q)"])
B.b3i.prototype={
$0(){return B.b37(this.a)},
$S:17}
B.b3j.prototype={
$0(){return I.rq("/links/s",this.a)},
$S:17}
B.bba.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bbb.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bbc.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bbd.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bbe.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bmR.prototype={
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
B.bmS.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bmT.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bmU.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bmV.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bmW.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.buZ.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uU(),$async$$0)
case 3:if(s.c==null){w=1
break}s.aek()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.buL.prototype={
$0(){var w=this.a,v=x.P,u=A.bz(this.b,!0,v)
w.d=u
v=A.bz(u,!0,v)
w.e=v
C.d.eW(v,new B.buK())
w.w=!0},
$S:0}
B.buK.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.buM.prototype={
$0(){return this.a.w=!0},
$S:0}
B.buR.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bz(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
v=A.H(new A.au(t,new B.buQ(v),w),w.i("u.E"))
u.e=v}},
$S:0}
B.buQ.prototype={
$1(d){var w=J.R(d),v=w.h(d,"title"),u=this.a
if(!C.c.p(J.L(v==null?"":v).toLowerCase(),u)){w=w.h(d,"desc")
w=C.c.p(J.L(w==null?"":w).toLowerCase(),u)}else w=!0
return w},
$S:2}
B.buP.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Y.d9,C.t,w,w),C.Z,F.dy],u),C.k,C.f,C.i,0,w)
return A.dE(A.a([A.cF(C.bo,new B.buN(d),A.dJ(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(F.cL,new B.buO(d),A.c4(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.t(8),C.o),w,w,w,w,w))],u),w,D.aM1,new A.am(v,C.o),t)},
$S:13}
B.buN.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
B.buO.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
B.buC.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.buJ.prototype={
$0(){this.a.f.be(0,C.a_)},
$S:0}
B.buI.prototype={
$0(){return this.a.A9(this.b)},
$S:0}
B.buG.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.dr(new B.buD(w,t.b),null,x.z)
A.an(v,!1).eh(u).bG(new B.buE(w),x.a)}else if(d==="delete")t.a.Az(J.e(t.b,"id"))},
$S:7}
B.buD.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.Aa(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.buE.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uU()},
$S:23}
B.buF.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l5(A.M(A.a([A.B(W.f2,C.l,w,w),C.Z,R.x9],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l5(A.M(A.a([A.B(S.em,C.t,w,w),C.Z,F.cL],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.O)},
$S:71}
B.buH.prototype={
$0(){return this.a.A9(this.b)},
$S:0}
B.buW.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.buV(w))},
$S:0}
B.buV.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.a_)},
$S:0}
B.buX.prototype={
$0(){var w=this.a,v=A.dr(new B.buT(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new B.buU(w),x.a)},
$S:0}
B.buT.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zg(v,w,null)},
$S:z+3}
B.buU.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uU()},
$S:23}
B.buY.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.T(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.t(8)
v=x.p
v=A.a([new A.a0(P.z2,A.M(A.a([A.A(u,A.by(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.S,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.U(v,J.cP(d.b,new B.buS(t),x.l))
v.push(C.a4)
return A.Y(v,C.z,C.f,C.i,0,C.n)},
$S:191}
B.buS.prototype={
$1(d){return this.a.aGY(d)},
$S:111};(function aliases(){var w=B.a01.prototype
w.aCA=w.l
w=B.a02.prototype
w.aCB=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.UF.prototype,"gaI4","MK",0)
w(B.VU.prototype,"gb1T","PZ",0)
w(B.WT.prototype,"gah5","aX1",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d3,[B.b3i,B.b3j,B.bmR,B.buZ,B.buL,B.buM,B.buR,B.buN,B.buO,B.buJ,B.buI,B.buH,B.buW,B.buV,B.buX])
v(A.Z,[B.zg,B.Aa,B.wt])
v(A.a9,[B.UF,B.VU,B.a01])
v(A.db,[B.bba,B.bbb,B.bbc,B.bbd,B.bbe,B.bmS,B.bmT,B.bmU,B.bmV,B.bmW,B.buQ,B.buP,B.buG,B.buD,B.buE,B.buF,B.buT,B.buU,B.buY,B.buS])
u(B.a02,B.a01)
u(B.WT,B.a02)
v(A.f6,[B.buK,B.buC])
w(B.a01,A.cm)
w(B.a02,O.j0)})()
A.dA(b.typeUniverse,JSON.parse('{"zg":{"Z":[],"o":[]},"UF":{"a9":["zg"]},"Aa":{"Z":[],"o":[]},"VU":{"a9":["Aa"]},"wt":{"Z":[],"o":[]},"WT":{"a9":["wt"]}}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/links/"}
var x=(function rtii(){var w=A.X
return{I:w("ki"),V:w("v<aQ>"),t:w("v<V<h,@>>"),O:w("v<kt<h>>"),p:w("v<o>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),P:w("V<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.ady=new A.ac(58460,"MaterialIcons",!0)
D.aeb=new A.ac(61800,"MaterialIcons",!1)
D.adC=new A.ac(58608,"MaterialIcons",!1)
D.aeS=new A.bv(D.adC,12,C.l,null,null)
D.afv=new A.bv(C.q5,28,C.l,null,null)
D.Io=new A.it(null,null,null,"URL / Link",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aNn=new A.a7("Erro ao cadastrar link.",null,null,null,null,null,null,null,null,null,null)
D.aFv=new A.fE(D.aNn,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aNz=new A.a7("Link cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFx=new A.fE(D.aNz,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aPh=new A.a7("Link atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFz=new A.fE(D.aPh,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aP1=new A.a7("Erro ao atualizar link.",null,null,null,null,null,null,null,null,null,null)
D.aFC=new A.fE(D.aP1,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aKq=new A.W(!0,C.l,null,null,null,null,11,C.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLU=new A.a7("Links \xdateis",null,C.b1,null,null,null,null,null,null,null,null)
D.aM1=new A.a7("Deseja realmente excluir este link?",null,null,null,null,null,null,null,null,null,null)
D.aNh=new A.a7("Editar Link",null,null,null,null,null,null,null,null,null,null)
D.aOu=new A.a7("Cadastrar Link",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["SYIKn+dvQGElfvEh6K143Q3ir8M="]=a.current})($__dart_deferred_initializers__);