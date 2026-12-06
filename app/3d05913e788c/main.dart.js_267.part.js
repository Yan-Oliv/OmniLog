((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,H,F,I,K,L,E,M,N,O,P,Q,D,C={
c7P(d){return new C.vp(d,null)},
vp:function vp(d,e){this.c=d
this.a=e},
UH:function UH(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ay=_.ax=null
_.ch=o
_.cy=_.cx=_.CW=!0
_.cP$=p
_.aa$=q
_.c=_.a=null},
bcR:function bcR(d,e){this.a=d
this.b=e},
bcS:function bcS(d){this.a=d},
bcQ:function bcQ(d,e){this.a=d
this.b=e},
bcP:function bcP(){},
bcL:function bcL(){},
bcM:function bcM(d){this.a=d},
bcK:function bcK(d,e){this.a=d
this.b=e},
bcI:function bcI(d){this.a=d},
bcJ:function bcJ(){},
bcN:function bcN(){},
bcO:function bcO(){},
bcW:function bcW(d){this.a=d},
bcV:function bcV(d){this.a=d},
bcX:function bcX(d){this.a=d},
bcU:function bcU(d){this.a=d},
bcY:function bcY(d){this.a=d},
bcT:function bcT(d){this.a=d},
a_1:function a_1(){}},G,R,S,T,U,V,W
J=c[1]
B=c[0]
A=c[2]
H=c[70]
F=c[99]
I=c[93]
K=c[94]
L=c[101]
E=c[102]
M=c[103]
N=c[47]
O=c[98]
P=c[97]
Q=c[100]
D=c[72]
C=a.updateHolder(c[21],C)
G=c[96]
R=c[73]
S=c[92]
T=c[95]
U=c[79]
V=c[61]
W=c[60]
C.vp.prototype={
a2(){var x=null,w=B.ic(0,x,x),v=$.ag()
return new C.UH(new B.b_(x,y.w),w,new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),B.a([],y.t),B.jm(x,x,"###.###.###-##"),x,x)}}
C.UH.prototype={
ak(){this.aH()
this.MC()},
l(){var x,w,v=this
v.e.l()
x=v.f
w=x.C$=$.ag()
x.E$=0
x=v.r
x.C$=w
x.E$=0
x=v.w
x.C$=w
x.E$=0
x=v.x
x.C$=w
x.E$=0
x=v.y
x.C$=w
x.E$=0
x=v.z
x.C$=w
x.E$=0
x=v.Q
x.C$=w
x.E$=0
x=v.as
x.C$=w
x.E$=0
v.aB3()},
MC(){var x=0,w=B.n(y.H),v,u=this,t
var $async$MC=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:x=3
return B.c(V.oj(u.a.c),$async$MC)
case 3:t=e
if(u.c==null){x=1
break}u.t(new C.bcR(u,t))
case 1:return B.l(v,w)}})
return B.m($async$MC,w)},
aHY(){var x=this,w=x.d.gZ()
if(w!=null)w.dr(0)
x.f.be(0,A.V)
x.r.be(0,A.V)
x.w.be(0,A.V)
x.x.be(0,A.V)
x.y.be(0,A.V)
x.z.be(0,A.V)
x.Q.be(0,A.V)
x.as.be(0,A.V)
x.t(new C.bcS(x))
x.XR("Campos limpos com sucesso")},
MD(d,e){var x,w,v=null,u=this.c
if(u==null)return
u=u.X(y.q).f
x=B.M(B.a([B.C(e?A.ax:A.b8,A.h,v,v),A.M,B.af(B.p(d,v,v,v,v,v,v,v,v,v),1)],y.p),A.k,A.f,A.i,0,v)
w=e?A.t:A.H
u.bH(B.c2(v,v,v,w,A.ap,A.x,v,x,v,A.aS,v,v,v,v,v,v,v,new B.am(B.u(8),A.o),v,v))},
XR(d){return this.MD(d,!1)},
MB(){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$MB=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=A.d.aL(u.z.a.a)
if(s.length===0){u.MD("Informe o CPF do motorista",!0)
x=1
break}x=3
return B.c(W.tz(s,u.a.c),$async$MB)
case 3:t=e
if(t==null){if(u.c==null){x=1
break}u.MD($.fX().a===A.bZ?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
x=1
break}u.t(new C.bcQ(u,t))
u.XR("Dados do motorista carregados")
case 1:return B.l(v,w)}})
return B.m($async$MB,w)},
abi(){var x,w,v,u=this,t=u.ay
if(t==null)t=""
x=A.d.p(t.toUpperCase(),"TMRC")?"*TMRC TRANSPORTES:*":"*CIA CARGAS:*"
w=B.a([x,"CARREGAMENTO","","*CLIENTE:* "+t,"*DESTINO:* "+u.f.a.a,"*CARGA:* "+u.r.a.a,"*MOTORISTA:* "+u.w.a.a,"*PLACA CAVALO:* "+u.x.a.a],y.s)
v=u.y.a.a
if(v.length!==0)w.push("*PLACA CARRETA:* "+v)
w.push("*CPF:* "+u.z.a.a)
v=u.Q.a.a
if(v.length!==0)w.push("*TELEFONE:* "+v)
v=u.as.a.a
if(v.length!==0)w.push("*PREVIS\xc3O:* "+v)
return A.c.by(w,"\n")},
aHV(){if(this.d.gZ().eD()){B.kf(new B.jh(this.abi()))
this.XR("Mensagem copiada para a \xe1rea de transfer\xeancia")}},
Fc(){var x=0,w=B.n(y.H),v,u=this,t
var $async$Fc=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:x=u.d.gZ().eD()?3:4
break
case 3:t="https://wa.me/?text="+B.iG(4,u.abi(),A.aY,!1)
x=8
return B.c(H.kH(B.aK(t,0,null)),$async$Fc)
case 8:x=e?5:7
break
case 5:x=9
return B.c(R.jy(B.aK(t,0,null),S.e5),$async$Fc)
case 9:x=6
break
case 7:if(u.c==null){x=1
break}u.MD("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 6:case 4:case 1:return B.l(v,w)}})
return B.m($async$Fc,w)},
XQ(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
x=B.w(n)
n=x.ax.a===A.v?A.an:A.h
w=B.u(16)
v=x.go
v=B.a([new B.aS(0,A.X,B.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),A.aJ,10)],y.E)
u=B.R(13,A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
t=B.u(16)
s=B.R(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
r=B.u(10)
r=B.B(o,B.C(e,A.l,o,20),A.j,o,o,new B.G(s,o,o,r,o,o,A.m),o,o,o,A.aL,o,o,o)
s=B.af(B.p(h,o,o,o,o,o,A.aA,o,o,o),1)
q=f?A.e3:A.e2
p=y.p
p=B.a([B.cS(!1,A.ey,!0,B.B(o,B.M(B.a([r,A.M,s,B.C(q,x.cy,o,o)],p),A.k,A.f,A.i,0,o),A.j,o,o,new B.G(u,o,o,t,o,o,A.m),o,o,o,A.E,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,g,o,o,o,o,o,o,o)],p)
if(f)p.push(new B.a4(A.E,B.a_(d,A.z,A.f,A.i,0,A.n),o))
return B.B(o,B.a_(p,A.k,A.f,A.i,0,A.n),A.j,o,o,new B.G(n,o,o,w,v,o,A.m),o,o,A.aI,o,o,o,o)},
abh(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=null,o=this.c
o.toString
x=B.w(o)
w=x.ax.a===A.v
o=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=B.a([e],y.V)
s=w?A.h:p
s=B.S(p,p,s,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=x.cy
q=B.C(f,r,p,20)
r=B.bC(p,A.aa,p,A.bc,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,h,!0,!0,!1,p,q,p,p,p,p,p,p,i?new B.a4(A.a2,B.p("*",p,p,p,p,p,B.S(p,p,A.t,p,p,p,p,p,p,p,p,16,p,p,A.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new B.a4(A.a2,B.p("opcional",p,p,p,p,p,B.S(p,p,r,p,p,p,p,p,p,p,p,12,A.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return B.B(p,B.cM(!0,!1,d,r,!0,p,!1,p,p,t,p,g,p,1,p,!1,p,p,p,p,p,!1,p,s,A.P,A.a8,p,i?new C.bcP():p),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.a0,p,p,p,p)},
Aj(d,e,f,g,h){return this.abh(d,e,f,A.aM,g,h)},
aHR(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=B.w(n)
w=x.ax.a===A.v
n=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=p.ax
t=t==null?o:A.b.j(t)
s=p.at
r=B.a7(s).i("a5<1,c3<i>>")
s=B.I(new B.a5(s,new C.bcL(),r),r.i("as.E"))
r=B.bC(o,A.aa,o,A.bp,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"Cliente",!0,!0,!1,o,B.C(A.c0,x.cy,o,20),o,o,o,o,o,o,new B.a4(A.a2,B.p("*",o,o,o,o,o,B.S(o,o,A.t,o,o,o,o,o,o,o,o,16,o,o,A.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),o,o,o,o,o)
q=w?A.D:A.h
return B.B(o,B.dW(r,q,o,o,o,!0,s,o,new C.bcM(p),o,new C.bcN(),t,y.N),A.j,o,o,new B.G(n,o,u,v,o,o,A.m),o,o,A.a0,o,o,o,o)},
aHS(){var x,w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
x=B.w(o)
w=x.ax.a===A.v
o=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=B.a([q.ch],y.V)
s=B.S(p,p,w?A.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.af(B.cM(!0,!1,q.z,B.bC(p,A.aa,p,A.bc,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"CPF do Motorista",!0,!0,!1,p,B.C(I.cN,x.cy,p,20),p,p,p,p,p,p,new B.a4(A.a2,B.p("*",p,p,p,p,p,B.S(p,p,A.t,p,p,p,p,p,p,p,p,16,p,p,A.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,t,p,p,p,1,p,!1,p,p,p,p,p,!1,p,s,A.P,A.a8,p,new C.bcO()),1)
t=B.R(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
r=B.u(8)
return B.B(p,B.M(B.a([s,B.B(p,B.bn(p,p,p,B.C(K.li,A.l,p,p),p,p,q.gaHT(),p,p,p,"Buscar motorista por CPF"),A.j,p,p,new B.G(t,p,p,r,p,p,A.m),p,p,T.cZ,p,p,p,p)],y.p),A.k,A.f,A.i,0,p),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.a0,p,p,p,p)},
I(d){var x,w,v,u,t=this,s=null,r=B.w(d),q=r.ax.a===A.v,p=q?A.aF:A.h,o=y.p
p=B.cD(B.a([B.B(s,B.bn(s,s,s,B.C(U.fT,q?A.h:A.l,s,s),s,s,t.gaHX(),s,s,s,"Limpar campos"),A.j,s,s,s,s,s,A.eV,s,s,s,s)],o),p,s,s,0,s,s,s,G.aNS,s)
x=t.e
w=t.CW
w=t.XQ(B.a([t.aHR(),t.Aj(t.f,new D.ct(),P.cU,"Destino",!0),t.Aj(t.r,new D.ct(),O.jP,"Carga",!0)],o),A.c0,w,new C.bcW(t),"Informa\xe7\xf5es do Cliente")
v=t.cx
v=t.XQ(B.a([t.aHS(),t.Aj(t.w,new D.ct(),A.b0,"Nome do Motorista",!0),t.abh(t.Q,new N.wK(),A.eG,A.cH,"Telefone",!1)],o),A.b0,v,new C.bcX(t),"Informa\xe7\xf5es do Motorista")
u=t.cy
return B.cm(p,r.fx,B.lR(B.cX(B.ej(s,B.a_(B.a([w,v,t.XQ(B.a([t.Aj(t.x,new D.ct(),F.jO,"Placa do Cavalo",!0),t.Aj(t.y,new D.ct(),F.jN,"Placa da Carreta",!1),t.Aj(t.as,new D.ct(),Q.eF,"Previs\xe3o",!1)],o),L.dk,u,new C.bcY(t),"Informa\xe7\xf5es do Ve\xedculo"),A.bD,B.M(B.a([B.af(B.B(s,B.e2(E.q9,E.x2,t.gaHU(),B.cc(s,s,A.l,s,s,s,0,s,s,A.h,s,s,s,s,new B.am(B.u(12),A.o),s,s,s,s,s)),A.j,s,s,s,s,56,A.eV,s,s,s,s),1),B.af(B.B(s,B.e2(E.q8,M.os,t.gaHW(),B.cc(s,s,A.H,s,s,s,0,s,s,A.h,s,s,s,s,new B.am(B.u(12),A.o),s,s,s,s,s)),A.j,s,s,s,s,56,E.pE,s,s,s,s),1)],o),A.k,A.f,A.i,0,s)],o),A.k,A.f,A.i,0,A.n),t.d),x,A.K,A.E,s,s,A.ag),x,s),s,s,s)}}
C.a_1.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var x=this,w=x.aa$
if(w!=null)w.O(0,x.gd0())
x.aa$=null
x.am()}}
var z=a.updateTypes(["~()","ah<~>()"])
C.bcR.prototype={
$0(){this.a.at=B.by(this.b,!0,y.P)},
$S:0}
C.bcS.prototype={
$0(){var x=this.a
x.ay=x.ax=null},
$S:0}
C.bcQ.prototype={
$0(){var x=this.a,w=this.b,v=J.Q(w),u=v.h(w,"nome")
if(u==null)u=""
x.w.sah(0,u)
u=v.h(w,"cpf")
if(u==null)u=""
x.z.sah(0,u)
u=v.h(w,"telefone")
if(u==null)u=""
x.Q.sah(0,u)
u=v.h(w,"placa_cavalo")
if(u==null)u=""
x.x.sah(0,u)
w=v.h(w,"placa_reboque")
if(w==null)w=""
x.y.sah(0,w)},
$S:0}
C.bcP.prototype={
$1(d){if(d==null||A.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bcL.prototype={
$1(d){var x=null,w=J.Q(d),v=J.U(w.h(d,"id"))
w=w.h(d,"nome")
return B.d0(B.p(w==null?"":w,x,x,x,x,x,x,x,x,x),!0,v,y.N)},
$S:61}
C.bcM.prototype={
$1(d){var x=this.a
x.t(new C.bcK(x,d))},
$S:11}
C.bcK.prototype={
$0(){var x=this.a,w=this.b
w.toString
x.ax=B.bu(w,null)
x.ay=J.e(A.c.iw(x.at,new C.bcI(w),new C.bcJ()),"nome")},
$S:0}
C.bcI.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.bcJ.prototype={
$0(){return B.A(["nome",""],y.N,y.z)},
$S:18}
C.bcN.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bcO.prototype={
$1(d){if(d==null||A.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bcW.prototype={
$0(){var x=this.a
return x.t(new C.bcV(x))},
$S:0}
C.bcV.prototype={
$0(){var x=this.a
return x.CW=!x.CW},
$S:0}
C.bcX.prototype={
$0(){var x=this.a
return x.t(new C.bcU(x))},
$S:0}
C.bcU.prototype={
$0(){var x=this.a
return x.cx=!x.cx},
$S:0}
C.bcY.prototype={
$0(){var x=this.a
return x.t(new C.bcT(x))},
$S:0}
C.bcT.prototype={
$0(){var x=this.a
return x.cy=!x.cy},
$S:0};(function aliases(){var x=C.a_1.prototype
x.aB3=x.l})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.UH.prototype,"gaHX","aHY",0)
x(w,"gaHT","MB",1)
x(w,"gaHU","aHV",0)
x(w,"gaHW","Fc",1)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.vp,B.W)
w(C.a_1,B.a9)
w(C.UH,C.a_1)
v(B.d_,[C.bcR,C.bcS,C.bcQ,C.bcK,C.bcJ,C.bcW,C.bcV,C.bcX,C.bcU,C.bcY,C.bcT])
v(B.d9,[C.bcP,C.bcL,C.bcM,C.bcI,C.bcN,C.bcO])
x(C.a_1,B.co)})()
B.dC(b.typeUniverse,JSON.parse('{"vp":{"W":[],"o":[]},"UH":{"a9":["vp"]}}'))
var y=(function rtii(){var x=B.Y
return{E:x("v<aS>"),t:x("v<X<i,@>>"),s:x("v<i>"),V:x("v<d7>"),p:x("v<o>"),w:x("b_<fp>"),P:x("X<i,@>"),N:x("i"),q:x("f0"),z:x("@"),H:x("~")}})();(function constants(){G.aNS=new B.aa("Carregamento",null,A.b7,null,null,null,null,null,null,null,null)})()};
(a=>{a["O3zUcGv97oxNMGu5fRef0FMGTHI="]=a.current})($__dart_deferred_initializers__);