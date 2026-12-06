((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,O,P,Q,R,S,B={
ciM(d){var w="contatos"
return A.pS(w,new B.b2O(d),null,w,new B.b2P(d))},
b2F(d){return B.ciD(d)},
ciD(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b2F=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/contatos/s",0,null)
t=4
q=new A.ak(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dD(i,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b2F)
case 7:p=f
o=new A.ak(Date.now(),0,!1)
o.bF(q)
if(p.b===200){k=p
n=C.O.ao(0,A.be(A.bd(k.e)).ao(0,k.w))
if(!J.f(J.e(n,"success"),!0)){k=A.au(J.e(n,"message"))
throw A.h(k)}m=J.e(n,"data")
k=J.eB(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.au("Falha ao buscar contatos: "+J.dQ(p))
throw A.h(k)}r.push(6)
w=5
break
case 4:t=3
h=s.pop()
l=A.K(h)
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
return A.m($async$b2F,v)},
b2N(d,e){return B.ciL(d,e)},
ciL(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b2N=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.c+e,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dD(k,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b2N)
case 7:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
if(q.b===200){m=q
o=C.O.ao(0,A.be(A.bd(m.e)).ao(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.ed(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.ed(o,"id")){u=o
w=1
break}else{m=A.au("Formato de resposta inv\xe1lido")
throw A.h(m)}}else{m=A.au("Contato n\xe3o encontrado: "+J.dQ(q))
throw A.h(m)}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.K(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b2N,v)},
b2H(d,e){return B.ciF(d,e)},
ciF(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b2H=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c,0,null)
k=null
t=4
q=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.fd(l,C.O.hC(d),n),$async$b2H)
case 7:k=g
p=new A.ak(Date.now(),0,!1)
p.bF(q)
if(k.b!==201&&k.b!==200){n=A.au("Erro ao cadastrar contato: "+k.gnJ(0))
throw A.h(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.K(j)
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
return A.m($async$b2H,v)},
b2L(d,e,f){return B.ciJ(d,e,f)},
ciJ(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b2L=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c+f,0,null)
k=null
t=4
q=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.og(l,C.O.hC(d),n),$async$b2L)
case 7:k=h
p=new A.ak(Date.now(),0,!1)
p.bF(q)
if(k.b!==200){n=A.au("Erro ao atualizar contato: "+k.gnJ(0))
throw A.h(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.K(j)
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
return A.m($async$b2L,v)},
b2J(d,e){return B.ciH(d,e)},
ciH(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b2J=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.c+e,0,null)
u=3
r=new A.ak(Date.now(),0,!1)
n=x.N
w=6
return A.c(A3.jc(l,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b2J)
case 6:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
if(q.b!==200){q.toString
q.toString
n=q
A.be(A.bd(n.e)).ao(0,n.w)
n=q
A.be(A.bd(n.e)).ao(0,n.w)
n=A.au("Erro "+q.b+": "+J.dQ(q))
throw A.h(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.K(k)
n=A.au("Erro ao deletar contato: "+A.d(o))
throw A.h(n)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
w=s.pop()
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$b2J,v)},
b2O:function b2O(d){this.a=d},
b2P:function b2P(d){this.a=d},
z5:function z5(d,e,f){this.c=d
this.d=e
this.a=f},
Us:function Us(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
b9E:function b9E(d){this.a=d},
b9F:function b9F(){},
b9G:function b9G(d){this.a=d},
b9H:function b9H(d){this.a=d},
b9I:function b9I(){},
c9y(d,e,f){return new B.vx(e,d,f,null)},
vx:function vx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UX:function UX(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.x=_.w=!1
_.fp$=g
_.fq$=h
_.cP$=i
_.aa$=j
_.c=_.a=null},
bfX:function bfX(d){this.a=d},
bfJ:function bfJ(d,e){this.a=d
this.b=e},
bfI:function bfI(){},
bfK:function bfK(d){this.a=d},
bfP:function bfP(d,e,f){this.a=d
this.b=e
this.c=f},
bfO:function bfO(d,e){this.a=d
this.b=e},
bfN:function bfN(){},
bfL:function bfL(d){this.a=d},
bfM:function bfM(d){this.a=d},
bfy:function bfy(d,e,f){this.a=d
this.b=e
this.c=f},
bfw:function bfw(d,e){this.a=d
this.b=e},
bfx:function bfx(d,e){this.a=d
this.b=e},
bfz:function bfz(){},
bfH:function bfH(d){this.a=d},
bfG:function bfG(d,e){this.a=d
this.b=e},
bfD:function bfD(d,e){this.a=d
this.b=e},
bfA:function bfA(d,e){this.a=d
this.b=e},
bfB:function bfB(d){this.a=d},
bfC:function bfC(){},
bfE:function bfE(d){this.a=d},
bfF:function bfF(d){this.a=d},
bfU:function bfU(d){this.a=d},
bfT:function bfT(d){this.a=d},
bfV:function bfV(d,e){this.a=d
this.b=e},
bfR:function bfR(d){this.a=d},
bfS:function bfS(d){this.a=d},
bfW:function bfW(d){this.a=d},
bfQ:function bfQ(d){this.a=d},
a_e:function a_e(){},
a_f:function a_f(){},
A0:function A0(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VH:function VH(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bkw:function bkw(d,e){this.a=d
this.b=e},
bkx:function bkx(d){this.a=d},
bky:function bky(){},
bkz:function bkz(d){this.a=d},
bkA:function bkA(d){this.a=d},
bkB:function bkB(){}},D,T,G,U,V,W,X,L,M,N,Y,Z,A_,A0,H,I,E,A1,A2,A3,K,A4,A5
J=c[1]
A=c[0]
C=c[2]
F=c[70]
O=c[103]
P=c[148]
Q=c[87]
R=c[183]
S=c[167]
B=a.updateHolder(c[10],B)
D=c[230]
T=c[75]
G=c[231]
U=c[42]
V=c[110]
W=c[190]
X=c[176]
L=c[47]
M=c[215]
N=c[209]
Y=c[173]
Z=c[218]
A_=c[192]
A0=c[114]
H=c[73]
I=c[92]
E=c[145]
A1=c[111]
A2=c[124]
A3=c[76]
K=c[119]
A4=c[118]
A5=c[71]
B.z5.prototype={
a2(){var w=$.ag()
return new B.Us(new A.b_(null,x.w),new A.ad(C.p,w),new A.ad(C.p,w),new A.ad(C.p,w))}}
B.Us.prototype={
Ml(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Ml=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()){w=1
break}s=C.d.aL(t.e)
r=t.f
r=r==null?null:C.d.aL(r)
w=3
return A.c(B.b2H(A.A(["title",s,"desc",r,"numero",C.d.aL(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$Ml)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFx)
s=t.c
s.toString
A.ap(s,!1).aC(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFi)}case 1:return A.l(u,v)}})
return A.m($async$Ml,v)},
I(d){var w=this,v=null
return A.cm(A.cD(v,v,v,v,v,v,v,v,D.aNb,v),v,new A.a4(C.E,A.ej(v,A.ny(A.a([A.cM(!0,!1,w.w,G.qd,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.b9E(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.b9F()),C.S,A.cM(!0,!1,w.x,G.qe,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.b9G(w),v,v,v,v,!1,v,v,C.P,C.a8,v,v),C.S,A.cM(!0,!1,w.y,D.Ie,!0,v,!1,v,v,A.a([new L.wK()],x.V),v,C.cH,v,1,v,!1,new B.b9H(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.b9I()),C.bD,A.e2(M.f0,N.mn,w.gaH4(),A.cc(v,v,v,v,v,v,v,v,v,v,v,v,C.eW,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.vx.prototype={
a2(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.UX(u,v,new A.ad(C.p,$.ag()),w,w,w,w)}}
B.UX.prototype={
ak(){var w,v=this
v.aH()
v.uN()
v.lD(A.cO(["contatos"],x.N),new B.bfX(v))
w=A.bu(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bX()
v.r=w
v.f.ac(0,v.gac7())},
l(){var w=this.f
w.O(0,this.gac7())
w.C$=$.ag()
w.E$=0
this.aBh()},
aJp(){if(this.c==null)return
this.adH()},
uN(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uN=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.ciM(r.a.c),$async$uN)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bfJ(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.K(n)
if(r.c!=null)r.N1("Erro ao carregar contatos: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bfK(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uN,v)},
N1(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?C.ax:C.b8,C.h,u,u),C.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.H
t.bH(A.c2(u,u,u,v,C.ap,C.x,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.u(8),C.o),u,u))},
aJo(d){return this.N1(d,!1)},
adH(){var w=this.f.a.a.toLowerCase(),v=A.aG("\\D",!0,!1)
this.t(new B.bfP(this,w,A.bm(w,v,"")))},
Yg(){return C.c.p(A.a(["ADM","L3_GTE","L2_GSR","L4_MNG","L5_GER"],x.s),this.a.d)},
As(d){return this.aKN(d)},
aKN(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$As=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bfN(),o,null,!0,x.y),$async$As)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b2J(r.a.c,d),$async$As)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uN(),$async$As)
case 11:r.aJo("Contato exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.K(n)
if(r.c==null){w=1
break}r.N1("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$As,v)},
X_(d){return this.aDT(d)},
aDT(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$X_=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aG("\\D",!0,!1)
r=A.bm(d,s,"")
if(r.length===0){t.N1("N\xfamero inv\xe1lido",!0)
w=1
break}s=t.c
s.toString
U.bK8(new B.bfy(t,d,r),s,V.Cf,x.z)
case 1:return A.l(u,v)}})
return A.m($async$X_,v)},
aJm(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.O)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.U(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aF(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bT<1>")
p=A.I(new A.bT(l,w),w.i("t.E"))
C.c.iT(p)
o=A.D(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.O)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.c.eV(m,new B.bfz())
o.n(0,q,m)}return o},
aJn(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(12)
v=w.go
v=A.a([new A.aS(0,C.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),C.aJ,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(C.bd,r,p,p)
return A.il(p,A.h7(p,C.aW,!1,p,!0,C.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,C.aa,p,Q.dC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por nome, descri\xe7\xe3o ou telefone...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(A1.d6,r,p,p),p,p,new B.bfH(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bq,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.P,p,C.a8,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.N,p,p,C.E,p)},
aFA(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.w(j)
j=J.Q(d)
v=j.h(d,"title")
if(v==null)v="Sem t\xedtulo"
u=j.h(d,"desc")
if(u==null)u=""
t=j.h(d,"numero")
if(t==null)t=""
s=l.Yg()
j=A.u(16)
r=A.u(16)
q=A.a([C.l,A.R(C.e.R(178.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)],x.O)
p=A.u(12)
o=J.Q(v)
q=A.B(k,A.bw(A.p(o.gc0(v)?J.ne(o.h(v,0)):"?",k,k,k,k,k,Y.on,k,k,k),k,k),C.j,k,k,new A.G(k,k,k,p,k,new A.i8(C.dh,C.eQ,C.ch,q,k,k),C.m),k,50,k,k,k,k,50)
p=w.ok
o=p.w
n=x.p
o=A.a([A.p(v,k,k,k,k,k,o==null?k:o.mK(C.al),k,k,k)],n)
if(J.eC(u)){p=p.z
C.c.U(o,A.a([C.bs,A.p(u,k,1,C.au,k,k,p==null?k:p.aN(w.cy),k,k,k)],n))}if(J.eC(t)){p=A.R(C.e.R(25.5),D.eB.k()>>>16&255,D.eB.k()>>>8&255,D.eB.k()&255)
m=A.u(12)
C.c.U(o,A.a([C.a3,A.B(k,A.M(A.a([D.af_,C.aO,A.p(t,k,k,k,k,k,A.S(k,k,D.eB,k,k,k,k,k,k,k,k,12,k,k,C.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],n),C.k,C.f,C.U,0,k),C.j,k,k,new A.G(p,k,k,m,k,k,C.m),k,k,k,C.cd,k,k,k)],n))}q=A.a([q,C.bH,A.af(A.a_(o,C.z,C.f,C.i,0,C.n),1)],n)
if(s)q.push(A.BY(k,Z.Ah,k,new B.bfC(),new B.bfD(l,d),new A.am(A.u(12),C.o),k,x.N))
else{p=C.e.R(25.5)
o=A.R(p,D.eB.k()>>>16&255,D.eB.k()>>>8&255,D.eB.k()&255)
m=A.u(8)
m=A.B(k,A.bn(k,k,k,A.C(D.Ha,D.eB,k,20),k,k,new B.bfE(t),k,k,k,"Ligar"),C.j,k,k,new A.G(o,k,k,m,k,k,C.m),k,k,k,k,k,k,k)
p=A.R(p,E.hp.k()>>>16&255,E.hp.k()>>>8&255,E.hp.k()&255)
o=A.u(8)
q.push(A.M(A.a([m,C.Z,A.B(k,A.bn(k,k,k,A.C(C.fS,E.hp,k,20),k,k,new B.bfF(t),k,k,k,"WhatsApp"),C.j,k,k,new A.G(p,k,k,o,k,k,C.m),k,k,k,k,k,k,k)],n),C.k,C.f,C.U,0,k))}return A.B(k,A.cJ(!1,C.N,!0,j,A.cS(!1,r,!0,A.B(k,A.M(q,C.z,C.f,C.i,0,k),C.j,k,k,k,k,k,k,C.E,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.bfG(l,t),k,k,k,k,k,k,k),C.j,w.at,2,k,k,k,k,k,C.aN),C.j,k,k,k,k,k,C.a0,k,k,k,k)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.cm(k,j.fx,C.bg,k,k,k)
w=j.ax.a===C.v
v=w?C.aF:C.h
u=l.x?C.cM:C.bd
t=x.p
u=A.a([A.bn(k,k,k,A.C(u,w?C.h:C.l,k,k),k,k,new B.bfU(l),k,k,k,k)],t)
if(l.Yg())u.push(A.bn(k,k,k,A.C(P.pX,w?C.h:C.l,k,k),k,k,new B.bfV(l,d),k,k,k,"Adicionar contato"))
w=A.cD(u,v,k,k,0,k,k,k,D.aMg,k)
v=A.a([],t)
if(l.x)v.push(l.aJn())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?S.eZ:W.q1
p=s.cy
q=A.C(q,A.R(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum contato encontrado":"Nenhum contato dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.S,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a3],t)
if(u&&l.Yg()){u=n.z
t.push(A.p("Comece adicionando seu primeiro contato",k,k,k,k,k,u==null?k:u.aN(A.R(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.bw(A.a_(t,C.k,C.az,C.i,0,C.n),k,k)}else{u=l.aJm(u)
t=A.x(u).i("cB<1,2>")
t=A.ft(new A.cB(u,t),new B.bfW(l),t.i("t.E"),x.I)
u=A.I(t,A.x(t).i("t.E"))
u=A.ny(u,C.E,k,!1)}v.push(A.af(u,1))
return A.cm(w,j.fx,A.a_(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a_e.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
B.a_f.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aBg()}}
B.A0.prototype={
a2(){var w=$.ag()
return new B.VH(new A.b_(null,x.w),new A.ad(C.p,w),new A.ad(C.p,w),new A.ad(C.p,w))}}
B.VH.prototype={
ak(){this.aH()
this.MH()},
l(){var w=this,v=w.w,u=v.C$=$.ag()
v.E$=0
v=w.x
v.C$=u
v.E$=0
v=w.y
v.C$=u
v.E$=0
w.am()},
MH(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$MH=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b2N(o.c,o.e),$async$MH)
case 7:q=e
r.t(new B.bkw(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.K(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c2(null,null,null,null,null,C.x,null,A.p("Erro ao carregar contato: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ao,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.ap(o,!1).aC(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$MH,v)},
Pw(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$Pw=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()){w=1
break}s=C.d.aL(t.e)
r=t.f
r=r==null?null:C.d.aL(r)
q=A.A(["title",s,"desc",r,"numero",C.d.aL(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b2L(q,r.c,r.e),$async$Pw)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFq)
s=t.c
s.toString
A.ap(s,!1).aC(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFh)}case 1:return A.l(u,v)}})
return A.m($async$Pw,v)},
I(d){var w=this,v=null,u=A.cD(v,v,v,v,v,v,v,v,D.aNT,v)
return A.cm(u,v,w.z?C.bg:new A.a4(C.E,A.ej(v,A.ny(A.a([A.cM(!0,!1,w.w,G.qd,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bkx(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.bky()),C.S,A.cM(!0,!1,w.x,G.qe,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bkz(w),v,v,v,v,!1,v,v,C.P,C.a8,v,v),C.S,A.cM(!0,!1,w.y,D.Ie,!0,v,!1,v,v,A.a([new L.wK()],x.V),v,C.cH,v,1,v,!1,new B.bkA(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.bkB()),C.bD,A.e2(M.f0,N.mn,w.gb0v(),A.cc(v,v,v,v,v,v,v,v,v,v,v,v,C.eW,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
var z=a.updateTypes(["ah<~>()","~()","A0(P)","z5(P)"])
B.b2O.prototype={
$0(){return B.b2F(this.a)},
$S:17}
B.b2P.prototype={
$0(){return A5.rk("/contatos/s",this.a)},
$S:17}
B.b9E.prototype={
$1(d){return this.a.e=d},
$S:8}
B.b9F.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.b9G.prototype={
$1(d){return this.a.f=d},
$S:8}
B.b9H.prototype={
$1(d){return this.a.r=d},
$S:8}
B.b9I.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3}
B.bfX.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uN(),$async$$0)
case 3:if(s.c==null){w=1
break}s.adH()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:7}
B.bfJ.prototype={
$0(){var w=this.a,v=x.P,u=A.by(this.b,!0,v)
w.d=u
v=A.by(u,!0,v)
w.e=v
C.c.eV(v,new B.bfI())
w.w=!0},
$S:0}
B.bfI.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.U(v==null?"":v)
w=J.e(e,"title")
return C.d.bY(v.toLowerCase(),J.U(w==null?"":w).toLowerCase())},
$S:20}
B.bfK.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bfP.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.by(t,!0,x.P)
else{w=A.a7(t).i("at<1>")
v=A.I(new A.at(t,new B.bfO(v,this.c),w),w.i("t.E"))
u.e=v}},
$S:0}
B.bfO.prototype={
$1(d){var w,v,u,t,s=J.Q(d),r=s.h(d,"title")
r=J.U(r==null?"":r)
w=s.h(d,"desc")
w=J.U(w==null?"":w)
s=s.h(d,"numero")
v=J.U(s==null?"":s).toLowerCase()
s=A.aG("\\D",!0,!1)
u=A.bm(v,s,"")
s=this.a
t=!0
if(!C.d.p(r.toLowerCase(),s))if(!C.d.p(w.toLowerCase(),s))if(!C.d.p(v,s)){s=this.b
s=s.length!==0&&C.d.p(u,s)}else s=t
else s=t
else s=t
return s},
$S:2}
B.bfN.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.M(A.a([A.C(A4.d7,C.t,w,w),C.Z,K.dt],u),C.k,C.f,C.i,0,w)
return A.dF(A.a([A.cF(C.bv,new B.bfL(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dR(K.cI,new B.bfM(d),A.cc(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.u(8),C.o),w,w,w,w,w))],u),w,D.aOw,new A.am(v,C.o),t)},
$S:12}
B.bfL.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
B.bfM.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
B.bfy.prototype={
$1(d){var w=null,v=A.B(w,w,C.j,w,w,new A.G(C.Q,w,w,A.u(2),w,w,C.m),w,4,R.n3,w,w,w,40),u=C.e.R(25.5),t=A.R(u,D.eB.k()>>>16&255,D.eB.k()>>>8&255,D.eB.k()&255),s=this.b,r=this.a,q=this.c
t=A.kY(!1,w,w,w,!0,w,w,w,!0,w,A.B(w,A.C(D.Ha,D.eB,w,w),C.j,w,w,new A.G(t,w,w,w,w,w,C.bf),w,w,w,C.aL,w,w,w),w,w,w,w,new B.bfw(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,D.aND,w,w,w)
u=A.R(u,E.hp.k()>>>16&255,E.hp.k()>>>8&255,E.hp.k()&255)
return A.nK(!0,A.a_(A.a([v,C.S,t,A.kY(!1,w,w,w,!0,w,w,w,!0,w,A.B(w,A.C(C.fS,E.hp,w,w),C.j,w,w,new A.G(u,w,w,w,w,w,C.bf),w,w,w,C.aL,w,w,w),w,w,w,w,new B.bfx(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,O.os,w,w,w)],x.p),C.k,C.f,C.U,0,C.n),C.aE,!0)},
$S:331}
B.bfw.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.ap(s,!1).aC(null)
t=A.aK("tel:"+u.b,0,null)
w=4
return A.c(F.kH(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jy(t,I.Ip),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:7}
B.bfx.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.ap(s,!1).aC(null)
t=A.aK("https://wa.me/55"+u.b,0,null)
w=4
return A.c(F.kH(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jy(t,I.e5),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:7}
B.bfz.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.U(v==null?"":v)
w=J.e(e,"title")
return C.d.bY(v.toLowerCase(),J.U(w==null?"":w).toLowerCase())},
$S:20}
B.bfH.prototype={
$0(){this.a.f.be(0,C.V)},
$S:0}
B.bfG.prototype={
$0(){return this.a.X_(this.b)},
$S:0}
B.bfD.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.du(new B.bfA(w,t.b),null,x.z)
A.ap(v,!1).ei(u).bG(new B.bfB(w),x.a)}else if(d==="delete")t.a.As(J.e(t.b,"id"))},
$S:8}
B.bfA.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A0(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bfB.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uN()},
$S:21}
B.bfC.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l0(A.M(A.a([A.C(A2.f_,C.l,w,w),C.Z,A_.x1],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l0(A.M(A.a([A.C(A0.ej,C.t,w,w),C.Z,K.cI],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.Q)},
$S:73}
B.bfE.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("tel:"+A.d(J.aw2(u.a,A.aG("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kH(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jy(t,I.Ip),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:7}
B.bfF.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("https://wa.me/55"+A.d(J.aw2(u.a,A.aG("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kH(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jy(t,I.e5),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:7}
B.bfU.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bfT(w))},
$S:0}
B.bfT.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.V)},
$S:0}
B.bfV.prototype={
$0(){var w=this.a,v=A.du(new B.bfR(w),null,x.z)
A.ap(this.b,!1).ei(v).bG(new B.bfS(w),x.a)},
$S:0}
B.bfR.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.z5(v,w,null)},
$S:z+3}
B.bfS.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uN()},
$S:21}
B.bfW.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.R(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.u(8)
v=x.p
v=A.a([new A.a4(X.yT,A.M(A.a([A.B(u,A.bw(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.c.U(v,J.de(d.b,new B.bfQ(t),x.l))
v.push(C.a3)
return A.a_(v,C.z,C.f,C.i,0,C.n)},
$S:189}
B.bfQ.prototype={
$1(d){return this.a.aFA(d)},
$S:116}
B.bkw.prototype={
$0(){var w=this.a,v=this.b,u=J.Q(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"numero")
w.r=v==null?"":v
w.w.sah(0,w.e)
v=w.f
if(v==null)v=""
w.x.sah(0,v)
w.y.sah(0,w.r)
w.z=!1},
$S:0}
B.bkx.prototype={
$1(d){return this.a.e=d},
$S:8}
B.bky.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bkz.prototype={
$1(d){return this.a.f=d},
$S:8}
B.bkA.prototype={
$1(d){return this.a.r=d},
$S:8}
B.bkB.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3};(function aliases(){var w=B.a_e.prototype
w.aBg=w.l
w=B.a_f.prototype
w.aBh=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.Us.prototype,"gaH4","Ml",0)
w(B.UX.prototype,"gac7","aJp",1)
w(B.VH.prototype,"gb0v","Pw",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d_,[B.b2O,B.b2P,B.bfX,B.bfJ,B.bfK,B.bfP,B.bfL,B.bfM,B.bfw,B.bfx,B.bfH,B.bfG,B.bfE,B.bfF,B.bfU,B.bfT,B.bfV,B.bkw])
v(A.W,[B.z5,B.vx,B.A0])
v(A.a9,[B.Us,B.a_e,B.VH])
v(A.d9,[B.b9E,B.b9F,B.b9G,B.b9H,B.b9I,B.bfO,B.bfN,B.bfy,B.bfD,B.bfA,B.bfB,B.bfC,B.bfR,B.bfS,B.bfW,B.bfQ,B.bkx,B.bky,B.bkz,B.bkA,B.bkB])
u(B.a_f,B.a_e)
u(B.UX,B.a_f)
v(A.f3,[B.bfI,B.bfz])
w(B.a_e,A.co)
w(B.a_f,T.iX)})()
A.dC(b.typeUniverse,JSON.parse('{"z5":{"W":[],"o":[]},"Us":{"a9":["z5"]},"vx":{"W":[],"o":[]},"UX":{"a9":["vx"]},"A0":{"W":[],"o":[]},"VH":{"a9":["A0"]}}'))
var y={c:"https://api-omnilog.omnyatech.com.br/api/contatos/"}
var x=(function rtii(){var w=A.Y
return{I:w("kg"),E:w("v<aS>"),O:w("v<N>"),t:w("v<X<i,@>>"),Q:w("v<kr<i>>"),s:w("v<i>"),V:w("v<d7>"),p:w("v<o>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),P:w("X<i,@>"),a:w("bH"),N:w("i"),l:w("o"),q:w("f0"),y:w("L"),z:w("@"),X:w("H?"),H:w("~")}})();(function constants(){D.eB=new A.N(1,0.20392156862745098,0.6588235294117647,0.3254901960784314,C.q)
D.Ha=new A.ac(57638,"MaterialIcons",!1)
D.adp=new A.ac(58530,"MaterialIcons",!1)
D.af_=new A.bt(D.adp,12,D.eB,null,null)
D.Ie=new A.ir(null,null,null,"N\xfamero",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aMv=new A.aa("Erro ao atualizar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFh=new A.fD(D.aMv,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aOm=new A.aa("Erro ao cadastrar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFi=new A.fD(D.aOm,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aOo=new A.aa("Contato atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFq=new A.fD(D.aOo,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aP7=new A.aa("Contato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFx=new A.fD(D.aP7,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aMg=new A.aa("Contatos",null,C.b7,null,null,null,null,null,null,null,null)
D.aNb=new A.aa("Cadastrar Contato",null,null,null,null,null,null,null,null,null,null)
D.aND=new A.aa("Ligar",null,null,null,null,null,null,null,null,null,null)
D.aNT=new A.aa("Editar Contato",null,null,null,null,null,null,null,null,null,null)
D.aOw=new A.aa("Deseja realmente excluir este contato?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Bi7S2dsjqLIFKwyp4ApBAgU/UnA="]=a.current})($__dart_deferred_initializers__);