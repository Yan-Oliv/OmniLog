((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,I,K,L,M,N,F,O,P,Q,R,S,T,C={
cbR(d){return A.kk("mensagens",new C.aDn(d),null,new C.aDo(d),!0)},
aCP(d){return C.cbm(d)},
cbm(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCP=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/mensagens/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dC(f,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCP)
case 7:q=a2
p=new A.ai(Date.now(),0,!1)
p.bh(r)
j=q
o=E.jg(A.b4(A.b3(j.e)).ak(0,j.w))
j=q.b
if(j>=200&&j<300&&E.El(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bz(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.J(a0)
j=A.at("Erro ao converter dados de mensagens: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar mensagens: "+A.b4(A.b3(j.e)).ak(0,j.w)}l=g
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
return A.m($async$aCP,v)},
aD4(d,e){return C.cbA(d,e)},
cbA(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aD4=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.O.hq(d),n),$async$aD4)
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
o=E.jg(A.b4(A.b3(n.e)).ak(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aD4,v)},
aD9(d,e){return C.cbF(d,e)},
cbF(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aD9=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.a+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Z.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aD9)
case 6:r=g
q=new A.ai(Date.now(),0,!1)
q.bh(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b4(A.b3(o.e)).ak(0,o.w)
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
return A.m($async$aD9,v)},
aDn:function aDn(d){this.a=d},
aDo:function aDo(d){this.a=d},
zi:function zi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UH:function UH(d,e,f,g,h,i,j){var _=this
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
bbl:function bbl(d,e){this.a=d
this.b=e},
bbm:function bbm(d){this.a=d},
bbn:function bbn(){},
bbg:function bbg(){},
bbh:function bbh(d){this.a=d},
bbf:function bbf(d,e){this.a=d
this.b=e},
bbi:function bbi(){},
bbj:function bbj(d,e){this.a=d
this.b=e},
bbk:function bbk(){},
bbo:function bbo(d){this.a=d},
bbp:function bbp(){},
a_8:function a_8(){},
cgG(d,e,f,g){return new C.wG(e,d,f,g,null)},
wG:function wG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
X2:function X2(d,e,f,g,h,i,j,k){var _=this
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
bwH:function bwH(d){this.a=d},
bwA:function bwA(d){this.a=d},
bwB:function bwB(d){this.a=d},
bwG:function bwG(d){this.a=d},
bwC:function bwC(d,e){this.a=d
this.b=e},
bwz:function bwz(d,e){this.a=d
this.b=e},
bwF:function bwF(){},
bwD:function bwD(d){this.a=d},
bwE:function bwE(d){this.a=d},
bwu:function bwu(){},
bwy:function bwy(d){this.a=d},
bwv:function bwv(){},
bwx:function bwx(d,e){this.a=d
this.b=e},
bww:function bww(d,e){this.a=d
this.b=e},
bwN:function bwN(d,e){this.a=d
this.b=e},
bwL:function bwL(d){this.a=d},
bwM:function bwM(d){this.a=d},
bwO:function bwO(d,e){this.a=d
this.b=e},
bwJ:function bwJ(d){this.a=d},
bwK:function bwK(d,e){this.a=d
this.b=e},
bwI:function bwI(d){this.a=d},
a0a:function a0a(){},
a0b:function a0b(){}},D,U,V,W,X,Y,Z,G,A_,A0,H,E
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
return new C.UH(v,new A.aU(w,x.w),u,new A.ab(B.p,t),new A.ab(B.p,t),w,w)}}
C.UH.prototype={
am(){this.aH()
this.MO()},
l(){var w,v,u=this
u.w.l()
w=u.x
v=$.ag()
w.A$=v
w.E$=0
w=u.y
w.A$=v
w.E$=0
u.aBF()},
MO(){var w=0,v=A.n(x.H),u=this,t
var $async$MO=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(H.ol(u.a.c),$async$MO)
case 2:u.t(new t.bbl(u,e))
return A.l(null,v)}})
return A.m($async$MO,v)},
abF(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aIj(d){return this.abF(d,!1)},
Ho(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o
var $async$Ho=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.r.gY().es()){w=1
break}w=6
return A.c(C.aD4(A.C(["cliente_id",t.e,"title",t.f,"texto",B.c.a4(t.y.a.a),"user_id",t.a.d],x.N,x.X),t.a.c),$async$Ho)
case 6:w=e?3:5
break
case 3:if(t.c==null){w=1
break}s=A.d(J.e(B.d.iw(t.d,new C.bbm(t),new C.bbn()),"nome"))
r=t.f
q=t.a
p=q.e
o=q.d
w=7
return A.c(A.dy(q.c,"mensagens","Nova mensagem cadastrada: "+s+" - "+r+" por "+p,"mensagem",o,p,"",null,null,null),$async$Ho)
case 7:t.aIj("Mensagem cadastrada com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=4
break
case 5:if(t.c==null){w=1
break}t.abF("Erro ao cadastrar mensagem",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$Ho,v)},
aIh(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.e
r=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.B(B.c3,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
q=o.d
p=A.a8(q).i("a3<1,bP<z>>")
q=A.H(new A.a3(q,new C.bbg(),p),p.i("ar.E"))
p=v?B.A:B.h
return A.A(n,A.dF(r,p,n,n,s,!0,q,n,new C.bbh(o),n,n,new C.bbi(),n,x.S),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.aI,n,n,n,n)},
aIi(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.a([e],x.E)
r=A.S(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.B(f,w.cy,o,20)
p=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.S,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
q=A.bs(o,B.a8,o,B.b6,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,q,o,o,o,o,o,o,new A.a0(B.V,p,o),o,o,o,o,o)
return A.A(o,A.cx(!0,!1,d,q,!0,o,!1,o,o,s,o,o,o,1,o,!1,new C.bbj(this,d),o,o,o,o,!1,o,r,B.N,B.a5,o,new C.bbk()),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.aI,o,o,o,o)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d),i=j.ax.a===B.u,h=i?B.aE:B.h,g=A.bh(k,k,k,A.B(B.d7,i?B.h:B.l,k,k),k,k,new C.bbo(d),k,k,k,k),f=l.gb1V(),e=x.p
g=A.cC(A.a([A.A(k,A.bh(k,k,k,A.B(B.no,i?B.h:B.l,k,k),k,k,f,k,k,k,"Salvar mensagem"),B.j,k,k,k,k,k,X.cU,k,k,k,k)],e),h,k,k,0,k,k,g,D.aOT,k)
if(l.d.length===0)h=B.bd
else{h=l.w
w=A.a([B.l,B.l.ac(0.7)],x.O)
v=A.t(16)
w=A.A(k,A.M(A.a([A.A(k,D.afk,B.j,k,k,new A.G(B.h.ac(0.2),k,k,A.t(8),k,k,B.m),k,k,k,B.aJ,k,k,k),B.bI,A.ae(A.Y(A.a([D.aLF,B.bv,A.p("Crie uma mensagem para compartilhar com os contatos",k,k,k,k,k,A.S(k,k,B.h.ac(0.9),k,k,k,k,k,k,k,k,12,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],e),B.z,B.f,B.i,0,B.n),1)],e),B.k,B.f,B.i,0,k),B.j,k,k,new A.G(k,k,k,v,k,new A.ia(B.dk,B.eU,B.cm,w,k,k),B.m),k,k,B.aI,B.E,k,k,k)
v=i?B.al:B.h
u=A.t(16)
t=A.a([new A.aQ(0,B.Y,j.go.ac(0.05),B.aK,10)],x.V)
s=l.aIh()
r=l.aIi(l.x,new T.cj(),S.Ak,"T\xedtulo",!0)
q=i?B.A:B.X
p=A.t(12)
o=A.aO(i?B.I:B.P,B.q,1)
n=A.S(k,k,i?B.h:k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
m=j.cy
h=A.ky(A.cS(A.ec(k,A.Y(A.a([w,A.A(k,A.Y(A.a([s,r,A.A(k,A.cx(!0,!1,l.y,A.bs(k,B.a8,k,B.b6,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,A.S(k,k,m.ac(0.5),k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),"Digite o conte\xfado da mensagem...",k,k,k,k,k,k,k,k,"Mensagem",!0,!0,!1,k,new A.a0(B.V,A.B(D.ae1,m,k,20),k),k,k,k,k,k,k,new A.a0(B.V,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.S,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k),k,k,k,k,k),!0,k,!1,k,k,k,k,k,k,12,6,!1,k,k,k,k,k,!1,k,n,B.N,B.a5,k,new C.bbp()),B.j,k,k,new A.G(q,k,o,p,k,k,B.m),k,k,B.aI,k,k,k,k)],e),B.k,B.f,B.i,0,B.n),B.j,k,k,new A.G(v,k,k,u,t,k,B.m),k,k,k,B.E,k,k,k),B.bu,A.A(k,A.dV(A_.qg,D.aMH,f,A.c4(k,k,B.F,k,k,k,0,k,k,B.h,k,k,k,k,new A.am(A.t(12),B.o),k,k,k,k,k)),B.j,k,k,k,k,56,B.aI,k,k,k,1/0)],e),B.k,B.f,B.i,0,B.n),l.r),h,B.K,B.E,k,k,B.ag),h,k)}return A.ck(g,j.fx,h,k,k,k)}}
C.a_8.prototype={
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
return new C.X2(u,t,v,new A.ab(B.p,$.ag()),w,w,w,w)}}
C.X2.prototype={
am(){var w=this
w.aH()
w.N5()
w.lD(A.cR(["mensagens"],x.N),w.gaJ3())
w.w.ag(0,w.gahX())},
l(){var w=this,v=w.w
v.O(0,w.gahX())
v.A$=$.ag()
v.E$=0
v=w.r
if(v!=null)v.l()
w.aCK()},
aYZ(){if(this.c==null)return
this.t(new C.bwH(this))},
N5(){var w=0,v=A.n(x.H),u,t=this
var $async$N5=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.bwA(t))
w=3
return A.c(A.i6(A.a([t.xi(),t.Pa()],x.M),!1,x.H),$async$N5)
case 3:if(t.c==null){w=1
break}t.t(new C.bwB(t))
case 1:return A.l(u,v)}})
return A.m($async$N5,v)},
ael(){var w,v=this,u=B.c.a4(v.w.a.a.toLowerCase()),t=v.d
if(u.length===0)v.f=A.bz(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
t=A.H(new A.au(t,new C.bwG(u),w),w.i("u.E"))
v.f=t}},
xi(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$xi=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cbR(r.a.c),$async$xi)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.bwC(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
r.Pc("Erro ao carregar mensagens: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xi,v)},
Pa(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Pa=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(H.ol(r.a.c),$async$Pa)
case 7:q=e
if(r.c==null){w=1
break}r.t(new C.bwz(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
r.Pc("Erro ao carregar clientes: "+A.d(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pa,v)},
Pc(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.p(d,u,u,u,u,u,u,u,u,u)
v=e?B.n1:B.l
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.ap,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
Pb(d){return this.Pc(d,!1)},
v0(d){return this.aJZ(d)},
aJZ(d){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$v0=A.j(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:o=J.R(d)
n=o.h(d,"texto")
m=o.h(d,"imagem")
w=m!=null&&B.c.cz(J.L(m),"data:image")?2:4
break
case 2:w=5
return A.c(A.kh(new A.jj(m)),$async$v0)
case 5:s.Pb("Imagem copiada para \xe1rea de transfer\xeancia")
w=3
break
case 4:w=n!=null&&J.L(n).length!==0?6:7
break
case 6:r=A.aK("https://wa.me/?text="+A.iJ(4,n,B.aZ,!1),0,null)
u=9
w=12
return A.c(K.kL(r),$async$v0)
case 12:q=f
w=q?13:15
break
case 13:w=16
return A.c(V.jB(r,W.e8),$async$v0)
case 16:w=14
break
case 15:w=17
return A.c(A.kh(new A.jj(n)),$async$v0)
case 17:s.Pb("Texto copiado para \xe1rea de transfer\xeancia")
case 14:u=1
w=11
break
case 9:u=8
l=t.pop()
w=18
return A.c(A.kh(new A.jj(n)),$async$v0)
case 18:s.Pb("Texto copiado para \xe1rea de transfer\xeancia")
w=11
break
case 8:w=1
break
case 11:case 7:case 3:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$v0,v)},
AA(d){return this.aLT(d)},
aLT(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$AA=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.du(null,null,!0,null,new C.bwF(),o,null,!0,x.y),$async$AA)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(C.aD9(r.a.c,d),$async$AA)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.xi(),$async$AA)
case 11:r.Pb("Mensagem exclu\xedda com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
r.Pc("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$AA,v)},
aFb(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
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
B.d.eW(m,new C.bwu())
o.m(0,q,m)}return o},
aXB(){var w,v,u,t,s,r,q,p=null,o=this.c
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
return A.A(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,B.a8,p,N.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar mensagens...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(Y.d8,r,p,p),p,p,new C.bwy(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.N,p,B.a5,p,p,p,p),B.j,p,p,new A.G(w.at,p,p,o,v,p,B.m),p,p,B.E,p,p,p,p)},
aGl(){var w,v,u,t,s,r=this,q=null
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
t=A.H(new A.a3(t,new C.bwv(),s),s.i("ar.E"))
return A.A(q,F.afZ(v,new A.G(q,q,new A.eV(B.o,B.o,new A.aT(B.l,3,B.q,-1),B.o),q,q,q,B.m),B.l,!0,B.l,B.ot,q,t,u.cy,q),B.j,w.fx,q,q,q,q,q,q,q,q,q)},
ahr(){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r)
r=w.cy
v=A.B(D.add,A.T(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255),s,80)
u=w.ok
t=u.r
t=A.p("Nenhuma mensagem encontrada",s,s,s,s,s,t==null?s:t.aN(r),s,s,s)
u=u.z
return A.by(A.Y(A.a([v,B.R,t,B.a4,A.p("Comece adicionando uma nova mensagem",s,s,s,s,s,u==null?s:u.aN(A.T(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)),s,s,s)],x.p),B.k,B.aB,B.i,0,B.n),s,s)},
aH2(d){var w,v,u,t,s,r,q=this,p=null,o=q.c
o.toString
w=A.w(o)
o=A.t(12)
v=A.t(12)
u=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
t=A.t(10)
t=A.A(p,A.B(D.HP,B.l,p,20),B.j,p,p,new A.G(u,p,p,t,p,p,B.m),p,40,p,p,p,p,40)
u=J.e(d,"title")
if(u==null)u="Sem t\xedtulo"
s=w.ok
r=s.w
u=A.p(u,p,p,p,p,p,r==null?p:r.mM(B.am),p,p,p)
s=s.Q
if(s==null)s=p
else{r=w.cy
r=s.aN(A.T(B.e.R(178.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255))
s=r}r=x.p
r=A.a([t,B.M,A.ae(A.Y(A.a([u,B.bv,A.p("Toque para compartilhar",p,p,p,p,p,s,p,p,p)],r),B.z,B.f,B.i,0,B.n),1)],r)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),q.a.d))r.push(A.bh(p,p,p,D.afj,p,p,new C.bww(q,d),p,p,p,p))
return A.A(p,A.cL(!1,B.Q,!0,o,A.cO(!1,v,!0,A.A(p,A.M(r,B.k,B.f,B.i,0,p),B.j,p,p,p,p,p,p,B.E,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.bwx(q,d),p,p,p,p,p,p,p),B.j,w.at,0,p,p,p,p,p,B.aR),B.j,p,p,p,p,p,B.d6,p,p,p,p)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax.a===B.u,o=p?B.aE:B.h,n=q.ok.r
if(n==null)n=r
else n=n.b9W(p?B.h:B.l,20,B.S)
n=A.p("Mensagens",r,r,r,r,r,n,r,r,r)
p=p?B.h:B.l
w=x.p
v=A.a([],w)
if(B.d.p(A.a(["ADM","L4_MNG","L5_GER"],x.s),s.a.d))v.push(A.bh(r,r,r,A.B(L.q2,B.l,r,r),r,r,new C.bwN(s,d),r,r,r,r))
p=A.cC(v,o,r,r,0,r,new A.ez(r,r,r,r,r,p,r,r,r),r,n,r)
if(s.x)o=B.bd
else{o=s.aXB()
n=s.aGl()
v=s.e
if(v.length===0||s.f.length===0)v=s.ahr()
else{u=s.r
if(u!=null){t=A.a8(v).i("a3<1,o>")
v=A.H(new A.a3(v,new C.bwO(s,q),t),t.i("ar.E"))
v=Q.ag0(v,u)}else v=s.ahr()}w=A.Y(A.a([o,n,A.ae(v,1)],w),B.k,B.f,B.i,0,B.n)
o=w}return A.ck(p,q.fx,o,r,r,r)}}
C.a0a.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a0b.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCJ()}}
var z=a.updateTypes(["ah<~>()","~()","hS(V<h,@>)","zi(Q)"])
C.aDn.prototype={
$0(){return C.aCP(this.a)},
$S:17}
C.aDo.prototype={
$0(){return I.rq("/mensagens/s",this.a)},
$S:17}
C.bbl.prototype={
$0(){this.a.d=A.bz(this.b,!0,x.P)},
$S:0}
C.bbm.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.e)},
$S:2}
C.bbn.prototype={
$0(){return A.C(["nome","Cliente"],x.N,x.z)},
$S:16}
C.bbg.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"id")
v=v.h(d,"nome")
return A.cw(A.p(v==null?"":v,w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:44}
C.bbh.prototype={
$1(d){var w=this.a
return w.t(new C.bbf(w,d))},
$S:39}
C.bbf.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bbi.prototype={
$1(d){return d==null?"Selecione um cliente":null},
$S:85}
C.bbj.prototype={
$1(d){var w=this.a
if(this.b===w.x)w.f=d.toUpperCase()},
$S:7}
C.bbk.prototype={
$1(d){if(d==null||B.c.a4(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bbo.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bbp.prototype={
$1(d){if(d==null||B.c.a4(d).length===0)return"Escreva a mensagem"
return null},
$S:3}
C.bwH.prototype={
$0(){this.a.ael()},
$S:0}
C.bwA.prototype={
$0(){return this.a.x=!0},
$S:0}
C.bwB.prototype={
$0(){return this.a.x=!1},
$S:0}
C.bwG.prototype={
$1(d){var w=J.e(d,"title")
return B.c.p(J.L(w==null?"":w).toLowerCase(),this.a)},
$S:2}
C.bwC.prototype={
$0(){var w=this.a
w.d=A.bz(this.b,!0,x.P)
w.ael()},
$S:0}
C.bwz.prototype={
$0(){var w=this.a,v=A.bz(this.b,!0,x.P)
w.e=v
v=v.length
if(v!==0)w.r=M.SN(null,0,v,w)
else w.r=null},
$S:0}
C.bwF.prototype={
$1(d){var w=null,v=A.t(16)
return A.dE(A.a([A.cF(B.bo,new C.bwD(d),w),A.dQ(G.cL,new C.bwE(d),A.c4(w,w,B.n1,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],x.p),w,D.aN0,new A.am(v,B.o),G.dy)},
$S:13}
C.bwD.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bwE.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bwu.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return B.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
C.bwy.prototype={
$0(){this.a.w.be(0,B.a_)},
$S:0}
C.bwv.prototype={
$1(d){var w=null,v=J.e(d,"nome")
return F.afY(A.p(v==null?"Cliente":v,w,1,B.av,w,w,w,w,w,w))},
$S:z+2}
C.bwx.prototype={
$0(){return this.a.v0(this.b)},
$S:0}
C.bww.prototype={
$0(){return this.a.AA(J.e(this.b,"id"))},
$S:0}
C.bwN.prototype={
$0(){var w=this.a,v=A.dr(new C.bwL(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.bwM(w),x.a)},
$S:0}
C.bwL.prototype={
$1(d){var w=this.a,v=w.a
return new C.zi(v.c,A.cI(v.e,null,null),w.a.f,null)},
$S:z+3}
C.bwM.prototype={
$1(d){var w=this.a
if(w.c!=null)w.xi()},
$S:23}
C.bwO.prototype={
$1(d){var w=null,v=J.e(d,"id"),u=this.a,t=u.f,s=A.a8(t).i("au<1>"),r=A.H(new A.au(t,new C.bwJ(v),s),s.i("u.E"))
if(r.length===0){u=this.b
t=u.cy
s=A.B(R.q4,A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),w,60)
u=u.ok.y
return A.by(A.Y(A.a([s,B.R,A.p("Nenhuma mensagem para este cliente",w,w,w,w,w,u==null?w:u.aN(t),w,w,w)],x.p),B.k,B.aB,B.i,0,B.n),w,w)}t=u.aFb(r)
s=A.x(t).i("cE<1,2>")
s=A.ft(new A.cE(t,s),new C.bwK(u,this.b),s.i("u.E"),x.I)
u=A.H(s,A.x(s).i("u.E"))
return A.nB(u,B.E,w,!1)},
$S:111}
C.bwJ.prototype={
$1(d){return J.f(J.e(d,"cliente_id"),this.a)},
$S:2}
C.bwK.prototype={
$1(d){var w=null,v=this.b.ok.w
v=v==null?w:v.mM(B.S)
v=A.a([new A.a0(P.z2,A.p(d.a,w,w,w,w,w,v,w,w,w),w)],x.p)
B.d.U(v,J.cP(d.b,new C.bwI(this.a),x.l))
v.push(B.a4)
return A.Y(v,B.z,B.f,B.i,0,B.n)},
$S:191}
C.bwI.prototype={
$1(d){return this.a.aH2(d)},
$S:111};(function aliases(){var w=C.a_8.prototype
w.aBF=w.l
w=C.a0a.prototype
w.aCJ=w.l
w=C.a0b.prototype
w.aCK=w.l})();(function installTearOffs(){var w=a._instance_0u
w(C.UH.prototype,"gb1V","Ho",0)
var v
w(v=C.X2.prototype,"gahX","aYZ",1)
w(v,"gaJ3","xi",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d3,[C.aDn,C.aDo,C.bbl,C.bbn,C.bbf,C.bbo,C.bwH,C.bwA,C.bwB,C.bwC,C.bwz,C.bwD,C.bwE,C.bwy,C.bwx,C.bww,C.bwN])
v(A.Z,[C.zi,C.wG])
v(A.a9,[C.a_8,C.a0a])
u(C.UH,C.a_8)
v(A.db,[C.bbm,C.bbg,C.bbh,C.bbi,C.bbj,C.bbk,C.bbp,C.bwG,C.bwF,C.bwv,C.bwL,C.bwM,C.bwO,C.bwJ,C.bwK,C.bwI])
u(C.a0b,C.a0a)
u(C.X2,C.a0b)
u(C.bwu,A.f6)
w(C.a_8,A.cm)
w(C.a0a,A.cm)
w(C.a0b,O.j0)})()
A.dA(b.typeUniverse,JSON.parse('{"zi":{"Z":[],"o":[]},"UH":{"a9":["zi"]},"wG":{"Z":[],"o":[]},"X2":{"a9":["wG"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/mensagens/"}
var x=(function rtii(){var w=A.X
return{I:w("ki"),V:w("v<aQ>"),O:w("v<O>"),M:w("v<ah<~>>"),t:w("v<V<h,@>>"),s:w("v<h>"),E:w("v<cX>"),p:w("v<o>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),P:w("V<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),S:w("z"),X:w("I?"),H:w("~")}})();(function constants(){D.add=new A.ac(57685,"MaterialIcons",!1)
D.ae1=new A.ac(61252,"MaterialIcons",!1)
D.HP=new A.ac(61894,"MaterialIcons",!1)
D.afj=new A.bv(U.jP,null,B.c7,null,null)
D.afk=new A.bv(D.HP,28,B.h,null,null)
D.aLF=new A.a7("Nova Mensagem",null,A0.Di,null,null,null,null,null,null,null,null)
D.aMH=new A.a7("SALVAR MENSAGEM",null,B.dg,null,null,null,null,null,null,null,null)
D.aN0=new A.a7("Esta a\xe7\xe3o n\xe3o pode ser desfeita.",null,null,null,null,null,null,null,null,null,null)
D.aOT=new A.a7("Nova Mensagem",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["+uF5iJNd9+KmB18guwD9aoR14HM="]=a.current})($__dart_deferred_initializers__);