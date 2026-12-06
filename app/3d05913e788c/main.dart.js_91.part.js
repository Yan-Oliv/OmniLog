((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,H,F,I,K,L,M,N,E,O,D,P,Q,R,S,C={
cgc(d){return new C.xb(d,null)},
xb:function xb(d,e){this.c=d
this.a=e},
Y9:function Y9(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.ax=_.at=null
_.CW=_.ch=_.ay=!0
_.cP$=n
_.aa$=o
_.c=_.a=null},
bAL:function bAL(d,e){this.a=d
this.b=e},
bAM:function bAM(d){this.a=d},
bAK:function bAK(d,e){this.a=d
this.b=e},
bAJ:function bAJ(){},
bAF:function bAF(){},
bAG:function bAG(d){this.a=d},
bAE:function bAE(d,e){this.a=d
this.b=e},
bAC:function bAC(d){this.a=d},
bAD:function bAD(){},
bAH:function bAH(){},
bAI:function bAI(){},
bAQ:function bAQ(d){this.a=d},
bAP:function bAP(d){this.a=d},
bAR:function bAR(d){this.a=d},
bAO:function bAO(d){this.a=d},
bAS:function bAS(d){this.a=d},
bAN:function bAN(d){this.a=d},
a0g:function a0g(){}},G,T,U
J=c[1]
B=c[0]
A=c[2]
H=c[70]
F=c[99]
I=c[93]
K=c[94]
L=c[101]
M=c[154]
N=c[160]
E=c[102]
O=c[103]
D=c[72]
P=c[73]
Q=c[92]
R=c[95]
S=c[79]
C=a.updateHolder(c[7],C)
G=c[213]
T=c[61]
U=c[60]
C.xb.prototype={
a2(){var x=null,w=B.ic(0,x,x),v=$.ag()
return new C.Y9(new B.b_(x,y.o),w,new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),new B.ad(A.p,v),B.jm(x,x,"###.###.###-##"),B.a([],y.k),x,x)}}
C.Y9.prototype={
ak(){this.aH()
this.PP()},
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
v.aCq()},
PP(){var x=0,w=B.n(y.v),v,u=this,t
var $async$PP=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:x=3
return B.c(T.oj(u.a.c),$async$PP)
case 3:t=e
if(u.c==null){x=1
break}u.t(new C.bAL(u,t))
case 1:return B.l(v,w)}})
return B.m($async$PP,w)},
b2a(){var x=this,w=x.d.gZ()
if(w!=null)w.dr(0)
x.f.be(0,A.V)
x.r.be(0,A.V)
x.w.be(0,A.V)
x.x.be(0,A.V)
x.y.be(0,A.V)
x.z.be(0,A.V)
x.t(new C.bAM(x))
x.a12("Campos limpos com sucesso")},
PQ(d,e){var x,w,v=null,u=this.c
if(u==null)return
u=u.X(y.q).f
x=B.M(B.a([B.C(e?A.ax:A.b8,A.h,v,v),A.M,B.af(B.p(d,v,v,v,v,v,v,v,v,v),1)],y.u),A.k,A.f,A.i,0,v)
w=e?A.t:A.H
u.bH(B.c2(v,v,v,w,A.ap,A.x,v,x,v,A.aS,v,v,v,v,v,v,v,new B.am(B.u(8),A.o),v,v))},
a12(d){return this.PQ(d,!1)},
PO(){var x=0,w=B.n(y.v),v,u=this,t,s
var $async$PO=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=A.d.aL(u.w.a.a)
if(s.length===0){u.PQ("Informe o CPF do motorista",!0)
x=1
break}x=3
return B.c(U.tz(s,u.a.c),$async$PO)
case 3:t=e
if(t==null){if(u.c==null){x=1
break}u.PQ($.fX().a===A.bZ?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
x=1
break}u.t(new C.bAK(u,t))
u.a12("Dados do motorista carregados")
case 1:return B.l(v,w)}})
return B.m($async$PO,w)},
ajU(){var x=this,w=x.ax
if(w==null)w=""
return"*SOLICITA\xc7\xc3O SM:* "+w+"\n\nDT: "+x.f.a.a+"\nMOTORISTA: "+x.r.a.a+"\nCPF: "+x.w.a.a+"\nPLACA CAVALO: "+x.x.a.a+"\nPLACA CARRETA: "+x.y.a.a+"\nROTA: "+x.z.a.a+"\n    "},
b27(){if(this.d.gZ().eD()){B.kf(new B.jh(this.ajU()))
this.a12("Mensagem copiada para a \xe1rea de transfer\xeancia")}},
H9(){var x=0,w=B.n(y.v),v,u=this,t
var $async$H9=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:x=u.d.gZ().eD()?3:4
break
case 3:t="https://wa.me/?text="+B.iG(4,u.ajU(),A.aY,!1)
x=8
return B.c(H.kH(B.aK(t,0,null)),$async$H9)
case 8:x=e?5:7
break
case 5:x=9
return B.c(P.jy(B.aK(t,0,null),Q.e5),$async$H9)
case 9:x=6
break
case 7:if(u.c==null){x=1
break}u.PQ("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 6:case 4:case 1:return B.l(v,w)}})
return B.m($async$H9,w)},
a11(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
x=B.w(n)
n=x.ax.a===A.v?A.an:A.h
w=B.u(16)
v=x.go
v=B.a([new B.aS(0,A.X,B.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),A.aJ,10)],y.c)
u=B.R(13,A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
t=B.u(16)
s=B.R(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
r=B.u(10)
r=B.B(o,B.C(e,A.l,o,20),A.j,o,o,new B.G(s,o,o,r,o,o,A.m),o,o,o,A.aL,o,o,o)
s=B.af(B.p(h,o,o,o,o,o,A.aA,o,o,o),1)
q=f?A.e3:A.e2
p=y.u
p=B.a([B.cS(!1,A.ey,!0,B.B(o,B.M(B.a([r,A.M,s,B.C(q,x.cy,o,o)],p),A.k,A.f,A.i,0,o),A.j,o,o,new B.G(u,o,o,t,o,o,A.m),o,o,o,A.E,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,g,o,o,o,o,o,o,o)],p)
if(f)p.push(new B.a4(A.E,B.a_(d,A.z,A.f,A.i,0,A.n),o))
return B.B(o,B.a_(p,A.k,A.f,A.i,0,A.n),A.j,o,o,new B.G(n,o,o,w,v,o,A.m),o,o,A.aI,o,o,o,o)},
H8(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=this.c
o.toString
x=B.w(o)
w=x.ax.a===A.v
o=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=B.a([e],y.y)
s=B.S(p,p,w?A.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=x.cy
q=B.C(f,r,p,20)
r=B.bC(p,A.aa,p,A.bc,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new B.a4(A.a2,B.p("*",p,p,p,p,p,B.S(p,p,A.t,p,p,p,p,p,p,p,p,16,p,p,A.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new B.a4(A.a2,B.p("opcional",p,p,p,p,p,B.S(p,p,r,p,p,p,p,p,p,p,p,12,A.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return B.B(p,B.cM(!0,!1,d,r,!0,p,!1,p,p,t,p,A.aM,p,1,p,!1,p,p,p,p,p,!1,p,s,A.P,A.a8,p,h?new C.bAJ():p),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.a0,p,p,p,p)},
b23(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=B.w(n)
w=x.ax.a===A.v
n=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=p.at
t=t==null?o:A.b.j(t)
s=p.as
r=B.a7(s).i("a5<1,c3<i>>")
s=B.I(new B.a5(s,new C.bAF(),r),r.i("as.E"))
r=B.bC(o,A.aa,o,A.bp,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"Cliente",!0,!0,!1,o,B.C(A.c0,x.cy,o,20),o,o,o,o,o,o,new B.a4(A.a2,B.p("*",o,o,o,o,o,B.S(o,o,A.t,o,o,o,o,o,o,o,o,16,o,o,A.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),o,o,o,o,o)
q=w?A.D:A.h
return B.B(o,B.dW(r,q,o,o,o,!0,s,o,new C.bAG(p),o,new C.bAH(),t,y.w),A.j,o,o,new B.G(n,o,u,v,o,o,A.m),o,o,A.a0,o,o,o,o)},
b24(){var x,w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
x=B.w(o)
w=x.ax.a===A.v
o=w?A.D:A.a5
v=B.u(12)
u=B.aX(w?A.L:A.Q,A.r,1)
t=B.a([q.Q],y.y)
s=B.S(p,p,w?A.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=B.af(B.cM(!0,!1,q.w,B.bC(p,A.aa,p,A.bc,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"CPF do Motorista",!0,!0,!1,p,B.C(I.cN,x.cy,p,20),p,p,p,p,p,p,new B.a4(A.a2,B.p("*",p,p,p,p,p,B.S(p,p,A.t,p,p,p,p,p,p,p,p,16,p,p,A.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,t,p,p,p,1,p,!1,p,p,p,p,p,!1,p,s,A.P,A.a8,p,new C.bAI()),1)
t=B.R(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
r=B.u(8)
return B.B(p,B.M(B.a([s,B.B(p,B.bn(p,p,p,B.C(K.li,A.l,p,p),p,p,q.gb25(),p,p,p,"Buscar motorista por CPF"),A.j,p,p,new B.G(t,p,p,r,p,p,A.m),p,p,R.cZ,p,p,p,p)],y.u),A.k,A.f,A.i,0,p),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.a0,p,p,p,p)},
I(d){var x,w,v,u,t=this,s=null,r=B.w(d),q=r.ax.a===A.v,p=q?A.aF:A.h,o=y.u
p=B.cD(B.a([B.B(s,B.bn(s,s,s,B.C(S.fT,q?A.h:A.l,s,s),s,s,t.gb29(),s,s,s,"Limpar campos"),A.j,s,s,s,s,s,A.eV,s,s,s,s)],o),p,s,s,0,s,s,s,G.aN4,s)
x=t.e
w=t.ay
w=t.a11(B.a([t.b23()],o),A.c0,w,new C.bAQ(t),"Informa\xe7\xf5es do Cliente")
v=t.ch
v=t.a11(B.a([t.b24(),t.H8(t.r,new D.ct(),A.b0,"Nome do Motorista",!0)],o),A.b0,v,new C.bAR(t),"Informa\xe7\xf5es do Motorista")
u=t.CW
return B.cm(p,r.fx,B.lR(B.cX(B.ej(s,B.a_(B.a([w,v,t.a11(B.a([t.H8(t.f,new D.ct(),M.ij,"DT/ID",!0),t.H8(t.x,new D.ct(),F.jO,"Placa do Cavalo",!0),t.H8(t.y,new D.ct(),F.jN,"Placa da Carreta",!1),t.H8(t.z,new D.ct(),N.ni,"Rota",!0)],o),L.dk,u,new C.bAS(t),"Informa\xe7\xf5es do Ve\xedculo"),A.bD,B.M(B.a([B.af(B.B(s,B.e2(E.q9,E.x2,t.gb26(),B.cc(s,s,A.l,s,s,s,0,s,s,A.h,s,s,s,s,new B.am(B.u(12),A.o),s,s,s,s,s)),A.j,s,s,s,s,56,A.eV,s,s,s,s),1),B.af(B.B(s,B.e2(E.q8,O.os,t.gb28(),B.cc(s,s,A.H,s,s,s,0,s,s,A.h,s,s,s,s,new B.am(B.u(12),A.o),s,s,s,s,s)),A.j,s,s,s,s,56,E.pE,s,s,s,s),1)],o),A.k,A.f,A.i,0,s)],o),A.k,A.f,A.i,0,A.n),t.d),x,A.K,A.E,s,s,A.ag),x,s),s,s,s)}}
C.a0g.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var x=this,w=x.aa$
if(w!=null)w.O(0,x.gd0())
x.aa$=null
x.am()}}
var z=a.updateTypes(["~()","ah<~>()"])
C.bAL.prototype={
$0(){this.a.as=B.by(this.b,!0,y.F)},
$S:0}
C.bAM.prototype={
$0(){var x=this.a
x.ax=x.at=null},
$S:0}
C.bAK.prototype={
$0(){var x=this.a,w=this.b,v=J.Q(w),u=v.h(w,"nome")
if(u==null)u=""
x.r.sah(0,u)
u=v.h(w,"cpf")
if(u==null)u=""
x.w.sah(0,u)
u=v.h(w,"placa_cavalo")
if(u==null)u=""
x.x.sah(0,u)
w=v.h(w,"placa_reboque")
if(w==null)w=""
x.y.sah(0,w)},
$S:0}
C.bAJ.prototype={
$1(d){if(d==null||A.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bAF.prototype={
$1(d){var x=null,w=J.Q(d),v=J.U(w.h(d,"id"))
w=w.h(d,"nome")
return B.d0(B.p(w==null?"":w,x,x,x,x,x,x,x,x,x),!0,v,y.w)},
$S:61}
C.bAG.prototype={
$1(d){var x=this.a
x.t(new C.bAE(x,d))},
$S:11}
C.bAE.prototype={
$0(){var x=this.a,w=this.b
w.toString
x.at=B.bu(w,null)
x.ax=J.e(A.c.iw(x.as,new C.bAC(w),new C.bAD()),"nome")},
$S:0}
C.bAC.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.bAD.prototype={
$0(){return B.A(["nome",""],y.w,y.b)},
$S:18}
C.bAH.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bAI.prototype={
$1(d){if(d==null||A.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bAQ.prototype={
$0(){var x=this.a
return x.t(new C.bAP(x))},
$S:0}
C.bAP.prototype={
$0(){var x=this.a
return x.ay=!x.ay},
$S:0}
C.bAR.prototype={
$0(){var x=this.a
return x.t(new C.bAO(x))},
$S:0}
C.bAO.prototype={
$0(){var x=this.a
return x.ch=!x.ch},
$S:0}
C.bAS.prototype={
$0(){var x=this.a
return x.t(new C.bAN(x))},
$S:0}
C.bAN.prototype={
$0(){var x=this.a
return x.CW=!x.CW},
$S:0};(function aliases(){var x=C.a0g.prototype
x.aCq=x.l})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.Y9.prototype,"gb29","b2a",0)
x(w,"gb25","PO",1)
x(w,"gb26","b27",0)
x(w,"gb28","H9",1)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.xb,B.W)
w(C.a0g,B.a9)
w(C.Y9,C.a0g)
v(B.d_,[C.bAL,C.bAM,C.bAK,C.bAE,C.bAD,C.bAQ,C.bAP,C.bAR,C.bAO,C.bAS,C.bAN])
v(B.d9,[C.bAJ,C.bAF,C.bAG,C.bAC,C.bAH,C.bAI])
x(C.a0g,B.co)})()
B.dC(b.typeUniverse,JSON.parse('{"xb":{"W":[],"o":[]},"Y9":{"a9":["xb"]}}'))
var y=(function rtii(){var x=B.Y
return{c:x("v<aS>"),k:x("v<X<i,@>>"),y:x("v<d7>"),u:x("v<o>"),o:x("b_<fp>"),F:x("X<i,@>"),w:x("i"),q:x("f0"),b:x("@"),v:x("~")}})();(function constants(){G.aN4=new B.aa("Solicita\xe7\xe3o SM",null,A.b7,null,null,null,null,null,null,null,null)})()};
(a=>{a["Nc7ZCZwaVnBVOplcziglFr0uV7k="]=a.current})($__dart_deferred_initializers__);