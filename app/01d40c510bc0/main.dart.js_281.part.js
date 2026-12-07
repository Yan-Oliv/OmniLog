((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,I,K,L,M,N,F,O,P,Q,R,S,T,U,C={
cjd(d){return A.kG("mensagens",new C.aG4(d),null,new C.aG5(d),!0)},
aFw(d){return C.ciJ(d)},
ciJ(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aFw=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aH("https://api-omnilog.omnyatech.com.br/api/mensagens/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dv(f,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aFw)
case 7:q=a2
p=new A.aj(Date.now(),0,!1)
p.bk(r)
j=q
o=E.jz(A.b3(A.b2(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&E.Fl(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bA(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.M(a0)
j=A.at("Erro ao converter dados de mensagens: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar mensagens: "+A.b3(A.b2(j.e)).al(0,j.w)}l=g
j=A.at(l)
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
return A.m($async$aFw,v)},
aFM(d,e){return C.ciX(d,e)},
ciX(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFM=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.a,0,null)
k=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f5(l,B.O.hC(d),n),$async$aFM)
case 7:k=g
q=new A.aj(Date.now(),0,!1)
q.bk(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar mensagem: "+k.go_(0))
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
return A.m($async$aFM,v)},
aFR(d,e){return C.cj1(d,e)},
cj1(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFR=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.a+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(A_.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aFR)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bk(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b3(A.b2(o.e)).al(0,o.w)
o=A.at("Erro "+r.b+": "+J.e0(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.M(l)
o=A.at("Erro ao deletar mensagem: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFR,v)},
aG4:function aG4(d){this.a=d},
aG5:function aG5(d){this.a=d},
A2:function A2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W4:function W4(d,e,f,g,h,i,j){var _=this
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
bgx:function bgx(d,e){this.a=d
this.b=e},
bgy:function bgy(d){this.a=d},
bgz:function bgz(){},
bgs:function bgs(){},
bgt:function bgt(d){this.a=d},
bgr:function bgr(d,e){this.a=d
this.b=e},
bgu:function bgu(){},
bgv:function bgv(d,e){this.a=d
this.b=e},
bgw:function bgw(){},
bgA:function bgA(d){this.a=d},
bgB:function bgB(){},
a0K:function a0K(){},
co8(d,e,f,g){return new C.xm(e,d,f,g,null)},
xm:function xm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Yv:function Yv(d,e,f,g,h,i,j,k){var _=this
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
bCD:function bCD(d){this.a=d},
bCw:function bCw(d){this.a=d},
bCx:function bCx(d){this.a=d},
bCC:function bCC(d){this.a=d},
bCy:function bCy(d,e){this.a=d
this.b=e},
bCv:function bCv(d,e){this.a=d
this.b=e},
bCB:function bCB(){},
bCz:function bCz(d){this.a=d},
bCA:function bCA(d){this.a=d},
bCq:function bCq(){},
bCu:function bCu(d){this.a=d},
bCr:function bCr(){},
bCt:function bCt(d,e){this.a=d
this.b=e},
bCs:function bCs(d,e){this.a=d
this.b=e},
bCJ:function bCJ(d,e){this.a=d
this.b=e},
bCH:function bCH(d){this.a=d},
bCI:function bCI(d){this.a=d},
bCK:function bCK(d,e){this.a=d
this.b=e},
bCF:function bCF(d){this.a=d},
bCG:function bCG(d,e){this.a=d
this.b=e},
bCE:function bCE(d){this.a=d},
a1P:function a1P(){},
a1Q:function a1Q(){}},D,V,W,X,Y,Z,A_,G,A0,H
J=c[1]
A=c[0]
B=c[2]
E=c[71]
I=c[75]
K=c[85]
L=c[74]
M=c[60]
N=c[92]
F=c[54]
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
G=c[124]
A0=c[184]
H=c[63]
C.A2.prototype={
a_(){var w=null,v=A.a([],x.t),u=A.hN(0,w,w),t=$.ag()
return new C.W4(v,new A.aY(w,x.w),u,new A.ac(B.p,t),new A.ac(B.p,t),w,w)}}
C.W4.prototype={
ai(){this.aG()
this.NM()},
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
NM(){var w=0,v=A.n(x.H),u=this,t
var $async$NM=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(H.oU(u.a.c),$async$NM)
case 2:u.q(new t.bgx(u,e))
return A.l(null,v)}})
return A.m($async$NM,v)},
adC(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aLK(d){return this.adC(d,!1)},
Ib(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o
var $async$Ib=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.r.gZ().eE()){w=1
break}w=6
return A.c(C.aFM(A.D(["cliente_id",t.e,"title",t.f,"texto",B.c.a1(t.y.a.a),"user_id",t.a.d],x.N,x.X),t.a.c),$async$Ib)
case 6:w=e?3:5
break
case 3:if(t.c==null){w=1
break}s=A.d(J.e(B.d.iG(t.d,new C.bgy(t),new C.bgz()),"nome"))
r=t.f
q=t.a
p=q.e
o=q.d
w=7
return A.c(A.dD(q.c,"mensagens","Nova mensagem cadastrada: "+s+" - "+r+" por "+p,"mensagem",o,p,"",null,null,null),$async$Ib)
case 7:t.aLK("Mensagem cadastrada com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).av(null)
w=4
break
case 5:if(t.c==null){w=1
break}t.adC("Erro ao cadastrar mensagem",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$Ib,v)},
aLI(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.e
r=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c5,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
q=o.d
p=A.a9(q).i("a0<1,bN<z>>")
q=A.G(new A.a0(q,new C.bgs(),p),p.i("ar.E"))
p=v?B.A:B.h
return A.A(n,A.dL(r,p,n,n,s,!0,q,n,new C.bgt(o),n,n,new C.bgu(),n,x.S),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.aI,n,n,n,n)},
aLJ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.a([e],x.E)
r=A.S(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.C(f,w.cy,o,20)
p=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
q=A.bu(o,B.a8,o,B.b9,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,q,o,o,o,o,o,o,new A.a_(B.U,p,o),o,o,o,o,o)
return A.A(o,A.cy(!0,!1,d,q,!0,o,!1,o,o,s,o,o,o,1,o,!1,new C.bgv(this,d),o,o,o,o,!1,o,r,B.Q,B.a5,o,new C.bgw()),B.j,o,o,new A.H(n,o,t,u,o,o,B.m),o,o,B.aI,o,o,o,o)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d),i=j.ax.a===B.v,h=i?B.aF:B.h,g=A.bh(k,k,k,A.C(B.db,i?B.h:B.l,k,k),k,k,new C.bgA(d),k,k,k,k),f=l.gb6X(),e=x.p
g=A.cB(A.a([A.A(k,A.bh(k,k,k,A.C(B.nT,i?B.h:B.l,k,k),k,k,f,k,k,k,"Salvar mensagem"),B.j,k,k,k,k,k,Y.cX,k,k,k,k)],e),h,k,k,0,k,k,g,D.aQT,k)
if(l.d.length===0)h=B.be
else{h=l.w
w=A.a([B.l,B.l.ag(0.7)],x.O)
v=A.v(16)
w=A.A(k,A.N(A.a([A.A(k,D.agR,B.j,k,k,new A.H(B.h.ag(0.2),k,k,A.v(8),k,k,B.m),k,k,k,B.aJ,k,k,k),B.bL,A.ae(A.W(A.a([D.aNy,B.bv,A.p("Crie uma mensagem para compartilhar com os contatos",k,k,k,k,k,A.S(k,k,B.h.ag(0.9),k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],e),B.y,B.f,B.i,0,B.n),1)],e),B.k,B.f,B.i,0,k),B.j,k,k,new A.H(k,k,k,v,k,new A.is(B.dp,B.eV,B.cp,w,k,k),B.m),k,k,B.aI,B.E,k,k,k)
v=i?B.al:B.h
u=A.v(16)
t=A.a([new A.aT(0,B.Z,j.go.ag(0.05),B.aK,10)],x.V)
s=l.aLI()
r=l.aLJ(l.x,new U.ci(),T.B_,"T\xedtulo",!0)
q=i?B.A:B.Y
p=A.v(12)
o=A.aO(i?B.H:B.L,B.q,1)
n=A.S(k,k,i?B.h:k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
m=j.cy
h=A.kT(A.cU(A.eh(k,A.W(A.a([w,A.A(k,A.W(A.a([s,r,A.A(k,A.cy(!0,!1,l.y,A.bu(k,B.a8,k,B.b9,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.S(k,k,m.ag(0.5),k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),"Digite o conte\xfado da mensagem...",k,k,k,k,k,k,k,k,"Mensagem",!0,!0,!1,k,new A.a_(B.U,A.C(D.afr,m,k,20),k),k,k,k,k,k,k,new A.a_(B.U,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k),k,k,k,k,k),!0,k,!1,k,k,k,k,k,k,12,6,!1,k,k,k,k,k,!1,k,n,B.Q,B.a5,k,new C.bgB()),B.j,k,k,new A.H(q,k,o,p,k,k,B.m),k,k,B.aI,k,k,k,k)],e),B.k,B.f,B.i,0,B.n),B.j,k,k,new A.H(v,k,k,u,t,k,B.m),k,k,k,B.E,k,k,k),B.bx,A.A(k,A.e1(K.qL,D.aOD,f,A.c6(k,k,B.F,k,k,k,0,k,k,B.h,k,k,k,k,new A.am(A.v(12),B.o),k,k,k,k,k)),B.j,k,k,k,k,56,B.aI,k,k,k,1/0)],e),B.k,B.f,B.i,0,B.n),l.r),h,B.K,B.E,k,k,B.af),h,k)}return A.cm(g,j.fx,h,k,k,k)}}
C.a0K.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.xm.prototype={
a_(){var w=null,v=x.t,u=A.a([],v),t=A.a([],v)
v=A.a([],v)
return new C.Yv(u,t,v,new A.ac(B.p,$.ag()),w,w,w,w)}}
C.Yv.prototype={
ai(){var w=this
w.aG()
w.O5()
w.lX(A.cT(["mensagens"],x.N),w.gaMz())
w.w.ac(0,w.gake())},
k(){var w=this,v=w.w
v.O(0,w.gake())
v.B$=$.ag()
v.E$=0
v=w.r
if(v!=null)v.k()
w.aG_()},
b2G(){if(this.c==null)return
this.q(new C.bCD(this))},
O5(){var w=0,v=A.n(x.H),u,t=this
var $async$O5=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.q(new C.bCw(t))
w=3
return A.c(A.il(A.a([t.xT(),t.Qf()],x.M),!1,x.H),$async$O5)
case 3:if(t.c==null){w=1
break}t.q(new C.bCx(t))
case 1:return A.l(u,v)}})
return A.m($async$O5,v)},
ago(){var w,v=this,u=B.c.a1(v.w.a.a.toLowerCase()),t=v.d
if(u.length===0)v.f=A.bA(t,!0,x.P)
else{w=A.a9(t).i("av<1>")
t=A.G(new A.av(t,new C.bCC(u),w),w.i("r.E"))
v.f=t}},
xT(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$xT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cjd(r.a.c),$async$xT)
case 7:q=e
if(r.c==null){w=1
break}r.q(new C.bCy(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
r.Qh("Erro ao carregar mensagens: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xT,v)},
Qf(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Qf=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(H.oU(r.a.c),$async$Qf)
case 7:q=e
if(r.c==null){w=1
break}r.q(new C.bCv(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
r.Qh("Erro ao carregar clientes: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Qf,v)},
Qh(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.p(d,u,u,u,u,u,u,u,u,u)
v=e?B.nw:B.l
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.ao,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
Qg(d){return this.Qh(d,!1)},
vw(d){return this.aNu(d)},
aNu(d){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$vw=A.j(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=J.R(d)
n=o.h(d,"texto")
m=o.h(d,"imagem")
w=m!=null&&B.c.cq(J.K(m),"data:image")?2:4
break
case 2:w=5
return A.c(A.k_(new A.j9(m)),$async$vw)
case 5:s.Qg("Imagem copiada para \xe1rea de transfer\xeancia")
w=3
break
case 4:w=n!=null&&J.K(n).length!==0?6:7
break
case 6:r=A.aH("https://wa.me/?text="+A.iB(4,n,B.aV,!1),0,null)
u=9
w=12
return A.c(L.l6(r),$async$vw)
case 12:q=f
w=q?13:15
break
case 13:w=16
return A.c(W.iC(r,X.dM),$async$vw)
case 16:w=14
break
case 15:w=17
return A.c(A.k_(new A.j9(n)),$async$vw)
case 17:s.Qg("Texto copiado para \xe1rea de transfer\xeancia")
case 14:u=1
w=11
break
case 9:u=8
l=t.pop()
w=18
return A.c(A.k_(new A.j9(n)),$async$vw)
case 18:s.Qg("Texto copiado para \xe1rea de transfer\xeancia")
w=11
break
case 8:w=1
break
case 11:case 7:case 3:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$vw,v)},
Bf(d){return this.aPr(d)},
aPr(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Bf=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bCB(),o,null,!0,x.y),$async$Bf)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(C.aFR(r.a.c,d),$async$Bf)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.xT(),$async$Bf)
case 11:r.Qg("Mensagem exclu\xedda com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.M(n)
r.Qh("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bf,v)},
aIz(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.B(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.Q)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.K(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aE(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bP<1>")
p=A.G(new A.bP(l,w),w.i("r.E"))
B.d.iw(p)
o=A.B(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.Q)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
B.d.eW(m,new C.bCq())
o.n(0,q,m)}return o},
b0Y(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aT(0,B.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.aK,10)],x.V)
u=this.w
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(B.bg,r,p,p)
return A.A(p,A.h8(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,N.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar mensagens...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(Z.dc,r,p,p),p,p,new C.bCu(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a5,p,p,p,p),B.j,p,p,new A.H(w.at,p,p,o,v,p,B.m),p,p,B.E,p,p,p,p)},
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
s=A.a9(t).i("a0<1,i6>")
t=A.G(new A.a0(t,new C.bCr(),s),s.i("ar.E"))
return A.A(q,F.aic(v,new A.H(q,q,new A.eX(B.o,B.o,new A.aS(B.l,3,B.q,-1),B.o),q,q,q,B.m),B.l,!0,B.l,B.kJ,q,t,u.cy,q),B.j,w.fx,q,q,q,q,q,q,q,q,q)},
ajH(){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r)
r=w.cy
v=A.C(D.aeE,A.U(B.e.R(76.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255),s,80)
u=w.ok
t=u.r
t=A.p("Nenhuma mensagem encontrada",s,s,s,s,s,t==null?s:t.aO(r),s,s,s)
u=u.z
return A.bx(A.W(A.a([v,B.T,t,B.a2,A.p("Comece adicionando uma nova mensagem",s,s,s,s,s,u==null?s:u.aO(A.U(B.e.R(178.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255)),s,s,s)],x.p),B.k,B.aD,B.i,0,B.n),s,s)},
aKr(d){var w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
w=A.y(o)
o=A.v(12)
v=A.v(12)
u=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
t=A.v(10)
t=A.A(p,A.C(D.IS,B.l,p,20),B.j,p,p,new A.H(u,p,p,t,p,p,B.m),p,40,p,p,p,p,40)
u=J.e(d,"title")
if(u==null)u="Sem t\xedtulo"
s=w.ok
r=s.w
u=A.p(u,p,p,p,p,p,r==null?p:r.n3(B.am),p,p,p)
s=s.Q
if(s==null)s=p
else{r=w.cy
r=s.aO(A.U(B.e.R(178.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255))
s=r}r=x.p
r=A.a([t,B.N,A.ae(A.W(A.a([u,B.bv,A.p("Toque para compartilhar",p,p,p,p,p,s,p,p,p)],r),B.y,B.f,B.i,0,B.n),1)],r)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),q.a.d))r.push(A.bh(p,p,p,D.agP,p,p,new C.bCs(q,d),p,p,p,p))
return A.A(p,A.cK(!1,B.P,!0,o,A.cO(!1,v,!0,A.A(p,A.N(r,B.k,B.f,B.i,0,p),B.j,p,p,p,p,p,p,B.E,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.bCt(q,d),p,p,p,p,p,p,p),B.j,w.at,0,p,p,p,p,p,B.aP),B.j,p,p,p,p,p,B.da,p,p,p,p)},
I(d){var w,v,u,t,s=this,r=null,q=A.y(d),p=q.ax.a===B.v,o=p?B.aF:B.h,n=q.ok.r
if(n==null)n=r
else n=n.bfw(p?B.h:B.l,20,B.R)
n=A.p("Mensagens",r,r,r,r,r,n,r,r,r)
p=p?B.h:B.l
w=x.p
v=A.a([],w)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),s.a.d))v.push(A.bh(r,r,r,A.C(P.qy,B.l,r,r),r,r,new C.bCJ(s,d),r,r,r,r))
p=A.cB(v,o,r,r,0,r,new A.eF(r,r,r,r,r,p,r,r,r),r,n,r)
if(s.x)o=B.be
else{o=s.b0Y()
n=s.aJK()
v=s.e
if(v.length===0||s.f.length===0)v=s.ajH()
else{u=s.r
if(u!=null){t=A.a9(v).i("a0<1,o>")
v=A.G(new A.a0(v,new C.bCK(s,q),t),t.i("ar.E"))
v=R.aie(v,u)}else v=s.ajH()}w=A.W(A.a([o,n,A.ae(v,1)],w),B.k,B.f,B.i,0,B.n)
o=w}return A.cm(p,q.fx,o,r,r,r)}}
C.a1P.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a1Q.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFZ()}}
var z=a.updateTypes(["ah<~>()","~()","i6(V<f,@>)","A2(O)"])
C.aG4.prototype={
$0(){return C.aFw(this.a)},
$S:17}
C.aG5.prototype={
$0(){return I.t5("/mensagens/s",this.a)},
$S:17}
C.bgx.prototype={
$0(){this.a.d=A.bA(this.b,!0,x.P)},
$S:0}
C.bgy.prototype={
$1(d){return J.h(J.e(d,"id"),this.a.e)},
$S:2}
C.bgz.prototype={
$0(){return A.D(["nome","Cliente"],x.N,x.z)},
$S:18}
C.bgs.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"id")
v=v.h(d,"nome")
return A.cs(A.p(v==null?"":v,w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:41}
C.bgt.prototype={
$1(d){var w=this.a
return w.q(new C.bgr(w,d))},
$S:38}
C.bgr.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bgu.prototype={
$1(d){return d==null?"Selecione um cliente":null},
$S:88}
C.bgv.prototype={
$1(d){var w=this.a
if(this.b===w.x)w.f=d.toUpperCase()},
$S:6}
C.bgw.prototype={
$1(d){if(d==null||B.c.a1(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bgA.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bgB.prototype={
$1(d){if(d==null||B.c.a1(d).length===0)return"Escreva a mensagem"
return null},
$S:3}
C.bCD.prototype={
$0(){this.a.ago()},
$S:0}
C.bCw.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bCx.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bCC.prototype={
$1(d){var w=J.e(d,"title")
return B.c.p(J.K(w==null?"":w).toLowerCase(),this.a)},
$S:2}
C.bCy.prototype={
$0(){var w=this.a
w.d=A.bA(this.b,!0,x.P)
w.ago()},
$S:0}
C.bCv.prototype={
$0(){var w=this.a,v=A.bA(this.b,!0,x.P)
w.e=v
v=v.length
if(v!==0)w.r=M.U9(null,0,v,w)
else w.r=null},
$S:0}
C.bCB.prototype={
$1(d){var w=null,v=A.v(16)
return A.dH(A.a([A.cF(B.bo,new C.bCz(d),w),A.dX(G.cS,new C.bCA(d),A.c6(w,w,B.nw,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.v(8),B.o),w,w,w,w,w))],x.p),w,D.aOX,w,new A.am(v,B.o),G.dG)},
$S:12}
C.bCz.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bCA.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bCq.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.K(v==null?"":v)
w=J.e(e,"title")
return B.c.bX(v.toLowerCase(),J.K(w==null?"":w).toLowerCase())},
$S:20}
C.bCu.prototype={
$0(){this.a.w.ba(0,B.a_)},
$S:0}
C.bCr.prototype={
$1(d){var w=null,v=J.e(d,"nome")
return F.aib(A.p(v==null?"Cliente":v,w,1,B.au,w,w,w,w,w,w))},
$S:z+2}
C.bCt.prototype={
$0(){return this.a.vw(this.b)},
$S:0}
C.bCs.prototype={
$0(){return this.a.Bf(J.e(this.b,"id"))},
$S:0}
C.bCJ.prototype={
$0(){var w=this.a,v=A.di(new C.bCH(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.bCI(w),x.a)},
$S:0}
C.bCH.prototype={
$1(d){var w=this.a,v=w.a
return new C.A2(v.c,A.cI(v.e,null,null),w.a.f,null)},
$S:z+3}
C.bCI.prototype={
$1(d){var w=this.a
if(w.c!=null)w.xT()},
$S:21}
C.bCK.prototype={
$1(d){var w=null,v=J.e(d,"id"),u=this.a,t=u.f,s=A.a9(t).i("av<1>"),r=A.G(new A.av(t,new C.bCF(v),s),s.i("r.E"))
if(r.length===0){u=this.b
t=u.cy
s=A.C(S.qA,A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255),w,60)
u=u.ok.y
return A.bx(A.W(A.a([s,B.T,A.p("Nenhuma mensagem para este cliente",w,w,w,w,w,u==null?w:u.aO(t),w,w,w)],x.p),B.k,B.aD,B.i,0,B.n),w,w)}t=u.aIz(r)
s=A.x(t).i("cG<1,2>")
s=A.eQ(new A.cG(t,s),new C.bCG(u,this.b),s.i("r.E"),x.I)
u=A.G(s,A.x(s).i("r.E"))
return A.n2(u,B.E,w,!1)},
$S:107}
C.bCF.prototype={
$1(d){return J.h(J.e(d,"cliente_id"),this.a)},
$S:2}
C.bCG.prototype={
$1(d){var w=null,v=this.b.ok.w
v=v==null?w:v.n3(B.R)
v=A.a([new A.a_(Q.zI,A.p(d.a,w,w,w,w,w,v,w,w,w),w)],x.p)
B.d.S(v,J.cV(d.b,new C.bCE(this.a),x.l))
v.push(B.a2)
return A.W(v,B.y,B.f,B.i,0,B.n)},
$S:208}
C.bCE.prototype={
$1(d){return this.a.aKr(d)},
$S:107};(function aliases(){var w=C.a0K.prototype
w.aET=w.k
w=C.a1P.prototype
w.aFZ=w.k
w=C.a1Q.prototype
w.aG_=w.k})();(function installTearOffs(){var w=a._instance_0u
w(C.W4.prototype,"gb6X","Ib",0)
var v
w(v=C.Yv.prototype,"gake","b2G",1)
w(v,"gaMz","xT",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[C.aG4,C.aG5,C.bgx,C.bgz,C.bgr,C.bgA,C.bCD,C.bCw,C.bCx,C.bCy,C.bCv,C.bCz,C.bCA,C.bCu,C.bCt,C.bCs,C.bCJ])
v(A.Y,[C.A2,C.xm])
v(A.aa,[C.a0K,C.a1P])
u(C.W4,C.a0K)
v(A.dg,[C.bgy,C.bgs,C.bgt,C.bgu,C.bgv,C.bgw,C.bgB,C.bCC,C.bCB,C.bCr,C.bCH,C.bCI,C.bCK,C.bCF,C.bCG,C.bCE])
u(C.a1Q,C.a1P)
u(C.Yv,C.a1Q)
u(C.bCq,A.fd)
w(C.a0K,A.cn)
w(C.a1P,A.cn)
w(C.a1Q,O.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A2":{"Y":[],"o":[]},"W4":{"aa":["A2"]},"xm":{"Y":[],"o":[]},"Yv":{"aa":["xm"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/mensagens/"}
var x=(function rtii(){var w=A.X
return{I:w("kE"),V:w("w<aT>"),O:w("w<P>"),M:w("w<ah<~>>"),t:w("w<V<f,@>>"),s:w("w<f>"),E:w("w<d1>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),P:w("V<f,@>"),a:w("bC"),N:w("f"),l:w("o"),q:w("fb"),y:w("J"),z:w("@"),S:w("z"),X:w("I?"),H:w("~")}})();(function constants(){D.aeE=new A.ab(57685,"MaterialIcons",!1)
D.afr=new A.ab(61252,"MaterialIcons",!1)
D.IS=new A.ab(61894,"MaterialIcons",!1)
D.agP=new A.bl(V.jZ,null,B.bW,null,null)
D.agR=new A.bl(D.IS,28,B.h,null,null)
D.aNy=new A.a7("Nova Mensagem",null,A0.Eb,null,null,null,null,null,null,null,null)
D.aOD=new A.a7("SALVAR MENSAGEM",null,B.d1,null,null,null,null,null,null,null,null)
D.aOX=new A.a7("Esta a\xe7\xe3o n\xe3o pode ser desfeita.",null,null,null,null,null,null,null,null,null,null)
D.aQT=new A.a7("Nova Mensagem",null,B.b4,null,null,null,null,null,null,null,null)})()};
(a=>{a["U/fgf6LQer3ESP7LJXIyFRkBbcw="]=a.current})($__dart_deferred_initializers__);