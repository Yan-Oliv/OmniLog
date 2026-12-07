((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,N,F,O,P,Q,R,S,T,C={
cbw(d){return A.kk("mensagens",new C.aDe(d),null,new C.aDf(d),!0)},
aCG(d){return C.cb1(d)},
cb1(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCG=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/mensagens/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dC(f,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCG)
case 7:q=a2
p=new A.ai(Date.now(),0,!1)
p.bh(r)
j=q
o=E.jg(A.b5(A.b4(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&E.Ek(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.by(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.J(a0)
j=A.at("Erro ao converter dados de mensagens: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar mensagens: "+A.b5(A.b4(j.e)).al(0,j.w)}l=g
j=A.at(l)
throw A.i(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.J(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCG,v)},
aCW(d,e){return C.cbf(d,e)},
cbf(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCW=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.N.hq(d),n),$async$aCW)
case 7:k=g
q=new A.ai(Date.now(),0,!1)
q.bh(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar mensagem: "+k.gnL(0))
throw A.i(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.J(j)
A.d(p)
if(k!=null){n=k
o=E.jg(A.b5(A.b4(n.e)).al(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCW,v)},
aD0(d,e){return C.cbk(d,e)},
cbk(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aD0=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.a+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Z.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aD0)
case 6:r=g
q=new A.ai(Date.now(),0,!1)
q.bh(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b5(A.b4(o.e)).al(0,o.w)
o=A.at("Erro "+r.b+": "+J.dU(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.J(l)
o=A.at("Erro ao deletar mensagem: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aD0,v)},
aDe:function aDe(d){this.a=d},
aDf:function aDf(d){this.a=d},
zi:function zi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UE:function UE(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=null
_.f=""
_.r=e
_.w=f
_.x=g
_.y=h
_.cM$=i
_.a9$=j
_.c=_.a=null},
bb7:function bb7(d,e){this.a=d
this.b=e},
bb8:function bb8(d){this.a=d},
bb9:function bb9(){},
bb2:function bb2(){},
bb3:function bb3(d){this.a=d},
bb1:function bb1(d,e){this.a=d
this.b=e},
bb4:function bb4(){},
bb5:function bb5(d,e){this.a=d
this.b=e},
bb6:function bb6(){},
bba:function bba(d){this.a=d},
bbb:function bbb(){},
a_5:function a_5(){},
cgl(d,e,f,g){return new C.wG(e,d,f,g,null)},
wG:function wG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
X_:function X_(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=!0
_.fq$=h
_.fs$=i
_.cM$=j
_.a9$=k
_.c=_.a=null},
bwq:function bwq(d){this.a=d},
bwj:function bwj(d){this.a=d},
bwk:function bwk(d){this.a=d},
bwp:function bwp(d){this.a=d},
bwl:function bwl(d,e){this.a=d
this.b=e},
bwi:function bwi(d,e){this.a=d
this.b=e},
bwo:function bwo(){},
bwm:function bwm(d){this.a=d},
bwn:function bwn(d){this.a=d},
bwd:function bwd(){},
bwh:function bwh(d){this.a=d},
bwe:function bwe(){},
bwg:function bwg(d,e){this.a=d
this.b=e},
bwf:function bwf(d,e){this.a=d
this.b=e},
bww:function bww(d,e){this.a=d
this.b=e},
bwu:function bwu(d){this.a=d},
bwv:function bwv(d){this.a=d},
bwx:function bwx(d,e){this.a=d
this.b=e},
bws:function bws(d){this.a=d},
bwt:function bwt(d,e){this.a=d
this.b=e},
bwr:function bwr(d){this.a=d},
a07:function a07(){},
a08:function a08(){}},D,U,V,W,X,Y,Z,G,A_,A0,H,E
J=c[1]
A=c[0]
B=c[2]
I=c[74]
K=c[73]
L=c[151]
M=c[61]
N=c[90]
F=c[54]
O=c[78]
P=c[180]
Q=c[55]
R=c[124]
S=c[165]
T=c[75]
C=a.updateHolder(c[20],C)
D=c[179]
U=c[154]
V=c[76]
W=c[95]
X=c[98]
Y=c[114]
Z=c[79]
G=c[122]
A_=c[83]
A0=c[181]
H=c[64]
E=c[70]
C.zi.prototype={
a1(){var w=null,v=A.a([],x.t),u=A.hA(0,w,w),t=$.ag()
return new C.UE(v,new A.aT(w,x.w),u,new A.ad(B.q,t),new A.ad(B.q,t),w,w)}}
C.UE.prototype={
am(){this.aH()
this.ML()},
l(){var w,v,u=this
u.w.l()
w=u.x
v=$.ag()
w.B$=v
w.E$=0
w=u.y
w.B$=v
w.E$=0
u.aBA()},
ML(){var w=0,v=A.n(x.H),u=this,t
var $async$ML=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(H.ol(u.a.c),$async$ML)
case 2:u.t(new t.bb7(u,e))
return A.l(null,v)}})
return A.m($async$ML,v)},
abB(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aI9(d){return this.abB(d,!1)},
Hm(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o
var $async$Hm=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.r.gY().es()){w=1
break}w=6
return A.c(C.aCW(A.C(["cliente_id",t.e,"title",t.f,"texto",B.c.a7(t.y.a.a),"user_id",t.a.d],x.N,x.X),t.a.c),$async$Hm)
case 6:w=e?3:5
break
case 3:if(t.c==null){w=1
break}s=A.d(J.e(B.d.iw(t.d,new C.bb8(t),new C.bb9()),"nome"))
r=t.f
q=t.a
p=q.e
o=q.d
w=7
return A.c(A.dx(q.c,"mensagens","Nova mensagem cadastrada: "+s+" - "+r+" por "+p,"mensagem",o,p,"",null,null,null),$async$Hm)
case 7:t.aI9("Mensagem cadastrada com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=4
break
case 5:if(t.c==null){w=1
break}t.abB("Erro ao cadastrar mensagem",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$Hm,v)},
aI7(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=o.e
r=A.bv(n,B.a7,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.B(B.c3,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.R(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
q=o.d
p=A.a8(q).i("a3<1,bP<z>>")
q=A.H(new A.a3(q,new C.bb2(),p),p.i("ar.E"))
p=v?B.A:B.h
return A.A(n,A.dE(r,p,n,n,s,!0,q,n,new C.bb3(o),n,n,new C.bb4(),n,x.S),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.aI,n,n,n,n)},
aI8(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=A.a([e],x.E)
r=A.R(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.B(f,w.cy,o,20)
p=A.p("*",o,o,o,o,o,A.R(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
q=A.bv(o,B.a7,o,B.b6,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,q,o,o,o,o,o,o,new A.a0(B.V,p,o),o,o,o,o,o)
return A.A(o,A.cH(!0,!1,d,q,!0,o,!1,o,o,s,o,o,o,1,o,!1,new C.bb5(this,d),o,o,o,o,!1,o,r,B.Q,B.a8,o,new C.bb6()),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.aI,o,o,o,o)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d),i=j.ax.a===B.u,h=i?B.aE:B.h,g=A.bj(k,k,k,A.B(B.d7,i?B.h:B.l,k,k),k,k,new C.bba(d),k,k,k,k),f=l.gb1K(),e=x.p
g=A.cB(A.a([A.A(k,A.bj(k,k,k,A.B(B.no,i?B.h:B.l,k,k),k,k,f,k,k,k,"Salvar mensagem"),B.j,k,k,k,k,k,X.cU,k,k,k,k)],e),h,k,k,0,k,k,g,D.aOT,k)
if(l.d.length===0)h=B.bd
else{h=l.w
w=A.a([B.l,B.l.ac(0.7)],x.O)
v=A.t(16)
w=A.A(k,A.M(A.a([A.A(k,D.afk,B.j,k,k,new A.G(B.h.ac(0.2),k,k,A.t(8),k,k,B.m),k,k,k,B.aJ,k,k,k),B.bI,A.ae(A.Z(A.a([D.aLF,B.bv,A.p("Crie uma mensagem para compartilhar com os contatos",k,k,k,k,k,A.R(k,k,B.h.ac(0.9),k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],e),B.z,B.f,B.i,0,B.n),1)],e),B.k,B.f,B.i,0,k),B.j,k,k,new A.G(k,k,k,v,k,new A.ia(B.dk,B.eT,B.cm,w,k,k),B.m),k,k,B.aI,B.E,k,k,k)
v=i?B.al:B.h
u=A.t(16)
t=A.a([new A.aQ(0,B.Y,j.go.ac(0.05),B.aK,10)],x.V)
s=l.aI7()
r=l.aI8(l.x,new T.cm(),S.Ak,"T\xedtulo",!0)
q=i?B.A:B.X
p=A.t(12)
o=A.aO(i?B.I:B.O,B.p,1)
n=A.R(k,k,i?B.h:k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
m=j.cy
h=A.ky(A.cS(A.eb(k,A.Z(A.a([w,A.A(k,A.Z(A.a([s,r,A.A(k,A.cH(!0,!1,l.y,A.bv(k,B.a7,k,B.b6,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.R(k,k,m.ac(0.5),k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),"Digite o conte\xfado da mensagem...",k,k,k,k,k,k,k,k,"Mensagem",!0,!0,!1,k,new A.a0(B.V,A.B(D.ae1,m,k,20),k),k,k,k,k,k,k,new A.a0(B.V,A.p("*",k,k,k,k,k,A.R(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k),k,k,k,k,k),!0,k,!1,k,k,k,k,k,k,12,6,!1,k,k,k,k,k,!1,k,n,B.Q,B.a8,k,new C.bbb()),B.j,k,k,new A.G(q,k,o,p,k,k,B.m),k,k,B.aI,k,k,k,k)],e),B.k,B.f,B.i,0,B.n),B.j,k,k,new A.G(v,k,k,u,t,k,B.m),k,k,k,B.E,k,k,k),B.bu,A.A(k,A.dV(A_.qf,D.aMH,f,A.c4(k,k,B.F,k,k,k,0,k,k,B.h,k,k,k,k,new A.am(A.t(12),B.o),k,k,k,k,k)),B.j,k,k,k,k,56,B.aI,k,k,k,1/0)],e),B.k,B.f,B.i,0,B.n),l.r),h,B.K,B.E,k,k,B.ag),h,k)}return A.cj(g,j.fx,h,k,k,k)}}
C.a_5.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.wG.prototype={
a1(){var w=null,v=x.t,u=A.a([],v),t=A.a([],v)
v=A.a([],v)
return new C.X_(u,t,v,new A.ad(B.q,$.ag()),w,w,w,w)}}
C.X_.prototype={
am(){var w=this
w.aH()
w.N3()
w.lD(A.cR(["mensagens"],x.N),w.gaIU())
w.w.ae(0,w.gahT())},
l(){var w=this,v=w.w
v.O(0,w.gahT())
v.B$=$.ag()
v.E$=0
v=w.r
if(v!=null)v.l()
w.aCF()},
aYO(){if(this.c==null)return
this.t(new C.bwq(this))},
N3(){var w=0,v=A.n(x.H),u,t=this
var $async$N3=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.bwj(t))
w=3
return A.c(A.i6(A.a([t.xi(),t.P7()],x.M),!1,x.H),$async$N3)
case 3:if(t.c==null){w=1
break}t.t(new C.bwk(t))
case 1:return A.l(u,v)}})
return A.m($async$N3,v)},
aeh(){var w,v=this,u=B.c.a7(v.w.a.a.toLowerCase()),t=v.d
if(u.length===0)v.f=A.by(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
t=A.H(new A.au(t,new C.bwp(u),w),w.i("u.E"))
v.f=t}},
xi(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$xi=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cbw(r.a.c),$async$xi)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.bwl(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
r.P9("Erro ao carregar mensagens: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xi,v)},
P7(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$P7=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(H.ol(r.a.c),$async$P7)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.bwi(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
r.P9("Erro ao carregar clientes: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$P7,v)},
P9(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.p(d,u,u,u,u,u,u,u,u,u)
v=e?B.n1:B.l
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.ap,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
P8(d){return this.P9(d,!1)},
v0(d){return this.aJP(d)},
aJP(d){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$v0=A.j(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=J.S(d)
n=o.h(d,"texto")
m=o.h(d,"imagem")
w=m!=null&&B.c.cz(J.L(m),"data:image")?2:4
break
case 2:w=5
return A.c(A.kh(new A.jj(m)),$async$v0)
case 5:s.P8("Imagem copiada para \xe1rea de transfer\xeancia")
w=3
break
case 4:w=n!=null&&J.L(n).length!==0?6:7
break
case 6:r=A.aK("https://wa.me/?text="+A.iI(4,n,B.aZ,!1),0,null)
u=9
w=12
return A.c(K.kL(r),$async$v0)
case 12:q=f
w=q?13:15
break
case 13:w=16
return A.c(V.jB(r,W.e7),$async$v0)
case 16:w=14
break
case 15:w=17
return A.c(A.kh(new A.jj(n)),$async$v0)
case 17:s.P8("Texto copiado para \xe1rea de transfer\xeancia")
case 14:u=1
w=11
break
case 9:u=8
l=t.pop()
w=18
return A.c(A.kh(new A.jj(n)),$async$v0)
case 18:s.P8("Texto copiado para \xe1rea de transfer\xeancia")
w=11
break
case 8:w=1
break
case 11:case 7:case 3:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$v0,v)},
AA(d){return this.aLJ(d)},
aLJ(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$AA=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dt(null,null,!0,null,new C.bwo(),o,null,!0,x.y),$async$AA)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(C.aD0(r.a.c,d),$async$AA)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.xi(),$async$AA)
case 11:r.P8("Mensagem exclu\xedda com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
r.P9("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$AA,v)},
aF6(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.P)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.L(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aD(0,q))l.m(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bU<1>")
p=A.H(new A.bU(l,w),w.i("u.E"))
B.d.iG(p)
o=A.D(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.P)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
B.d.eW(m,new C.bwd())
o.m(0,q,m)}return o},
aXq(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aK,10)],x.V)
u=this.w
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,p)
return A.A(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,B.a7,p,N.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar mensagens...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(Y.d8,r,p,p),p,p,new C.bwh(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a8,p,p,p,p),B.j,p,p,new A.G(w.at,p,p,o,v,p,B.m),p,p,B.E,p,p,p,p)},
aGd(){var w,v,u,t,s,r=this,q=null
if(r.e.length===0||r.r==null)return B.b9
w=r.c
w.toString
w=A.w(w)
v=r.r
v.toString
u=r.c
u.toString
u=A.w(u)
t=r.e
s=A.a8(t).i("a3<1,hS>")
t=A.H(new A.a3(t,new C.bwe(),s),s.i("ar.E"))
return A.A(q,F.afW(v,new A.G(q,q,new A.eV(B.o,B.o,new A.aS(B.l,3,B.p,-1),B.o),q,q,q,B.m),B.l,!0,B.l,B.os,q,t,u.cy,q),B.j,w.fx,q,q,q,q,q,q,q,q,q)},
ahn(){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r)
r=w.cy
v=A.B(D.add,A.T(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255),s,80)
u=w.ok
t=u.r
t=A.p("Nenhuma mensagem encontrada",s,s,s,s,s,t==null?s:t.aN(r),s,s,s)
u=u.z
return A.bx(A.Z(A.a([v,B.S,t,B.a4,A.p("Comece adicionando uma nova mensagem",s,s,s,s,s,u==null?s:u.aN(A.T(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)),s,s,s)],x.p),B.k,B.aB,B.i,0,B.n),s,s)},
aGV(d){var w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
w=A.w(o)
o=A.t(12)
v=A.t(12)
u=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
t=A.t(10)
t=A.A(p,A.B(D.HO,B.l,p,20),B.j,p,p,new A.G(u,p,p,t,p,p,B.m),p,40,p,p,p,p,40)
u=J.e(d,"title")
if(u==null)u="Sem t\xedtulo"
s=w.ok
r=s.w
u=A.p(u,p,p,p,p,p,r==null?p:r.mL(B.am),p,p,p)
s=s.Q
if(s==null)s=p
else{r=w.cy
r=s.aN(A.T(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255))
s=r}r=x.p
r=A.a([t,B.M,A.ae(A.Z(A.a([u,B.bv,A.p("Toque para compartilhar",p,p,p,p,p,s,p,p,p)],r),B.z,B.f,B.i,0,B.n),1)],r)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),q.a.d))r.push(A.bj(p,p,p,D.afj,p,p,new C.bwf(q,d),p,p,p,p))
return A.A(p,A.cL(!1,B.P,!0,o,A.cO(!1,v,!0,A.A(p,A.M(r,B.k,B.f,B.i,0,p),B.j,p,p,p,p,p,p,B.E,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.bwg(q,d),p,p,p,p,p,p,p),B.j,w.at,0,p,p,p,p,p,B.aQ),B.j,p,p,p,p,p,B.d6,p,p,p,p)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax.a===B.u,o=p?B.aE:B.h,n=q.ok.r
if(n==null)n=r
else n=n.b9K(p?B.h:B.l,20,B.R)
n=A.p("Mensagens",r,r,r,r,r,n,r,r,r)
p=p?B.h:B.l
w=x.p
v=A.a([],w)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),s.a.d))v.push(A.bj(r,r,r,A.B(L.q1,B.l,r,r),r,r,new C.bww(s,d),r,r,r,r))
p=A.cB(v,o,r,r,0,r,new A.ez(r,r,r,r,r,p,r,r,r),r,n,r)
if(s.x)o=B.bd
else{o=s.aXq()
n=s.aGd()
v=s.e
if(v.length===0||s.f.length===0)v=s.ahn()
else{u=s.r
if(u!=null){t=A.a8(v).i("a3<1,o>")
v=A.H(new A.a3(v,new C.bwx(s,q),t),t.i("ar.E"))
v=Q.afY(v,u)}else v=s.ahn()}w=A.Z(A.a([o,n,A.ae(v,1)],w),B.k,B.f,B.i,0,B.n)
o=w}return A.cj(p,q.fx,o,r,r,r)}}
C.a07.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a08.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCE()}}
var z=a.updateTypes(["ah<~>()","~()","hS(X<h,@>)","zi(Q)"])
C.aDe.prototype={
$0(){return C.aCG(this.a)},
$S:17}
C.aDf.prototype={
$0(){return I.rq("/mensagens/s",this.a)},
$S:17}
C.bb7.prototype={
$0(){this.a.d=A.by(this.b,!0,x.P)},
$S:0}
C.bb8.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.e)},
$S:2}
C.bb9.prototype={
$0(){return A.C(["nome","Cliente"],x.N,x.z)},
$S:18}
C.bb2.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
v=v.h(d,"nome")
return A.cw(A.p(v==null?"":v,w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:42}
C.bb3.prototype={
$1(d){var w=this.a
return w.t(new C.bb1(w,d))},
$S:41}
C.bb1.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bb4.prototype={
$1(d){return d==null?"Selecione um cliente":null},
$S:87}
C.bb5.prototype={
$1(d){var w=this.a
if(this.b===w.x)w.f=d.toUpperCase()},
$S:7}
C.bb6.prototype={
$1(d){if(d==null||B.c.a7(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bba.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bbb.prototype={
$1(d){if(d==null||B.c.a7(d).length===0)return"Escreva a mensagem"
return null},
$S:3}
C.bwq.prototype={
$0(){this.a.aeh()},
$S:0}
C.bwj.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bwk.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bwp.prototype={
$1(d){var w=J.e(d,"title")
return B.c.p(J.L(w==null?"":w).toLowerCase(),this.a)},
$S:2}
C.bwl.prototype={
$0(){var w=this.a
w.d=A.by(this.b,!0,x.P)
w.aeh()},
$S:0}
C.bwi.prototype={
$0(){var w=this.a,v=A.by(this.b,!0,x.P)
w.e=v
v=v.length
if(v!==0)w.r=M.SJ(null,0,v,w)
else w.r=null},
$S:0}
C.bwo.prototype={
$1(d){var w=null,v=A.t(16)
return A.dD(A.a([A.cE(B.bo,new C.bwm(d),w),A.dQ(G.cL,new C.bwn(d),A.c4(w,w,B.n1,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],x.p),w,D.aN0,new A.am(v,B.o),G.dy)},
$S:13}
C.bwm.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bwn.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bwd.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return B.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
C.bwh.prototype={
$0(){this.a.w.be(0,B.a_)},
$S:0}
C.bwe.prototype={
$1(d){var w=null,v=J.e(d,"nome")
return F.afV(A.p(v==null?"Cliente":v,w,1,B.av,w,w,w,w,w,w))},
$S:z+2}
C.bwg.prototype={
$0(){return this.a.v0(this.b)},
$S:0}
C.bwf.prototype={
$0(){return this.a.AA(J.e(this.b,"id"))},
$S:0}
C.bww.prototype={
$0(){var w=this.a,v=A.dq(new C.bwu(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.bwv(w),x.a)},
$S:0}
C.bwu.prototype={
$1(d){var w=this.a,v=w.a
return new C.zi(v.c,A.cI(v.e,null,null),w.a.f,null)},
$S:z+3}
C.bwv.prototype={
$1(d){var w=this.a
if(w.c!=null)w.xi()},
$S:22}
C.bwx.prototype={
$1(d){var w=null,v=J.e(d,"id"),u=this.a,t=u.f,s=A.a8(t).i("au<1>"),r=A.H(new A.au(t,new C.bws(v),s),s.i("u.E"))
if(r.length===0){u=this.b
t=u.cy
s=A.B(R.q3,A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),w,60)
u=u.ok.y
return A.bx(A.Z(A.a([s,B.S,A.p("Nenhuma mensagem para este cliente",w,w,w,w,w,u==null?w:u.aN(t),w,w,w)],x.p),B.k,B.aB,B.i,0,B.n),w,w)}t=u.aF6(r)
s=A.x(t).i("cD<1,2>")
s=A.ft(new A.cD(t,s),new C.bwt(u,this.b),s.i("u.E"),x.I)
u=A.H(s,A.x(s).i("u.E"))
return A.nB(u,B.E,w,!1)},
$S:117}
C.bws.prototype={
$1(d){return J.f(J.e(d,"cliente_id"),this.a)},
$S:2}
C.bwt.prototype={
$1(d){var w=null,v=this.b.ok.w
v=v==null?w:v.mL(B.R)
v=A.a([new A.a0(P.z2,A.p(d.a,w,w,w,w,w,v,w,w,w),w)],x.p)
B.d.U(v,J.cP(d.b,new C.bwr(this.a),x.l))
v.push(B.a4)
return A.Z(v,B.z,B.f,B.i,0,B.n)},
$S:190}
C.bwr.prototype={
$1(d){return this.a.aGV(d)},
$S:117};(function aliases(){var w=C.a_5.prototype
w.aBA=w.l
w=C.a07.prototype
w.aCE=w.l
w=C.a08.prototype
w.aCF=w.l})();(function installTearOffs(){var w=a._instance_0u
w(C.UE.prototype,"gb1K","Hm",0)
var v
w(v=C.X_.prototype,"gahT","aYO",1)
w(v,"gaIU","xi",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d2,[C.aDe,C.aDf,C.bb7,C.bb9,C.bb1,C.bba,C.bwq,C.bwj,C.bwk,C.bwl,C.bwi,C.bwm,C.bwn,C.bwh,C.bwg,C.bwf,C.bww])
v(A.Y,[C.zi,C.wG])
v(A.a9,[C.a_5,C.a07])
u(C.UE,C.a_5)
v(A.db,[C.bb8,C.bb2,C.bb3,C.bb4,C.bb5,C.bb6,C.bbb,C.bwp,C.bwo,C.bwe,C.bwu,C.bwv,C.bwx,C.bws,C.bwt,C.bwr])
u(C.a08,C.a07)
u(C.X_,C.a08)
u(C.bwd,A.f5)
w(C.a_5,A.cl)
w(C.a07,A.cl)
w(C.a08,O.j_)})()
A.dz(b.typeUniverse,JSON.parse('{"zi":{"Y":[],"o":[]},"UE":{"a9":["zi"]},"wG":{"Y":[],"o":[]},"X_":{"a9":["wG"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/mensagens/"}
var x=(function rtii(){var w=A.W
return{I:w("ki"),V:w("v<aQ>"),O:w("v<O>"),M:w("v<ah<~>>"),t:w("v<X<h,@>>"),s:w("v<h>"),E:w("v<d6>"),p:w("v<o>"),w:w("aT<fj>"),D:w("K<X<h,@>>"),P:w("X<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),S:w("z"),X:w("I?"),H:w("~")}})();(function constants(){D.add=new A.ab(57685,"MaterialIcons",!1)
D.ae1=new A.ab(61252,"MaterialIcons",!1)
D.HO=new A.ab(61894,"MaterialIcons",!1)
D.afj=new A.bu(U.jP,null,B.c7,null,null)
D.afk=new A.bu(D.HO,28,B.h,null,null)
D.aLF=new A.a7("Nova Mensagem",null,A0.Dh,null,null,null,null,null,null,null,null)
D.aMH=new A.a7("SALVAR MENSAGEM",null,B.dg,null,null,null,null,null,null,null,null)
D.aN0=new A.a7("Esta a\xe7\xe3o n\xe3o pode ser desfeita.",null,null,null,null,null,null,null,null,null,null)
D.aOT=new A.a7("Nova Mensagem",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["6BYbjar/x/OFiCyiLYB2vDuEp9s="]=a.current})($__dart_deferred_initializers__);