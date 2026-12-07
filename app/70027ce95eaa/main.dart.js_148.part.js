((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,F,P,Q,R,S,T,B={
ckX(d){var w="contatos"
return A.pW(w,new B.b34(d),null,w,new B.b35(d))},
b2W(d){return B.ckO(d)},
ckO(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b2W=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aK("https://api-omnilog.omnyatech.com.br/api/contatos/s",0,null)
t=4
q=new A.ai(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b2W)
case 7:p=f
o=new A.ai(Date.now(),0,!1)
o.bh(q)
if(p.b===200){k=p
n=C.N.al(0,A.b5(A.b4(k.e)).al(0,k.w))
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
return A.m($async$b2W,v)},
b33(d,e){return B.ckW(d,e)},
ckW(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b33=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.c+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b33)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b===200){m=q
o=C.N.al(0,A.b5(A.b4(m.e)).al(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dB(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dB(o,"id")){u=o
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
return A.m($async$b33,v)},
b2Y(d,e){return B.ckQ(d,e)},
ckQ(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b2Y=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,C.N.hq(d),n),$async$b2Y)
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
return A.m($async$b2Y,v)},
b31(d,e,f){return B.ckU(d,e,f)},
ckU(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b31=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.c+f,0,null)
k=null
t=4
q=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.ne(l,C.N.hq(d),n),$async$b31)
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
return A.m($async$b31,v)},
b3_(d,e){return B.ckS(d,e)},
ckS(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b3_=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aK(y.c+e,0,null)
u=3
r=new A.ai(Date.now(),0,!1)
n=x.N
w=6
return A.c(A4.je(l,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b3_)
case 6:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b5(A.b4(n.e)).al(0,n.w)
n=q
A.b5(A.b4(n.e)).al(0,n.w)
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
return A.m($async$b3_,v)},
b34:function b34(d){this.a=d},
b35:function b35(d){this.a=d},
zc:function zc(d,e,f){this.c=d
this.d=e
this.a=f},
Uy:function Uy(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
ba5:function ba5(d){this.a=d},
ba6:function ba6(){},
ba7:function ba7(d){this.a=d},
ba8:function ba8(d){this.a=d},
ba9:function ba9(){},
cbJ(d,e,f){return new B.vF(e,d,f,null)},
vF:function vF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V3:function V3(d,e,f,g,h,i,j){var _=this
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
bh5:function bh5(d){this.a=d},
bgS:function bgS(d,e){this.a=d
this.b=e},
bgR:function bgR(){},
bgT:function bgT(d){this.a=d},
bgY:function bgY(d,e,f){this.a=d
this.b=e
this.c=f},
bgX:function bgX(d,e){this.a=d
this.b=e},
bgW:function bgW(){},
bgU:function bgU(d){this.a=d},
bgV:function bgV(d){this.a=d},
bgH:function bgH(d,e,f){this.a=d
this.b=e
this.c=f},
bgF:function bgF(d,e){this.a=d
this.b=e},
bgG:function bgG(d,e){this.a=d
this.b=e},
bgI:function bgI(){},
bgQ:function bgQ(d){this.a=d},
bgP:function bgP(d,e){this.a=d
this.b=e},
bgM:function bgM(d,e){this.a=d
this.b=e},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgK:function bgK(d){this.a=d},
bgL:function bgL(){},
bgN:function bgN(d){this.a=d},
bgO:function bgO(d){this.a=d},
bh2:function bh2(d){this.a=d},
bh1:function bh1(d){this.a=d},
bh3:function bh3(d,e){this.a=d
this.b=e},
bh_:function bh_(d){this.a=d},
bh0:function bh0(d){this.a=d},
bh4:function bh4(d){this.a=d},
bgZ:function bgZ(d){this.a=d},
a_n:function a_n(){},
a_o:function a_o(){},
A7:function A7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VO:function VO(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
blH:function blH(d,e){this.a=d
this.b=e},
blI:function blI(d){this.a=d},
blJ:function blJ(){},
blK:function blK(d){this.a=d},
blL:function blL(d){this.a=d},
blM:function blM(){}},D,U,G,V,W,X,Y,L,M,N,Z,A_,A0,A1,H,I,E,A2,A3,A4,K,A5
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
N=c[215]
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
return new B.Uy(new A.aT(null,x.w),new A.ad(C.q,w),new A.ad(C.q,w),new A.ad(C.q,w))}}
B.Uy.prototype={
MC(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MC=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a7(t.e)
r=t.f
r=r==null?null:C.c.a7(r)
w=3
return A.c(B.b2Y(A.C(["title",s,"desc",r,"numero",C.c.a7(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$MC)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFI)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFt)}case 1:return A.l(u,v)}})
return A.m($async$MC,v)},
I(d){var w=this,v=null
return A.cj(A.cB(v,v,v,v,v,v,v,v,D.aNq,v),v,new A.a0(C.E,A.eb(v,A.nB(A.a([A.cH(!0,!1,w.w,G.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.ba5(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.ba6()),C.S,A.cH(!0,!1,w.x,G.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.ba7(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,v),C.S,A.cH(!0,!1,w.y,D.Ip,!0,v,!1,v,v,A.a([new L.qE()],x.V),v,C.ce,v,1,v,!1,new B.ba8(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.ba9()),C.bu,A.dV(M.f2,N.mr,w.gaHN(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eY,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.vF.prototype={
a1(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.V3(u,v,new A.ad(C.q,$.ag()),w,w,w,w)}}
B.V3.prototype={
am(){var w,v=this
v.aH()
v.uT()
v.lD(A.cR(["contatos"],x.N),new B.bh5(v))
w=A.bl(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bY()
v.r=w
v.f.ae(0,v.gacC())},
l(){var w=this.f
w.O(0,this.gacC())
w.B$=$.ag()
w.E$=0
this.aBT()},
aKh(){if(this.c==null)return
this.aee()},
uT(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$uT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.ckX(r.a.c),$async$uT)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bgS(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.J(n)
if(r.c!=null)r.No("Erro ao carregar contatos: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bgT(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$uT,v)},
No(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?C.aw:C.b2,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c1(u,u,u,v,C.an,C.x,u,w,u,C.ap,u,u,u,u,u,u,u,new A.am(A.t(8),C.o),u,u))},
aKg(d){return this.No(d,!1)},
aee(){var w=this.f.a.a.toLowerCase(),v=A.aF("\\D",!0,!1)
this.t(new B.bgY(this,w,A.ba(w,v,"")))},
YF(){return C.d.p(A.a(["ADM","L3_GTE","L2_GSR","L4_MNG","L5_GER"],x.s),this.a.d)},
Ay(d){return this.aLF(d)},
aLF(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Ay=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dt(null,null,!0,null,new B.bgW(),o,null,!0,x.y),$async$Ay)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b3_(r.a.c,d),$async$Ay)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.uT(),$async$Ay)
case 11:r.aKg("Contato exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.J(n)
if(r.c==null){w=1
break}r.No("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ay,v)},
Xo(d){return this.aEv(d)},
aEv(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Xo=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aF("\\D",!0,!1)
r=A.ba(d,s,"")
if(r.length===0){t.No("N\xfamero inv\xe1lido",!0)
w=1
break}s=t.c
s.toString
V.bMh(new B.bgH(t,d,r),s,W.Co,x.z)
case 1:return A.l(u,v)}})
return A.m($async$Xo,v)},
aKe(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.D(n,m)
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
C.d.eW(m,new B.bgI())
o.m(0,q,m)}return o},
aKf(){var w,v,u,t,s,r,q,p=null,o=this.c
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
return A.io(p,A.h8(p,C.aX,!1,p,!0,C.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,C.a7,p,R.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por nome, descri\xe7\xe3o ou telefone...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(A2.d8,r,p,p),p,p,new B.bgQ(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a8,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aGi(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.w(j)
j=J.S(d)
v=j.h(d,"title")
if(v==null)v="Sem t\xedtulo"
u=j.h(d,"desc")
if(u==null)u=""
t=j.h(d,"numero")
if(t==null)t=""
s=l.YF()
j=A.t(16)
r=A.t(16)
q=A.a([C.l,A.T(C.e.R(178.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)],x.O)
p=A.t(12)
o=J.S(v)
q=A.A(k,A.bx(A.p(o.gc1(v)?J.nh(o.h(v,0)):"?",k,k,k,k,k,Z.ot,k,k,k),k,k),C.j,k,k,new A.G(k,k,k,p,k,new A.ia(C.dk,C.eT,C.cm,q,k,k),C.m),k,50,k,k,k,k,50)
p=w.ok
o=p.w
n=x.p
o=A.a([A.p(v,k,k,k,k,k,o==null?k:o.mL(C.am),k,k,k)],n)
if(J.ep(u)){p=p.z
C.d.U(o,A.a([C.bv,A.p(u,k,1,C.av,k,k,p==null?k:p.aN(w.cy),k,k,k)],n))}if(J.ep(t)){p=A.T(C.e.R(25.5),D.eC.k()>>>16&255,D.eC.k()>>>8&255,D.eC.k()&255)
m=A.t(12)
C.d.U(o,A.a([C.a4,A.A(k,A.M(A.a([D.af9,C.aL,A.p(t,k,k,k,k,k,A.R(k,k,D.eC,k,k,k,k,k,k,k,k,12,k,k,C.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],n),C.k,C.f,C.T,0,k),C.j,k,k,new A.G(p,k,k,m,k,k,C.m),k,k,k,C.cb,k,k,k)],n))}q=A.a([q,C.bI,A.ae(A.Z(o,C.z,C.f,C.i,0,C.n),1)],n)
if(s)q.push(A.wY(k,A_.Ap,k,new B.bgL(),new B.bgM(l,d),new A.am(A.t(12),C.o),k,x.N))
else{p=C.e.R(25.5)
o=A.T(p,D.eC.k()>>>16&255,D.eC.k()>>>8&255,D.eC.k()&255)
m=A.t(8)
m=A.A(k,A.bj(k,k,k,A.B(D.Hj,D.eC,k,20),k,k,new B.bgN(t),k,k,k,"Ligar"),C.j,k,k,new A.G(o,k,k,m,k,k,C.m),k,k,k,k,k,k,k)
p=A.T(p,E.hx.k()>>>16&255,E.hx.k()>>>8&255,E.hx.k()&255)
o=A.t(8)
q.push(A.M(A.a([m,C.Z,A.A(k,A.bj(k,k,k,A.B(C.fY,E.hx,k,20),k,k,new B.bgO(t),k,k,k,"WhatsApp"),C.j,k,k,new A.G(p,k,k,o,k,k,C.m),k,k,k,k,k,k,k)],n),C.k,C.f,C.T,0,k))}return A.A(k,A.cL(!1,C.P,!0,j,A.cO(!1,r,!0,A.A(k,A.M(q,C.z,C.f,C.i,0,k),C.j,k,k,k,k,k,k,C.E,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.bgP(l,t),k,k,k,k,k,k,k),C.j,w.at,2,k,k,k,k,k,C.aQ),C.j,k,k,k,k,k,C.W,k,k,k,k)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d)
if(!l.w)return A.cj(k,j.fx,C.bd,k,k,k)
w=j.ax.a===C.u
v=w?C.aE:C.h
u=l.x?C.cG:C.be
t=x.p
u=A.a([A.bj(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.bh2(l),k,k,k,k)],t)
if(l.YF())u.push(A.bj(k,k,k,A.B(Q.q1,w?C.h:C.l,k,k),k,k,new B.bh3(l,d),k,k,k,"Adicionar contato"))
w=A.cB(u,v,k,k,0,k,k,k,D.aMt,k)
v=A.a([],t)
if(l.x)v.push(l.aKf())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.w(u)
u=l.f.a.a.length===0
r=!u
q=r?T.f0:X.q8
p=s.cy
q=A.B(q,A.T(C.e.R(76.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255),k,80)
o=r?"Nenhum contato encontrado":"Nenhum contato dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.S,A.p(o,k,k,k,k,k,m==null?k:m.aN(p),k,k,k),C.a4],t)
if(u&&l.YF()){u=n.z
t.push(A.p("Comece adicionando seu primeiro contato",k,k,k,k,k,u==null?k:u.aN(A.T(C.e.R(178.5),p.k()>>>16&255,p.k()>>>8&255,p.k()&255)),k,k,k))}u=A.bx(A.Z(t,C.k,C.aB,C.i,0,C.n),k,k)}else{u=l.aKe(u)
t=A.x(u).i("cD<1,2>")
t=A.ft(new A.cD(u,t),new B.bh4(l),t.i("u.E"),x.I)
u=A.H(t,A.x(t).i("u.E"))
u=A.nB(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cj(w,j.fx,A.Z(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a_n.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
B.a_o.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aBS()}}
B.A7.prototype={
a1(){var w=$.ag()
return new B.VO(new A.aT(null,x.w),new A.ad(C.q,w),new A.ad(C.q,w),new A.ad(C.q,w))}}
B.VO.prototype={
am(){this.aH()
this.N2()},
l(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.ao()},
N2(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$N2=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b33(o.c,o.e),$async$N2)
case 7:q=e
r.t(new B.blH(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
o=r.c
if(o==null){w=1
break}o.X(x.q).f.bH(A.c1(null,null,null,null,null,C.x,null,A.p("Erro ao carregar contato: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ap,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).aB(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$N2,v)},
PT(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$PT=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=C.c.a7(t.e)
r=t.f
r=r==null?null:C.c.a7(r)
q=A.C(["title",s,"desc",r,"numero",C.c.a7(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b31(q,r.c,r.e),$async$PT)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFB)
s=t.c
s.toString
A.an(s,!1).aB(null)}else{s=t.c
if(s==null){w=1
break}s.X(x.q).f.bH(D.aFs)}case 1:return A.l(u,v)}})
return A.m($async$PT,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aO9,v)
return A.cj(u,v,w.z?C.bd:new A.a0(C.E,A.eb(v,A.nB(A.a([A.cH(!0,!1,w.w,G.qk,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.blI(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.blJ()),C.S,A.cH(!0,!1,w.x,G.ql,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.blK(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,v),C.S,A.cH(!0,!1,w.y,D.Ip,!0,v,!1,v,v,A.a([new L.qE()],x.V),v,C.ce,v,1,v,!1,new B.blL(w),v,v,v,v,!1,v,v,C.Q,C.a8,v,new B.blM()),C.bu,A.dV(M.f2,N.mr,w.gb1F(),A.c4(v,v,v,v,v,v,v,v,v,v,v,v,C.eY,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
var z=a.updateTypes(["ah<~>()","~()","A7(Q)","zc(Q)"])
B.b34.prototype={
$0(){return B.b2W(this.a)},
$S:17}
B.b35.prototype={
$0(){return O.rq("/contatos/s",this.a)},
$S:17}
B.ba5.prototype={
$1(d){return this.a.e=d},
$S:7}
B.ba6.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.ba7.prototype={
$1(d){return this.a.f=d},
$S:7}
B.ba8.prototype={
$1(d){return this.a.r=d},
$S:7}
B.ba9.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3}
B.bh5.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.uT(),$async$$0)
case 3:if(s.c==null){w=1
break}s.aee()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bgS.prototype={
$0(){var w=this.a,v=x.P,u=A.by(this.b,!0,v)
w.d=u
v=A.by(u,!0,v)
w.e=v
C.d.eW(v,new B.bgR())
w.w=!0},
$S:0}
B.bgR.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.bgT.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bgY.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.by(t,!0,x.P)
else{w=A.a8(t).i("au<1>")
v=A.H(new A.au(t,new B.bgX(v,this.c),w),w.i("u.E"))
u.e=v}},
$S:0}
B.bgX.prototype={
$1(d){var w,v,u,t,s=J.S(d),r=s.h(d,"title")
r=J.L(r==null?"":r)
w=s.h(d,"desc")
w=J.L(w==null?"":w)
s=s.h(d,"numero")
v=J.L(s==null?"":s).toLowerCase()
s=A.aF("\\D",!0,!1)
u=A.ba(v,s,"")
s=this.a
t=!0
if(!C.c.p(r.toLowerCase(),s))if(!C.c.p(w.toLowerCase(),s))if(!C.c.p(v,s)){s=this.b
s=s.length!==0&&C.c.p(u,s)}else s=t
else s=t
else s=t
return s},
$S:2}
B.bgW.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(A5.d9,C.t,w,w),C.Z,K.dy],u),C.k,C.f,C.i,0,w)
return A.dD(A.a([A.cE(C.bo,new B.bgU(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(K.cL,new B.bgV(d),A.c4(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.t(8),C.o),w,w,w,w,w))],u),w,D.aOO,new A.am(v,C.o),t)},
$S:13}
B.bgU.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
B.bgV.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
B.bgH.prototype={
$1(d){var w=null,v=A.A(w,w,C.j,w,w,new A.G(C.O,w,w,A.t(2),w,w,C.m),w,4,S.n8,w,w,w,40),u=C.e.R(25.5),t=A.T(u,D.eC.k()>>>16&255,D.eC.k()>>>8&255,D.eC.k()&255),s=this.b,r=this.a,q=this.c
t=A.l2(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(D.Hj,D.eC,w,w),C.j,w,w,new A.G(t,w,w,w,w,w,C.bi),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bgF(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,D.aNT,w,w,w)
u=A.T(u,E.hx.k()>>>16&255,E.hx.k()>>>8&255,E.hx.k()&255)
return A.nN(!0,A.Z(A.a([v,C.S,t,A.l2(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(C.fY,E.hx,w,w),C.j,w,w,new A.G(u,w,w,w,w,w,C.bi),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bgG(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,P.oy,w,w,w)],x.p),C.k,C.f,C.T,0,C.n),C.aH,!0)},
$S:339}
B.bgF.prototype={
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
return A.c(H.jB(t,I.IA),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bgG.prototype={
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
B.bgI.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.L(v==null?"":v)
w=J.e(e,"title")
return C.c.bY(v.toLowerCase(),J.L(w==null?"":w).toLowerCase())},
$S:20}
B.bgQ.prototype={
$0(){this.a.f.be(0,C.a_)},
$S:0}
B.bgP.prototype={
$0(){return this.a.Xo(this.b)},
$S:0}
B.bgM.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.dq(new B.bgJ(w,t.b),null,x.z)
A.an(v,!1).eh(u).bG(new B.bgK(w),x.a)}else if(d==="delete")t.a.Ay(J.e(t.b,"id"))},
$S:7}
B.bgJ.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A7(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bgK.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uT()},
$S:22}
B.bgL.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.l5(A.M(A.a([A.B(A3.f1,C.l,w,w),C.Z,A0.x9],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.l5(A.M(A.a([A.B(A1.el,C.t,w,w),C.Z,K.cL],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.Q)},
$S:72}
B.bgN.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("tel:"+A.d(J.awc(u.a,A.aF("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.IA),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bgO.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aK("https://wa.me/55"+A.d(J.awc(u.a,A.aF("\\D",!0,!1),"")),0,null)
w=4
return A.c(F.kL(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.jB(t,I.e7),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bh2.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bh1(w))},
$S:0}
B.bh1.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.be(0,C.a_)},
$S:0}
B.bh3.prototype={
$0(){var w=this.a,v=A.dq(new B.bh_(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new B.bh0(w),x.a)},
$S:0}
B.bh_.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zc(v,w,null)},
$S:z+3}
B.bh0.prototype={
$1(d){var w=this.a
if(w.c!=null)w.uT()},
$S:22}
B.bh4.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.w(s)
s=A.T(C.e.R(25.5),C.l.k()>>>16&255,C.l.k()>>>8&255,C.l.k()&255)
w=A.t(8)
v=x.p
v=A.a([new A.a0(Y.z2,A.M(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.R(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.U(v,J.cP(d.b,new B.bgZ(t),x.l))
v.push(C.a4)
return A.Z(v,C.z,C.f,C.i,0,C.n)},
$S:190}
B.bgZ.prototype={
$1(d){return this.a.aGi(d)},
$S:117}
B.blH.prototype={
$0(){var w=this.a,v=this.b,u=J.S(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"numero")
w.r=v==null?"":v
w.w.sag(0,w.e)
v=w.f
if(v==null)v=""
w.x.sag(0,v)
w.y.sag(0,w.r)
w.z=!1},
$S:0}
B.blI.prototype={
$1(d){return this.a.e=d},
$S:7}
B.blJ.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.blK.prototype={
$1(d){return this.a.f=d},
$S:7}
B.blL.prototype={
$1(d){return this.a.r=d},
$S:7}
B.blM.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3};(function aliases(){var w=B.a_n.prototype
w.aBS=w.l
w=B.a_o.prototype
w.aBT=w.l})();(function installTearOffs(){var w=a._instance_0u
w(B.Uy.prototype,"gaHN","MC",0)
w(B.V3.prototype,"gacC","aKh",1)
w(B.VO.prototype,"gb1F","PT",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d2,[B.b34,B.b35,B.bh5,B.bgS,B.bgT,B.bgY,B.bgU,B.bgV,B.bgF,B.bgG,B.bgQ,B.bgP,B.bgN,B.bgO,B.bh2,B.bh1,B.bh3,B.blH])
v(A.Y,[B.zc,B.vF,B.A7])
v(A.a9,[B.Uy,B.a_n,B.VO])
v(A.db,[B.ba5,B.ba6,B.ba7,B.ba8,B.ba9,B.bgX,B.bgW,B.bgH,B.bgM,B.bgJ,B.bgK,B.bgL,B.bh_,B.bh0,B.bh4,B.bgZ,B.blI,B.blJ,B.blK,B.blL,B.blM])
u(B.a_o,B.a_n)
u(B.V3,B.a_o)
v(A.f5,[B.bgR,B.bgI])
w(B.a_n,A.cl)
w(B.a_o,U.j_)})()
A.dz(b.typeUniverse,JSON.parse('{"zc":{"Y":[],"o":[]},"Uy":{"a9":["zc"]},"vF":{"Y":[],"o":[]},"V3":{"a9":["vF"]},"A7":{"Y":[],"o":[]},"VO":{"a9":["A7"]}}'))
var y={c:"https://api-omnilog.omnyatech.com.br/api/contatos/"}
var x=(function rtii(){var w=A.W
return{I:w("ki"),E:w("v<aQ>"),O:w("v<O>"),t:w("v<X<h,@>>"),Q:w("v<kt<h>>"),s:w("v<h>"),V:w("v<d6>"),p:w("v<o>"),w:w("aT<fj>"),D:w("K<X<h,@>>"),P:w("X<h,@>"),a:w("bH"),N:w("h"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.eC=new A.O(1,0.20392156862745098,0.6588235294117647,0.3254901960784314,C.r)
D.Hj=new A.ab(57638,"MaterialIcons",!1)
D.adA=new A.ab(58530,"MaterialIcons",!1)
D.af9=new A.bu(D.adA,12,D.eC,null,null)
D.Ip=new A.it(null,null,null,"N\xfamero",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aMI=new A.a7("Erro ao atualizar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFs=new A.fE(D.aMI,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aOE=new A.a7("Erro ao cadastrar contato.",null,null,null,null,null,null,null,null,null,null)
D.aFt=new A.fE(D.aOE,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aOG=new A.a7("Contato atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFB=new A.fE(D.aOG,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aPq=new A.a7("Contato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFI=new A.fE(D.aPq,null,null,null,null,null,null,null,null,null,null,null,null,C.ap,!1,null,null,null,C.x,null)
D.aMt=new A.a7("Contatos",null,C.b1,null,null,null,null,null,null,null,null)
D.aNq=new A.a7("Cadastrar Contato",null,null,null,null,null,null,null,null,null,null)
D.aNT=new A.a7("Ligar",null,null,null,null,null,null,null,null,null,null)
D.aO9=new A.a7("Editar Contato",null,null,null,null,null,null,null,null,null,null)
D.aOO=new A.a7("Deseja realmente excluir este contato?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["jH98dNwzXI8vlctwFQpMWhYKS2c="]=a.current})($__dart_deferred_initializers__);