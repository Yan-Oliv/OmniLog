((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,F,N,O,P,Q,R,S,C={
c9n(d){return A.ki("mensagens",new C.aD2(d),null,new C.aD3(d),!0)},
aCx(d){return C.c8U(d)},
c8U(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCx=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/mensagens/s",0,null)
t=4
r=new A.ak(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dD(f,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCx)
case 7:q=a2
p=new A.ak(Date.now(),0,!1)
p.bF(r)
j=q
o=E.jD(A.be(A.bd(j.e)).ao(0,j.w))
j=q.b
if(j>=200&&j<300&&E.Ef(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.by(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.K(a0)
j=A.au("Erro ao converter dados de mensagens: "+A.d(m))
throw A.h(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar mensagens: "+A.be(A.bd(j.e)).ao(0,j.w)}l=g
j=A.au(l)
throw A.h(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.K(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCx,v)},
aCK(d,e){return C.c96(d,e)},
c96(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCK=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a,0,null)
k=null
t=4
r=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.fd(l,B.O.hC(d),n),$async$aCK)
case 7:k=g
q=new A.ak(Date.now(),0,!1)
q.bF(r)
n=k.b
if(!(n>=200&&n<300)){n=A.au("Erro ao cadastrar mensagem: "+k.gnJ(0))
throw A.h(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.K(j)
A.d(p)
if(k!=null){n=k
o=E.jD(A.be(A.bd(n.e)).ao(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCK,v)},
aCP(d,e){return C.c9b(d,e)},
c9b(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCP=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.a+e,0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
w=6
return A.c(Y.jc(m,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aCP)
case 6:r=g
q=new A.ak(Date.now(),0,!1)
q.bF(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.be(A.bd(o.e)).ao(0,o.w)
o=A.au("Erro "+r.b+": "+J.dQ(r))
throw A.h(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.K(l)
o=A.au("Erro ao deletar mensagem: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCP,v)},
aD2:function aD2(d){this.a=d},
aD3:function aD3(d){this.a=d},
zb:function zb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uy:function Uy(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=null
_.f=""
_.r=e
_.w=f
_.x=g
_.y=h
_.cP$=i
_.aa$=j
_.c=_.a=null},
baG:function baG(d,e){this.a=d
this.b=e},
baH:function baH(d){this.a=d},
baI:function baI(){},
baB:function baB(){},
baC:function baC(d){this.a=d},
baA:function baA(d,e){this.a=d
this.b=e},
baD:function baD(){},
baE:function baE(d,e){this.a=d
this.b=e},
baF:function baF(){},
baJ:function baJ(d){this.a=d},
baK:function baK(){},
ZY:function ZY(){},
cea(d,e,f,g){return new C.wx(e,d,f,g,null)},
wx:function wx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
WS:function WS(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=!0
_.fp$=h
_.fq$=i
_.cP$=j
_.aa$=k
_.c=_.a=null},
bum:function bum(d){this.a=d},
buf:function buf(d){this.a=d},
bug:function bug(d){this.a=d},
bul:function bul(d){this.a=d},
buh:function buh(d,e){this.a=d
this.b=e},
bue:function bue(d,e){this.a=d
this.b=e},
buk:function buk(){},
bui:function bui(d){this.a=d},
buj:function buj(d){this.a=d},
bu9:function bu9(){},
bud:function bud(d){this.a=d},
bua:function bua(){},
buc:function buc(d,e){this.a=d
this.b=e},
bub:function bub(d,e){this.a=d
this.b=e},
bus:function bus(d,e){this.a=d
this.b=e},
buq:function buq(d){this.a=d},
bur:function bur(d){this.a=d},
but:function but(d,e){this.a=d
this.b=e},
buo:function buo(d){this.a=d},
bup:function bup(d,e){this.a=d
this.b=e},
bun:function bun(d){this.a=d},
a_Y:function a_Y(){},
a_Z:function a_Z(){}},D,T,U,V,W,X,Y,G,Z,A_,H,E,A0
J=c[1]
A=c[0]
B=c[2]
I=c[70]
K=c[148]
L=c[58]
M=c[87]
F=c[52]
N=c[75]
O=c[176]
P=c[53]
Q=c[121]
R=c[162]
S=c[72]
C=a.updateHolder(c[20],C)
D=c[175]
T=c[151]
U=c[73]
V=c[92]
W=c[95]
X=c[111]
Y=c[76]
G=c[119]
Z=c[80]
A_=c[177]
H=c[61]
E=c[67]
A0=c[71]
C.zb.prototype={
a2(){var w=null,v=A.a([],x.t),u=A.ic(0,w,w),t=$.ag()
return new C.Uy(v,new A.b_(w,x.w),u,new A.ad(B.p,t),new A.ad(B.p,t),w,w)}}
C.Uy.prototype={
ak(){this.aH()
this.Mu()},
l(){var w,v,u=this
u.w.l()
w=u.x
v=$.ag()
w.C$=v
w.E$=0
w=u.y
w.C$=v
w.E$=0
u.aB_()},
Mu(){var w=0,v=A.n(x.H),u=this,t
var $async$Mu=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(H.oj(u.a.c),$async$Mu)
case 2:u.t(new t.baG(u,e))
return A.l(null,v)}})
return A.m($async$Mu,v)},
ab7(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aHp(d){return this.ab7(d,!1)},
H5(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o
var $async$H5=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.r.gZ().eD()){w=1
break}w=6
return A.c(C.aCK(A.A(["cliente_id",t.e,"title",t.f,"texto",B.d.aL(t.y.a.a),"user_id",t.a.d],x.N,x.X),t.a.c),$async$H5)
case 6:w=e?3:5
break
case 3:if(t.c==null){w=1
break}s=A.d(J.e(B.c.iw(t.d,new C.baH(t),new C.baI()),"nome"))
r=t.f
q=t.a
p=q.e
o=q.d
w=7
return A.c(A.dz(q.c,"mensagens","Nova mensagem cadastrada: "+s+" - "+r+" por "+p,"mensagem",o,p,"",null,null,null),$async$H5)
case 7:t.aHp("Mensagem cadastrada com sucesso!")
s=t.c
if(s==null){w=1
break}A.ap(s,!1).aC(null)
w=4
break
case 5:if(t.c==null){w=1
break}t.ab7("Erro ao cadastrar mensagem",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$H5,v)},
aHn(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.e
r=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c0,w.cy,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
q=o.d
p=A.a7(q).i("a5<1,c3<z>>")
q=A.I(new A.a5(q,new C.baB(),p),p.i("as.E"))
p=v?B.D:B.h
return A.B(n,A.dW(r,p,n,n,s,!0,q,n,new C.baC(o),n,new C.baD(),n,x.S),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.aI,n,n,n,n)},
aHo(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.v
n=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=A.a([e],x.E)
r=A.S(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.C(f,w.cy,o,20)
p=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
q=A.bC(o,B.aa,o,B.bc,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,q,o,o,o,o,o,o,new A.a4(B.a2,p,o),o,o,o,o,o)
return A.B(o,A.cM(!0,!1,d,q,!0,o,!1,o,o,s,o,o,o,1,o,!1,new C.baE(this,d),o,o,o,o,!1,o,r,B.P,B.a8,o,new C.baF()),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.aI,o,o,o,o)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d),i=j.ax.a===B.v,h=i?B.aF:B.h,g=A.bn(k,k,k,A.C(B.dD,i?B.h:B.l,k,k),k,k,new C.baJ(d),k,k,k,k),f=l.gb0A(),e=x.p
g=A.cD(A.a([A.B(k,A.bn(k,k,k,A.C(B.nh,i?B.h:B.l,k,k),k,k,f,k,k,k,"Salvar mensagem"),B.j,k,k,k,k,k,W.cZ,k,k,k,k)],e),h,k,k,0,k,k,g,D.aOA,k)
if(l.d.length===0)h=B.bg
else{h=l.w
w=A.a([B.l,B.l.ag(0.7)],x.O)
v=A.u(16)
w=A.B(k,A.M(A.a([A.B(k,D.afa,B.j,k,k,new A.G(B.h.ag(0.2),k,k,A.u(8),k,k,B.m),k,k,k,B.aL,k,k,k),B.bH,A.af(A.a_(A.a([D.aLu,B.bs,A.p("Crie uma mensagem para compartilhar com os contatos",k,k,k,k,k,A.S(k,k,B.h.ag(0.9),k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],e),B.z,B.f,B.i,0,B.n),1)],e),B.k,B.f,B.i,0,k),B.j,k,k,new A.G(k,k,k,v,k,new A.i8(B.dh,B.eQ,B.ch,w,k,k),B.m),k,k,B.aI,B.E,k,k,k)
v=i?B.an:B.h
u=A.u(16)
t=A.a([new A.aS(0,B.X,j.go.ag(0.05),B.aJ,10)],x.V)
s=l.aHn()
r=l.aHo(l.x,new S.ct(),R.Ac,"T\xedtulo",!0)
q=i?B.D:B.a5
p=A.u(12)
o=A.aX(i?B.L:B.Q,B.r,1)
n=A.S(k,k,i?B.h:k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
m=j.cy
h=A.lR(A.cX(A.ej(k,A.a_(A.a([w,A.B(k,A.a_(A.a([s,r,A.B(k,A.cM(!0,!1,l.y,A.bC(k,B.aa,k,B.bc,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.S(k,k,m.ag(0.5),k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),"Digite o conte\xfado da mensagem...",k,k,k,k,k,k,k,k,"Mensagem",!0,!0,!1,k,new A.a4(B.a2,A.C(D.adQ,m,k,20),k),k,k,k,k,k,k,new A.a4(B.a2,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k),k,k,k,k,k),!0,k,!1,k,k,k,k,k,k,12,6,!1,k,k,k,k,k,!1,k,n,B.P,B.a8,k,new C.baK()),B.j,k,k,new A.G(q,k,o,p,k,k,B.m),k,k,B.aI,k,k,k,k)],e),B.k,B.f,B.i,0,B.n),B.j,k,k,new A.G(v,k,k,u,t,k,B.m),k,k,k,B.E,k,k,k),B.bD,A.B(k,A.e2(Z.HT,D.aMu,f,A.cc(k,k,B.H,k,k,k,0,k,k,B.h,k,k,k,k,new A.am(A.u(12),B.o),k,k,k,k,k)),B.j,k,k,k,k,56,B.aI,k,k,k,1/0)],e),B.k,B.f,B.i,0,B.n),l.r),h,B.K,B.E,k,k,B.ag),h,k)}return A.cm(g,j.fx,h,k,k,k)}}
C.ZY.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.wx.prototype={
a2(){var w=null,v=x.t,u=A.a([],v),t=A.a([],v)
v=A.a([],v)
return new C.WS(u,t,v,new A.ad(B.p,$.ag()),w,w,w,w)}}
C.WS.prototype={
ak(){var w=this
w.aH()
w.MI()
w.lD(A.cO(["mensagens"],x.N),w.gaI3())
w.w.ac(0,w.gahj())},
l(){var w=this,v=w.w
v.O(0,w.gahj())
v.C$=$.ag()
v.E$=0
v=w.r
if(v!=null)v.l()
w.aC2()},
aXG(){if(this.c==null)return
this.t(new C.bum(this))},
MI(){var w=0,v=A.n(x.H),u,t=this
var $async$MI=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.buf(t))
w=3
return A.c(A.i4(A.a([t.xb(),t.OK()],x.M),!1,x.H),$async$MI)
case 3:if(t.c==null){w=1
break}t.t(new C.bug(t))
case 1:return A.l(u,v)}})
return A.m($async$MI,v)},
adK(){var w,v=this,u=B.d.aL(v.w.a.a.toLowerCase()),t=v.d
if(u.length===0)v.f=A.by(t,!0,x.P)
else{w=A.a7(t).i("at<1>")
t=A.I(new A.at(t,new C.bul(u),w),w.i("t.E"))
v.f=t}},
xb(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$xb=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.c9n(r.a.c),$async$xb)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.buh(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.K(n)
r.OM("Erro ao carregar mensagens: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xb,v)},
OK(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$OK=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(H.oj(r.a.c),$async$OK)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.bue(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.K(n)
r.OM("Erro ao carregar clientes: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$OK,v)},
OM(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.p(d,u,u,u,u,u,u,u,u,u)
v=e?B.mX:B.l
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.ao,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
OL(d){return this.OM(d,!1)},
uV(d){return this.aIX(d)},
aIX(d){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$uV=A.j(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=J.Q(d)
n=o.h(d,"texto")
m=o.h(d,"imagem")
w=m!=null&&B.d.cB(J.U(m),"data:image")?2:4
break
case 2:w=5
return A.c(A.kf(new A.jh(m)),$async$uV)
case 5:s.OL("Imagem copiada para \xe1rea de transfer\xeancia")
w=3
break
case 4:w=n!=null&&J.U(n).length!==0?6:7
break
case 6:r=A.aK("https://wa.me/?text="+A.iG(4,n,B.aY,!1),0,null)
u=9
w=12
return A.c(I.kH(r),$async$uV)
case 12:q=f
w=q?13:15
break
case 13:w=16
return A.c(U.jy(r,V.e5),$async$uV)
case 16:w=14
break
case 15:w=17
return A.c(A.kf(new A.jh(n)),$async$uV)
case 17:s.OL("Texto copiado para \xe1rea de transfer\xeancia")
case 14:u=1
w=11
break
case 9:u=8
l=t.pop()
w=18
return A.c(A.kf(new A.jh(n)),$async$uV)
case 18:s.OL("Texto copiado para \xe1rea de transfer\xeancia")
w=11
break
case 8:w=1
break
case 11:case 7:case 3:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$uV,v)},
Au(d){return this.aKR(d)},
aKR(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Au=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.buk(),o,null,!0,x.y),$async$Au)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(C.aCP(r.a.c,d),$async$Au)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.xb(),$async$Au)
case 11:r.OL("Mensagem exclu\xedda com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.K(n)
r.OM("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Au,v)},
aEr(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.O)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.U(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aF(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bT<1>")
p=A.I(new A.bT(l,w),w.i("t.E"))
B.c.iT(p)
o=A.D(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.O)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
B.c.eV(m,new C.bu9())
o.n(0,q,m)}return o},
aWi(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(12)
v=w.go
v=A.a([new A.aS(0,B.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aJ,10)],x.V)
u=this.w
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(B.bd,r,p,p)
return A.B(p,A.h7(p,B.aW,!1,p,!0,B.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,B.aa,p,M.dC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar mensagens...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(X.d6,r,p,p),p,p,new C.bud(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bq,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.P,p,B.a8,p,p,p,p),B.j,p,p,new A.G(w.at,p,p,o,v,p,B.m),p,p,B.E,p,p,p,p)},
aFw(){var w,v,u,t,s,r=this,q=null
if(r.e.length===0||r.r==null)return B.b6
w=r.c
w.toString
w=A.w(w)
v=r.r
v.toString
u=r.c
u.toString
u=A.w(u)
t=r.e
s=A.a7(t).i("a5<1,hP>")
t=A.I(new A.a5(t,new C.bua(),s),s.i("as.E"))
return A.B(q,F.afO(v,new A.G(q,q,new A.eV(B.o,B.o,new A.aR(B.l,3,B.r,-1),B.o),q,q,q,B.m),B.l,!0,B.l,B.om,q,t,u.cy,q),B.j,w.fx,q,q,q,q,q,q,q,q,q)},
agO(){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r)
r=w.cy
v=A.C(D.ad2,A.R(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255),s,80)
u=w.ok
t=u.r
t=A.p("Nenhuma mensagem encontrada",s,s,s,s,s,t==null?s:t.aN(r),s,s,s)
u=u.z
return A.bw(A.a_(A.a([v,B.S,t,B.a3,A.p("Comece adicionando uma nova mensagem",s,s,s,s,s,u==null?s:u.aN(A.R(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)),s,s,s)],x.p),B.k,B.az,B.i,0,B.n),s,s)},
aGc(d){var w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
w=A.w(o)
o=A.u(12)
v=A.u(12)
u=A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
t=A.u(10)
t=A.B(p,A.C(D.HD,B.l,p,20),B.j,p,p,new A.G(u,p,p,t,p,p,B.m),p,40,p,p,p,p,40)
u=J.e(d,"title")
if(u==null)u="Sem t\xedtulo"
s=w.ok
r=s.w
u=A.p(u,p,p,p,p,p,r==null?p:r.mK(B.al),p,p,p)
s=s.Q
if(s==null)s=p
else{r=w.cy
r=s.aN(A.R(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255))
s=r}r=x.p
r=A.a([t,B.M,A.af(A.a_(A.a([u,B.bs,A.p("Toque para compartilhar",p,p,p,p,p,s,p,p,p)],r),B.z,B.f,B.i,0,B.n),1)],r)
if(B.c.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),q.a.d))r.push(A.bn(p,p,p,D.af9,p,p,new C.bub(q,d),p,p,p,p))
return A.B(p,A.cJ(!1,B.N,!0,o,A.cS(!1,v,!0,A.B(p,A.M(r,B.k,B.f,B.i,0,p),B.j,p,p,p,p,p,p,B.E,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.buc(q,d),p,p,p,p,p,p,p),B.j,w.at,0,p,p,p,p,p,B.aN),B.j,p,p,p,p,p,B.d5,p,p,p,p)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax.a===B.v,o=p?B.aF:B.h,n=q.ok.r
if(n==null)n=r
else n=n.b8x(p?B.h:B.l,20,B.R)
n=A.p("Mensagens",r,r,r,r,r,n,r,r,r)
p=p?B.h:B.l
w=x.p
v=A.a([],w)
if(B.c.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),s.a.d))v.push(A.bn(r,r,r,A.C(K.pX,B.l,r,r),r,r,new C.bus(s,d),r,r,r,r))
p=A.cD(v,o,r,r,0,r,new A.ey(r,r,r,r,r,p,r,r,r),r,n,r)
if(s.x)o=B.bg
else{o=s.aWi()
n=s.aFw()
v=s.e
if(v.length===0||s.f.length===0)v=s.agO()
else{u=s.r
if(u!=null){t=A.a7(v).i("a5<1,o>")
v=A.I(new A.a5(v,new C.but(s,q),t),t.i("as.E"))
v=P.afQ(v,u)}else v=s.agO()}w=A.a_(A.a([o,n,A.af(v,1)],w),B.k,B.f,B.i,0,B.n)
o=w}return A.cm(p,q.fx,o,r,r,r)}}
C.a_Y.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.a_Z.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aC1()}}
var z=a.updateTypes(["ah<~>()","~()","hP(X<i,@>)","zb(P)"])
C.aD2.prototype={
$0(){return C.aCx(this.a)},
$S:17}
C.aD3.prototype={
$0(){return A0.rk("/mensagens/s",this.a)},
$S:17}
C.baG.prototype={
$0(){this.a.d=A.by(this.b,!0,x.P)},
$S:0}
C.baH.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.e)},
$S:2}
C.baI.prototype={
$0(){return A.A(["nome","Cliente"],x.N,x.z)},
$S:18}
C.baB.prototype={
$1(d){var w=null,v=J.Q(d),u=v.h(d,"id")
v=v.h(d,"nome")
return A.d0(A.p(v==null?"":v,w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:59}
C.baC.prototype={
$1(d){var w=this.a
return w.t(new C.baA(w,d))},
$S:51}
C.baA.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.baD.prototype={
$1(d){return d==null?"Selecione um cliente":null},
$S:115}
C.baE.prototype={
$1(d){var w=this.a
if(this.b===w.x)w.f=d.toUpperCase()},
$S:8}
C.baF.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.baJ.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.baK.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Escreva a mensagem"
return null},
$S:3}
C.bum.prototype={
$0(){this.a.adK()},
$S:0}
C.buf.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bug.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bul.prototype={
$1(d){var w=J.e(d,"title")
return B.d.p(J.U(w==null?"":w).toLowerCase(),this.a)},
$S:2}
C.buh.prototype={
$0(){var w=this.a
w.d=A.by(this.b,!0,x.P)
w.adK()},
$S:0}
C.bue.prototype={
$0(){var w=this.a,v=A.by(this.b,!0,x.P)
w.e=v
v=v.length
if(v!==0)w.r=L.SD(null,0,v,w)
else w.r=null},
$S:0}
C.buk.prototype={
$1(d){var w=null,v=A.u(16)
return A.dF(A.a([A.cF(B.bv,new C.bui(d),w),A.dR(G.cI,new C.buj(d),A.cc(w,w,B.mX,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],x.p),w,D.aMN,new A.am(v,B.o),G.dt)},
$S:12}
C.bui.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.buj.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.bu9.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.U(v==null?"":v)
w=J.e(e,"title")
return B.d.bY(v.toLowerCase(),J.U(w==null?"":w).toLowerCase())},
$S:20}
C.bud.prototype={
$0(){this.a.w.be(0,B.V)},
$S:0}
C.bua.prototype={
$1(d){var w=null,v=J.e(d,"nome")
return F.afN(A.p(v==null?"Cliente":v,w,1,B.au,w,w,w,w,w,w))},
$S:z+2}
C.buc.prototype={
$0(){return this.a.uV(this.b)},
$S:0}
C.bub.prototype={
$0(){return this.a.Au(J.e(this.b,"id"))},
$S:0}
C.bus.prototype={
$0(){var w=this.a,v=A.du(new C.buq(w),null,x.z)
A.ap(this.b,!1).ei(v).bG(new C.bur(w),x.a)},
$S:0}
C.buq.prototype={
$1(d){var w=this.a,v=w.a
return new C.zb(v.c,A.cG(v.e,null,null),w.a.f,null)},
$S:z+3}
C.bur.prototype={
$1(d){var w=this.a
if(w.c!=null)w.xb()},
$S:21}
C.but.prototype={
$1(d){var w=null,v=J.e(d,"id"),u=this.a,t=u.f,s=A.a7(t).i("at<1>"),r=A.I(new A.at(t,new C.buo(v),s),s.i("t.E"))
if(r.length===0){u=this.b
t=u.cy
s=A.C(Q.pY,A.R(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),w,60)
u=u.ok.y
return A.bw(A.a_(A.a([s,B.S,A.p("Nenhuma mensagem para este cliente",w,w,w,w,w,u==null?w:u.aN(t),w,w,w)],x.p),B.k,B.az,B.i,0,B.n),w,w)}t=u.aEr(r)
s=A.x(t).i("cB<1,2>")
s=A.ft(new A.cB(t,s),new C.bup(u,this.b),s.i("t.E"),x.I)
u=A.I(s,A.x(s).i("t.E"))
return A.ny(u,B.E,w,!1)},
$S:116}
C.buo.prototype={
$1(d){return J.f(J.e(d,"cliente_id"),this.a)},
$S:2}
C.bup.prototype={
$1(d){var w=null,v=this.b.ok.w
v=v==null?w:v.mK(B.R)
v=A.a([new A.a4(O.yT,A.p(d.a,w,w,w,w,w,v,w,w,w),w)],x.p)
B.c.U(v,J.de(d.b,new C.bun(this.a),x.l))
v.push(B.a3)
return A.a_(v,B.z,B.f,B.i,0,B.n)},
$S:189}
C.bun.prototype={
$1(d){return this.a.aGc(d)},
$S:116};(function aliases(){var w=C.ZY.prototype
w.aB_=w.l
w=C.a_Y.prototype
w.aC1=w.l
w=C.a_Z.prototype
w.aC2=w.l})();(function installTearOffs(){var w=a._instance_0u
w(C.Uy.prototype,"gb0A","H5",0)
var v
w(v=C.WS.prototype,"gahj","aXG",1)
w(v,"gaI3","xb",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d_,[C.aD2,C.aD3,C.baG,C.baI,C.baA,C.baJ,C.bum,C.buf,C.bug,C.buh,C.bue,C.bui,C.buj,C.bud,C.buc,C.bub,C.bus])
v(A.W,[C.zb,C.wx])
v(A.a9,[C.ZY,C.a_Y])
u(C.Uy,C.ZY)
v(A.d9,[C.baH,C.baB,C.baC,C.baD,C.baE,C.baF,C.baK,C.bul,C.buk,C.bua,C.buq,C.bur,C.but,C.buo,C.bup,C.bun])
u(C.a_Z,C.a_Y)
u(C.WS,C.a_Z)
u(C.bu9,A.f3)
w(C.ZY,A.co)
w(C.a_Y,A.co)
w(C.a_Z,N.iX)})()
A.dC(b.typeUniverse,JSON.parse('{"zb":{"W":[],"o":[]},"Uy":{"a9":["zb"]},"wx":{"W":[],"o":[]},"WS":{"a9":["wx"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/mensagens/"}
var x=(function rtii(){var w=A.Y
return{I:w("kg"),V:w("v<aS>"),O:w("v<N>"),M:w("v<ah<~>>"),t:w("v<X<i,@>>"),s:w("v<i>"),E:w("v<d7>"),p:w("v<o>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),P:w("X<i,@>"),a:w("bH"),N:w("i"),l:w("o"),q:w("f0"),y:w("L"),z:w("@"),S:w("z"),X:w("H?"),H:w("~")}})();(function constants(){D.ad2=new A.ac(57685,"MaterialIcons",!1)
D.adQ=new A.ac(61252,"MaterialIcons",!1)
D.HD=new A.ac(61894,"MaterialIcons",!1)
D.af9=new A.bt(T.jF,null,B.c4,null,null)
D.afa=new A.bt(D.HD,28,B.h,null,null)
D.aLu=new A.aa("Nova Mensagem",null,A_.D7,null,null,null,null,null,null,null,null)
D.aMu=new A.aa("SALVAR MENSAGEM",null,B.ds,null,null,null,null,null,null,null,null)
D.aMN=new A.aa("Esta a\xe7\xe3o n\xe3o pode ser desfeita.",null,null,null,null,null,null,null,null,null,null)
D.aOA=new A.aa("Nova Mensagem",null,B.b7,null,null,null,null,null,null,null,null)})()};
(a=>{a["MZ8Y2gffLt7/hWb8hqsl2sDWb2A="]=a.current})($__dart_deferred_initializers__);