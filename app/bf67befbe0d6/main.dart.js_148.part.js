((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,F,P,Q,R,S,T,B={
clj(d){var w="contatos"
return A.pX(w,new B.b3f(d),null,w,new B.b3g(d))},
b36(d){return B.cla(d)},
cla(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b36=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/contatos/s",0,null)
t=4
q=new A.ai(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b36)
case 7:p=f
o=new A.ai(Date.now(),0,!1)
o.bh(q)
if(p.b===200){k=p
n=C.O.ak(0,A.b4(A.b3(k.e)).ak(0,k.w))
if(!J.f(J.e(n,"success"),!0)){k=A.at(J.e(n,"message"))
throw A.i(k)}m=J.e(n,"data")
k=J.eC(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.at("Falha ao buscar contatos: "+J.dU(p))
throw A.i(k)}r.push(6)
w=5
break
case 4:t=3
h=s.pop()
l=A.J(h)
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
return A.m($async$b36,v)},
b3e(d,e){return B.cli(d,e)},
cli(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b3e=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.c+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b3e)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){m=q
o=C.O.ak(0,A.b4(A.b3(m.e)).ak(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dD(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dD(o,"id")){u=o
w=1
break}else{m=A.at("Formato de resposta inv\xe1lido")
throw A.i(m)}}else{m=A.at("Contato n\xe3o encontrado: "+J.dU(q))
throw A.i(m)}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.J(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b3e,v)},
b38(d,e){return B.clc(d,e)},
clc(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b38=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,C.O.hq(d),n),$async$b38)
case 7:k=g
p=new A.ai(Date.now(),0,!1)
p.bh(q)
if(k.b!==201&&k.b!==200){n=A.at("Erro ao cadastrar contato: "+k.gnL(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.J(j)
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
return A.m($async$b38,v)},
b3c(d,e,f){return B.clg(d,e,f)},
clg(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b3c=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c+f,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.ne(l,C.O.hq(d),n),$async$b3c)
case 7:k=h
p=new A.ai(Date.now(),0,!1)
p.bh(q)
if(k.b!==200){n=A.at("Erro ao atualizar contato: "+k.gnL(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.J(j)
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
return A.m($async$b3c,v)},
b3a(d,e){return B.cle(d,e)},
cle(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b3a=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.c+e,0,null)
u=3
r=new A.ai(Date.now(),0,!1)
n=x.N
w=6
return A.c(A4.je(l,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b3a)
case 6:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b4(A.b3(n.e)).ak(0,n.w)
n=q
A.b4(A.b3(n.e)).ak(0,n.w)
n=A.at("Erro "+q.b+": "+J.dU(q))
throw A.i(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.J(k)
n=A.at("Erro ao deletar contato: "+A.d(o))
throw A.i(n)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
w=s.pop()
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$b3a,v)},
b3f:function b3f(d){this.a=d},
b3g:function b3g(d){this.a=d},
zc:function zc(d,e,f){this.c=d
this.d=e
this.a=f},
UB:function UB(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bak:function bak(d){this.a=d},
bal:function bal(){},
bam:function bam(d){this.a=d},
ban:function ban(d){this.a=d},
bao:function bao(){},
cc5(d,e,f){return new B.vF(e,d,f,null)},
vF:function vF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V6:function V6(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.x=_.w=!1
_.fq$=g
_.fs$=h
_.cM$=i
_.a9$=j
_.c=_.a=null},
bhk:function bhk(d){this.a=d},
bh6:function bh6(d,e){this.a=d
this.b=e},
bh5:function bh5(){},
bh7:function bh7(d){this.a=d},
bhc:function bhc(d,e,f){this.a=d
this.b=e
this.c=f},
bhb:function bhb(d,e){this.a=d
this.b=e},
bha:function bha(){},
bh8:function bh8(d){this.a=d},
bh9:function bh9(d){this.a=d},
bgW:function bgW(d,e,f){this.a=d
this.b=e
this.c=f},
bgU:function bgU(d,e){this.a=d
this.b=e},
bgV:function bgV(d,e){this.a=d
this.b=e},
bgX:function bgX(){},
bh4:function bh4(d){this.a=d},
bh3:function bh3(d,e){this.a=d
this.b=e},
bh0:function bh0(d,e){this.a=d
this.b=e},
bgY:function bgY(d,e){this.a=d
this.b=e},
bgZ:function bgZ(d){this.a=d},
bh_:function bh_(){},
bh1:function bh1(d){this.a=d},
bh2:function bh2(d){this.a=d},
bhh:function bhh(d){this.a=d},
bhg:function bhg(d){this.a=d},
bhi:function bhi(d,e){this.a=d
this.b=e},
bhe:function bhe(d){this.a=d},
bhf:function bhf(d){this.a=d},
bhj:function bhj(d){this.a=d},
bhd:function bhd(d){this.a=d},
a_q:function a_q(){},
a_r:function a_r(){},
A7:function A7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VR:function VR(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bm_:function bm_(d,e){this.a=d
this.b=e},
bm0:function bm0(d){this.a=d},
bm1:function bm1(){},
bm2:function bm2(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm4:function bm4(){}},D,U,G,V,W,X,Y,L,M,N,Z,A_,A0,A1,H,I,E,A2,A3,A4,K,A5
J=c[1]
A=c[0]
C=c[2]
O=c[74]
F=c[73]
P=c[106]
Q=c[151]
R=c[90]
S=c[188]
T=c[170]
B=a.updateHolder(c[10],B)
D=c[236]
U=c[78]
G=c[237]
V=c[44]
W=c[113]
X=c[195]
Y=c[180]
L=c[50]
M=c[221]
N=c[214]
Z=c[177]
A_=c[224]
A0=c[197]
A1=c[117]
H=c[76]
I=c[95]
E=c[148]
A2=c[114]
A3=c[127]
A4=c[79]
K=c[122]
A5=c[121]
B.zc.prototype={
a1(){var w=$.ag()
return new B.UB(new A.aU(null,x.w),new A.ab(C.p,w),new A.ab(C.p,w),new A.ab(C.p,w))}}
B.UB.prototype={
MF(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MF=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a3(t.e)
r=t.f
r=r==null?null:C.c.a3(r)
w=3
return A.c(B.b38(A.C(["title",s,"desc",r,"numero",C.c.a3(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$MF)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFH)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFs)}case 1:return A.l(u,v)}})
return A.m($async$MF,v)},
I(d){var w=this,v=null
return A.ck(A.cC(v,v,v,v,v,v,v,v,D.aNp,v),v,new A.a0(C.E,A.ec(v,A.nB(A.a([A.cx(!0,!1,w.w,G.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bak(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bal()),C.R,A.cx(!0,!1,w.x,G.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bam(w),v,v,v,v,!1,v,v,C.N,C.a5,v,v),C.R,A.cx(!0,!1,w.y,D.Ir,!0,v,!1,v,v,A.a([new L.qE()],x.V),v,C.ce,v,1,v,!1,new B.ban(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bao()),C.bu,A.dV(M.f3,N.mr,w.gaHX(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eZ,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.vF.prototype={
a1(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.V6(u,v,new A.ab(C.p,$.ag()),w,w,w,w)}}
B.V6.prototype={
am(){var w,v=this
v.aH()
v.uT()
v.lD(A.cR(["contatos"],x.N),new B.bhk(v))
w=A.bl(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bY()
v.r=w
v.f.ag(0,v.gacG())},
l(){var w=this.f
w.O(0,this.gacG())
w.A$=$.ag()
w.E$=0
this.aBY()},
aKr(){if(this.c==null)return
this.aei()},
uT(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.clj(r.a.c),$async$uT)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bh6(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
if(r.c!=null)r.Nq("Erro ao carregar contatos: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bh7(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uT,v)},
Nq(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?C.aw:C.b2,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.x,u,w,u,C.ap,u,u,u,u,u,u,u,new A.am(A.t(8),C.o),u,u))},
aKq(d){return this.Nq(d,!1)},
aei(){var w=this.f.a.a.toLowerCase(),v=A.aB("\\D",!0,!1)
this.t(new B.bhc(this,w,A.aY(w,v,"")))},
YJ(){return C.d.p(A.a(["ADM","L3_GTE","L2_GSR","L4_MNG","L5_GER"],x.s),this.a.d)},
Ay(d){return this.aLP(d)},
aLP(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Ay=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.du(null,null,!0,null,new B.bha(),o,null,!0,x.y),$async$Ay)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b3a(r.a.c,d),$async$Ay)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uT(),$async$Ay)
case 11:r.aKq("Contato exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
if(r.c==null){w=1
break}r.Nq("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ay,v)},
Xs(d){return this.aEA(d)},
aEA(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Xs=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aB("\\D",!0,!1)
r=A.aY(d,s,"")
if(r.length===0){t.Nq("N\xfamero inv\xe1lido",!0)
w=1
break}s=t.c
s.toString
V.bMA(new B.bgW(t,d,r),s,W.Cr,x.z)
case 1:return A.l(u,v)}})
return A.m($async$Xs,v)},
aKo(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.P)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.L(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aD(0,q))l.m(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bU<1>")
p=A.H(new A.bU(l,w),w.i("u.E"))
C.d.iG(p)
o=A.D(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.P)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.d.eW(m,new B.bgX())
o.m(0,q,m)}return o},
aKp(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,C.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),C.aK,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(C.be,r,p,p)
return A.io(p,A.h8(p,C.aX,!1,p,!0,C.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,C.a8,p,R.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por nome, descri\xe7\xe3o ou telefone...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(A2.d8,r,p,p),p,p,new B.bh4(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.N,p,C.a5,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.Q,p,p,C.E,p)},
aGq(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.w(j)
j=J.R(d)
v=j.h(d,"title")
if(v==null)v="Sem t\xedtulo"
u=j.h(d,"desc")
if(u==null)u=""
t=j.h(d,"numero")
if(t==null)t=""
s=l.YJ()
j=A.t(16)
r=A.t(16)
q=A.a([C.l,A.T(C.e.R(178.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)],x.O)
p=A.t(12)
o=J.R(v)
q=A.A(k,A.by(A.p(o.gc1(v)?J.nh(o.h(v,0)):"?",k,k,k,k,k,Z.ou,k,k,k),k,k),C.j,k,k,new A.G(k,k,k,p,k,new A.ia(C.dk,C.eU,C.cm,q,k,k),C.m),k,50,k,k,k,k,50)
p=w.ok
o=p.w
n=x.p
o=A.a([A.p(v,k,k,k,k,k,o==null?k:o.mM(C.am),k,k,k)],n)
if(J.ep(u)){p=p.z
C.d.U(o,A.a([C.bv,A.p(u,k,1,C.av,k,k,p==null?k:p.aN(w.cy),k,k,k)],n))}if(J.ep(t)){p=A.T(C.e.R(25.5),D.eD.k()>>>16&255,D.eD.k()>>>8&255,D.eD.k()&255)
m=A.t(12)
C.d.U(o,A.a([C.a4,A.A(k,A.M(A.a([D.af9,C.aL,A.p(t,k,k,k,k,k,A.S(k,k,D.eD,k,k,k,k,k,k,k,k,12,k,k,C.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],n),C.k,C.f,C.T,0,k),C.j,k,k,new A.G(p,k,k,m,k,k,C.m),k,k,k,C.cb,k,k,k)],n))}q=A.a([q,C.bI,A.ae(A.Y(o,C.z,C.f,C.i,0,C.n),1)],n)
if(s)q.push(A.wY(k,A_.Aq,k,new B.bh_(),new B.bh0(l,d),new A.am(A.t(12),C.o),k,x.N))
else{p=C.e.R(25.5)
o=A.T(p,D.eD.k()>>>16&255,D.eD.k()>>>8&255,D.eD.k()&255)
m=A.t(8)
m=A.A(k,A.bh(k,k,k,A.B(D.Hm,D.eD,k,20),k,k,new B.bh1(t),k,k,k,"Ligar"),C.j,k,k,new A.G(o,k,k,m,k,k,C.m),k,k,k,k,k,k,k)
p=A.T(p,E.hx.k()>>>16&255,E.hx.k()>>>8&255,E.hx.k()&255)
o=A.t(8)
q.push(A.M(A.a([m,C.Z,A.A(k,A.bh(k,k,k,A.B(C.fY,E.hx,k,20),k,k,new B.bh2(t),k,k,k,"WhatsApp"),C.j,k,k,new A.G(p,k,k,o,k,k,C.m),k,k,k,k,k,k,k)],n),C.k,C.f,C.T,0,k))}return A.A(k,A.cL(!1,C.Q,!0,j,A.cO(!1,r,!0,A.A(k,A.M(q,C.z,C.f,C.i,0,k),C.j,k,k,k,k,k,k,C.E,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.bh3(l,t),k,k,k,k,k,k,k),C.j,w.at,2,k,k,k,k,k,C.aR),C.j,k,k,k,k,k,C.W,k,k,k,k)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.ck(k,j.fx,C.bd,k,k,k)
w=j.ax.a===C.u
v=w?C.aE:C.h
u=l.x?C.cG:C.be
t=x.p
u=A.a([A.bh(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.bhh(l),k,k,k,k)],t)
if(l.YJ())u.push(A.bh(k,k,k,A.B(Q.q2,w?C.h:C.l,k,k),k,k,new B.bhi(l,d),k,k,k,"Adicionar contato"))
w=A.cC(u,v,k,k,0,k,k,k,D.aMs,k)
v=A.a([],t)
if(l.x)v.push(l.aKp())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?T.f1:X.q9
p=s.cy
q=A.B(q,A.T(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum contato encontrado":"Nenhum contato dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.R,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a4],t)
if(u&&l.YJ()){u=n.z
t.push(A.p("Comece adicionando seu primeiro contato",k,k,k,k,k,u==null?k:u.aN(A.T(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.by(A.Y(t,C.k,C.aB,C.i,0,C.n),k,k)}else{u=l.aKo(u)
t=A.x(u).i("cE<1,2>")
t=A.ft(new A.cE(u,t),new B.bhj(l),t.i("u.E"),x.I)
u=A.H(t,A.x(t).i("u.E"))
u=A.nB(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.ck(w,j.fx,A.Y(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a_q.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
B.a_r.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aBX()}}
B.A7.prototype={
a1(){var w=$.ag()
return new B.VR(new A.aU(null,x.w),new A.ab(C.p,w),new A.ab(C.p,w),new A.ab(C.p,w))}}
B.VR.prototype={
am(){this.aH()
this.N4()},
l(){var w=this,v=w.w,u=v.A$=$.ag()
v.E$=0
v=w.x
v.A$=u
v.E$=0
v=w.y
v.A$=u
v.E$=0
w.ao()},
N4(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$N4=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b3e(o.c,o.e),$async$N4)
case 7:q=e
r.t(new B.bm_(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c2(null,null,null,null,null,C.x,null,A.p("Erro ao carregar contato: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ap,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).aB(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$N4,v)},
PW(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$PW=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a3(t.e)
r=t.f
r=r==null?null:C.c.a3(r)
q=A.C(["title",s,"desc",r,"numero",C.c.a3(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b3c(q,r.c,r.e),$async$PW)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFA)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFr)}case 1:return A.l(u,v)}})
return A.m($async$PW,v)},
I(d){var w=this,v=null,u=A.cC(v,v,v,v,v,v,v,v,D.aO8,v)
return A.ck(u,v,w.z?C.bd:new A.a0(C.E,A.ec(v,A.nB(A.a([A.cx(!0,!1,w.w,G.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bm0(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bm1()),C.R,A.cx(!0,!1,w.x,G.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bm2(w),v,v,v,v,!1,v,v,C.N,C.a5,v,v),C.R,A.cx(!0,!1,w.y,D.Ir,!0,v,!1,v,v,A.a([new L.qE()],x.V),v,C.ce,v,1,v,!1,new B.bm3(w),v,v,v,v,!1,v,v,C.N,C.a5,v,new B.bm4()),C.bu,A.dV(M.f3,N.mr,w.gb1Q(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eZ,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
var z=a.updateTypes(["ah<~>()","~()","A7(Q)","zc(Q)"])
B.b3f.prototype={
$0(){return B.b36(this.a)},
$S:17}
B.b3g.prototype={
$0(){return O.rq("/contatos/s",this.a)},
$S:17}
B.bak.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bal.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bam.prototype={
$1(d){return this.a.f=d},
$S:7}
B.ban.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bao.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3}
B.bhk.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uT(),$async$$0)
case 3:if(s.c==null){w=1
break}s.aei()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bh6.prototype={
$0(){var w=this.a,v=x.P,u=A.bz(this.b,!0,v)
w.d=u
v=A.bz(u,!0,v)
w.e=v
C.d.eW(v,new B.bh5())
w.w=!0},
$S:0}
B.bh5.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.bh7.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bhc.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bz(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
v=A.H(new A.au(t,new B.bhb(v,this.c),w),w.i("u.E"))
u.e=v}},
$S:0}
B.bhb.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"title")
r=J.L(r==null?"":r)
w=s.h(d,"desc")
w=J.L(w==null?"":w)
s=s.h(d,"numero")
v=J.L(s==null?"":s).toLowerCase()
s=A.aB("\\D",!0,!1)
u=A.aY(v,s,"")
s=this.a
t=!0
if(!C.c.p(r.toLowerCase(),s))if(!C.c.p(w.toLowerCase(),s))if(!C.c.p(v,s)){s=this.b
s=s.length!==0&&C.c.p(u,s)}else s=t
else s=t
else s=t
return s},
$S:2}
B.bha.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(A5.d9,C.t,w,w),C.Z,K.dy],u),C.k,C.f,C.i,0,w)
return A.dE(A.a([A.cF(C.bo,new B.bh8(d),A.dJ(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(K.cL,new B.bh9(d),A.c4(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.t(8),C.o),w,w,w,w,w))],u),w,D.aON,new A.am(v,C.o),t)},
$S:13}
B.bh8.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
B.bh9.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
B.bgW.prototype={
$1(d){var w=null,v=A.A(w,w,C.j,w,w,new A.G(C.P,w,w,A.t(2),w,w,C.m),w,4,S.n8,w,w,w,40),u=C.e.R(25.5),t=A.T(u,D.eD.k()>>>16&255,D.eD.k()>>>8&255,D.eD.k()&255),s=this.b,r=this.a,q=this.c
t=A.l2(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(D.Hm,D.eD,w,w),C.j,w,w,new A.G(t,w,w,w,w,w,C.bi),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bgU(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,D.aNS,w,w,w)
u=A.T(u,E.hx.k()>>>16&255,E.hx.k()>>>8&255,E.hx.k()&255)
return A.nN(!0,A.Y(A.a([v,C.R,t,A.l2(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(C.fY,E.hx,w,w),C.j,w,w,new A.G(u,w,w,w,w,w,C.bi),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bgV(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,P.oz,w,w,w)],x.p),C.k,C.f,C.T,0,C.n),C.aH,!0)},
$S:339}
B.bgU.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).aB(null)
t=A.aK("tel:"+u.b,0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.IC),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bgV.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).aB(null)
t=A.aK("https://wa.me/55"+u.b,0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.e7),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bgX.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.bh4.prototype={
$0(){this.a.f.be(0,C.a_)},
$S:0}
B.bh3.prototype={
$0(){return this.a.Xs(this.b)},
$S:0}
B.bh0.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.dr(new B.bgY(w,t.b),null,x.z)
A.an(v,!1).eh(u).bG(new B.bgZ(w),x.a)}else if(d==="delete")t.a.Ay(J.e(t.b,"id"))},
$S:7}
B.bgY.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A7(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bgZ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uT()},
$S:23}
B.bh_.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l5(A.M(A.a([A.B(A3.f2,C.l,w,w),C.Z,A0.xa],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l5(A.M(A.a([A.B(A1.em,C.t,w,w),C.Z,K.cL],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.Q)},
$S:71}
B.bh1.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("tel:"+A.d(J.awg(u.a,A.aB("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.IC),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bh2.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("https://wa.me/55"+A.d(J.awg(u.a,A.aB("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.e7),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bhh.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bhg(w))},
$S:0}
B.bhg.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.a_)},
$S:0}
B.bhi.prototype={
$0(){var w=this.a,v=A.dr(new B.bhe(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new B.bhf(w),x.a)},
$S:0}
B.bhe.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zc(v,w,null)},
$S:z+3}
B.bhf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uT()},
$S:23}
B.bhj.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.T(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.t(8)
v=x.p
v=A.a([new A.a0(Y.z3,A.M(A.a([A.A(u,A.by(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.S,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.U(v,J.cP(d.b,new B.bhd(t),x.l))
v.push(C.a4)
return A.Y(v,C.z,C.f,C.i,0,C.n)},
$S:191}
B.bhd.prototype={
$1(d){return this.a.aGq(d)},
$S:111}
B.bm_.prototype={
$0(){var w=this.a,v=this.b,u=J.R(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"numero")
w.r=v==null?"":v
w.w.sae(0,w.e)
v=w.f
if(v==null)v=""
w.x.sae(0,v)
w.y.sae(0,w.r)
w.z=!1},
$S:0}
B.bm0.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bm1.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bm2.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bm3.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bm4.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3};(function aliases(){var w=B.a_q.prototype
w.aBX=w.l
w=B.a_r.prototype
w.aBY=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.UB.prototype,"gaHX","MF",0)
w(B.V6.prototype,"gacG","aKr",1)
w(B.VR.prototype,"gb1Q","PW",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d3,[B.b3f,B.b3g,B.bhk,B.bh6,B.bh7,B.bhc,B.bh8,B.bh9,B.bgU,B.bgV,B.bh4,B.bh3,B.bh1,B.bh2,B.bhh,B.bhg,B.bhi,B.bm_])
v(A.Z,[B.zc,B.vF,B.A7])
v(A.a9,[B.UB,B.a_q,B.VR])
v(A.db,[B.bak,B.bal,B.bam,B.ban,B.bao,B.bhb,B.bha,B.bgW,B.bh0,B.bgY,B.bgZ,B.bh_,B.bhe,B.bhf,B.bhj,B.bhd,B.bm0,B.bm1,B.bm2,B.bm3,B.bm4])
u(B.a_r,B.a_q)
u(B.V6,B.a_r)
v(A.f6,[B.bh5,B.bgX])
w(B.a_q,A.cm)
w(B.a_r,U.j0)})()
A.dA(b.typeUniverse,JSON.parse('{"zc":{"Z":[],"o":[]},"UB":{"a9":["zc"]},"vF":{"Z":[],"o":[]},"V6":{"a9":["vF"]},"A7":{"Z":[],"o":[]},"VR":{"a9":["A7"]}}'))
var y={c:"https://api-omnilog.omnyatech.com.br/api/contatos/"}
var x=(function rtii(){var w=A.X
return{I:w("ki"),E:w("v<aQ>"),O:w("v<O>"),t:w("v<V<h,@>>"),Q:w("v<kt<h>>"),s:w("v<h>"),V:w("v<cX>"),p:w("v<o>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),P:w("V<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.eD=new A.O(1,0.20392156862745098,0.6588235294117647,0.3254901960784314,C.r)
D.Hm=new A.ac(57638,"MaterialIcons",!1)
D.adA=new A.ac(58530,"MaterialIcons",!1)
D.af9=new A.bv(D.adA,12,D.eD,null,null)
D.Ir=new A.iX(null,null,null,"N\xfamero",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aMH=new A.a7("Erro ao atualizar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFr=new A.fE(D.aMH,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aOD=new A.a7("Erro ao cadastrar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFs=new A.fE(D.aOD,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aOF=new A.a7("Contato atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFA=new A.fE(D.aOF,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aPp=new A.a7("Contato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFH=new A.fE(D.aPp,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aMs=new A.a7("Contatos",null,C.b1,null,null,null,null,null,null,null,null)
D.aNp=new A.a7("Cadastrar Contato",null,null,null,null,null,null,null,null,null,null)
D.aNS=new A.a7("Ligar",null,null,null,null,null,null,null,null,null,null)
D.aO8=new A.a7("Editar Contato",null,null,null,null,null,null,null,null,null,null)
D.aON=new A.a7("Deseja realmente excluir este contato?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["NF6diEO4dLPcajphlWWkzYN4byc="]=a.current})($__dart_deferred_initializers__);