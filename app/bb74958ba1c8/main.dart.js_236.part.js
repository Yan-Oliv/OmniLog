((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A8,H,A9,I,U,V,Aa,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,E,K,W,Ak,Al,Am,P,Q,X,L,Y,Z,R,A_,A0,C={
cbS(d){return A.kk("manifestos",new C.aDl(d),null,new C.aDm(d),!0)},
aCO(d){return C.cbn(d)},
cbn(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCO=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/manifesto/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dC(f,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCO)
case 7:q=a2
p=new A.ai(Date.now(),0,!1)
p.bh(r)
j=q
o=O.jg(A.b4(A.b3(j.e)).ak(0,j.w))
j=q.b
if(j>=200&&j<300&&O.El(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bz(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.J(a0)
j=A.at("Erro ao converter dados de manifestos: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar manifestos: "+A.b4(A.b3(j.e)).ak(0,j.w)}l=g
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
return A.m($async$aCO,v)},
aDk(d,e){return C.cbR(d,e)},
cbR(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aDk=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.j+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aDk)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
m=q.b
if(m>=200&&m<300){m=q
o=O.jg(A.b4(A.b3(m.e)).ak(0,m.w))
if(x.P.b(o))if(J.dD(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
u=m
w=1
break}else if(J.dD(o,"id")){u=o
w=1
break}A.d(o)
u=o
w=1
break}else{q.toString
m=q
A.b4(A.b3(m.e)).ak(0,m.w)
u=null
w=1
break}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.J(j)
A.d(n)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aDk,v)},
cbB(d,e){return P.fP(d,null,"manifestos",new C.aD3(d,e),"criar")},
aCE(d,e){return C.cbe(d,e)},
cbe(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCE=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.j,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.O.hq(d),n),$async$aCE)
case 7:k=g
q=new A.ai(Date.now(),0,!1)
q.bh(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar manifesto: "+k.gnL(0))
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
o=O.jg(A.b4(A.b3(n.e)).ak(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCE,v)},
cc1(d,e,f){return P.fP(f,d,"manifestos",new C.aDC(d,e,f),"editar")},
aCX(d,e,f){return C.cbv(d,e,f)},
cbv(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCX=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aK(y.j+d,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
o=A.C(["Content-Type","application/json","Authorization","Bearer "+e],o,o)
w=6
return A.c(A.ne(m,B.O.fV(f,null),o),$async$aCX)
case 6:r=h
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
o=A.at("Erro na atualiza\xe7\xe3o do manifesto: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCX,v)},
bUZ(d,e){return P.fP(null,e,"manifestos",new C.aD8(d,e),"excluir")},
aCH(d,e){return C.cbh(d,e)},
cbh(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCH=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.j+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Av.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aCH)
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
o=A.at("Erro ao deletar manifesto: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCH,v)},
aDl:function aDl(d){this.a=d},
aDm:function aDm(d){this.a=d},
aD3:function aD3(d,e){this.a=d
this.b=e},
aDC:function aDC(d,e,f){this.a=d
this.b=e
this.c=f},
aD8:function aD8(d,e){this.a=d
this.b=e},
zh:function zh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
M_:function M_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=null
_.cy=!1
_.db=k
_.dx=l
_.dy=m
_.fr=n
_.fx=o
_.fy=p
_.go=q
_.id=r
_.k1=s
_.k2=t
_.k3=u
_.k4=v
_.ok=w
_.p1=a0
_.p2=a1
_.p3=a2
_.p4=a3
_.R8=a4
_.RG=a5
_.rx=a6
_.ry=a7
_.to=a8
_.x1=a9
_.x2=b0
_.xr=b1
_.y1=b2
_.y2=b3
_.b2=b4
_.b0=b5
_.C=b6
_.Z=b7
_.a2=b8
_.ad=b9
_.a0=c0
_.aI=c1
_.cM$=c2
_.a9$=c3
_.c=_.a=null},
azV:function azV(d,e){this.a=d
this.b=e},
azT:function azT(d,e){this.a=d
this.b=e},
azU:function azU(d,e){this.a=d
this.b=e},
azn:function azn(d,e){this.a=d
this.b=e},
azE:function azE(d){this.a=d},
azD:function azD(d,e){this.a=d
this.b=e},
azS:function azS(d,e){this.a=d
this.b=e},
azR:function azR(d){this.a=d},
azQ:function azQ(d){this.a=d},
azH:function azH(d,e){this.a=d
this.b=e},
azG:function azG(){},
azw:function azw(){},
azx:function azx(){},
azF:function azF(d){this.a=d},
azZ:function azZ(d){this.a=d},
aA_:function aA_(d){this.a=d},
azY:function azY(d,e){this.a=d
this.b=e},
aA0:function aA0(d){this.a=d},
azX:function azX(d,e){this.a=d
this.b=e},
aA1:function aA1(d){this.a=d},
azW:function azW(d,e){this.a=d
this.b=e},
azt:function azt(){},
azu:function azu(d){this.a=d},
azs:function azs(d,e){this.a=d
this.b=e},
azo:function azo(d){this.a=d},
azp:function azp(){},
azq:function azq(d){this.a=d},
azr:function azr(){},
azv:function azv(){},
azB:function azB(){},
azC:function azC(d){this.a=d},
azz:function azz(d){this.a=d},
azA:function azA(){},
azy:function azy(d,e,f){this.a=d
this.b=e
this.c=f},
azN:function azN(){},
azO:function azO(d){this.a=d},
azM:function azM(d,e){this.a=d
this.b=e},
azK:function azK(d){this.a=d},
azL:function azL(){},
azP:function azP(){},
azJ:function azJ(d){this.a=d},
azI:function azI(d,e){this.a=d
this.b=e},
UG:function UG(){},
Ab:function Ab(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VV:function VV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=null
_.cx=j
_.cy=!0
_.db=!1
_.dx=k
_.dy=l
_.fr=m
_.fx=n
_.fy=o
_.go=p
_.id=q
_.k1=r
_.k2=s
_.k3=t
_.k4=u
_.ok=v
_.p1=w
_.p2=a0
_.p3=a1
_.p4=a2
_.R8=a3
_.RG=a4
_.rx=a5
_.ry=a6
_.to=a7
_.x1=a8
_.x2=a9
_.xr=b0
_.y1=b1
_.y2=b2
_.b2=b3
_.b0=b4
_.C=b5
_.Z=b6
_.a2=b7
_.ad=b8
_.a0=b9
_.aI=c0
_.aE=c1
_.cM$=c2
_.a9$=c3
_.c=_.a=null},
bnw:function bnw(d,e){this.a=d
this.b=e},
bnq:function bnq(d,e){this.a=d
this.b=e},
bns:function bns(d,e){this.a=d
this.b=e},
bnr:function bnr(d){this.a=d},
bnf:function bnf(d){this.a=d},
bne:function bne(d,e){this.a=d
this.b=e},
bnv:function bnv(d,e){this.a=d
this.b=e},
bnt:function bnt(d){this.a=d},
bnu:function bnu(){},
bnh:function bnh(d,e){this.a=d
this.b=e},
bng:function bng(){},
bn7:function bn7(){},
bn8:function bn8(){},
bmZ:function bmZ(){},
bnA:function bnA(d){this.a=d},
bnB:function bnB(d){this.a=d},
bnz:function bnz(d,e){this.a=d
this.b=e},
bnC:function bnC(d){this.a=d},
bny:function bny(d,e){this.a=d
this.b=e},
bnD:function bnD(d){this.a=d},
bnx:function bnx(d,e){this.a=d
this.b=e},
bnE:function bnE(d){this.a=d},
bn4:function bn4(){},
bn5:function bn5(d){this.a=d},
bn3:function bn3(d,e){this.a=d
this.b=e},
bn_:function bn_(d){this.a=d},
bn0:function bn0(){},
bn1:function bn1(d){this.a=d},
bn2:function bn2(){},
bn6:function bn6(){},
bnc:function bnc(){},
bnd:function bnd(d){this.a=d},
bna:function bna(d){this.a=d},
bnb:function bnb(){},
bn9:function bn9(d,e,f){this.a=d
this.b=e
this.c=f},
bnn:function bnn(){},
bno:function bno(d){this.a=d},
bnm:function bnm(d,e){this.a=d
this.b=e},
bnk:function bnk(d){this.a=d},
bnl:function bnl(){},
bnp:function bnp(){},
bnj:function bnj(d){this.a=d},
bni:function bni(d,e){this.a=d
this.b=e},
a_I:function a_I(){},
cgl(d,e,f,g){return new C.wD(e,f,g,d,null)},
wD:function wD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
WV:function WV(d,e,f,g,h,i,j,k){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x="TODOS"
_.y=!1
_.z=g
_.fq$=h
_.fs$=i
_.cM$=j
_.a9$=k
_.c=_.a=null},
bw7:function bw7(d){this.a=d},
bvU:function bvU(d){this.a=d},
bvV:function bvV(d){this.a=d},
bvW:function bvW(){},
bvX:function bvX(){},
bvY:function bvY(d,e,f){this.a=d
this.b=e
this.c=f},
bvz:function bvz(d){this.a=d},
bvy:function bvy(d){this.a=d},
bvS:function bvS(){},
bvT:function bvT(d){this.a=d},
bvR:function bvR(d){this.a=d},
bvP:function bvP(d,e){this.a=d
this.b=e},
bvQ:function bvQ(d){this.a=d},
bvO:function bvO(d){this.a=d},
bvM:function bvM(d){this.a=d},
bvK:function bvK(d){this.a=d},
bvL:function bvL(d){this.a=d},
bvN:function bvN(d){this.a=d},
bvJ:function bvJ(d){this.a=d},
bvD:function bvD(){},
bvE:function bvE(d){this.a=d},
bvC:function bvC(d,e){this.a=d
this.b=e},
bvB:function bvB(d){this.a=d},
bvA:function bvA(d){this.a=d},
bvF:function bvF(d,e){this.a=d
this.b=e},
bvG:function bvG(d,e,f){this.a=d
this.b=e
this.c=f},
bvH:function bvH(d,e,f){this.a=d
this.b=e
this.c=f},
bvI:function bvI(d,e){this.a=d
this.b=e},
bw4:function bw4(d){this.a=d},
bw3:function bw3(d){this.a=d},
bw5:function bw5(d,e){this.a=d
this.b=e},
bw2:function bw2(d){this.a=d},
bw_:function bw_(d,e,f){this.a=d
this.b=e
this.c=f},
bw6:function bw6(d,e){this.a=d
this.b=e},
bw0:function bw0(d){this.a=d},
bw1:function bw1(d){this.a=d},
bvZ:function bvZ(d){this.a=d},
a05:function a05(){},
a06:function a06(){},
QM:function QM(){},
a9v:function a9v(){}},D,S,M,A1,N,A2,A3,A4,A5,An,G,Ao,Ap,Aq,Ar,As,At,Au,Av,A6,Aw,A7,F,T,Ax,O
J=c[1]
A=c[0]
B=c[2]
A8=c[74]
H=c[102]
A9=c[73]
I=c[104]
U=c[157]
V=c[163]
Aa=c[128]
Ab=c[93]
Ac=c[120]
Ad=c[90]
Ae=c[178]
Af=c[170]
Ag=c[176]
Ah=c[78]
Ai=c[177]
Aj=c[117]
E=c[112]
K=c[156]
W=c[171]
Ak=c[118]
Al=c[71]
Am=c[116]
P=c[46]
Q=c[159]
X=c[58]
L=c[42]
Y=c[175]
Z=c[158]
R=c[100]
A_=c[103]
A0=c[147]
C=a.updateHolder(c[15],C)
D=c[174]
S=c[34]
M=c[33]
A1=c[173]
N=c[160]
A2=c[75]
A3=c[111]
A4=c[109]
A5=c[161]
An=c[32]
G=c[56]
Ao=c[77]
Ap=c[76]
Aq=c[95]
Ar=c[98]
As=c[138]
At=c[114]
Au=c[127]
Av=c[79]
A6=c[122]
Aw=c[121]
A7=c[57]
F=c[96]
T=c[64]
Ax=c[63]
O=c[70]
C.zh.prototype={
a1(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=A.a([],x.V)
v=x.s
u=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],v)
v=A.a(["SIM (TAC)","N\xc3O (ETC)"],v)
t=$.ag()
return new C.M_(r,q,s,w,new A.aU(null,x.w),u,v,new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),null,null)}}
C.M_.prototype={
am(){var w=this
w.aH()
w.Nf()
w.MN()
w.y2.sae(0,w.a.e)
w.ad.ag(0,w.gaI5())},
l(){var w=this,v=w.db,u=v.A$=$.ag()
v.E$=0
v=w.dx
v.A$=u
v.E$=0
v=w.dy
v.A$=u
v.E$=0
v=w.fr
v.A$=u
v.E$=0
v=w.fx
v.A$=u
v.E$=0
v=w.fy
v.A$=u
v.E$=0
v=w.go
v.A$=u
v.E$=0
v=w.id
v.A$=u
v.E$=0
v=w.k1
v.A$=u
v.E$=0
v=w.k2
v.A$=u
v.E$=0
v=w.k3
v.A$=u
v.E$=0
v=w.k4
v.A$=u
v.E$=0
v=w.ok
v.A$=u
v.E$=0
v=w.p1
v.A$=u
v.E$=0
v=w.p2
v.A$=u
v.E$=0
v=w.p3
v.A$=u
v.E$=0
v=w.p4
v.A$=u
v.E$=0
v=w.R8
v.A$=u
v.E$=0
v=w.RG
v.A$=u
v.E$=0
v=w.rx
v.A$=u
v.E$=0
v=w.ry
v.A$=u
v.E$=0
v=w.to
v.A$=u
v.E$=0
v=w.x1
v.A$=u
v.E$=0
v=w.x2
v.A$=u
v.E$=0
v=w.xr
v.A$=u
v.E$=0
v=w.y1
v.A$=u
v.E$=0
v=w.y2
v.A$=u
v.E$=0
v=w.b2
v.A$=u
v.E$=0
v=w.b0
v.A$=u
v.E$=0
v=w.C
v.A$=u
v.E$=0
v=w.Z
v.A$=u
v.E$=0
v=w.a2
v.A$=u
v.E$=0
v=w.ad
v.A$=u
v.E$=0
v=w.a0
v.A$=u
v.E$=0
v=w.aI
v.A$=u
v.E$=0
w.aAp()},
Fm(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
abE(d){return this.Fm(d,!1)},
Nf(){var w=0,v=A.n(x.H),u=this,t
var $async$Nf=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(X.pR(u.a.c),$async$Nf)
case 2:u.t(new t.azV(u,e))
return A.l(null,v)}})
return A.m($async$Nf,v)},
MN(){var w=0,v=A.n(x.H),u=this,t
var $async$MN=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(T.ol(u.a.c),$async$MN)
case 2:u.t(new t.azT(u,e))
return A.l(null,v)}})
return A.m($async$MN,v)},
N8(d){return this.aJ1(d)},
aJ1(d){var w=0,v=A.n(x.H),u=this,t
var $async$N8=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.Ly(u.a.c,d),$async$N8)
case 2:u.t(new t.azU(u,f))
return A.l(null,v)}})
return A.m($async$N8,v)},
abC(){var w={},v=B.c.a3(this.ad.a.a),u=x.V
w.a=A.a([],u)
switch(v.toUpperCase()){case"CPF":w.a=A.a([$.bNg()],u)
break
case"CNPJ":w.a=A.a([$.bNf()],u)
break
case"CELULAR":w.a=A.a([$.awa()],u)
break
case"E-MAIL":case"CHAVE ALEAT\xd3RIA":w.a=A.a([new A.vT(A.aB("[A-Z]",!0,!1),!1,""),new C.a9v()],u)
break
default:w.a=A.a([],u)}this.t(new C.azn(w,this))},
aIg(){if(!this.cy)return
this.id.sae(0,this.xr.a.a)},
aI8(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q)
v=w.ax.a===B.u
q=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=this.cy
return A.A(r,A7.EB(B.l,B.l6,B.jY,new C.azE(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A1.xc,s),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,B.W,r,r,r,r)},
MM(d){return this.aHQ(d)},
aHQ(d){var w=0,v=A.n(x.H),u,t=this,s
var $async$MM=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:w=3
return A.c(Ax.tG(d,t.a.c),$async$MM)
case 3:s=f
if(s==null){if(t.c==null){w=1
break}t.Fm($.fY().a===B.c1?"Motorista n\xe3o encontrado. Preencha os dados manualmente.":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.t(new C.azS(t,s))
t.abE("Motorista encontrado! Dados preenchidos automaticamente.")
case 1:return A.l(u,v)}})
return A.m($async$MM,v)},
aQg(){if(this.z==="N\xc3O (ETC)")return this.y1.a.a
return""},
aR_(){if(this.z==="SIM (TAC)")return this.y1.a.a
return""},
Q_(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Q_=A.j(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:if(!r.w.gY().es()){w=1
break}n=r.ax
m=n==null
if(m||n===0){r.Fm("Selecione um cliente v\xe1lido",!0)
w=1
break}l=r.Q
k=r.db.a.a
j=r.a.d
if(m)n=0
m=r.ay
if(m==null)m=""
i=r.at
if(i==null)i=""
h=r.fy.a.a
g=r.dx.a.a
f=r.go.a.a
e=r.xr
d=e.a.a
a0=r.id.a.a
a1=r.k1.a.a
a2=r.aQg()
a3=r.aR_()
a4=r.k2.a.a
a5=r.k3.a.a
a6=r.k4.a.a
a7=r.CW
if(a7==null)a7=""
a8=r.p1.a.a
a9=r.p2.a.a
b0=r.p3.a.a
b1=r.p4.a.a
b2=r.R8.a.a
b3=r.ry
b3=b3.a.a.length!==0?A.fo("yyyy-MM-dd",null).d_(A.fo("dd/MM/yyyy",null).acU(b3.a.a,!1,!1)):null
q=A.C(["contratante",l,"ciot",k,"user_id",j,"cliente_id",n,"cliente_backup",m,"filial",i,"origem",h,"cpf_motorista",g,"volumes",f,"antt_cavalo",d,"antt_carreta",a0,"cpf_cnpj_tag",a1,"etc_cnpj",a2,"tac_cpf",a3,"frete_minimo",a4,"destino",a5,"motorista",a6,"tipo_veiculo",a7,"placa_cavalo",a8,"placa_car\u0640reta",a9,"placa_carreta",a9,"observacao",b0,"tabela_frete",b1,"valor",b2,"data_entrega",b3,"porcentagem",r.RG.a.a,"entrega",r.to.a.a,"rota",r.x1.a.a,"tag",r.x2.a.a,"antt",e.a.a,"doc_antt",r.y1.a.a,"tributos",r.b2.a.a,"desconto",r.b0.a.a,"responsavel",r.y2.a.a,"banco",r.C.a.a,"agencia",r.Z.a.a,"conta",r.a2.a.a,"tipo_pix",r.ad.a.a,"chave_pix",r.a0.a.a,"favorecido",r.aI.a.a],x.N,x.X)
p=null
t=4
w=7
return A.c(C.cbB(q,r.a.c),$async$Q_)
case 7:p=b7
t=2
w=6
break
case 4:t=3
b5=s.pop()
o=A.J(b5)
if(r.c!=null)r.Fm(L.a10(o),!0)
w=1
break
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}if(p){r.abE($.fY().a===B.c1?"Manifesto salvo com sucesso!":y.i)
n=r.c
n.toString
A.an(n,!1).aB(null)}else r.Fm("Erro ao salvar o manifesto",!0)
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Q_,v)},
qC(d,e,f,g,h,i,j,k,a0){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c
l.toString
w=A.w(l)
v=w.ax.a===B.u
if(a0)l=f==null||f.length===0
else l=!1
u=l?A.a([new A2.cj()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")u=A.a([$.iM(),new A.jo(9,m)],x.V)
if(k)l=v?B.al:B.bL
else l=v?B.A:B.X
t=A.t(12)
if(k)s=v?B.I:B.P
else s=v?B.I:B.P
s=A.aO(s,B.q,1)
if(d===n.a0)r=n.r
else r=u==null?A.a([],x.V):u
if(k)q=w.cy
else q=v?B.h:m
q=A.S(m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m)
p=w.cy
o=A.B(e,p,m,20)
p=A.bs(m,B.a8,m,B.b6,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,i,!0,!0,!1,m,o,m,m,m,m,m,m,g?new A.a0(B.V,A.p("*",m,m,m,m,m,A.S(m,m,B.t,m,m,m,m,m,m,m,m,16,m,m,B.S,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m):new A.a0(B.V,A.p("opcional",m,m,m,m,m,A.S(m,m,p,m,m,m,m,m,m,m,m,12,B.bY,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m),m,m,m,m,m)
o=g?new C.azG():m
return A.A(m,A.cx(!0,!1,d,p,!0,m,!1,m,m,r,m,h,m,j,m,!1,new C.azH(n,d),m,m,m,m,k,m,q,B.N,B.a5,m,o),B.j,m,m,new A.G(l,m,s,t,m,m,B.m),m,m,B.W,m,m,m,m)},
ML(d,e,f,g,h){return this.qC(d,e,f,g,B.at,h,1,!1,!0)},
aIa(d,e,f,g){return this.qC(d,e,null,!0,B.at,f,1,g,!0)},
t7(d,e,f){return this.qC(d,e,null,!0,B.at,f,1,!1,!0)},
xh(d,e,f,g){return this.qC(d,e,null,f,B.at,g,1,!1,!0)},
aI9(d,e,f,g){return this.qC(d,e,null,!0,B.at,f,g,!1,!0)},
aIc(d,e,f,g,h){return this.qC(d,e,null,f,g,h,1,!1,!0)},
abD(d,e,f,g){return this.qC(d,e,f,!0,B.at,g,1,!1,!0)},
aIb(d,e,f,g,h){return this.qC(d,e,f,!0,g,h,1,!1,!0)},
aId(d,e,f,g,h){return this.qC(d,e,null,f,B.at,g,1,h,!0)},
aIe(d,e,f,g,h,i){return this.qC(d,e,f,g,B.at,h,1,!1,i)},
Y6(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.a8(f).i("a3<1,bP<h>>")
s=A.H(new A.a3(f,new C.azw(),s),s.i("ar.E"))
r=A.B(d,w.cy,p,20)
q=A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.S,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=A.bs(p,B.a8,p,B.bg,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,r,p,p,p,p,p,p,new A.a0(B.V,q,p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dF(r,q,p,p,i,!0,s,p,h,p,p,new C.azx(),p,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
aHl(){var w=null,v=this.c
v.toString
A.w(v)
return A.A(w,A.dV(As.nq,D.aPk,new C.azF(this),A.c4(w,w,B.l,w,w,w,0,w,w,B.h,w,w,w,w,new A.am(A.t(12),B.o),w,w,w,w,w)),B.j,w,w,w,w,50,B.aI,w,w,w,w)},
I(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=A.w(b2),b0=a9.ax.a===B.u,b1=b0?B.aE:B.h
b1=A.cC(a8,b1,a8,a8,0,a8,a8,A.bh(a8,a8,a8,A.B(B.d7,b0?B.h:B.l,a8,a8),a8,a8,new C.azZ(b2),a8,a8,a8,a8),D.aLu,a8)
w=A.p("Buscar Motorista",a8,a8,a8,a8,a8,B.ax,a8,a8,a8)
v=x.V
u=a7.ML(a7.dx,B.aO,A.a([$.ru()],v),!0,"CPF do Motorista")
t=a7.aHl()
s=A.p("Informa\xe7\xf5es da Empresa",a8,a8,a8,a8,a8,B.ax,a8,a8,a8)
r=a7.Y6(Y.nf,!0,D.B6,"CONTRATANTE",new C.aA_(a7),a7.Q)
q=a7.aI6()
p=a7.aI7()
o=a7.aIa(a7.fx,B.c3,"TOMADOR DE SERVI\xc7O",!0)
n=A.p("Informa\xe7\xf5es do Transporte",a8,a8,a8,a8,a8,B.ax,a8,a8,a8)
m=a7.t7(a7.fy,D.HT,"ORIGEM")
l=a7.t7(a7.k3,R.cW,"DESTINO")
k=a7.t7(a7.k4,B.aO,"MOTORISTA")
j=a7.aHw()
i=a7.t7(a7.p1,H.hI,"PLACA CAVALO")
h=a7.xh(a7.p2,H.eJ,!1,"PLACA CARRETA")
g=a7.aI9(a7.p3,A3.it,"OBSERVA\xc7\xc3O CTE",3)
f=a7.xh(a7.p4,A4.qc,!1,"TABELA DE FRETE")
e=a7.aIc(a7.go,A0.Aj,!1,B.bm,"VOLUMES")
d=a7.abD(a7.R8,Z.is,A.a([new G.kj()],v),"VALOR ACORDADO")
a0=a7.ML(a7.k2,D.HX,A.a([new G.kj()],v),!1,"FRETE MINIMO")
a1=a7.aIb(a7.RG,D.I4,A.a([new C.QM()],v),B.bm,"PORCENTAGEM DE ADIANTAMENTO")
a2=a7.xh(a7.ry,A_.eI,!1,"DATA DA ENTREGA")
a3=a7.xh(a7.to,I.cP,!1,"TIPO DE ENTREGA")
a4=a7.t7(a7.x1,V.np,"ROTA")
a5=a7.t7(a7.x2,U.h_,"TAG VALE PED\xc1GIO")
a6=$.iM()
return A.ck(b1,a9.fx,A.cS(A.ec(a8,A.Y(A.a([new A.a0(E.bz,w,a8),u,t,new A.a0(E.bz,s,a8),r,q,p,o,new A.a0(E.bz,n,a8),m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a7.ML(a7.k1,F.c2,A.a([a6,new M.rU()],v),!1,"CPF / CNPJ TAG"),a7.t7(a7.xr,F.c2,"ANTT"),a7.aI8(),a7.aId(a7.id,F.c2,!1,"ANTT CARRETA",a7.cy),new A.a0(E.bz,A.p("Documenta\xe7\xe3o",a8,a8,a8,a8,a8,B.ax,a8,a8,a8),a8),a7.Y6(Q.hH,!0,a7.y,"CIOT",new C.aA0(a7),a7.z),a7.abD(a7.y1,F.c2,A.a([a6,new M.rU()],v),"CPF/CNPJ ANTT"),new A.a0(E.bz,A.p("Respons\xe1vel e Descontos",a8,a8,a8,a8,a8,B.ax,a8,a8,a8),a8),a7.t7(a7.y2,B.aO,"RESPONSAVEL"),a7.ML(a7.b2,D.HS,A.a([new G.kj()],v),!1,"DESCONTO TRIBUTOS"),a7.Y6(D.I5,!0,a7.x,"DESCONTO",new C.aA1(a7),a7.as),new A.a0(E.bz,A.p("Dados Banc\xe1rios (opcional)",a8,a8,a8,a8,a8,B.ax,a8,a8,a8),a8),a7.xh(a7.C,N.fZ,!1,"BANCO"),a7.xh(a7.Z,A5.h0,!1,"AG\xcaNCIA"),a7.xh(a7.a2,N.lt,!1,"CONTA"),a7.aIf(),a7.aIe(a7.a0,K.eK,a7.r,!1,"Chave PIX",!1),a7.t7(a7.aI,B.aO,"FAVORECIDO"),B.bu,A.A(a8,A.dQ(D.aND,a7.gb1U(),A.c4(a8,a8,B.l,a8,a8,a8,0,a8,a8,B.h,a8,a8,a8,a8,new A.am(A.t(12),B.o),a8,a8,a8,a8,a8)),B.j,a8,a8,a8,a8,50,B.aI,a8,a8,a8,1/0)],x.p),B.z,B.f,B.i,0,B.n),a7.w),a8,B.K,B.E,a8,a8,B.ag),a8,a8,a8)},
aI6(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.ax
s=s==null?n:B.b.j(s)
r=o.e
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.azt(),q),q.i("ar.E"))
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.B(B.c3,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,n,n,s,!0,r,n,new C.azu(o),n,n,new C.azv(),n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aI7(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.ch
r=o.f
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.azB(),q),q.i("ar.E"))
q=w.cy
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.B(D.HQ,q,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.bY,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,D.a1N,n,s,!0,r,n,new C.azC(o),n,n,n,n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aHw(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.cx
s=s==null?n:B.b.j(s)
r=o.d
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.azN(),q),q.i("ar.E"))
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.B(I.cP,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,n,n,s,!0,r,n,new C.azO(o),n,n,new C.azP(),n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aIf(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=this.ad.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bs(p,B.a8,p,B.bg,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.B(K.eK,r,p,20),p,p,p,p,p,p,new A.a0(B.V,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dF(r,q,p,p,s,!0,D.MN,p,new C.azJ(this),p,p,p,p,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)}}
C.UG.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.Ab.prototype={
a1(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=x.s
v=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],w)
w=A.a(["SIM (TAC)","N\xc3O (ETC)"],w)
u=A.a([],x.V)
t=$.ag()
return new C.VV(new A.aU(null,x.w),r,q,s,v,w,u,new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),new A.ab(B.p,t),null,null)}}
C.VV.prototype={
am(){var w=this
w.aH()
w.a0.ag(0,w.gaFP())
w.AJ()},
l(){var w=this,v=w.dx,u=v.A$=$.ag()
v.E$=0
v=w.dy
v.A$=u
v.E$=0
v=w.fr
v.A$=u
v.E$=0
v=w.fx
v.A$=u
v.E$=0
v=w.fy
v.A$=u
v.E$=0
v=w.go
v.A$=u
v.E$=0
v=w.id
v.A$=u
v.E$=0
v=w.k1
v.A$=u
v.E$=0
v=w.k2
v.A$=u
v.E$=0
v=w.k3
v.A$=u
v.E$=0
v=w.k4
v.A$=u
v.E$=0
v=w.ok
v.A$=u
v.E$=0
v=w.p1
v.A$=u
v.E$=0
v=w.p2
v.A$=u
v.E$=0
v=w.p3
v.A$=u
v.E$=0
v=w.p4
v.A$=u
v.E$=0
v=w.R8
v.A$=u
v.E$=0
v=w.RG
v.A$=u
v.E$=0
v=w.rx
v.A$=u
v.E$=0
v=w.ry
v.A$=u
v.E$=0
v=w.to
v.A$=u
v.E$=0
v=w.x1
v.A$=u
v.E$=0
v=w.x2
v.A$=u
v.E$=0
v=w.xr
v.A$=u
v.E$=0
v=w.y1
v.A$=u
v.E$=0
v=w.y2
v.A$=u
v.E$=0
v=w.b2
v.A$=u
v.E$=0
v=w.b0
v.A$=u
v.E$=0
v=w.C
v.A$=u
v.E$=0
v=w.Z
v.A$=u
v.E$=0
v=w.a2
v.A$=u
v.E$=0
v=w.ad
v.A$=u
v.E$=0
v=w.a0
v.A$=u
v.E$=0
v=w.aI
v.A$=u
v.E$=0
v=w.aE
v.A$=u
v.E$=0
w.aCe()},
NV(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aNm(d){return this.NV(d,!1)},
AJ(){var w=0,v=A.n(x.H),u=this
var $async$AJ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.NU(),$async$AJ)
case 2:w=3
return A.c(u.NT(),$async$AJ)
case 3:w=4
return A.c(u.Fx(),$async$AJ)
case 4:return A.l(null,v)}})
return A.m($async$AJ,v)},
NU(){var w=0,v=A.n(x.H),u=this,t
var $async$NU=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(X.pR(u.a.c),$async$NU)
case 2:u.t(new t.bnw(u,e))
return A.l(null,v)}})
return A.m($async$NU,v)},
NT(){var w=0,v=A.n(x.H),u=this,t
var $async$NT=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(T.ol(u.a.c),$async$NT)
case 2:u.t(new t.bnq(u,e))
return A.l(null,v)}})
return A.m($async$NT,v)},
FZ(d){return this.aJ2(d)},
aJ2(d){var w=0,v=A.n(x.H),u=this,t
var $async$FZ=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.Ly(u.a.c,d),$async$FZ)
case 2:u.t(new t.bns(u,f))
return A.l(null,v)}})
return A.m($async$FZ,v)},
Zp(){if(!this.db)return
this.k1.sae(0,this.y1.a.a)},
aNc(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q)
v=w.ax.a===B.u
q=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=this.db
return A.A(r,A7.EB(B.l,B.l6,B.jY,new C.bnf(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A1.xc,s),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,B.W,r,r,r,r)},
Fx(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Fx=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.aDk(s.e,s.c),$async$Fx)
case 3:r=e
if(r==null){if(t.c==null){w=1
break}t.NV("Erro ao carregar manifesto",!0)
s=t.c
s.toString
A.an(s,!1).aB(null)
w=1
break}t.t(new C.bnv(t,r))
t.XI()
s=t.Q
w=s!=null?4:5
break
case 4:w=6
return A.c(t.FZ(B.b.j(s)),$async$Fx)
case 6:case 5:case 1:return A.l(u,v)}})
return A.m($async$Fx,v)},
aNk(){if(this.y==="N\xc3O (ETC)")return this.y2.a.a
return""},
aNl(){if(this.y==="SIM (TAC)")return this.y2.a.a
return""},
Mq(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Mq=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.d.gY().es()){w=1
break}if(r.Q==null||r.as==null){r.NV("Selecione um cliente v\xe1lido",!0)
w=1
break}if(r.db)r.Zp()
o=A.D(x.N,x.X)
n=r.CW
if(n!=null)o.m(0,"contratante",n)
o.m(0,"ciot",r.y)
o.m(0,"cliente_id",r.Q)
o.m(0,"cliente_backup",r.as)
n=r.ch
o.m(0,"filial",n==null?r.fx.a.a:n)
o.m(0,"origem",r.go.a.a)
o.m(0,"cpf_motorista",r.dy.a.a)
o.m(0,"volumes",r.id.a.a)
n=r.y1
o.m(0,"antt_cavalo",n.a.a)
o.m(0,"antt_carreta",r.k1.a.a)
o.m(0,"cpf_cnpj_tag",r.k2.a.a)
o.m(0,"etc_cnpj",r.aNk())
o.m(0,"tac_cpf",r.aNl())
o.m(0,"frete_minimo",r.k3.a.a)
o.m(0,"tomador_servico",r.fy.a.a)
o.m(0,"destino",r.k4.a.a)
o.m(0,"motorista",r.ok.a.a)
m=r.ax
o.m(0,"tipo_veiculo",m==null?"":m)
o.m(0,"placa_cavalo",r.p2.a.a)
o.m(0,"placa_carreta",r.p3.a.a)
o.m(0,"observacao",r.p4.a.a)
o.m(0,"tabela_frete",r.R8.a.a)
o.m(0,"valor",r.RG.a.a)
o.m(0,"porcentagem",r.rx.a.a)
o.m(0,"data_coleta",r.ry.a.a)
o.m(0,"data_entrega",r.to.a.a)
o.m(0,"entrega",r.x1.a.a)
o.m(0,"rota",r.x2.a.a)
o.m(0,"tag",r.xr.a.a)
o.m(0,"antt",n.a.a)
o.m(0,"doc_antt",r.y2.a.a)
o.m(0,"responsavel",r.b2.a.a)
o.m(0,"tributos",r.b0.a.a)
o.m(0,"desconto",r.C.a.a)
o.m(0,"banco",r.Z.a.a)
o.m(0,"agencia",r.a2.a.a)
o.m(0,"conta",r.ad.a.a)
o.m(0,"tipo_pix",r.a0.a.a)
o.m(0,"chave_pix",r.aI.a.a)
o.m(0,"favorecido",r.aE.a.a)
o.m(0,"user_id",r.a.d)
q=o
t=4
o=r.a
w=7
return A.c(C.cc1(o.e,o.c,q),$async$Mq)
case 7:if(r.c==null){w=1
break}r.aNm($.fY().a===B.c1?"Manifesto atualizado com sucesso!":y.i)
o=r.c
o.toString
A.an(o,!1).aB(null)
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.J(k)
r.NV(L.a10(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Mq,v)},
th(d,e,f,g,h,i,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.w(j)
v=w.ax.a===B.u
u=d===l.k1&&l.db
t=a1||u
if(a2)j=f==null||f.length===0
else j=!1
s=j?A.a([new A2.cj()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")s=A.a([$.iM(),new A.jo(9,k)],x.V)
if(t)j=v?B.al:B.bL
else j=v?B.A:B.X
r=A.t(12)
if(t)q=v?B.I:B.P
else q=v?B.I:B.P
q=A.aO(q,B.q,1)
if(d===l.aI)p=l.cx
else p=s==null?A.a([],x.V):s
if(t)o=w.cy
else o=v?B.h:k
o=A.S(k,k,o,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
n=w.cy
m=A.B(e,n,k,20)
if(u)n=new A.a0(B.V,A.uv(A.B(B.q5,n,k,16),"Usando o mesmo ANTT do cavalo"),k)
else n=g?new A.a0(B.V,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.S,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k):new A.a0(B.V,A.p("opcional",k,k,k,k,k,A.S(k,k,n,k,k,k,k,k,k,k,k,12,B.bY,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k)
n=A.bs(k,B.a8,k,B.b6,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,i,!0,!0,!1,k,m,k,k,k,k,k,k,n,k,k,k,k,k)
m=g?new C.bng():k
return A.A(k,A.cx(!0,!1,d,n,!0,k,!1,k,k,p,k,h,k,a0,k,!1,new C.bnh(l,d),k,k,k,k,t,k,o,B.N,B.a5,k,m),B.j,k,k,new A.G(j,k,q,r,k,k,B.m),k,k,B.W,k,k,k,k)},
aNe(d,e,f,g){return this.th(d,e,null,!0,B.at,f,1,g,!0)},
tg(d,e,f){return this.th(d,e,null,!0,B.at,f,1,!1,!0)},
Zn(d,e,f,g){return this.th(d,e,f,!0,B.at,g,1,!1,!0)},
v5(d,e,f,g){return this.th(d,e,null,f,B.at,g,1,!1,!0)},
aNd(d,e,f,g){return this.th(d,e,null,!0,B.at,f,g,!1,!0)},
aNg(d,e,f,g,h){return this.th(d,e,null,f,g,h,1,!1,!0)},
Zo(d,e,f,g,h){return this.th(d,e,f,g,B.at,h,1,!1,!0)},
aNf(d,e,f,g,h){return this.th(d,e,f,!0,g,h,1,!1,!0)},
aNh(d,e,f,g,h,i){return this.th(d,e,f,g,B.at,h,1,!1,i)},
Zm(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.a8(f).i("a3<1,bP<h>>")
s=A.H(new A.a3(f,new C.bn7(),s),s.i("ar.E"))
r=A.B(d,w.cy,o,20)
r=A.bs(o,B.a8,o,B.bg,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,e?new A.a0(B.V,A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.S,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o):o,o,o,o,o,o)
q=v?B.A:B.h
p=e?new C.bn8():o
return A.A(o,A.dF(r,q,o,o,i,!0,s,o,h,o,o,p,o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
XI(){var w,v=this,u=v.cx
B.d.a8(u)
switch(v.a0.a.a.toUpperCase()){case"CPF":u.push($.iM())
u.push($.ru())
break
case"CNPJ":u.push($.iM())
u.push($.awb())
break
case"CELULAR":u.push($.iM())
u.push($.awa())
break
default:u.push(new A.jo(77,null))}u=v.aI
w=u.a.a
if(w.length!==0){u.be(0,B.a_)
u.sae(0,w)}v.t(new C.bmZ())},
I(c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this,c6=null,c7=A.w(c9),c8=c7.ax.a===B.u
if(c5.cy)return A.ck(c6,c7.fx,B.bd,c6,c6,c6)
w=c8?B.aE:B.h
w=A.cC(c6,w,c6,c6,0,c6,c6,A.bh(c6,c6,c6,A.B(B.d7,c8?B.h:B.l,c6,c6),c6,c6,new C.bnA(c9),c6,c6,c6,c6),D.aPa,c6)
v=A.p("Informa\xe7\xf5es da Empresa",c6,c6,c6,c6,c6,B.ax,c6,c6,c6)
u=c5.Zm(Y.nf,!1,D.B6,"CONTRATANTE",new C.bnB(c5),c5.CW)
t=c5.aNa()
s=c5.aNb()
r=c5.aNe(c5.fy,B.c3,"TOMADOR DE SERVI\xc7O",!0)
q=A.p("Informa\xe7\xf5es do Transporte",c6,c6,c6,c6,c6,B.ax,c6,c6,c6)
p=c5.tg(c5.go,D.HT,"ORIGEM")
o=c5.tg(c5.k4,R.cW,"DESTINO")
n=c5.tg(c5.ok,B.aO,"MOTORISTA")
m=x.V
l=c5.Zn(c5.dy,F.c2,A.a([$.ru()],m),"CPF MOTORISTA")
k=c5.aNj()
j=c5.tg(c5.p2,H.hI,"PLACA CAVALO")
i=c5.v5(c5.p3,H.eJ,!1,"PLACA CARRETA")
h=c5.aNd(c5.p4,A3.it,"OBSERVA\xc7\xc3O CTE",3)
g=c5.v5(c5.R8,A4.qc,!1,"TABELA DE FRETE")
f=c5.aNg(c5.id,A0.Aj,!1,B.bm,"VOLUMES")
e=c5.Zn(c5.RG,Z.is,A.a([new G.kj()],m),"VALOR ACORDADO")
d=c5.Zo(c5.k3,D.HX,A.a([new G.kj()],m),!1,"FRETE MINIMO")
a0=c5.aNf(c5.rx,D.I4,A.a([new C.QM()],m),B.bm,"PORCENTAGEM DE ADIANTAMENTO")
a1=c5.v5(c5.to,A_.eI,!1,"DATA DA ENTREGA")
a2=c5.v5(c5.x1,I.cP,!1,"TIPO DE ENTREGA")
a3=c5.tg(c5.x2,V.np,"ROTA")
a4=c5.tg(c5.xr,U.h_,"TAG VALE PED\xc1GIO")
a5=$.iM()
a6=c5.Zo(c5.k2,F.c2,A.a([a5,new M.rU()],m),!1,"CPF / CNPJ TAG")
a7=c5.tg(c5.y1,F.c2,"ANTT")
a8=c5.aNc()
a9=c5.v5(c5.k1,F.c2,!1,"ANTT CARRETA")
b0=A.p("Documenta\xe7\xe3o",c6,c6,c6,c6,c6,B.ax,c6,c6,c6)
b1=c5.Zm(Q.hH,!0,c5.x,"CIOT",new C.bnC(c5),c5.y)
a5=c5.Zn(c5.y2,F.c2,A.a([a5,new M.rU()],m),"CPF/CNPJ ANTT")
b2=A.p("Respons\xe1vel e Descontos",c6,c6,c6,c6,c6,B.ax,c6,c6,c6)
b3=c5.tg(c5.b2,B.aO,"RESPONSAVEL")
m=c5.Zo(c5.b0,D.HS,A.a([new G.kj()],m),!1,"DESCONTO TRIBUTOS")
b4=c5.Zm(D.I5,!0,c5.w,"DESCONTO",new C.bnD(c5),c5.z)
b5=A.p("Dados Banc\xe1rios (opcional)",c6,c6,c6,c6,c6,B.ax,c6,c6,c6)
b6=c5.v5(c5.Z,N.fZ,!1,"BANCO")
b7=c5.v5(c5.a2,A5.h0,!1,"AG\xcaNCIA")
b8=c5.v5(c5.ad,N.lt,!1,"CONTA")
b9=c5.aNi()
c0=c5.aNh(c5.aI,K.eK,c5.cx,!1,"Chave PIX",!1)
c1=c5.tg(c5.aE,B.aO,"FAVORECIDO")
c2=c7.cy
c3=A.T(B.e.R(76.5),c2.k()>>>16&255,c2.k()>>>8&255,c2.k()&255)
c4=x.p
return A.ck(w,c7.fx,A.cS(A.ec(c6,A.Y(A.a([new A.a0(E.bz,v,c6),u,t,s,r,new A.a0(E.bz,q,c6),p,o,n,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a6,a7,a8,a9,new A.a0(E.bz,b0,c6),b1,a5,new A.a0(E.bz,b2,c6),b3,m,b4,new A.a0(E.bz,b5,c6),b6,b7,b8,b9,c0,c1,B.bu,A.M(A.a([A.ae(A.A(c6,A.GY(B.bo,new C.bnE(c9),A.qB(c6,c6,c6,c6,c6,c6,c6,c6,c6,c2,c6,c6,c6,c6,new A.am(A.t(12),B.o),new A.aT(c3,1,B.q,-1),c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,Ar.cU,c6,c6,c6,c6),1),A.ae(A.A(c6,A.dQ(D.aP2,c5.gaFO(),A.c4(c6,c6,B.l,c6,c6,c6,0,c6,c6,B.h,c6,c6,c6,c6,new A.am(A.t(12),B.o),c6,c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,Ac.il,c6,c6,c6,c6),1)],c4),B.k,B.f,B.i,0,c6),B.ez],c4),B.z,B.f,B.i,0,B.n),c5.d),c6,B.K,B.E,c6,c6,B.ag),c6,c6,c6)},
aNa(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.Q
s=s==null?n:B.b.j(s)
r=o.f
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.bn4(),q),q.i("ar.E"))
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.B(B.c3,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,n,n,n,!0,r,n,new C.bn5(o),n,n,new C.bn6(),s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aNb(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.at
r=o.r
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.bnc(),q),q.i("ar.E"))
q=w.cy
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.B(D.HQ,q,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.bY,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,D.a1N,n,n,!0,r,n,new C.bnd(o),n,n,n,s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aNj(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.u
m=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=o.ay
s=s==null?n:B.b.j(s)
r=o.e
q=A.a8(r).i("a3<1,bP<h>>")
r=A.H(new A.a3(r,new C.bnn(),q),q.i("ar.E"))
q=A.bs(n,B.a8,n,B.bg,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.B(I.cP,w.cy,n,20),n,n,n,n,n,n,new A.a0(B.V,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dF(q,p,n,n,n,!0,r,n,new C.bno(o),n,n,new C.bnp(),s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.W,n,n,n,n)},
aNi(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=this.a0.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bs(p,B.a8,p,B.bg,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.B(K.eK,r,p,20),p,p,p,p,p,p,new A.a0(B.V,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dF(r,q,p,p,p,!0,D.MN,p,new C.bnj(this),p,p,p,s,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)}}
C.a_I.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.wD.prototype={
a1(){var w,v=null,u=x.t,t=A.a([],u)
u=A.a([],u)
w=A.a(["TODOS"],x.s)
return new C.WV(t,u,w,new A.ab(B.p,$.ag()),v,v,v,v)}}
C.WV.prototype={
am(){var w=this
w.aH()
w.z.ag(0,w.gaFv())
w.d=w.pN()
w.lD(A.cR(["manifestos","clientes"],x.N),new C.bw7(w))},
l(){var w=this.z
w.A$=$.ag()
w.E$=0
this.aCF()},
pN(){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$pN=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cbS(r.a.c),$async$pN)
case 7:q=b2
f=J.eg(q,new C.bvU(r))
e=A.H(f,f.$ti.i("u.E"))
p=e
o=new A.ai(Date.now(),0,!1)
f=p
d=A.a8(f).i("au<1>")
a0=A.H(new A.au(f,new C.bvV(o),d),d.i("u.E"))
n=a0
J.ng(n,new C.bvW())
f=p,d=f.length,a1=0
case 8:if(!(a1<f.length)){w=10
break}m=f[a1]
a2=J.e(m,"last_update")
a3=a2==null?J.e(m,"updated_at"):a2
l=a3==null?"":a3
t=12
k=A.lD(l).zp()
a2=o
a4=k
a5=a2.a
a6=a4.a
w=B.b.aP(a2.b-a4.b+1000*(a5-a6),36e8)>=48?15:16
break
case 15:w=17
return A.c(C.bUZ(r.a.c,J.e(m,"id")),$async$pN)
case 17:case 16:t=4
w=14
break
case 12:t=11
a9=s.pop()
w=14
break
case 11:w=4
break
case 14:case 9:f.length===d||(0,A.P)(f),++a1
w=8
break
case 10:w=18
return A.c(r.Pk(),$async$pN)
case 18:j=b2
f=n,d=f.length,a1=0
case 19:if(!(a1<f.length)){w=21
break}i=f[a1]
a2=J.e(j,A.d(J.e(i,"cliente_id")))
w=a2==null?22:23
break
case 22:w=24
return A.c(r.Gs(J.e(i,"cliente_id")),$async$pN)
case 24:a2=b2
case 23:J.b_(i,"empresa_nome",a2)
case 20:f.length===d||(0,A.P)(f),++a1
w=19
break
case 21:f=n
f=new A.a3(f,new C.bvX(),A.a8(f).i("a3<1,@>")).de(0)
a8=A.H(f,A.x(f).c)
h=a8
J.c8M(h)
r.t(new C.bvY(r,n,h))
r.Ml()
u=n
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
g=A.J(b0)
f=A.at("Erro ao carregar manifestos: "+A.d(g))
throw A.i(f)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$pN,v)},
Ml(){this.t(new C.bvz(this))},
Pk(){var w=0,v=A.n(x.f),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Pk=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(T.ol(r.a.c),$async$Pk)
case 7:q=e
n=x.N
p=A.D(n,n)
for(n=J.bb(q);n.v();){o=n.gN(n)
m=A.d(J.e(o,"id"))
l=J.e(o,"nome")
J.b_(p,m,J.L(l==null?"Desconhecido":l))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=x.N
u=A.D(p,p)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Pk,v)},
Gs(d){return this.aQb(d)},
aQb(d){var w=0,v=A.n(x.N),u,t=2,s=[],r=this,q,p,o,n
var $async$Gs=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(S.a1L(r.a.c,d),$async$Gs)
case 7:q=f
p=J.e(q,"nome")
if(p==null)p="Desconhecido"
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u="Erro ao carregar"
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Gs,v)},
a0g(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
ahg(d){return this.a0g(d,!1)},
aeN(d,e){var w,v,u,t,s,r="contratante",q=new C.bvS(),p=new C.bvT(q),o=J.R(d),n=q.$1(o.h(d,"ciot"))
if(n==="SIM (TAC)")w="TAC"
else w=n==="N\xc3O (ETC)"?"ETC":n
v=q.$1(o.h(d,"tipo_pix"))
u=q.$1(o.h(d,"chave_pix"))
t=v.length!==0&&u.length!==0?v+": "+u:u
s=J.aS(q.$1(o.h(d,r)))!==0?q.$1(o.h(d,r)):"CIA CARGAS"
q="\ud83d\ude9b *"+s+":*\n\ud83d\udcc4 *CTE / MANIFESTO*\n"+("*TIPO TRANSPORTADORA:* "+w+"\n")+"\n"+("\ud83d\udce6 *CLIENTE:* "+e+"\n")+("*FILIAL:* "+A.d(q.$1(o.h(d,"filial")))+"\n")+("*TOMADOR DO SERVI\xc7O:* "+A.d(q.$1(o.h(d,"cliente_backup")))+"\n")+("\ud83d\udccd *ORIGEM:* "+A.d(q.$1(o.h(d,"origem")))+"\n")+("\ud83d\udccd *DESTINO:* "+A.d(q.$1(o.h(d,"destino")))+"\n")+"\n"+("\ud83d\udc64 *MOTORISTA:* "+A.d(q.$1(o.h(d,"motorista")))+"\n")+("*CPF MOTORISTA:* "+A.d(q.$1(o.h(d,"cpf_motorista")))+"\n")+("*TIPO DE VEICULO:* "+A.d(q.$1(o.h(d,"tipo_veiculo")))+"\n")+("*PLACA CAVALO:* "+A.d(q.$1(o.h(d,"placa_cavalo")))+"\n")+("*PLACA CARRETA:* "+A.d(q.$1(o.h(d,"placa_carreta")))+"\n")+("*OBSERVA\xc7\xc3O:* "+A.d(q.$1(o.h(d,"observacao")))+"\n")+("*TABELA DE FRETE:* "+A.d(q.$1(o.h(d,"tabela_frete")))+"\n")+("*VOLUMES:* "+A.d(q.$1(o.h(d,"volumes")))+"\n")+("*TAG VALE PEDAGIO:* "+A.d(q.$1(o.h(d,"tag")))+"\n")+("*ANTT CAVALO:* "+A.d(q.$1(o.h(d,"antt_cavalo")))+"\n")+("*ANTT CARRETA:* "+A.d(q.$1(o.h(d,"antt_carreta")))+"\n")+("*CPF / CNPJ TAG:* "+A.d(q.$1(o.h(d,"cpf_cnpj_tag")))+"\n")+("*ROTA:* "+A.d(q.$1(o.h(d,"rota")))+"\n")+("*ETC - CNPJ:* "+A.d(q.$1(o.h(d,"etc_cnpj")))+"\n")+("*TAC - CPF:* "+A.d(q.$1(o.h(d,"tac_cpf")))+"\n")+"\n"+("\ud83d\udcb0 *VALOR ACORDADO:* "+A.d(p.$1(o.h(d,"valor")))+"\n")+("*FRETE MINIMO:* "+A.d(p.$1(o.h(d,"frete_minimo")))+"\n")+("*DESCONTO GR:* "+A.d(q.$1(o.h(d,"desconto")))+"\n")+("*PORCENTAGEM DE ADIANTAMENTO:* "+A.d(new C.bvR(q).$1(o.h(d,"porcentagem")))+"\n")+"\n"+("\ud83d\udcc5 *DATA DE ENTREGA:* "+A.d(q.$1(o.h(d,"data_entrega")))+"\n")+("*TIPO DE ENTREGA:* "+A.d(q.$1(o.h(d,"entrega")))+"\n")+("*RESPONSAVEL:* "+A.d(q.$1(o.h(d,"responsavel")))+"\n")+"\n\ud83c\udfe6 *DADOS BANCARIOS:*\n"+("*BANCO:* "+A.d(q.$1(o.h(d,"banco")))+"\n")+("*AGENCIA:* "+A.d(q.$1(o.h(d,"agencia")))+"\n")+("*CONTA CORRENTE:* "+A.d(q.$1(o.h(d,"conta")))+"\n")+("*PIX:* "+t+"\n")+("*TITULAR DA CONTA:* "+A.d(q.$1(o.h(d,"favorecido")))+"\n")
return q.charCodeAt(0)==0?q:q},
aO_(d){var w,v=this.c
v.toString
w=A.dr(new C.bvP(this,d),null,x.z)
A.an(v,!1).eh(w).bG(new C.bvQ(this),x.a)},
GT(d,e){return this.aOk(d,e)},
aOk(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$GT=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:s=A.iI(4,"https://wa.me/?text="+t.aeN(d,e),B.aZ,!1)
w=6
return A.c(A9.kL(A.aK(s,0,null)),$async$GT)
case 6:w=g?3:5
break
case 3:w=7
return A.c(Ap.jB(A.aK(s,0,null),Aq.e7),$async$GT)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.a0g("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$GT,v)},
FP(d,e){return this.aLS(d,e)},
aLS(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$FP=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=3
return A.c(A.du(null,null,!0,null,new C.bvM(e),o,null,!0,x.y),$async$FP)
case 3:if(g!==!0){w=1
break}t=5
w=8
return A.c(C.bUZ(r.a.c,d),$async$FP)
case 8:if(r.c==null){w=1
break}r.ahg("Manifesto exclu\xeddo com sucesso")
r.t(new C.bvN(r))
t=2
w=7
break
case 5:t=4
n=s.pop()
q=A.J(n)
if(r.c==null){w=1
break}r.a0g("Erro ao excluir manifesto: "+L.a10(q),!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$FP,v)},
aXk(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aK,10)],x.E)
u=this.z
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,p)
return A.io(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,B.a8,p,Ad.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista ou destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(At.d8,r,p,p),p,p,new C.bvJ(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.N,p,B.a5,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.Q,p,p,B.E,p)},
aXj(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.w(n)
n=w.ax.a===B.u?B.al:B.h
v=A.t(16)
u=w.go
u=A.a([new A.aQ(0,B.Y,A.T(13,u.k()>>>16&255,u.k()>>>8&255,u.k()&255),B.aK,10)],x.E)
t=p.x
s=p.r
r=A.a8(s).i("a3<1,bP<h>>")
s=A.H(new A.a3(s,new C.bvD(),r),r.i("ar.E"))
r=A.S(o,o,w.cy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.B(B.c3,B.l,o,20)
return A.A(o,A.dF(A.bs(o,new A.ee(4,A.t(8),B.eV),o,B.fx,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,"Filtrar por cliente",!0,!0,!1,o,q,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,!1,s,o,new C.bvE(p),o,o,o,t,x.N),B.j,o,o,new A.G(n,o,o,v,u,o,B.m),o,o,B.cE,B.V,o,o,o)},
ahf(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=this.x==="TODOS"
v=!o
u=v?Af.f1:Q.hH
t=w.cy
u=A.B(u,A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),p,80)
s=v?"Nenhum manifesto encontrado":"Nenhum manifesto cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.R,A.p(s,p,p,p,p,p,q==null?p:q.aN(t),p,p,p),B.a4],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando seu primeiro manifesto",p,p,p,p,p,o==null?p:o.aN(A.T(B.e.R(178.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)),p,p,p))}if(v)u.push(A.fF(B.dH,Ag.i0,new C.bvB(this),p))
return A.by(A.Y(u,B.k,B.aB,B.i,0,B.n),p,p)},
aH1(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="motorista",i="ciot",h="SIM (TAC)",g=l.c
g.toString
w=A.w(g)
g=A.t(16)
v=A.a([B.l,A.T(B.e.R(178.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)],x.O)
u=A.t(12)
t=J.R(d)
s=t.h(d,j)
s=s==null?k:J.ep(s)
v=A.A(k,A.by(A.p(s===!0?J.nh(J.e(t.h(d,j),0)):"?",k,k,k,k,k,Ai.ou,k,k,k),k,k),B.j,k,k,new A.G(k,k,k,u,k,new A.ia(B.dk,B.eU,B.cm,v,k,k),B.m),k,50,k,k,k,k,50)
u=t.h(d,j)
if(u==null)u="Sem nome"
s=w.ok
r=s.w
u=A.p(u,k,k,k,k,k,r==null?k:r.mM(B.am),k,k,k)
r=w.cy
q=A.B(B.c3,r,k,14)
s=s.Q
p=s==null
o=x.p
q=A.M(A.a([q,B.aL,A.ae(A.p(e,k,1,B.av,k,k,p?k:s.aN(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)
n=A.B(R.cW,r,k,14)
m=t.h(d,"destino")
if(m==null)m="N/A"
v=A.a([v,B.bI,A.ae(A.Y(A.a([u,B.bv,q,A.M(A.a([n,B.aL,A.ae(A.p(m,k,1,B.av,k,k,p?k:s.aN(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)],o),B.z,B.f,B.i,0,B.n),1)],o)
if(t.h(d,i)!=null){u=J.f(t.h(d,i),h)?A.T(B.e.R(25.5),B.F.k()>>>16&255,B.F.k()>>>8&255,B.F.k()&255):A.T(B.e.R(25.5),B.a7.k()>>>16&255,B.a7.k()>>>8&255,B.a7.k()&255)
s=A.t(12)
r=J.f(t.h(d,i),h)?"TAC":"ETC"
v.push(A.A(k,A.p(r,k,k,k,k,k,A.S(k,k,J.f(t.h(d,i),h)?B.F:B.a7,k,k,k,k,k,k,k,k,11,k,k,B.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.j,k,k,new A.G(u,k,k,s,k,k,B.m),k,k,k,B.cb,k,k,k))}return A.A(k,A.cL(!1,B.Q,!0,g,A.A(k,A.Y(A.a([A.M(v,B.k,B.f,B.i,0,k),B.R,A.M(A.a([l.P2(B.ci,Au.f2,"Editar",new C.bvF(l,d)),l.P2(B.l,Aa.jV,"Copiar",new C.bvG(l,d,e)),l.P2(B.F,Ab.jW,"WhatsApp",new C.bvH(l,d,e)),l.P2(B.t,Aj.em,"Excluir",new C.bvI(l,d))],o),B.k,B.j5,B.i,0,k)],o),B.z,B.f,B.i,0,B.n),B.j,k,k,k,k,k,k,B.E,k,k,k),B.j,w.at,2,k,k,k,k,k,B.aR),B.j,k,k,k,k,k,B.W,k,k,k,k)},
P2(d,e,f,g){var w,v,u,t=null,s=this.c
s.toString
w=A.w(s).ax.a===B.u
s=w?B.A:B.h
v=A.t(8)
u=A.aO(w?B.I:B.P,B.q,1)
return A.ae(A.A(t,A.cL(!1,B.Q,!0,t,A.cO(!1,A.t(8),!0,new A.a0(Ae.pL,A.Y(A.a([A.B(e,d,t,16),B.cY,A.p(f,t,1,B.av,t,t,A.S(t,t,d,t,t,t,t,t,t,t,t,10,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],x.p),B.k,B.f,B.T,0,B.n),t),t,!0,t,t,t,t,t,t,t,t,t,t,t,g,t,t,t,t,t,t,t),B.j,B.L,0,t,t,t,t,t,B.aR),B.j,t,t,new A.G(s,t,u,v,t,t,B.m),t,t,Ak.pJ,t,t,t,t),1)},
I(d){var w=this,v=null,u=A.w(d),t=u.ax.a===B.u,s=t?B.aE:B.h,r=w.y?B.cG:B.be
s=A.cC(A.a([A.bh(v,v,v,A.B(r,t?B.h:B.l,v,v),v,v,new C.bw4(w),v,v,v,v)],x.p),s,v,v,0,v,v,v,D.aMo,v)
r=w.d
r===$&&A.b()
return A.ck(s,u.fx,A.kX(new C.bw5(w,u),r,x.D),v,v,Al.oD(B.l,Am.e6,D.aMQ,new C.bw6(w,d)))}}
C.a05.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a06.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCE()}}
C.QM.prototype={
kQ(d,e){var w,v=B.c.a3(A.aY(e.a,"%",""))
if(v.length===0)return e.Ij("")
w=B.c.jz(v,A.aB("^0+",!0,!1),"")+"%"
return new A.cl(w,A.iC(B.G,w.length),B.aQ)}}
C.a9v.prototype={
kQ(d,e){return e.a3v(e.b,e.a.toLowerCase())}}
var z=a.updateTypes(["~()","ah<~>()","Ab(Q)","zh(Q)"])
C.aDl.prototype={
$0(){return C.aCO(this.a)},
$S:17}
C.aDm.prototype={
$0(){return A8.rq("/manifesto/s",this.a)},
$S:17}
C.aD3.prototype={
$0(){return C.aCE(this.a,this.b)},
$S:46}
C.aDC.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aCX(t.a,t.b,t.c),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:46}
C.aD8.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aCH(t.a,t.b),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:46}
C.azV.prototype={
$0(){this.a.d=A.bz(this.b,!0,x.P)},
$S:0}
C.azT.prototype={
$0(){this.a.e=A.bz(this.b,!0,x.P)},
$S:0}
C.azU.prototype={
$0(){var w=this.a
w.f=A.bz(this.b,!0,x.P)
w.ch=null
w.fr.be(0,B.a_)},
$S:0}
C.azn.prototype={
$0(){this.b.r=this.a.a},
$S:0}
C.azE.prototype={
$1(d){var w=this.a
w.t(new C.azD(w,d))},
$S:37}
C.azD.prototype={
$0(){var w=this.a,v=this.b===!0
w.cy=v
if(v)w.id.sae(0,w.xr.a.a)},
$S:0}
C.azS.prototype={
$0(){var w,v,u=this.b,t=this.a,s=J.R(u),r=s.h(u,"nome")
if(r==null)r=""
t.k4.sae(0,r)
r=s.h(u,"placa_cavalo")
if(r==null)r=""
t.p1.sae(0,r)
r=s.h(u,"placa_reboque")
if(r==null)r=""
t.p2.sae(0,r)
r=s.h(u,"antt")
if(r==null)r=""
t.xr.sae(0,r)
r=s.h(u,"doc_cavalo")
if(r==null)r=""
t.y1.sae(0,r)
w=s.h(u,"tag")
if(w==null)w=""
s=s.h(u,"eixos")
v=s==null?null:J.L(s)
if(v==null)v=""
s=J.ep(w)&&v.length!==0?A.d(w)+" | "+v+" EIXOS":w
t.x2.sae(0,s)
An.bXR(t.Z,t.C,t.a0,t.a2,t.aI,u,t.ad)
L.bXS(u,new C.azR(t),t.ok,t.d)
t.aIg()},
$S:0}
C.azR.prototype={
$1(d){var w=this.a
w.cx=d
w.CW=J.e(B.d.fv(w.d,new C.azQ(d)),"nome")},
$S:39}
C.azQ.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.azH.prototype={
$1(d){var w=this.a
if(this.b===w.xr&&w.cy)w.id.sae(0,d)},
$S:7}
C.azG.prototype={
$1(d){if(d==null||B.c.a3(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.azw.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:22}
C.azx.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.azF.prototype={
$0(){var w=this.a
return w.MM(w.dx.a.a)},
$S:0}
C.azZ.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.aA_.prototype={
$1(d){var w=this.a
return w.t(new C.azY(w,d))},
$S:9}
C.azY.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.aA0.prototype={
$1(d){var w=this.a
w.t(new C.azX(w,d))},
$S:143}
C.azX.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.db.sae(0,v)},
$S:0}
C.aA1.prototype={
$1(d){var w=this.a
w.t(new C.azW(w,d))},
$S:143}
C.azW.prototype={
$0(){var w=this.a,v=w.as=this.b
if(v==null)v=""
w.b0.sae(0,v)},
$S:0}
C.azt.prototype={
$1(d){var w=null,v=J.R(d),u=J.L(v.h(d,"id"))
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.azu.prototype={
$1(d){var w=this.a
w.t(new C.azs(w,d))
if(d!=null)w.N8(d)},
$S:9}
C.azs.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.ax=A.bl(u,null)
w=v.ay
if(w==null)w=""
v.dy.sae(0,w)
w=J.e(B.d.iw(v.e,new C.azo(u),new C.azp()),"nome")
if(w==null)w=""
v.fx.sae(0,w)
v.ay=J.e(B.d.iw(v.e,new C.azq(u),new C.azr()),"nome")},
$S:0}
C.azo.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.azp.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.azq.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.azr.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.azv.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.azB.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"cidade")
return A.cw(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.azC.prototype={
$1(d){var w=this.a
w.t(new C.azy(w,d,B.d.iw(w.f,new C.azz(d),new C.azA())))},
$S:9}
C.azz.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a)},
$S:2}
C.azA.prototype={
$0(){return A.D(x.N,x.z)},
$S:16}
C.azy.prototype={
$0(){var w=this.a,v=w.ch=this.b
if(v==null)v=""
w.fr.sae(0,v)
w.at=J.e(this.c,"estado")},
$S:0}
C.azN.prototype={
$1(d){var w=null,v=J.R(d),u=J.L(v.h(d,"id"))
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.azO.prototype={
$1(d){var w=this.a
w.t(new C.azM(w,d))},
$S:9}
C.azM.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.cx=A.bl(v,null)
v=w.CW=J.e(B.d.iw(w.d,new C.azK(v),new C.azL()),"nome")
if(v==null)v=""
w.ok.sae(0,v)},
$S:0}
C.azK.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.azL.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.azP.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.azJ.prototype={
$1(d){var w=this.a
w.t(new C.azI(w,d))},
$S:9}
C.azI.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.ad.sae(0,v)
w.abC()},
$S:0}
C.bnw.prototype={
$0(){this.a.e=A.bz(this.b,!0,x.P)},
$S:0}
C.bnq.prototype={
$0(){this.a.f=A.bz(this.b,!0,x.P)},
$S:0}
C.bns.prototype={
$0(){var w,v=this.a,u=A.bz(this.b,!0,x.P)
v.r=u
w=v.fx
if(!B.d.fI(u,new C.bnr(v))){v.at=null
w.be(0,B.a_)}else{v=v.at
w.sae(0,v==null?"":v)}},
$S:0}
C.bnr.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a.at)},
$S:2}
C.bnf.prototype={
$1(d){var w=this.a
w.t(new C.bne(w,d))},
$S:37}
C.bne.prototype={
$0(){var w=this.a,v=this.b===!0
w.db=v
if(v)w.Zp()},
$S:0}
C.bnv.prototype={
$0(){var w,v,u,t,s,r,q="cliente_backup",p=this.b,o=J.R(p),n=o.h(p,"contratante"),m=n==null?null:J.L(n)
n=this.a
n.CW=B.d.p(D.B6,m)?m:null
n.y=o.h(p,"ciot")
n.Q=o.h(p,"cliente_id")
n.as=o.h(p,q)
w=n.at=o.h(p,"filial")
if(w==null)w=""
n.fx.sae(0,w)
n.ax=o.h(p,"tipo_veiculo")
n.ay=J.e(B.d.iw(n.e,new C.bnt(p),new C.bnu()),"id")
w=o.h(p,q)
if(w==null)w=""
n.fy.sae(0,w)
w=o.h(p,"origem")
if(w==null)w=""
n.go.sae(0,w)
w=o.h(p,"cpf_motorista")
if(w==null)w=""
n.dy.sae(0,w)
w=o.h(p,"volumes")
if(w==null)w=""
n.id.sae(0,w)
w=n.k1
v=o.h(p,"antt_carreta")
w.sae(0,v==null?"":v)
v=o.h(p,"cpf_cnpj_tag")
if(v==null)v=""
n.k2.sae(0,v)
v=o.h(p,"frete_minimo")
if(v==null)v=""
n.k3.sae(0,v)
v=o.h(p,"destino")
if(v==null)v=""
n.k4.sae(0,v)
v=o.h(p,"motorista")
if(v==null)v=""
n.ok.sae(0,v)
v=o.h(p,"placa_cavalo")
if(v==null)v=""
n.p2.sae(0,v)
v=o.h(p,"placa_carreta")
if(v==null)v=""
n.p3.sae(0,v)
v=o.h(p,"observacao")
if(v==null)v=""
n.p4.sae(0,v)
v=o.h(p,"tabela_frete")
if(v==null)v=""
n.R8.sae(0,v)
v=o.h(p,"valor")
if(v==null)v=""
n.RG.sae(0,v)
v=o.h(p,"porcentagem")
if(v==null)v=""
n.rx.sae(0,v)
v=o.h(p,"data_coleta")
if(v==null)v=""
n.ry.sae(0,v)
v=o.h(p,"data_entrega")
if(v==null)v=""
n.to.sae(0,v)
v=o.h(p,"entrega")
if(v==null)v=""
n.x1.sae(0,v)
v=o.h(p,"rota")
if(v==null)v=""
n.x2.sae(0,v)
v=o.h(p,"tag")
if(v==null)v=""
n.xr.sae(0,v)
v=n.y1
u=o.h(p,"antt_cavalo")
if(u==null)u=o.h(p,"antt")
v.sae(0,u==null?"":u)
u=n.y2
t=o.h(p,"doc_antt")
u.sae(0,t==null?"":t)
t=o.h(p,"responsavel")
if(t==null)t=""
n.b2.sae(0,t)
t=o.h(p,"tributos")
if(t==null)t=""
n.b0.sae(0,t)
t=n.z=o.h(p,"desconto")
if(t==null)t=""
n.C.sae(0,t)
t=o.h(p,"banco")
if(t==null)t=""
n.Z.sae(0,t)
t=o.h(p,"agencia")
if(t==null)t=""
n.a2.sae(0,t)
t=o.h(p,"conta")
if(t==null)t=""
n.ad.sae(0,t)
t=o.h(p,"tipo_pix")
if(t==null)t=""
n.a0.sae(0,t)
t=o.h(p,"chave_pix")
if(t==null)t=""
n.aI.sae(0,t)
t=o.h(p,"favorecido")
if(t==null)t=""
n.aE.sae(0,t)
s=B.c.a3(v.a.a)
r=B.c.a3(w.a.a)
if(s.length!==0&&r.length!==0&&s===r)n.db=!0
if(B.c.a3(u.a.a).length===0){w=n.y
if(w==="SIM (TAC)"){p=o.h(p,"tac_cpf")
u.sae(0,p==null?"":p)}else if(w==="N\xc3O (ETC)"){p=o.h(p,"etc_cnpj")
u.sae(0,p==null?"":p)}}n.cy=!1},
$S:0}
C.bnt.prototype={
$1(d){return J.f(J.e(d,"nome"),J.e(this.a,"tipo_veiculo"))},
$S:2}
C.bnu.prototype={
$0(){return A.C(["id",null],x.N,x.z)},
$S:16}
C.bnh.prototype={
$1(d){var w=this.a
if(this.b===w.y1&&w.db)w.Zp()},
$S:7}
C.bng.prototype={
$1(d){if(d==null||B.c.a3(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bn7.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:22}
C.bn8.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bmZ.prototype={
$0(){},
$S:0}
C.bnA.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bnB.prototype={
$1(d){var w=this.a
return w.t(new C.bnz(w,d))},
$S:9}
C.bnz.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.bnC.prototype={
$1(d){var w=this.a
w.t(new C.bny(w,d))},
$S:143}
C.bny.prototype={
$0(){var w=this.a,v=w.y=this.b
if(v==null)v=""
w.dx.sae(0,v)},
$S:0}
C.bnD.prototype={
$1(d){var w=this.a
w.t(new C.bnx(w,d))},
$S:143}
C.bnx.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.C.sae(0,v)},
$S:0}
C.bnE.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bn4.prototype={
$1(d){var w=null,v=J.R(d),u=J.L(v.h(d,"id"))
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.bn5.prototype={
$1(d){var w=this.a
w.t(new C.bn3(w,d))
if(d!=null)w.FZ(d)},
$S:9}
C.bn3.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.Q=A.bl(u,null)
w=v.as
if(w==null)w=""
v.fr.sae(0,w)
w=J.e(B.d.iw(v.f,new C.bn_(u),new C.bn0()),"nome")
if(w==null)w=""
v.fy.sae(0,w)
v.as=J.e(B.d.iw(v.f,new C.bn1(u),new C.bn2()),"nome")},
$S:0}
C.bn_.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.bn0.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.bn1.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.bn2.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.bn6.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bnc.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"cidade")
return A.cw(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.bnd.prototype={
$1(d){var w=this.a
w.t(new C.bn9(w,d,B.d.iw(w.r,new C.bna(d),new C.bnb())))},
$S:9}
C.bna.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a)},
$S:2}
C.bnb.prototype={
$0(){return A.D(x.N,x.z)},
$S:16}
C.bn9.prototype={
$0(){var w=this.a,v=w.at=this.b
if(v==null)v=""
w.fx.sae(0,v)
v=J.e(this.c,"estado")
w.ch=v==null?"":v},
$S:0}
C.bnn.prototype={
$1(d){var w=null,v=J.R(d),u=J.L(v.h(d,"id"))
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:62}
C.bno.prototype={
$1(d){var w=this.a
w.t(new C.bnm(w,d))},
$S:9}
C.bnm.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.ay=A.bl(v,null)
v=w.ax=J.e(B.d.iw(w.e,new C.bnk(v),new C.bnl()),"nome")
if(v==null)v=""
w.p1.sae(0,v)},
$S:0}
C.bnk.prototype={
$1(d){return J.L(J.e(d,"id"))===this.a},
$S:2}
C.bnl.prototype={
$0(){return A.C(["nome",""],x.N,x.z)},
$S:16}
C.bnp.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bnj.prototype={
$1(d){var w=this.a
w.t(new C.bni(w,d))},
$S:9}
C.bni.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.a0.sae(0,v)
w.XI()},
$S:0}
C.bw7.prototype={
$0(){var w=0,v=A.n(x.H),u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.a.pN(),$async$$0)
case 2:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
C.bvU.prototype={
$1(d){return J.L(J.e(d,"user_id"))===this.a.a.d},
$S:2}
C.bvV.prototype={
$1(d){var w,v,u,t=J.R(d),s=t.h(d,"last_update"),r=s==null?t.h(d,"updated_at"):s,q=r==null?"":r
try{w=A.lD(q).zp()
v=this.a.bh(w)
t=B.b.aP(v.a,36e8)
return t<48}catch(u){return!0}},
$S:2}
C.bvW.prototype={
$2(d,e){var w,v,u,t,s="last_update",r="updated_at",q=J.R(d),p=q.h(d,s)
q=p==null?q.h(d,r):p
u=A.lE(q==null?"":q)
w=u==null?A.cc(2000,1,1,0,0,0,0):u
q=J.R(e)
p=q.h(e,s)
q=p==null?q.h(e,r):p
t=A.lE(q==null?"":q)
v=t==null?A.cc(2000,1,1,0,0,0,0):t
return J.iP(v,w)},
$S:20}
C.bvX.prototype={
$1(d){var w=J.e(d,"empresa_nome")
return w==null?"":w},
$S:140}
C.bvY.prototype={
$0(){var w,v,u,t,s,r,q=this.a
q.e=this.b
w=A.a(["TODOS"],x.s)
for(t=this.c,s=t.length,r=0;r<t.length;t.length===s||(0,A.P)(t),++r){v=t[r]
u=v
J.dk(w,u)}q.r=w},
$S:0}
C.bvz.prototype={
$0(){var w=this.a,v=w.e,u=A.a8(v).i("au<1>")
v=A.H(new A.au(v,new C.bvy(w),u),u.i("u.E"))
w.f=v},
$S:0}
C.bvy.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"motorista")
r=J.L(r==null?"":r)
w=s.h(d,"destino")
w=J.L(w==null?"":w)
s=s.h(d,"empresa_nome")
v=J.L(s==null?"":s)
u=B.c.p(r.toLowerCase(),"".toLowerCase())||B.c.p(w.toLowerCase(),"".toLowerCase())
s=this.a.x
t=s==="TODOS"||v===s
return u&&t},
$S:2}
C.bvS.prototype={
$1(d){return B.c.a3(J.L(d==null?"":d))},
$S:53}
C.bvT.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"R$"
if(B.c.cz(w,"R$"))return w
return"R$ "+w},
$S:53}
C.bvR.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"%"
if(B.c.hZ(w,"%"))return w
return w+"%"},
$S:53}
C.bvP.prototype={
$1(d){var w=J.e(this.b,"id"),v=this.a.a
return new C.Ab(v.c,v.d,w,null)},
$S:z+2}
C.bvQ.prototype={
$1(d){var w=this.a
w.t(new C.bvO(w))},
$S:23}
C.bvO.prototype={
$0(){var w=this.a
w.d=w.pN()},
$S:0}
C.bvM.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Aw.d9,B.t,w,w),B.Z,A6.dy],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o manifesto "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dE(A.a([A.cF(B.bo,new C.bvK(d),A.dJ(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(A6.cL,new C.bvL(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.bvK.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bvL.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bvN.prototype={
$0(){var w=this.a
w.d=w.pN()},
$S:0}
C.bvJ.prototype={
$0(){this.a.z.be(0,B.a_)},
$S:0}
C.bvD.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:22}
C.bvE.prototype={
$1(d){var w=this.a
w.t(new C.bvC(w,d))},
$S:9}
C.bvC.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.x=v
w.Ml()},
$S:0}
C.bvB.prototype={
$0(){var w=this.a
w.t(new C.bvA(w))},
$S:0}
C.bvA.prototype={
$0(){var w=this.a
w.z.be(0,B.a_)
w.x="TODOS"
w.Ml()},
$S:0}
C.bvF.prototype={
$0(){return this.a.aO_(this.b)},
$S:0}
C.bvG.prototype={
$0(){var w=this.a
A.kh(new A.jj(w.aeN(this.b,this.c)))
w.ahg("Manifesto copiado para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.bvH.prototype={
$0(){return this.a.GT(this.b,this.c)},
$S:0}
C.bvI.prototype={
$0(){var w=this.b,v=J.R(w),u=v.h(w,"id")
w=v.h(w,"motorista")
if(w==null)w="Sem nome"
return this.a.FP(u,w)},
$S:0}
C.bw4.prototype={
$0(){var w=this.a
w.t(new C.bw3(w))},
$S:0}
C.bw3.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.z.be(0,B.a_)},
$S:0}
C.bw5.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e.a===B.eW)return B.bd
else if(e.c!=null){w=this.b
v=w.cy
return A.by(A.Y(A.a([A.B(B.aw,A.T(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255),q,60),B.R,A.p("Erro ao carregar manifestos",q,q,q,q,q,w.ok.w,q,q,q)],x.p),B.k,B.aB,B.i,0,B.n),q,q)}w=this.a
if(w.e.length===0)return w.ahf()
v=x.p
u=A.a([],v)
if(w.y)u.push(w.aXk())
if(!w.y)u.push(w.aXj())
u.push(B.a4)
t=w.f.length
s=this.b
r=s.ok.Q
s=r==null?q:r.aN(s.cy)
u.push(new A.a0(B.cE,A.M(A.a([A.p(""+t+" manifesto(s) encontrado(s)",q,q,q,q,q,s,q,q,q)],v),B.k,B.f,B.i,0,q),q))
u.push(B.a4)
v=w.f.length
u.push(A.ae(v===0?w.ahf():Ao.jW(new C.bw2(w),v,B.E,!1),1))
return A.Y(u,B.k,B.f,B.i,0,B.n)},
$S:118}
C.bw2.prototype={
$2(d,e){var w=this.a,v=w.f[e]
return A.kX(new C.bw_(w,v,e),w.Gs(J.e(v,"cliente_id")),x.N)},
$S:878}
C.bw_.prototype={
$2(d,e){var w=e.b
if(w==null)w="Carregando..."
return this.a.aH1(this.b,w,this.c)},
$S:879}
C.bw6.prototype={
$0(){var w=this.a,v=A.dr(new C.bw0(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.bw1(w),x.a)},
$S:0}
C.bw0.prototype={
$1(d){var w=this.a.a
return new C.zh(w.c,w.d,w.e,null)},
$S:z+3}
C.bw1.prototype={
$1(d){var w=this.a
w.t(new C.bvZ(w))},
$S:23}
C.bvZ.prototype={
$0(){var w=this.a
w.d=w.pN()},
$S:0};(function aliases(){var w=C.UG.prototype
w.aAp=w.l
w=C.a_I.prototype
w.aCe=w.l
w=C.a05.prototype
w.aCE=w.l
w=C.a06.prototype
w.aCF=w.l})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.M_.prototype,"gaI5","abC",0)
w(v,"gb1U","Q_",1)
w(v=C.VV.prototype,"gaFO","Mq",1)
w(v,"gaFP","XI",0)
w(C.WV.prototype,"gaFv","Ml",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d3,[C.aDl,C.aDm,C.aD3,C.aDC,C.aD8,C.azV,C.azT,C.azU,C.azn,C.azD,C.azS,C.azF,C.azZ,C.azY,C.azX,C.azW,C.azs,C.azp,C.azr,C.azA,C.azy,C.azM,C.azL,C.azI,C.bnw,C.bnq,C.bns,C.bne,C.bnv,C.bnu,C.bmZ,C.bnA,C.bnz,C.bny,C.bnx,C.bnE,C.bn3,C.bn0,C.bn2,C.bnb,C.bn9,C.bnm,C.bnl,C.bni,C.bw7,C.bvY,C.bvz,C.bvO,C.bvK,C.bvL,C.bvN,C.bvJ,C.bvC,C.bvB,C.bvA,C.bvF,C.bvG,C.bvH,C.bvI,C.bw4,C.bw3,C.bw6,C.bvZ])
v(A.Z,[C.zh,C.Ab,C.wD])
v(A.a9,[C.UG,C.a_I,C.a05])
u(C.M_,C.UG)
v(A.db,[C.azE,C.azR,C.azQ,C.azH,C.azG,C.azw,C.azx,C.aA_,C.aA0,C.aA1,C.azt,C.azu,C.azo,C.azq,C.azv,C.azB,C.azC,C.azz,C.azN,C.azO,C.azK,C.azP,C.azJ,C.bnr,C.bnf,C.bnt,C.bnh,C.bng,C.bn7,C.bn8,C.bnB,C.bnC,C.bnD,C.bn4,C.bn5,C.bn_,C.bn1,C.bn6,C.bnc,C.bnd,C.bna,C.bnn,C.bno,C.bnk,C.bnp,C.bnj,C.bvU,C.bvV,C.bvX,C.bvy,C.bvS,C.bvT,C.bvR,C.bvP,C.bvQ,C.bvM,C.bvD,C.bvE,C.bw0,C.bw1])
u(C.VV,C.a_I)
u(C.a06,C.a05)
u(C.WV,C.a06)
v(A.f6,[C.bvW,C.bw5,C.bw2,C.bw_])
v(A.cX,[C.QM,C.a9v])
w(C.UG,A.cm)
w(C.a_I,A.cm)
w(C.a05,A.cm)
w(C.a06,Ah.j0)})()
A.dA(b.typeUniverse,JSON.parse('{"zh":{"Z":[],"o":[]},"M_":{"a9":["zh"]},"Ab":{"Z":[],"o":[]},"VV":{"a9":["Ab"]},"wD":{"Z":[],"o":[]},"WV":{"a9":["wD"]},"QM":{"cX":[]},"a9v":{"cX":[]}}'))
var y={i:"Salvo neste aparelho (modo offline). Ser\xe1 enviado automaticamente quando a conex\xe3o voltar.",m:"Usar o mesmo ANTT informado no cavalo para a carreta",j:"https://api-omnilog.omnyatech.com.br/api/manifesto/"}
var x=(function rtii(){var w=A.X
return{r:w("bP<h>"),E:w("v<aQ>"),O:w("v<O>"),t:w("v<V<h,@>>"),s:w("v<h>"),V:w("v<cX>"),p:w("v<o>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),f:w("V<h,h>"),P:w("V<h,@>"),a:w("bH"),N:w("h"),q:w("f1"),y:w("N"),z:w("@"),h:w("V<h,@>?"),X:w("I?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.HQ=new A.ac(61840,"MaterialIcons",!1)
D.HS=new A.ac(61919,"MaterialIcons",!1)
D.HT=new A.ac(61950,"MaterialIcons",!1)
D.HX=new A.ac(62156,"MaterialIcons",!1)
D.I4=new A.ac(984639,"MaterialIcons",!1)
D.I5=new A.ac(984739,"MaterialIcons",!1)
D.aM8=new A.a7("CPF",null,null,null,null,null,null,null,null,null,null)
D.aaj=new A.bP("CPF",!0,D.aM8,B.co,null,x.r)
D.aMA=new A.a7("CNPJ",null,null,null,null,null,null,null,null,null,null)
D.aan=new A.bP("CNPJ",!0,D.aMA,B.co,null,x.r)
D.aNI=new A.a7("CELULAR",null,null,null,null,null,null,null,null,null,null)
D.aao=new A.bP("CELULAR",!0,D.aNI,B.co,null,x.r)
D.aM3=new A.a7("E-MAIL",null,null,null,null,null,null,null,null,null,null)
D.aak=new A.bP("E-MAIL",!0,D.aM3,B.co,null,x.r)
D.aNC=new A.a7("CHAVE ALEAT\xd3RIA",null,null,null,null,null,null,null,null,null,null)
D.aap=new A.bP("CHAVE ALEAT\xd3RIA",!0,D.aNC,B.co,null,x.r)
D.MN=w([D.aaj,D.aan,D.aao,D.aak,D.aap],A.X("v<bP<h>>"))
D.B6=w(["LTM","CIA CARGAS","TMRC"],x.s)
D.aLu=new A.a7("Novo Manifesto",null,B.b1,null,null,null,null,null,null,null,null)
D.aMo=new A.a7("CTE / Manifesto",null,B.b1,null,null,null,null,null,null,null,null)
D.aMQ=new A.a7("Novo manifesto",null,null,null,null,null,null,null,null,null,null)
D.a1N=new A.a7("Selecione uma filial (opcional)",null,null,null,null,null,null,null,null,null,null)
D.aND=new A.a7("CADASTRAR MANIFESTO",null,W.i_,null,null,null,null,null,null,null,null)
D.aP2=new A.a7("ATUALIZAR",null,W.i_,null,null,null,null,null,null,null,null)
D.aPa=new A.a7("Editar Manifesto",null,B.b1,null,null,null,null,null,null,null,null)
D.aPk=new A.a7("Buscar Motorista por CPF",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["hA56/Elalo7Dfg/gAw8rTxVdDr4="]=a.current})($__dart_deferred_initializers__);