((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,E,O,G,H,P,Q,R,B={
ciO(d){return A.pS("links",new B.b2R(d),null,"links",new B.b2S(d))},
b2G(d){return B.ciE(d)},
ciE(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b2G=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/links/s",0,null)
t=4
q=new A.ak(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dD(i,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b2G)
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
break}else{k=A.au("Falha ao buscar links: "+J.dQ(p))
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
return A.m($async$b2G,v)},
b2Q(d,e){return B.ciN(d,e)},
ciN(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b2Q=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dD(k,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b2Q)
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
throw A.h(m)}}else{m=A.au("Link n\xe3o encontrado: "+J.dQ(q))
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
return A.m($async$b2Q,v)},
b2I(d,e){return B.ciG(d,e)},
ciG(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i
var $async$b2I=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d,0,null)
j=null
t=4
q=new A.ak(Date.now(),0,!1)
m=x.N
m=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)
w=7
return A.c(A.fd(k,C.O.hC(d),m),$async$b2I)
case 7:j=g
p=new A.ak(Date.now(),0,!1)
p.bF(q)
if(j.b!==201&&j.b!==200){m=A.au("Erro ao cadastrar link: "+j.gnJ(0))
throw A.h(m)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
o=A.K(i)
A.d(o)
if(j!=null)try{m=j
n=C.O.ao(0,A.be(A.bd(m.e)).ao(0,m.w))
A.d(n)}catch(h){m=j
A.be(A.bd(m.e)).ao(0,m.w)
m=j
A.be(A.bd(m.e)).ao(0,m.w)}u=!1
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
return A.m($async$b2I,v)},
b2M(d,e,f){return B.ciK(d,e,f)},
ciK(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b2M=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d+f,0,null)
k=null
t=4
q=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.og(l,C.O.hC(d),n),$async$b2M)
case 7:k=h
p=new A.ak(Date.now(),0,!1)
p.bF(q)
if(k.b!==200){n=A.au("Erro ao atualizar link: "+k.gnJ(0))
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
return A.m($async$b2M,v)},
b2K(d,e){return B.ciI(d,e)},
ciI(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b2K=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.d+e,0,null)
u=3
r=new A.ak(Date.now(),0,!1)
n=x.N
w=6
return A.c(W.jc(l,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b2K)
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
n=A.au("Erro ao deletar link: "+A.d(o))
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
return A.m($async$b2K,v)},
b2R:function b2R(d){this.a=d},
b2S:function b2S(d){this.a=d},
z9:function z9(d,e,f){this.c=d
this.d=e
this.a=f},
Uw:function Uw(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bav:function bav(d){this.a=d},
baw:function baw(){},
bax:function bax(d){this.a=d},
bay:function bay(d){this.a=d},
baz:function baz(){},
A3:function A3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VK:function VK(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
blp:function blp(d,e){this.a=d
this.b=e},
blq:function blq(d){this.a=d},
blr:function blr(){},
bls:function bls(d){this.a=d},
blt:function blt(d){this.a=d},
blu:function blu(){},
cdy(d,e,f){return new B.wk(e,d,f,null)},
wk:function wk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WI:function WI(d,e,f,g,h,i,j){var _=this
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
bsE:function bsE(d){this.a=d},
bsq:function bsq(d,e){this.a=d
this.b=e},
bsp:function bsp(){},
bsr:function bsr(d){this.a=d},
bsw:function bsw(d,e){this.a=d
this.b=e},
bsv:function bsv(d){this.a=d},
bsu:function bsu(){},
bss:function bss(d){this.a=d},
bst:function bst(d){this.a=d},
bsh:function bsh(){},
bso:function bso(d){this.a=d},
bsn:function bsn(d,e){this.a=d
this.b=e},
bsl:function bsl(d,e){this.a=d
this.b=e},
bsi:function bsi(d,e){this.a=d
this.b=e},
bsj:function bsj(d){this.a=d},
bsk:function bsk(){},
bsm:function bsm(d,e){this.a=d
this.b=e},
bsB:function bsB(d){this.a=d},
bsA:function bsA(d){this.a=d},
bsC:function bsC(d,e){this.a=d
this.b=e},
bsy:function bsy(d){this.a=d},
bsz:function bsz(d){this.a=d},
bsD:function bsD(d){this.a=d},
bsx:function bsx(d){this.a=d},
a_P:function a_P(){},
a_Q:function a_Q(){}},D,S,T,U,V,W,F,X,Y
J=c[1]
A=c[0]
C=c[2]
I=c[70]
K=c[148]
L=c[87]
M=c[167]
N=c[75]
E=c[231]
O=c[176]
G=c[215]
H=c[209]
P=c[218]
Q=c[192]
R=c[114]
B=a.updateHolder(c[11],B)
D=c[233]
S=c[73]
T=c[92]
U=c[111]
V=c[124]
W=c[76]
F=c[119]
X=c[118]
Y=c[71]
B.z9.prototype={
a2(){var w=$.ag()
return new B.Uw(new A.b_(null,x.w),new A.ad(C.p,w),new A.ad(C.p,w),new A.ad(C.p,w))}}
B.Uw.prototype={
Mq(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Mq=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()){w=1
break}s=C.d.aL(t.e)
r=t.f
r=r==null?null:C.d.aL(r)
w=3
return A.c(B.b2I(A.A(["title",s,"desc",r,"link",C.d.aL(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$Mq)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFm)
s=t.c
s.toString
A.ap(s,!1).aC(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFk)}case 1:return A.l(u,v)}})
return A.m($async$Mq,v)},
I(d){var w=this,v=null
return A.cm(A.cD(v,v,v,v,v,v,v,v,D.aOc,v),v,new A.a4(C.E,A.ej(v,A.ny(A.a([A.cM(!0,!1,w.w,E.qd,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bav(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.baw()),C.S,A.cM(!0,!1,w.x,E.qe,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bax(w),v,v,v,v,!1,v,v,C.P,C.a8,v,v),C.S,A.cM(!0,!1,w.y,D.Ic,!0,v,!1,v,v,v,v,C.ok,v,1,v,!1,new B.bay(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.baz()),C.bD,A.e2(G.f0,H.mn,w.gaHc(),A.cc(v,v,v,v,v,v,v,v,v,v,v,v,C.eW,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.A3.prototype={
a2(){var w=$.ag()
return new B.VK(new A.b_(null,x.w),new A.ad(C.p,w),new A.ad(C.p,w),new A.ad(C.p,w))}}
B.VK.prototype={
ak(){this.aH()
this.MP()},
l(){var w=this,v=w.w,u=v.C$=$.ag()
v.E$=0
v=w.x
v.C$=u
v.E$=0
v=w.y
v.C$=u
v.E$=0
w.am()},
MP(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$MP=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b2Q(o.c,o.e),$async$MP)
case 7:q=e
r.t(new B.blp(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.K(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c2(null,null,null,null,null,C.x,null,A.p("Erro ao carregar link: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ao,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.ap(o,!1).aC(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$MP,v)},
Pz(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$Pz=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()){w=1
break}s=C.d.aL(t.e)
r=t.f
r=r==null?null:C.d.aL(r)
q=A.A(["title",s,"desc",r,"link",C.d.aL(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b2M(q,r.c,r.e),$async$Pz)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFo)
s=t.c
s.toString
A.ap(s,!1).aC(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFr)}case 1:return A.l(u,v)}})
return A.m($async$Pz,v)},
I(d){var w=this,v=null,u=A.cD(v,v,v,v,v,v,v,v,D.aN2,v)
return A.cm(u,v,w.z?C.bg:new A.a4(C.E,A.ej(v,A.ny(A.a([A.cM(!0,!1,w.w,E.qd,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.blq(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.blr()),C.S,A.cM(!0,!1,w.x,E.qe,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bls(w),v,v,v,v,!1,v,v,C.P,C.a8,v,v),C.S,A.cM(!0,!1,w.y,D.Ic,!0,v,!1,v,v,v,v,C.ok,v,1,v,!1,new B.blt(w),v,v,v,v,!1,v,v,C.P,C.a8,v,new B.blu()),C.bD,A.e2(G.f0,H.mn,w.gb0y(),A.cc(v,v,v,v,v,v,v,v,v,v,v,v,C.eW,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.wk.prototype={
a2(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.WI(u,v,new A.ad(C.p,$.ag()),w,w,w,w)}}
B.WI.prototype={
ak(){var w,v=this
v.aH()
v.uO()
v.lD(A.cO(["links"],x.N),new B.bsE(v))
w=A.bu(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bX()
v.r=w
v.f.ac(0,v.gags())},
l(){var w=this.f
w.O(0,this.gags())
w.C$=$.ag()
w.E$=0
this.aBU()},
aVJ(){if(this.c==null)return
this.adJ()},
uO(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uO=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.ciO(r.a.c),$async$uO)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bsq(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.K(n)
if(r.c!=null)r.Ov("Erro ao carregar links: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bsr(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uO,v)},
Ov(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?C.ax:C.b8,C.h,u,u),C.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.H
t.bH(A.c2(u,u,u,v,C.ap,C.x,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.u(8),C.o),u,u))},
aVI(d){return this.Ov(d,!1)},
adJ(){this.t(new B.bsw(this,this.f.a.a.toLowerCase()))},
a0f(){var w=this.a.d
return w==="ADM"||w==="L4_MNG"||w==="L5_GER"},
A4(d){return this.aDV(d)},
aDV(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$A4=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.agA(d)
r=s!=null
if(r){w=6
break}else f=r
w=7
break
case 6:w=8
return A.c(I.kH(s),$async$A4)
case 8:case 7:w=f?3:5
break
case 3:w=9
return A.c(S.jy(s,T.e5),$async$A4)
case 9:w=4
break
case 5:if(t.c==null){w=1
break}t.Ov("N\xe3o foi poss\xedvel abrir o link",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$A4,v)},
At(d){return this.aKP(d)},
aKP(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$At=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bsu(),o,null,!0,x.y),$async$At)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b2K(r.a.c,d),$async$At)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uO(),$async$At)
case 11:r.aVI("Link exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.K(n)
if(r.c==null){w=1
break}r.Ov("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$At,v)},
aVG(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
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
C.c.eV(m,new B.bsh())
o.n(0,q,m)}return o},
aVH(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(12)
v=w.go
v=A.a([new A.aS(0,C.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),C.aJ,10)],x.V)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(C.bd,r,p,p)
return A.il(p,A.h7(p,C.aW,!1,p,!0,C.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,C.aa,p,L.dC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar links...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(U.d6,r,p,p),p,p,new B.bso(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bq,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.P,p,C.a8,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.N,p,p,C.E,p)},
aG7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.c
g.toString
t=A.w(g)
g=J.Q(d)
s=g.h(d,"title")
if(s==null)s="Sem t\xedtulo"
r=g.h(d,"desc")
if(r==null)r=""
q=g.h(d,"link")
w=q==null?"":q
v=null
try{u=A.aK(w,0,h)
v=C.d.jM(J.c62(u),"www.","")}catch(p){}g=A.u(16)
o=A.u(16)
n=C.e.R(25.5)
m=A.B(h,D.afl,C.j,h,h,new A.G(A.R(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255),h,h,A.u(12),h,h,C.m),h,50,h,h,h,h,50)
l=t.ok
k=l.w
j=x.p
k=A.a([A.p(s,h,h,h,h,h,k==null?h:k.mK(C.al),h,h,h)],j)
if(J.eC(r)){l=l.z
C.c.U(k,A.a([C.bs,A.p(r,h,2,C.au,h,h,l==null?h:l.aN(t.cy),h,h,h)],j))}if(v!=null){n=A.R(n,C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
l=A.u(12)
C.c.U(k,A.a([C.a3,A.B(h,A.M(A.a([D.aeI,C.aO,A.p(v,h,h,h,h,h,D.aKg,h,h,h)],j),C.k,C.f,C.U,0,h),C.j,h,h,new A.G(n,h,h,l,h,h,C.m),h,h,h,C.cd,h,h,h)],j))}n=A.a([m,C.bH,A.af(A.a_(k,C.z,C.f,C.i,0,C.n),1)],j)
if(i.a0f())n.push(A.BY(h,P.Ah,h,new B.bsk(),new B.bsl(i,d),new A.am(A.u(12),C.o),h,x.N))
else n.push(A.bn(h,h,h,A.C(D.adn,C.l,h,h),h,h,new B.bsm(i,w),h,h,h,"Abrir link"))
return A.B(h,A.cJ(!1,C.N,!0,g,A.cS(!1,o,!0,A.B(h,A.M(n,C.z,C.f,C.i,0,h),C.j,h,h,h,h,h,h,C.E,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.bsn(i,w),h,h,h,h,h,h,h),C.j,t.at,2,h,h,h,h,h,C.aN),C.j,h,h,h,h,h,C.a0,h,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.cm(k,j.fx,C.bg,k,k,k)
w=j.ax.a===C.v
v=w?C.aF:C.h
u=l.x?C.cM:C.bd
t=x.p
u=A.a([A.bn(k,k,k,A.C(u,w?C.h:C.l,k,k),k,k,new B.bsB(l),k,k,k,k)],t)
if(l.a0f())u.push(A.bn(k,k,k,A.C(K.pX,w?C.h:C.l,k,k),k,k,new B.bsC(l,d),k,k,k,"Adicionar link"))
w=A.cD(u,v,k,k,0,k,k,k,D.aLJ,k)
v=A.a([],t)
if(l.x)v.push(l.aVH())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?M.eZ:D.ae0
p=s.cy
q=A.C(q,A.R(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum link encontrado":"Nenhum link dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.S,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a3],t)
if(u&&l.a0f()){u=n.z
t.push(A.p("Comece adicionando seu primeiro link",k,k,k,k,k,u==null?k:u.aN(A.R(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.bw(A.a_(t,C.k,C.az,C.i,0,C.n),k,k)}else{u=l.aVG(u)
t=A.x(u).i("cB<1,2>")
t=A.ft(new A.cB(u,t),new B.bsD(l),t.i("t.E"),x.I)
u=A.I(t,A.x(t).i("t.E"))
u=A.ny(u,C.E,k,!1)}v.push(A.af(u,1))
return A.cm(w,j.fx,A.a_(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a_P.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
B.a_Q.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aBT()}}
var z=a.updateTypes(["ah<~>()","~()","A3(P)","z9(P)"])
B.b2R.prototype={
$0(){return B.b2G(this.a)},
$S:17}
B.b2S.prototype={
$0(){return Y.rk("/links/s",this.a)},
$S:17}
B.bav.prototype={
$1(d){return this.a.e=d},
$S:8}
B.baw.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bax.prototype={
$1(d){return this.a.f=d},
$S:8}
B.bay.prototype={
$1(d){return this.a.r=d},
$S:8}
B.baz.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.blp.prototype={
$0(){var w=this.a,v=this.b,u=J.Q(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"link")
w.r=v==null?"":v
w.w.sah(0,w.e)
v=w.f
if(v==null)v=""
w.x.sah(0,v)
w.y.sah(0,w.r)
w.z=!1},
$S:0}
B.blq.prototype={
$1(d){return this.a.e=d},
$S:8}
B.blr.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bls.prototype={
$1(d){return this.a.f=d},
$S:8}
B.blt.prototype={
$1(d){return this.a.r=d},
$S:8}
B.blu.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bsE.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uO(),$async$$0)
case 3:if(s.c==null){w=1
break}s.adJ()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:7}
B.bsq.prototype={
$0(){var w=this.a,v=x.P,u=A.by(this.b,!0,v)
w.d=u
v=A.by(u,!0,v)
w.e=v
C.c.eV(v,new B.bsp())
w.w=!0},
$S:0}
B.bsp.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.U(v==null?"":v)
w=J.e(e,"title")
return C.d.bY(v.toLowerCase(),J.U(w==null?"":w).toLowerCase())},
$S:20}
B.bsr.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bsw.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.by(t,!0,x.P)
else{w=A.a7(t).i("at<1>")
v=A.I(new A.at(t,new B.bsv(v),w),w.i("t.E"))
u.e=v}},
$S:0}
B.bsv.prototype={
$1(d){var w=J.Q(d),v=w.h(d,"title"),u=this.a
if(!C.d.p(J.U(v==null?"":v).toLowerCase(),u)){w=w.h(d,"desc")
w=C.d.p(J.U(w==null?"":w).toLowerCase(),u)}else w=!0
return w},
$S:2}
B.bsu.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.M(A.a([A.C(X.d7,C.t,w,w),C.Z,F.dt],u),C.k,C.f,C.i,0,w)
return A.dF(A.a([A.cF(C.bv,new B.bss(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dR(F.cI,new B.bst(d),A.cc(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.u(8),C.o),w,w,w,w,w))],u),w,D.aLP,new A.am(v,C.o),t)},
$S:12}
B.bss.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
B.bst.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
B.bsh.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.U(v==null?"":v)
w=J.e(e,"title")
return C.d.bY(v.toLowerCase(),J.U(w==null?"":w).toLowerCase())},
$S:20}
B.bso.prototype={
$0(){this.a.f.be(0,C.V)},
$S:0}
B.bsn.prototype={
$0(){return this.a.A4(this.b)},
$S:0}
B.bsl.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.du(new B.bsi(w,t.b),null,x.z)
A.ap(v,!1).ei(u).bG(new B.bsj(w),x.a)}else if(d==="delete")t.a.At(J.e(t.b,"id"))},
$S:8}
B.bsi.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A3(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bsj.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uO()},
$S:21}
B.bsk.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l0(A.M(A.a([A.C(V.f_,C.l,w,w),C.Z,Q.x1],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l0(A.M(A.a([A.C(R.ej,C.t,w,w),C.Z,F.cI],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.O)},
$S:73}
B.bsm.prototype={
$0(){return this.a.A4(this.b)},
$S:0}
B.bsB.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bsA(w))},
$S:0}
B.bsA.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.V)},
$S:0}
B.bsC.prototype={
$0(){var w=this.a,v=A.du(new B.bsy(w),null,x.z)
A.ap(this.b,!1).ei(v).bG(new B.bsz(w),x.a)},
$S:0}
B.bsy.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.z9(v,w,null)},
$S:z+3}
B.bsz.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uO()},
$S:21}
B.bsD.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.R(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.u(8)
v=x.p
v=A.a([new A.a4(O.yT,A.M(A.a([A.B(u,A.bw(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.c.U(v,J.de(d.b,new B.bsx(t),x.l))
v.push(C.a3)
return A.a_(v,C.z,C.f,C.i,0,C.n)},
$S:189}
B.bsx.prototype={
$1(d){return this.a.aG7(d)},
$S:116};(function aliases(){var w=B.a_P.prototype
w.aBT=w.l
w=B.a_Q.prototype
w.aBU=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.Uw.prototype,"gaHc","Mq",0)
w(B.VK.prototype,"gb0y","Pz",0)
w(B.WI.prototype,"gags","aVJ",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d_,[B.b2R,B.b2S,B.blp,B.bsE,B.bsq,B.bsr,B.bsw,B.bss,B.bst,B.bso,B.bsn,B.bsm,B.bsB,B.bsA,B.bsC])
v(A.W,[B.z9,B.A3,B.wk])
v(A.a9,[B.Uw,B.VK,B.a_P])
v(A.d9,[B.bav,B.baw,B.bax,B.bay,B.baz,B.blq,B.blr,B.bls,B.blt,B.blu,B.bsv,B.bsu,B.bsl,B.bsi,B.bsj,B.bsk,B.bsy,B.bsz,B.bsD,B.bsx])
u(B.a_Q,B.a_P)
u(B.WI,B.a_Q)
v(A.f3,[B.bsp,B.bsh])
w(B.a_P,A.co)
w(B.a_Q,N.iX)})()
A.dC(b.typeUniverse,JSON.parse('{"z9":{"W":[],"o":[]},"Uw":{"a9":["z9"]},"A3":{"W":[],"o":[]},"VK":{"a9":["A3"]},"wk":{"W":[],"o":[]},"WI":{"a9":["wk"]}}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/links/"}
var x=(function rtii(){var w=A.Y
return{I:w("kg"),V:w("v<aS>"),t:w("v<X<i,@>>"),O:w("v<kr<i>>"),p:w("v<o>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),P:w("X<i,@>"),a:w("bH"),N:w("i"),l:w("o"),q:w("f0"),y:w("L"),z:w("@"),X:w("H?"),H:w("~")}})();(function constants(){D.adn=new A.ac(58460,"MaterialIcons",!0)
D.ae0=new A.ac(61800,"MaterialIcons",!1)
D.adr=new A.ac(58608,"MaterialIcons",!1)
D.aeI=new A.bt(D.adr,12,C.l,null,null)
D.afl=new A.bt(C.zX,28,C.l,null,null)
D.Ic=new A.ir(null,null,null,"URL / Link",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aN8=new A.aa("Erro ao cadastrar link.",null,null,null,null,null,null,null,null,null,null)
D.aFk=new A.fD(D.aN8,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aNj=new A.aa("Link cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFm=new A.fD(D.aNj,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aOZ=new A.aa("Link atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFo=new A.fD(D.aOZ,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aOJ=new A.aa("Erro ao atualizar link.",null,null,null,null,null,null,null,null,null,null)
D.aFr=new A.fD(D.aOJ,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.x,null)
D.aKg=new A.V(!0,C.l,null,null,null,null,11,C.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLJ=new A.aa("Links \xdateis",null,C.b7,null,null,null,null,null,null,null,null)
D.aLP=new A.aa("Deseja realmente excluir este link?",null,null,null,null,null,null,null,null,null,null)
D.aN2=new A.aa("Editar Link",null,null,null,null,null,null,null,null,null,null)
D.aOc=new A.aa("Cadastrar Link",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["LPGO6JBh8z20FCjo/7WEEZOpkLI="]=a.current})($__dart_deferred_initializers__);