((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,E,I,K,L,M,N,G,O,P,Q,R,S,T,U,C={
cjl(d){return A.kH("mensagens",new C.aGa(d),null,new C.aGb(d),!0)},
aFC(d){return C.ciR(d)},
ciR(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aFC=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aH("https://api-omnilog.omnyatech.com.br/api/mensagens/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dv(f,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aFC)
case 7:q=a2
p=new A.aj(Date.now(),0,!1)
p.bk(r)
j=q
o=E.jz(A.b3(A.b2(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&E.Fn(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bA(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.M(a0)
j=A.au("Erro ao converter dados de mensagens: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar mensagens: "+A.b3(A.b2(j.e)).al(0,j.w)}l=g
j=A.au(l)
throw A.i(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.M(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFC,v)},
aFS(d,e){return C.cj4(d,e)},
cj4(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFS=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.a,0,null)
k=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f5(l,B.O.hC(d),n),$async$aFS)
case 7:k=g
q=new A.aj(Date.now(),0,!1)
q.bk(r)
n=k.b
if(!(n>=200&&n<300)){n=A.au("Erro ao cadastrar mensagem: "+k.go_(0))
throw A.i(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.M(j)
A.d(p)
if(k!=null){n=k
o=E.jz(A.b3(A.b2(n.e)).al(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFS,v)},
aFX(d,e){return C.cj9(d,e)},
cj9(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFX=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.a+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(A_.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aFX)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bk(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b3(A.b2(o.e)).al(0,o.w)
o=A.au("Erro "+r.b+": "+J.e_(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.M(l)
o=A.au("Erro ao deletar mensagem: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFX,v)},
aGa:function aGa(d){this.a=d},
aGb:function aGb(d){this.a=d},
A3:function A3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W7:function W7(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=null
_.f=""
_.r=e
_.w=f
_.x=g
_.y=h
_.cC$=i
_.a6$=j
_.c=_.a=null},
bgD:function bgD(d,e){this.a=d
this.b=e},
bgE:function bgE(d){this.a=d},
bgF:function bgF(){},
bgy:function bgy(){},
bgz:function bgz(d){this.a=d},
bgx:function bgx(d,e){this.a=d
this.b=e},
bgA:function bgA(){},
bgB:function bgB(d,e){this.a=d
this.b=e},
bgC:function bgC(){},
bgG:function bgG(d){this.a=d},
bgH:function bgH(){},
a0N:function a0N(){},
cog(d,e,f,g){return new C.xm(e,d,f,g,null)},
xm:function xm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Yy:function Yy(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=!0
_.fD$=h
_.fE$=i
_.cC$=j
_.a6$=k
_.c=_.a=null},
bCJ:function bCJ(d){this.a=d},
bCC:function bCC(d){this.a=d},
bCD:function bCD(d){this.a=d},
bCI:function bCI(d){this.a=d},
bCE:function bCE(d,e){this.a=d
this.b=e},
bCB:function bCB(d,e){this.a=d
this.b=e},
bCH:function bCH(){},
bCF:function bCF(d){this.a=d},
bCG:function bCG(d){this.a=d},
bCw:function bCw(){},
bCA:function bCA(d){this.a=d},
bCx:function bCx(){},
bCz:function bCz(d,e){this.a=d
this.b=e},
bCy:function bCy(d,e){this.a=d
this.b=e},
bCP:function bCP(d,e){this.a=d
this.b=e},
bCN:function bCN(d){this.a=d},
bCO:function bCO(d){this.a=d},
bCQ:function bCQ(d,e){this.a=d
this.b=e},
bCL:function bCL(d){this.a=d},
bCM:function bCM(d,e){this.a=d
this.b=e},
bCK:function bCK(d){this.a=d},
a1S:function a1S(){},
a1T:function a1T(){}},D,V,W,X,Y,Z,A_,H,A0
J=c[1]
A=c[0]
B=c[2]
F=c[63]
E=c[71]
I=c[75]
K=c[85]
L=c[74]
M=c[60]
N=c[92]
G=c[54]
O=c[78]
P=c[154]
Q=c[183]
R=c[55]
S=c[127]
T=c[168]
U=c[76]
C=a.updateHolder(c[20],C)
D=c[182]
V=c[157]
W=c[79]
X=c[97]
Y=c[100]
Z=c[116]
A_=c[80]
H=c[124]
A0=c[184]
C.A3.prototype={
a0(){var w=null,v=A.a([],x.t),u=A.hN(0,w,w),t=$.ag()
return new C.W7(v,new A.aY(w,x.w),u,new A.ac(B.q,t),new A.ac(B.q,t),w,w)}}
C.W7.prototype={
ai(){this.aG()
this.NK()},
k(){var w,v,u=this
u.w.k()
w=u.x
v=$.ag()
w.B$=v
w.E$=0
w=u.y
w.B$=v
w.E$=0
u.aET()},
NK(){var w=0,v=A.n(x.H),u=this,t
var $async$NK=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(F.oU(u.a.c),$async$NK)
case 2:u.q(new t.bgD(u,e))
return A.l(null,v)}})
return A.m($async$NK,v)},
adB(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?B.aw:B.b6,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aLK(d){return this.adB(d,!1)},
I9(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o
var $async$I9=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.r.gZ().eE()){w=1
break}w=6
return A.c(C.aFS(A.D(["cliente_id",t.e,"title",t.f,"texto",B.c.a_(t.y.a.a),"user_id",t.a.d],x.N,x.X),t.a.c),$async$I9)
case 6:w=e?3:5
break
case 3:if(t.c==null){w=1
break}s=A.d(J.e(B.d.iG(t.d,new C.bgE(t),new C.bgF()),"nome"))
r=t.f
q=t.a
p=q.e
o=q.d
w=7
return A.c(A.dD(q.c,"mensagens","Nova mensagem cadastrada: "+s+" - "+r+" por "+p,"mensagem",o,p,"",null,null,null),$async$I9)
case 7:t.aLK("Mensagem cadastrada com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).av(null)
w=4
break
case 5:if(t.c==null){w=1
break}t.adB("Erro ao cadastrar mensagem",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$I9,v)},
aLI(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Z
u=A.u(12)
t=A.aO(v?B.H:B.L,B.p,1)
s=o.e
r=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.B(B.c0,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.R(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
q=o.d
p=A.a9(q).i("a0<1,bN<z>>")
q=A.H(new A.a0(q,new C.bgy(),p),p.i("ar.E"))
p=v?B.A:B.h
return A.A(n,A.dL(r,p,n,n,s,!0,q,n,new C.bgz(o),n,n,new C.bgA(),n,x.S),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.aI,n,n,n,n)},
aLJ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Z
u=A.u(12)
t=A.aO(v?B.H:B.L,B.p,1)
s=A.a([e],x.E)
r=A.R(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.B(f,w.cy,o,20)
p=A.p("*",o,o,o,o,o,A.R(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
q=A.bu(o,B.a8,o,B.b9,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,q,o,o,o,o,o,o,new A.a_(B.U,p,o),o,o,o,o,o)
return A.A(o,A.cy(!0,!1,d,q,!0,o,!1,o,o,s,o,o,o,1,o,!1,new C.bgB(this,d),o,o,o,o,!1,o,r,B.Q,B.a5,o,new C.bgC()),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.aI,o,o,o,o)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d),i=j.ax.a===B.v,h=i?B.aG:B.h,g=A.bj(k,k,k,A.B(B.da,i?B.h:B.l,k,k),k,k,new C.bgG(d),k,k,k,k),f=l.gb6Z(),e=x.p
g=A.cB(A.a([A.A(k,A.bj(k,k,k,A.B(B.nT,i?B.h:B.l,k,k),k,k,f,k,k,k,"Salvar mensagem"),B.j,k,k,k,k,k,Y.cX,k,k,k,k)],e),h,k,k,0,k,k,g,D.aRd,k)
if(l.d.length===0)h=B.be
else{h=l.w
w=A.a([B.l,B.l.af(0.7)],x.O)
v=A.u(16)
w=A.A(k,A.N(A.a([A.A(k,D.ah6,B.j,k,k,new A.G(B.h.af(0.2),k,k,A.u(8),k,k,B.m),k,k,k,B.aJ,k,k,k),B.bL,A.ae(A.W(A.a([D.aNT,B.bs,A.p("Crie uma mensagem para compartilhar com os contatos",k,k,k,k,k,A.R(k,k,B.h.af(0.9),k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],e),B.z,B.f,B.i,0,B.n),1)],e),B.k,B.f,B.i,0,k),B.j,k,k,new A.G(k,k,k,v,k,new A.it(B.dp,B.eW,B.cp,w,k,k),B.m),k,k,B.aI,B.E,k,k,k)
v=i?B.am:B.h
u=A.u(16)
t=A.a([new A.aR(0,B.Y,j.go.af(0.05),B.aK,10)],x.V)
s=l.aLI()
r=l.aLJ(l.x,new U.ci(),T.B3,"T\xedtulo",!0)
q=i?B.A:B.Z
p=A.u(12)
o=A.aO(i?B.H:B.L,B.p,1)
n=A.R(k,k,i?B.h:k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
m=j.cy
h=A.kU(A.cU(A.eh(k,A.W(A.a([w,A.A(k,A.W(A.a([s,r,A.A(k,A.cy(!0,!1,l.y,A.bu(k,B.a8,k,B.b9,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.R(k,k,m.af(0.5),k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),"Digite o conte\xfado da mensagem...",k,k,k,k,k,k,k,k,"Mensagem",!0,!0,!1,k,new A.a_(B.U,A.B(D.afE,m,k,20),k),k,k,k,k,k,k,new A.a_(B.U,A.p("*",k,k,k,k,k,A.R(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k),k,k,k,k,k),!0,k,!1,k,k,k,k,k,k,12,6,!1,k,k,k,k,k,!1,k,n,B.Q,B.a5,k,new C.bgH()),B.j,k,k,new A.G(q,k,o,p,k,k,B.m),k,k,B.aI,k,k,k,k)],e),B.k,B.f,B.i,0,B.n),B.j,k,k,new A.G(v,k,k,u,t,k,B.m),k,k,k,B.E,k,k,k),B.bx,A.A(k,A.e0(K.qO,D.aOY,f,A.c6(k,k,B.F,k,k,k,0,k,k,B.h,k,k,k,k,new A.am(A.u(12),B.o),k,k,k,k,k)),B.j,k,k,k,k,56,B.aI,k,k,k,1/0)],e),B.k,B.f,B.i,0,B.n),l.r),h,B.K,B.E,k,k,B.af),h,k)}return A.cm(g,j.fx,h,k,k,k)}}
C.a0N.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.xm.prototype={
a0(){var w=null,v=x.t,u=A.a([],v),t=A.a([],v)
v=A.a([],v)
return new C.Yy(u,t,v,new A.ac(B.q,$.ag()),w,w,w,w)}}
C.Yy.prototype={
ai(){var w=this
w.aG()
w.O3()
w.lX(A.cT(["mensagens"],x.N),w.gaMz())
w.w.ac(0,w.gake())},
k(){var w=this,v=w.w
v.O(0,w.gake())
v.B$=$.ag()
v.E$=0
v=w.r
if(v!=null)v.k()
w.aG_()},
b2H(){if(this.c==null)return
this.q(new C.bCJ(this))},
O3(){var w=0,v=A.n(x.H),u,t=this
var $async$O3=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.q(new C.bCC(t))
w=3
return A.c(A.im(A.a([t.xS(),t.Qd()],x.M),!1,x.H),$async$O3)
case 3:if(t.c==null){w=1
break}t.q(new C.bCD(t))
case 1:return A.l(u,v)}})
return A.m($async$O3,v)},
agn(){var w,v=this,u=B.c.a_(v.w.a.a.toLowerCase()),t=v.d
if(u.length===0)v.f=A.bA(t,!0,x.P)
else{w=A.a9(t).i("at<1>")
t=A.H(new A.at(t,new C.bCI(u),w),w.i("r.E"))
v.f=t}},
xS(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$xS=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cjl(r.a.c),$async$xS)
case 7:q=e
if(r.c==null){w=1
break}r.q(new C.bCE(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
r.Qf("Erro ao carregar mensagens: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xS,v)},
Qd(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Qd=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(F.oU(r.a.c),$async$Qd)
case 7:q=e
if(r.c==null){w=1
break}r.q(new C.bCB(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
r.Qf("Erro ao carregar clientes: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Qd,v)},
Qf(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.p(d,u,u,u,u,u,u,u,u,u)
v=e?B.nw:B.l
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.ao,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
Qe(d){return this.Qf(d,!1)},
vv(d){return this.aNu(d)},
aNu(d){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$vv=A.j(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=J.S(d)
n=o.h(d,"texto")
m=o.h(d,"imagem")
w=m!=null&&B.c.cq(J.J(m),"data:image")?2:4
break
case 2:w=5
return A.c(A.k_(new A.j9(m)),$async$vv)
case 5:s.Qe("Imagem copiada para \xe1rea de transfer\xeancia")
w=3
break
case 4:w=n!=null&&J.J(n).length!==0?6:7
break
case 6:r=A.aH("https://wa.me/?text="+A.iB(4,n,B.aV,!1),0,null)
u=9
w=12
return A.c(L.l7(r),$async$vv)
case 12:q=f
w=q?13:15
break
case 13:w=16
return A.c(W.iC(r,X.dM),$async$vv)
case 16:w=14
break
case 15:w=17
return A.c(A.k_(new A.j9(n)),$async$vv)
case 17:s.Qe("Texto copiado para \xe1rea de transfer\xeancia")
case 14:u=1
w=11
break
case 9:u=8
l=t.pop()
w=18
return A.c(A.k_(new A.j9(n)),$async$vv)
case 18:s.Qe("Texto copiado para \xe1rea de transfer\xeancia")
w=11
break
case 8:w=1
break
case 11:case 7:case 3:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$vv,v)},
Bd(d){return this.aPs(d)},
aPs(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Bd=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bCH(),o,null,!0,x.y),$async$Bd)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(C.aFX(r.a.c,d),$async$Bd)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.xS(),$async$Bd)
case 11:r.Qe("Mensagem exclu\xedda com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.M(n)
r.Qf("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bd,v)},
aIz(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.C(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.Q)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.J(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aE(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bP<1>")
p=A.H(new A.bP(l,w),w.i("r.E"))
B.d.iw(p)
o=A.C(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.Q)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
B.d.eW(m,new C.bCw())
o.n(0,q,m)}return o},
b0Z(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.u(12)
v=w.go
v=A.a([new A.aR(0,B.Y,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.aK,10)],x.V)
u=this.w
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.B(B.bg,r,p,p)
return A.A(p,A.h8(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,N.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar mensagens...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(Z.db,r,p,p),p,p,new C.bCA(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a5,p,p,p,p),B.j,p,p,new A.G(w.at,p,p,o,v,p,B.m),p,p,B.E,p,p,p,p)},
aJK(){var w,v,u,t,s,r=this,q=null
if(r.e.length===0||r.r==null)return B.b5
w=r.c
w.toString
w=A.y(w)
v=r.r
v.toString
u=r.c
u.toString
u=A.y(u)
t=r.e
s=A.a9(t).i("a0<1,i5>")
t=A.H(new A.a0(t,new C.bCx(),s),s.i("ar.E"))
return A.A(q,G.aig(v,new A.G(q,q,new A.eX(B.o,B.o,new A.aT(B.l,3,B.p,-1),B.o),q,q,q,B.m),B.l,!0,B.l,B.mN,q,t,u.cy,q),B.j,w.fx,q,q,q,q,q,q,q,q,q)},
ajH(){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r)
r=w.cy
v=A.B(D.aeP,A.U(B.e.R(76.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255),s,80)
u=w.ok
t=u.r
t=A.p("Nenhuma mensagem encontrada",s,s,s,s,s,t==null?s:t.aO(r),s,s,s)
u=u.z
return A.bx(A.W(A.a([v,B.T,t,B.a2,A.p("Comece adicionando uma nova mensagem",s,s,s,s,s,u==null?s:u.aO(A.U(B.e.R(178.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255)),s,s,s)],x.p),B.k,B.aD,B.i,0,B.n),s,s)},
aKr(d){var w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
w=A.y(o)
o=A.u(12)
v=A.u(12)
u=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
t=A.u(10)
t=A.A(p,A.B(D.J0,B.l,p,20),B.j,p,p,new A.G(u,p,p,t,p,p,B.m),p,40,p,p,p,p,40)
u=J.e(d,"title")
if(u==null)u="Sem t\xedtulo"
s=w.ok
r=s.w
u=A.p(u,p,p,p,p,p,r==null?p:r.n3(B.aj),p,p,p)
s=s.Q
if(s==null)s=p
else{r=w.cy
r=s.aO(A.U(B.e.R(178.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255))
s=r}r=x.p
r=A.a([t,B.M,A.ae(A.W(A.a([u,B.bs,A.p("Toque para compartilhar",p,p,p,p,p,s,p,p,p)],r),B.z,B.f,B.i,0,B.n),1)],r)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),q.a.d))r.push(A.bj(p,p,p,D.ah4,p,p,new C.bCy(q,d),p,p,p,p))
return A.A(p,A.cK(!1,B.P,!0,o,A.cO(!1,v,!0,A.A(p,A.N(r,B.k,B.f,B.i,0,p),B.j,p,p,p,p,p,p,B.E,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.bCz(q,d),p,p,p,p,p,p,p),B.j,w.at,0,p,p,p,p,p,B.aP),B.j,p,p,p,p,p,B.d9,p,p,p,p)},
I(d){var w,v,u,t,s=this,r=null,q=A.y(d),p=q.ax.a===B.v,o=p?B.aG:B.h,n=q.ok.r
if(n==null)n=r
else n=n.bfA(p?B.h:B.l,20,B.R)
n=A.p("Mensagens",r,r,r,r,r,n,r,r,r)
p=p?B.h:B.l
w=x.p
v=A.a([],w)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),s.a.d))v.push(A.bj(r,r,r,A.B(P.qA,B.l,r,r),r,r,new C.bCP(s,d),r,r,r,r))
p=A.cB(v,o,r,r,0,r,new A.eF(r,r,r,r,r,p,r,r,r),r,n,r)
if(s.x)o=B.be
else{o=s.b0Z()
n=s.aJK()
v=s.e
if(v.length===0||s.f.length===0)v=s.ajH()
else{u=s.r
if(u!=null){t=A.a9(v).i("a0<1,o>")
v=A.H(new A.a0(v,new C.bCQ(s,q),t),t.i("ar.E"))
v=R.aii(v,u)}else v=s.ajH()}w=A.W(A.a([o,n,A.ae(v,1)],w),B.k,B.f,B.i,0,B.n)
o=w}return A.cm(p,q.fx,o,r,r,r)}}
C.a1S.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a1T.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFZ()}}
var z=a.updateTypes(["ah<~>()","~()","i5(V<f,@>)","A3(P)"])
C.aGa.prototype={
$0(){return C.aFC(this.a)},
$S:17}
C.aGb.prototype={
$0(){return I.t5("/mensagens/s",this.a)},
$S:17}
C.bgD.prototype={
$0(){this.a.d=A.bA(this.b,!0,x.P)},
$S:0}
C.bgE.prototype={
$1(d){return J.h(J.e(d,"id"),this.a.e)},
$S:2}
C.bgF.prototype={
$0(){return A.D(["nome","Cliente"],x.N,x.z)},
$S:18}
C.bgy.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
v=v.h(d,"nome")
return A.cs(A.p(v==null?"":v,w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:40}
C.bgz.prototype={
$1(d){var w=this.a
return w.q(new C.bgx(w,d))},
$S:42}
C.bgx.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bgA.prototype={
$1(d){return d==null?"Selecione um cliente":null},
$S:88}
C.bgB.prototype={
$1(d){var w=this.a
if(this.b===w.x)w.f=d.toUpperCase()},
$S:6}
C.bgC.prototype={
$1(d){if(d==null||B.c.a_(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bgG.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bgH.prototype={
$1(d){if(d==null||B.c.a_(d).length===0)return"Escreva a mensagem"
return null},
$S:3}
C.bCJ.prototype={
$0(){this.a.agn()},
$S:0}
C.bCC.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bCD.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bCI.prototype={
$1(d){var w=J.e(d,"title")
return B.c.p(J.J(w==null?"":w).toLowerCase(),this.a)},
$S:2}
C.bCE.prototype={
$0(){var w=this.a
w.d=A.bA(this.b,!0,x.P)
w.agn()},
$S:0}
C.bCB.prototype={
$0(){var w=this.a,v=A.bA(this.b,!0,x.P)
w.e=v
v=v.length
if(v!==0)w.r=M.Uc(null,0,v,w)
else w.r=null},
$S:0}
C.bCH.prototype={
$1(d){var w=null,v=A.u(16)
return A.dH(A.a([A.cF(B.bo,new C.bCF(d),w),A.dX(H.cS,new C.bCG(d),A.c6(w,w,B.nw,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],x.p),w,D.aPh,w,new A.am(v,B.o),H.dG)},
$S:12}
C.bCF.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bCG.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bCw.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.J(v==null?"":v)
w=J.e(e,"title")
return B.c.bX(v.toLowerCase(),J.J(w==null?"":w).toLowerCase())},
$S:20}
C.bCA.prototype={
$0(){this.a.w.ba(0,B.a_)},
$S:0}
C.bCx.prototype={
$1(d){var w=null,v=J.e(d,"nome")
return G.aif(A.p(v==null?"Cliente":v,w,1,B.aq,w,w,w,w,w,w))},
$S:z+2}
C.bCz.prototype={
$0(){return this.a.vv(this.b)},
$S:0}
C.bCy.prototype={
$0(){return this.a.Bd(J.e(this.b,"id"))},
$S:0}
C.bCP.prototype={
$0(){var w=this.a,v=A.di(new C.bCN(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.bCO(w),x.a)},
$S:0}
C.bCN.prototype={
$1(d){var w=this.a,v=w.a
return new C.A3(v.c,A.cI(v.e,null,null),w.a.f,null)},
$S:z+3}
C.bCO.prototype={
$1(d){var w=this.a
if(w.c!=null)w.xS()},
$S:21}
C.bCQ.prototype={
$1(d){var w=null,v=J.e(d,"id"),u=this.a,t=u.f,s=A.a9(t).i("at<1>"),r=A.H(new A.at(t,new C.bCL(v),s),s.i("r.E"))
if(r.length===0){u=this.b
t=u.cy
s=A.B(S.qC,A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255),w,60)
u=u.ok.y
return A.bx(A.W(A.a([s,B.T,A.p("Nenhuma mensagem para este cliente",w,w,w,w,w,u==null?w:u.aO(t),w,w,w)],x.p),B.k,B.aD,B.i,0,B.n),w,w)}t=u.aIz(r)
s=A.x(t).i("cG<1,2>")
s=A.eQ(new A.cG(t,s),new C.bCM(u,this.b),s.i("r.E"),x.I)
u=A.H(s,A.x(s).i("r.E"))
return A.n2(u,B.E,w,!1)},
$S:107}
C.bCL.prototype={
$1(d){return J.h(J.e(d,"cliente_id"),this.a)},
$S:2}
C.bCM.prototype={
$1(d){var w=null,v=this.b.ok.w
v=v==null?w:v.n3(B.R)
v=A.a([new A.a_(Q.zN,A.p(d.a,w,w,w,w,w,v,w,w,w),w)],x.p)
B.d.S(v,J.cV(d.b,new C.bCK(this.a),x.l))
v.push(B.a2)
return A.W(v,B.z,B.f,B.i,0,B.n)},
$S:208}
C.bCK.prototype={
$1(d){return this.a.aKr(d)},
$S:107};(function aliases(){var w=C.a0N.prototype
w.aET=w.k
w=C.a1S.prototype
w.aFZ=w.k
w=C.a1T.prototype
w.aG_=w.k})();(function installTearOffs(){var w=a._instance_0u
w(C.W7.prototype,"gb6Z","I9",0)
var v
w(v=C.Yy.prototype,"gake","b2H",1)
w(v,"gaMz","xS",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[C.aGa,C.aGb,C.bgD,C.bgF,C.bgx,C.bgG,C.bCJ,C.bCC,C.bCD,C.bCE,C.bCB,C.bCF,C.bCG,C.bCA,C.bCz,C.bCy,C.bCP])
v(A.Z,[C.A3,C.xm])
v(A.ab,[C.a0N,C.a1S])
u(C.W7,C.a0N)
v(A.dg,[C.bgE,C.bgy,C.bgz,C.bgA,C.bgB,C.bgC,C.bgH,C.bCI,C.bCH,C.bCx,C.bCN,C.bCO,C.bCQ,C.bCL,C.bCM,C.bCK])
u(C.a1T,C.a1S)
u(C.Yy,C.a1T)
u(C.bCw,A.fd)
w(C.a0N,A.cn)
w(C.a1S,A.cn)
w(C.a1T,O.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A3":{"Z":[],"o":[]},"W7":{"ab":["A3"]},"xm":{"Z":[],"o":[]},"Yy":{"ab":["xm"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/mensagens/"}
var x=(function rtii(){var w=A.Y
return{I:w("kF"),V:w("w<aR>"),O:w("w<O>"),M:w("w<ah<~>>"),t:w("w<V<f,@>>"),s:w("w<f>"),E:w("w<d2>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),P:w("V<f,@>"),a:w("bC"),N:w("f"),l:w("o"),q:w("fb"),y:w("K"),z:w("@"),S:w("z"),X:w("I?"),H:w("~")}})();(function constants(){D.aeP=new A.aa(57685,"MaterialIcons",!1)
D.afE=new A.aa(61252,"MaterialIcons",!1)
D.J0=new A.aa(61894,"MaterialIcons",!1)
D.ah4=new A.bl(V.jY,null,B.bW,null,null)
D.ah6=new A.bl(D.J0,28,B.h,null,null)
D.aNT=new A.a6("Nova Mensagem",null,A0.Ed,null,null,null,null,null,null,null,null)
D.aOY=new A.a6("SALVAR MENSAGEM",null,B.dk,null,null,null,null,null,null,null,null)
D.aPh=new A.a6("Esta a\xe7\xe3o n\xe3o pode ser desfeita.",null,null,null,null,null,null,null,null,null,null)
D.aRd=new A.a6("Nova Mensagem",null,B.b4,null,null,null,null,null,null,null,null)})()};
(a=>{a["9RRrEKjpYEEjH+/sm3wP+qbVnWs="]=a.current})($__dart_deferred_initializers__);