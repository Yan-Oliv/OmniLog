((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,I,K,L,D,M,H,N,O,F,G,P,Q,R,C={
ccA(d){return new C.vM(d,null)},
vM:function vM(d,e){this.c=d
this.a=e},
Vr:function Vr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.CW=p
_.cx=q
_.cy=r
_.dx=_.db=!0
_.cM$=s
_.a9$=t
_.c=_.a=null},
biU:function biU(d){this.a=d},
biZ:function biZ(d,e){this.a=d
this.b=e},
biY:function biY(d){this.a=d},
biX:function biX(d,e){this.a=d
this.b=e},
biV:function biV(){},
biW:function biW(){},
bj1:function bj1(d){this.a=d},
bj0:function bj0(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj_:function bj_(d){this.a=d},
a_y:function a_y(){},
a1X:function a1X(){},
a3f:function a3f(d){this.a=d}},E,S,T,U,V,W,X
B=c[0]
A=c[2]
I=c[72]
K=c[96]
L=c[156]
D=c[104]
M=c[105]
H=c[155]
N=c[158]
O=c[157]
F=c[159]
G=c[74]
P=c[160]
Q=c[32]
R=c[55]
C=a.updateHolder(c[23],C)
E=c[154]
S=c[75]
T=c[94]
U=c[97]
V=c[81]
W=c[95]
X=c[62]
C.vM.prototype={
a1(){var x=null,w=B.hA(0,x,x),v=$.ag()
return new C.Vr(new B.aT(x,y.o),w,new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),new B.ad(A.q,v),B.jp(x,x,"###.###.###-##"),B.jp(x,x,"##.###.###/####-##"),B.jp(x,x,"(##) #####-####"),new R.kj(),x,x)}}
C.Vr.prototype={
am(){this.aH()
this.at.ae(0,this.gaFD())},
l(){var x,w,v=this
v.e.l()
x=v.f
w=x.B$=$.ag()
x.E$=0
x=v.r
x.B$=w
x.E$=0
x=v.w
x.B$=w
x.E$=0
x=v.x
x.B$=w
x.E$=0
x=v.y
x.B$=w
x.E$=0
x=v.z
x.B$=w
x.E$=0
x=v.Q
x.B$=w
x.E$=0
x=v.as
x.B$=w
x.E$=0
x=v.at
x.B$=w
x.E$=0
v.aC2()},
aaT(){this.t(new C.biU(this))},
aZ0(d){this.t(new C.biZ(this,d))},
aWF(){var x=this,w=x.d.gY()
if(w!=null)w.dm(0)
x.f.be(0,A.a_)
x.r.be(0,A.a_)
x.w.be(0,A.a_)
x.x.be(0,A.a_)
x.y.be(0,A.a_)
x.z.be(0,A.a_)
x.Q.be(0,A.a_)
x.as.be(0,A.a_)
x.at.be(0,A.a_)
x.t(new C.biY(x))
x.Z0("Campos limpos com sucesso")},
AC(d,e){var x,w,v=null,u=this.c
if(u==null)return
u=u.X(y.q).f
x=B.N(B.a([B.B(e?A.av:A.b2,A.h,v,v),A.M,B.ae(B.p(d,v,v,v,v,v,v,v,v,v),1)],y.u),A.k,A.f,A.i,0,v)
w=e?A.t:A.F
u.bH(B.c1(v,v,v,w,A.an,A.x,v,x,v,A.aO,v,v,v,v,v,v,v,new B.am(B.t(8),A.o),v,v))},
Z0(d){return this.AC(d,!1)},
Mu(){var x=0,w=B.n(y.v),v,u=this,t,s
var $async$Mu=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=A.c.a8(u.as.a.a)
if(s.length===0){u.AC("Informe o CPF do motorista",!0)
x=1
break}x=3
return B.c(X.tG(s,u.a.c),$async$Mu)
case 3:t=e
if(t==null){if(u.c==null){x=1
break}u.AC($.fY().a===A.c1?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
x=1
break}u.t(new C.biX(u,t))
u.Z0("Dados banc\xe1rios carregados")
case 1:return B.l(v,w)}})
return B.m($async$Mu,w)},
aeI(){var x,w,v,u,t=this,s=t.f.a.a
if(A.c.a8(s).length===0||A.c.a8(t.Q.a.a).length===0)return""
x="*DESCARGA - "+s+"*\n*DADOS BANC\xc1RIOS:*\n"
s=t.r.a.a
if(s.length!==0)x+="BANCO: "+s+"\n"
s=t.w.a.a
if(s.length!==0)x+="AG\xcaNCIA: "+s+"\n"
s=t.x.a.a
if(s.length!==0)x+="CONTA: "+s+"\n"
s=t.ax
if(s!=null&&t.y.a.a.length!==0){w=s==="E-MAIL"||s==="CHAVE ALEAT\xd3RIA"
v=t.y.a
u=w?v.a.toLowerCase():v.a
x+="PIX "+s+": "+u+"\n"}s=t.z.a.a
if(s.length!==0)x+="FAVORECIDO: "+s+"\n"
return x+("\n*VALOR:* "+t.Q.a.a)},
aKo(){var x=this.aeI()
if(x.length===0){this.AC("Preencha os campos obrigat\xf3rios",!0)
return}B.kh(new B.jj(x))
this.Z0("Mensagem copiada para a \xe1rea de transfer\xeancia")},
G6(){var x=0,w=B.n(y.v),v,u=this,t,s
var $async$G6=B.j(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=u.aeI()
if(s.length===0){u.AC("Preencha os campos obrigat\xf3rios",!0)
x=1
break}t="https://wa.me/?text="+B.iI(4,s,A.aZ,!1)
x=6
return B.c(I.kL(B.aK(t,0,null)),$async$G6)
case 6:x=e?3:5
break
case 3:x=7
return B.c(S.jB(B.aK(t,0,null),T.e7),$async$G6)
case 7:x=4
break
case 5:if(u.c==null){x=1
break}u.AC("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return B.l(v,w)}})
return B.m($async$G6,w)},
ad1(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
x=B.w(n)
n=x.ax.a===A.u?A.al:A.h
w=B.t(16)
v=x.go
v=B.a([new B.aQ(0,A.Y,B.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),A.aJ,10)],y.c)
u=B.T(13,A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
t=B.t(16)
s=B.T(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
r=B.t(10)
r=B.A(o,B.B(e,A.l,o,20),A.j,o,o,new B.G(s,o,o,r,o,o,A.m),o,o,o,A.aI,o,o,o)
s=B.ae(B.p(h,o,o,o,o,o,A.ax,o,o,o),1)
q=f?A.dq:A.dp
p=y.u
p=B.a([B.cO(!1,A.e2,!0,B.A(o,B.N(B.a([r,A.M,s,B.B(q,x.cy,o,o)],p),A.k,A.f,A.i,0,o),A.j,o,o,new B.G(u,o,o,t,o,o,A.m),o,o,o,A.E,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,g,o,o,o,o,o,o,o)],p)
if(f)p.push(new B.a0(A.E,B.Y(d,A.z,A.f,A.i,0,A.n),o))
return B.A(o,B.Y(p,A.k,A.f,A.i,0,A.n),A.j,o,o,new B.G(n,o,o,w,v,o,A.m),o,o,A.aD,o,o,o,o)},
Z_(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p=null,o=this.c
o.toString
x=B.w(o)
w=x.ax.a===A.u
o=w?A.A:A.X
v=B.t(12)
u=B.aO(w?A.I:A.O,A.p,1)
t=y.y
t=e!=null?B.a([e],t):B.a([],t)
s=B.R(p,p,w?A.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=x.cy
q=B.B(f,r,p,20)
r=B.bv(p,A.a7,p,A.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,h,!0,!0,!1,p,q,p,p,p,p,p,p,i?new B.a0(A.U,B.p("*",p,p,p,p,p,B.R(p,p,A.t,p,p,p,p,p,p,p,p,16,p,p,A.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new B.a0(A.U,B.p("opcional",p,p,p,p,p,B.R(p,p,r,p,p,p,p,p,p,p,p,12,A.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return B.A(p,B.cH(!0,!1,d,r,!0,p,!1,p,p,t,p,g,p,1,p,!1,p,p,p,p,p,!1,p,s,A.Q,A.a8,p,i?new C.biV():p),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.W,p,p,p,p)},
Ny(d,e,f,g,h){return this.Z_(d,e,f,A.at,g,h)},
ad2(d,e,f,g){return this.Z_(d,null,e,A.at,f,g)},
aHl(){var x,w,v,u,t,s,r,q,p=null,o=this.c
o.toString
x=B.w(o)
w=x.ax.a===A.u
o=w?A.A:A.X
v=B.t(12)
u=B.aO(w?A.I:A.O,A.p,1)
t=this.ax
s=y.t
s=B.H(new B.a3(E.asb,new C.biW(),s),s.i("ar.E"))
r=x.cy
r=B.bv(p,A.a7,p,A.bg,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"Tipo de Chave PIX",!0,!0,!1,p,B.B(H.eJ,r,p,20),p,p,p,p,p,p,new B.a0(A.U,B.p("opcional",p,p,p,p,p,B.R(p,p,r,p,p,p,p,p,p,p,p,12,A.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=w?A.A:A.h
return B.A(p,B.dE(r,q,p,p,p,!0,s,p,this.gaZ_(),p,p,p,t,y.w),A.j,p,p,new B.G(o,p,u,v,p,p,A.m),p,p,A.W,p,p,p,p)},
I(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.w(a0),f=g.ax.a===A.u,e=f?A.aF:A.h,d=y.u
e=B.cB(B.a([B.A(h,B.bk(h,h,h,B.B(V.fz,f?A.h:A.l,h,h),h,h,i.gaWE(),h,h,h,"Limpar campos"),A.j,h,h,h,h,h,A.eE,h,h,h,h)],d),e,h,h,0,h,h,h,E.aOh,h)
x=i.e
w=B.T(13,A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
v=B.t(16)
u=B.aO(B.T(51,A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255),A.p,1)
t=B.N(B.a([B.B(A.cv,A.l,h,20),A.Z,B.ae(B.p("Busca r\xe1pida de motorista",h,h,h,h,h,B.R(h,h,A.l,h,h,h,h,h,h,h,h,14,h,h,A.am,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),1)],d),A.k,A.f,A.i,0,h)
s=B.p("Preencha o CPF para carregar automaticamente os dados banc\xe1rios cadastrados do motorista",h,h,h,h,h,B.R(h,h,g.cy,h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
r=i.c
r.toString
q=B.w(r)
p=q.ax.a===A.u
r=p?A.A:A.X
o=B.t(12)
n=B.aO(p?A.I:A.O,A.p,1)
m=y.y
l=B.a([i.ch],m)
k=B.R(h,h,p?A.h:h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h)
j=q.cy
k=B.ae(B.cH(!0,!1,i.as,B.bv(h,A.a7,h,A.b6,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.R(h,h,B.T(A.e.R(178.5),j.k()>>>16&255,j.k()>>>8&255,j.k()&255),h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),"Use para buscar dados banc\xe1rios",h,h,h,h,h,h,h,h,"CPF do Motorista (opcional)",!0,!0,!1,h,B.B(W.c2,j,h,20),h,h,h,h,h,h,new B.a0(A.U,B.p("opcional",h,h,h,h,h,B.R(h,h,j,h,h,h,h,h,h,h,h,12,A.bY,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),h),h,h,h,h,h),!0,h,!1,h,h,l,h,h,h,1,h,!1,h,h,h,h,h,!1,h,k,A.Q,A.a8,h,h),1)
l=B.T(A.e.R(25.5),A.l.k()>>>16&255,A.l.k()>>>8&255,A.l.k()&255)
j=B.t(8)
v=B.A(h,B.Y(B.a([t,A.a4,s,A.ba,B.A(h,B.N(B.a([k,B.A(h,B.bk(h,h,h,B.B(K.lp,A.l,h,h),h,h,i.gaHD(),h,h,h,"Buscar dados banc\xe1rios do motorista"),A.j,h,h,new B.G(l,h,h,j,h,h,A.m),h,h,U.cU,h,h,h,h)],d),A.k,A.f,A.i,0,h),A.j,h,h,new B.G(r,h,n,o,h,h,A.m),h,h,A.W,h,h,h,h)],d),A.z,A.f,A.i,0,A.n),A.j,h,h,new B.G(w,h,u,v,h,h,A.m),h,h,A.aD,A.E,h,h,h)
u=i.db
u=i.ad1(B.a([i.Ny(i.f,new C.a3f(B.a([new G.cm(),new C.a1X()],m)),L.h_,"CTE",!0),i.Z_(i.Q,i.cy,O.is,A.bn,"Valor",!0)],d),N.hH,u,new C.bj1(i),"Informa\xe7\xf5es da Descarga")
m=i.dx
return B.cj(e,g.fx,B.ky(B.cR(B.eb(h,B.Y(B.a([v,u,i.ad1(B.a([i.Ny(i.r,new G.cm(),F.fZ,"Banco",!1),i.ad2(i.w,P.h0,"Ag\xeancia",!1),i.ad2(i.x,F.lt,"Conta",!1),i.aHl(),i.Ny(i.y,i.ay,H.eJ,"Chave PIX",!1),i.Ny(i.z,new G.cm(),A.aN,"Favorecido",!1)],d),F.fZ,m,new C.bj2(i),"Dados Banc\xe1rios"),A.bu,B.N(B.a([B.ae(B.A(h,B.dV(D.qe,D.x8,i.gaKn(),B.c4(h,h,A.l,h,h,h,0,h,h,A.h,h,h,h,h,new B.am(B.t(12),A.o),h,h,h,h,h)),A.j,h,h,h,h,56,A.eE,h,h,h,h),1),B.ae(B.A(h,B.dV(D.qc,M.ow,i.gaO3(),B.c4(h,h,A.F,h,h,h,0,h,h,A.h,h,h,h,h,new B.am(B.t(12),A.o),h,h,h,h,h)),A.j,h,h,h,h,56,D.pI,h,h,h,h),1)],d),A.k,A.f,A.i,0,h)],d),A.k,A.f,A.i,0,A.n),i.d),x,A.K,A.E,h,h,A.ag),x,h),h,h,h)}}
C.a_y.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var x=this,w=x.a9$
if(w!=null)w.O(0,x.gcX())
x.a9$=null
x.ao()}}
C.a1X.prototype={
ly(d,e){var x=B.ba(e.a,"*",""),w=x.length
return new B.ck(x,e.b.vM(w,w),A.aS)}}
C.a3f.prototype={
ly(d,e){var x,w,v
for(x=this.a,w=e,v=0;v<2;++v)w=x[v].ly(d,w)
return w}}
var z=a.updateTypes(["~()","ah<~>()","~(h?)"])
C.biU.prototype={
$0(){var x=this.a,w=x.at.a.a
x.ax=w
switch(w){case"CPF":x.ay=x.ch
break
case"CNPJ":x.ay=x.CW
break
case"CELULAR":x.ay=x.cx
break
default:x.ay=null}},
$S:0}
C.biZ.prototype={
$0(){var x=this.a,w=x.ax=this.b,v=w==null?"":w
x.at.sag(0,v)
x.y.be(0,A.a_)
switch(w){case"CPF":x.ay=x.ch
break
case"CNPJ":x.ay=x.CW
break
case"CELULAR":x.ay=x.cx
break
default:x.ay=null}},
$S:0}
C.biY.prototype={
$0(){return this.a.ax=null},
$S:0}
C.biX.prototype={
$0(){var x=this.a,w=x.at
Q.bXj(x.w,x.r,x.y,x.x,x.z,this.b,w)
x.ax=w.a.a
x.aaT()},
$S:0}
C.biV.prototype={
$1(d){if(d==null||A.c.a8(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.biW.prototype={
$1(d){var x=null
return B.cw(B.p(d,x,x,x,x,x,x,x,x,x),!0,d,y.w)},
$S:21}
C.bj1.prototype={
$0(){var x=this.a
return x.t(new C.bj0(x))},
$S:0}
C.bj0.prototype={
$0(){var x=this.a
return x.db=!x.db},
$S:0}
C.bj2.prototype={
$0(){var x=this.a
return x.t(new C.bj_(x))},
$S:0}
C.bj_.prototype={
$0(){var x=this.a
return x.dx=!x.dx},
$S:0};(function aliases(){var x=C.a_y.prototype
x.aC2=x.l})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=C.Vr.prototype,"gaFD","aaT",0)
w(v,"gaZ_","aZ0",2)
x(v,"gaWE","aWF",0)
x(v,"gaHD","Mu",1)
x(v,"gaKn","aKo",0)
x(v,"gaO3","G6",1)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.vM,B.X)
w(C.a_y,B.a9)
w(C.Vr,C.a_y)
v(B.d2,[C.biU,C.biZ,C.biY,C.biX,C.bj1,C.bj0,C.bj2,C.bj_])
v(B.db,[C.biV,C.biW])
v(B.d6,[C.a1X,C.a3f])
x(C.a_y,B.cl)})()
B.dB(b.typeUniverse,JSON.parse('{"vM":{"X":[],"o":[]},"Vr":{"a9":["vM"]},"a1X":{"d6":[]},"a3f":{"d6":[]}}'))
var y={c:B.W("v<aQ>"),y:B.W("v<d6>"),u:B.W("v<o>"),o:B.W("aT<fj>"),t:B.W("a3<h,bR<h>>"),w:B.W("h"),q:B.W("f0"),v:B.W("~")};(function constants(){var x=a.makeConstList
E.asb=x(["CPF","CNPJ","CELULAR","E-MAIL","CHAVE ALEAT\xd3RIA"],B.W("v<h>"))
E.aOh=new B.a8("Descarga",null,A.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["2+iKk4WAWxm5EFwoahO82xOKxaI="]=a.current})($__dart_deferred_initializers__);