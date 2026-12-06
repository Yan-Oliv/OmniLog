((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A6,H,F,I,T,U,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,Ah,E,K,V,Ai,Aj,O,P,W,L,X,Y,Q,Z,A_,C={
c9m(d){return A.ki("manifestos",new C.aD0(d),null,new C.aD1(d),!0)},
aCw(d){return C.c8T(d)},
c8T(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCw=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/manifesto/s",0,null)
t=4
r=new A.ak(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dD(f,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCw)
case 7:q=a2
p=new A.ak(Date.now(),0,!1)
p.bF(r)
j=q
o=N.jD(A.be(A.bd(j.e)).ao(0,j.w))
j=q.b
if(j>=200&&j<300&&N.Ef(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.by(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.K(a0)
j=A.au("Erro ao converter dados de manifestos: "+A.d(m))
throw A.h(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar manifestos: "+A.be(A.bd(j.e)).ao(0,j.w)}l=g
j=A.au(l)
throw A.h(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.K(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCw,v)},
aD_(d,e){return C.c9l(d,e)},
c9l(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aD_=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.j+d,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dD(k,A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aD_)
case 7:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
m=q.b
if(m>=200&&m<300){m=q
o=N.jD(A.be(A.bd(m.e)).ao(0,m.w))
if(x.P.b(o))if(J.ed(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
u=m
w=1
break}else if(J.ed(o,"id")){u=o
w=1
break}A.d(o)
u=o
w=1
break}else{q.toString
m=q
A.be(A.bd(m.e)).ao(0,m.w)
u=null
w=1
break}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.K(j)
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
return A.m($async$aD_,v)},
c95(d,e){return O.fN(d,null,"manifestos",new C.aCJ(d,e),"criar")},
aCm(d,e){return C.c8K(d,e)},
c8K(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCm=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.j,0,null)
k=null
t=4
r=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.fd(l,B.O.hC(d),n),$async$aCm)
case 7:k=g
q=new A.ak(Date.now(),0,!1)
q.bF(r)
n=k.b
if(!(n>=200&&n<300)){n=A.au("Erro ao cadastrar manifesto: "+k.gnJ(0))
throw A.h(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.K(j)
A.d(p)
if(k!=null){n=k
o=N.jD(A.be(A.bd(n.e)).ao(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCm,v)},
c9v(d,e,f){return O.fN(f,d,"manifestos",new C.aDg(d,e,f),"editar")},
aCF(d,e,f){return C.c90(d,e,f)},
c90(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCF=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aK(y.j+d,0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
o=A.A(["Content-Type","application/json","Authorization","Bearer "+e],o,o)
w=6
return A.c(A.og(m,B.O.hb(f,null),o),$async$aCF)
case 6:r=h
q=new A.ak(Date.now(),0,!1)
q.bF(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.be(A.bd(o.e)).ao(0,o.w)
o=A.au("Erro "+r.b+": "+J.dQ(r))
throw A.h(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.K(l)
o=A.au("Erro na atualiza\xe7\xe3o do manifesto: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCF,v)},
bSu(d,e){return O.fN(null,e,"manifestos",new C.aCO(d,e),"excluir")},
aCp(d,e){return C.c8N(d,e)},
c8N(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCp=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.j+e,0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
w=6
return A.c(As.jc(m,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aCp)
case 6:r=g
q=new A.ak(Date.now(),0,!1)
q.bF(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.be(A.bd(o.e)).ao(0,o.w)
o=A.au("Erro "+r.b+": "+J.dQ(r))
throw A.h(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.K(l)
o=A.au("Erro ao deletar manifesto: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCp,v)},
aD0:function aD0(d){this.a=d},
aD1:function aD1(d){this.a=d},
aCJ:function aCJ(d,e){this.a=d
this.b=e},
aDg:function aDg(d,e,f){this.a=d
this.b=e
this.c=f},
aCO:function aCO(d,e){this.a=d
this.b=e},
za:function za(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
LT:function LT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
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
_.B=b6
_.Y=b7
_.a1=b8
_.ab=b9
_.a0=c0
_.aG=c1
_.cP$=c2
_.aa$=c3
_.c=_.a=null},
azH:function azH(d,e){this.a=d
this.b=e},
azF:function azF(d,e){this.a=d
this.b=e},
azG:function azG(d,e){this.a=d
this.b=e},
az9:function az9(d,e){this.a=d
this.b=e},
azq:function azq(d){this.a=d},
azp:function azp(d,e){this.a=d
this.b=e},
azE:function azE(d,e){this.a=d
this.b=e},
azD:function azD(d){this.a=d},
azC:function azC(d){this.a=d},
azt:function azt(d,e){this.a=d
this.b=e},
azs:function azs(){},
azi:function azi(){},
azj:function azj(){},
azr:function azr(d){this.a=d},
azL:function azL(d){this.a=d},
azM:function azM(d){this.a=d},
azK:function azK(d,e){this.a=d
this.b=e},
azN:function azN(d){this.a=d},
azJ:function azJ(d,e){this.a=d
this.b=e},
azO:function azO(d){this.a=d},
azI:function azI(d,e){this.a=d
this.b=e},
azf:function azf(){},
azg:function azg(d){this.a=d},
aze:function aze(d,e){this.a=d
this.b=e},
aza:function aza(d){this.a=d},
azb:function azb(){},
azc:function azc(d){this.a=d},
azd:function azd(){},
azh:function azh(){},
azn:function azn(){},
azo:function azo(d){this.a=d},
azl:function azl(d){this.a=d},
azm:function azm(){},
azk:function azk(d,e,f){this.a=d
this.b=e
this.c=f},
azz:function azz(){},
azA:function azA(d){this.a=d},
azy:function azy(d,e){this.a=d
this.b=e},
azw:function azw(d){this.a=d},
azx:function azx(){},
azB:function azB(){},
azv:function azv(d){this.a=d},
azu:function azu(d,e){this.a=d
this.b=e},
Ux:function Ux(){},
A4:function A4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VL:function VL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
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
_.B=b5
_.Y=b6
_.a1=b7
_.ab=b8
_.a0=b9
_.aG=c0
_.aB=c1
_.cP$=c2
_.aa$=c3
_.c=_.a=null},
bm2:function bm2(d,e){this.a=d
this.b=e},
blX:function blX(d,e){this.a=d
this.b=e},
blZ:function blZ(d,e){this.a=d
this.b=e},
blY:function blY(d){this.a=d},
blM:function blM(d){this.a=d},
blL:function blL(d,e){this.a=d
this.b=e},
bm1:function bm1(d,e){this.a=d
this.b=e},
bm_:function bm_(d){this.a=d},
bm0:function bm0(){},
blO:function blO(d,e){this.a=d
this.b=e},
blN:function blN(){},
blE:function blE(){},
blF:function blF(){},
blv:function blv(){},
bm6:function bm6(d){this.a=d},
bm7:function bm7(d){this.a=d},
bm5:function bm5(d,e){this.a=d
this.b=e},
bm8:function bm8(d){this.a=d},
bm4:function bm4(d,e){this.a=d
this.b=e},
bm9:function bm9(d){this.a=d},
bm3:function bm3(d,e){this.a=d
this.b=e},
bma:function bma(d){this.a=d},
blB:function blB(){},
blC:function blC(d){this.a=d},
blA:function blA(d,e){this.a=d
this.b=e},
blw:function blw(d){this.a=d},
blx:function blx(){},
bly:function bly(d){this.a=d},
blz:function blz(){},
blD:function blD(){},
blJ:function blJ(){},
blK:function blK(d){this.a=d},
blH:function blH(d){this.a=d},
blI:function blI(){},
blG:function blG(d,e,f){this.a=d
this.b=e
this.c=f},
blU:function blU(){},
blV:function blV(d){this.a=d},
blT:function blT(d,e){this.a=d
this.b=e},
blR:function blR(d){this.a=d},
blS:function blS(){},
blW:function blW(){},
blQ:function blQ(d){this.a=d},
blP:function blP(d,e){this.a=d
this.b=e},
a_w:function a_w(){},
cdO(d,e,f,g){return new C.wu(e,f,g,d,null)},
wu:function wu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
WK:function WK(d,e,f,g,h,i,j,k){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x="TODOS"
_.y=!1
_.z=g
_.fp$=h
_.fq$=i
_.cP$=j
_.aa$=k
_.c=_.a=null},
btL:function btL(d){this.a=d},
btx:function btx(d){this.a=d},
bty:function bty(d){this.a=d},
btz:function btz(){},
btA:function btA(){},
btB:function btB(d,e,f){this.a=d
this.b=e
this.c=f},
btc:function btc(d){this.a=d},
btb:function btb(d){this.a=d},
btv:function btv(){},
btw:function btw(d){this.a=d},
btu:function btu(d){this.a=d},
bts:function bts(d,e){this.a=d
this.b=e},
btt:function btt(d){this.a=d},
btr:function btr(d){this.a=d},
btp:function btp(d){this.a=d},
btn:function btn(d){this.a=d},
bto:function bto(d){this.a=d},
btq:function btq(d){this.a=d},
btm:function btm(d){this.a=d},
btg:function btg(){},
bth:function bth(d){this.a=d},
btf:function btf(d,e){this.a=d
this.b=e},
bte:function bte(d){this.a=d},
btd:function btd(d){this.a=d},
bti:function bti(d,e){this.a=d
this.b=e},
btj:function btj(d,e,f){this.a=d
this.b=e
this.c=f},
btk:function btk(d,e,f){this.a=d
this.b=e
this.c=f},
btl:function btl(d,e){this.a=d
this.b=e},
btI:function btI(d){this.a=d},
btH:function btH(d){this.a=d},
btJ:function btJ(d,e){this.a=d
this.b=e},
btG:function btG(d){this.a=d},
btD:function btD(d,e,f){this.a=d
this.b=e
this.c=f},
btK:function btK(d,e){this.a=d
this.b=e},
btE:function btE(d){this.a=d},
btF:function btF(d){this.a=d},
btC:function btC(d){this.a=d},
a_T:function a_T(){},
a_U:function a_U(){},
QC:function QC(){},
a9k:function a9k(){},
zD:function zD(){}},D,R,M,A0,A1,A2,A3,Ak,G,Al,Am,An,Ao,Ap,Aq,Ar,As,A4,At,A5,S,Au,N,Av
J=c[1]
A=c[0]
B=c[2]
A6=c[70]
H=c[99]
F=c[93]
I=c[101]
T=c[154]
U=c[160]
A7=c[125]
A8=c[90]
A9=c[117]
Aa=c[87]
Ab=c[174]
Ac=c[167]
Ad=c[172]
Ae=c[75]
Af=c[173]
Ag=c[114]
Ah=c[115]
E=c[109]
K=c[153]
V=c[168]
Ai=c[68]
Aj=c[113]
O=c[44]
P=c[156]
W=c[55]
L=c[40]
X=c[171]
Y=c[155]
Q=c[97]
Z=c[100]
A_=c[144]
C=a.updateHolder(c[15],C)
D=c[170]
R=c[33]
M=c[157]
A0=c[108]
A1=c[72]
A2=c[106]
A3=c[158]
Ak=c[32]
G=c[54]
Al=c[74]
Am=c[73]
An=c[92]
Ao=c[95]
Ap=c[135]
Aq=c[111]
Ar=c[124]
As=c[76]
A4=c[119]
At=c[118]
A5=c[49]
S=c[61]
Au=c[60]
N=c[67]
Av=c[71]
C.za.prototype={
a2(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=A.a([],x.V)
v=x.s
u=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],v)
v=A.a(["SIM (TAC)","N\xc3O (ETC)"],v)
t=$.ag()
return new C.LT(r,q,s,w,new A.b_(null,x.w),u,v,new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),null,null)}}
C.LT.prototype={
ak(){var w=this
w.aH()
w.MR()
w.Mt()
w.y2.sah(0,w.a.e)
w.ab.ac(0,w.gaHd())},
l(){var w=this,v=w.db,u=v.C$=$.ag()
v.E$=0
v=w.dx
v.C$=u
v.E$=0
v=w.dy
v.C$=u
v.E$=0
v=w.fr
v.C$=u
v.E$=0
v=w.fx
v.C$=u
v.E$=0
v=w.fy
v.C$=u
v.E$=0
v=w.go
v.C$=u
v.E$=0
v=w.id
v.C$=u
v.E$=0
v=w.k1
v.C$=u
v.E$=0
v=w.k2
v.C$=u
v.E$=0
v=w.k3
v.C$=u
v.E$=0
v=w.k4
v.C$=u
v.E$=0
v=w.ok
v.C$=u
v.E$=0
v=w.p1
v.C$=u
v.E$=0
v=w.p2
v.C$=u
v.E$=0
v=w.p3
v.C$=u
v.E$=0
v=w.p4
v.C$=u
v.E$=0
v=w.R8
v.C$=u
v.E$=0
v=w.RG
v.C$=u
v.E$=0
v=w.rx
v.C$=u
v.E$=0
v=w.ry
v.C$=u
v.E$=0
v=w.to
v.C$=u
v.E$=0
v=w.x1
v.C$=u
v.E$=0
v=w.x2
v.C$=u
v.E$=0
v=w.xr
v.C$=u
v.E$=0
v=w.y1
v.C$=u
v.E$=0
v=w.y2
v.C$=u
v.E$=0
v=w.b2
v.C$=u
v.E$=0
v=w.b0
v.C$=u
v.E$=0
v=w.B
v.C$=u
v.E$=0
v=w.Y
v.C$=u
v.E$=0
v=w.a1
v.C$=u
v.E$=0
v=w.ab
v.C$=u
v.E$=0
v=w.a0
v.C$=u
v.E$=0
v=w.aG
v.C$=u
v.E$=0
w.azK()},
F8(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
ab6(d){return this.F8(d,!1)},
MR(){var w=0,v=A.n(x.H),u=this,t
var $async$MR=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(W.v9(u.a.c),$async$MR)
case 2:u.t(new t.azH(u,e))
return A.l(null,v)}})
return A.m($async$MR,v)},
Mt(){var w=0,v=A.n(x.H),u=this,t
var $async$Mt=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.oj(u.a.c),$async$Mt)
case 2:u.t(new t.azF(u,e))
return A.l(null,v)}})
return A.m($async$Mt,v)},
ML(d){return this.aI1(d)},
aI1(d){var w=0,v=A.n(x.H),u=this,t
var $async$ML=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(R.Lr(u.a.c,d),$async$ML)
case 2:u.t(new t.azG(u,f))
return A.l(null,v)}})
return A.m($async$ML,v)},
ab4(){var w={},v=B.d.aL(this.ab.a.a),u=x.V
w.a=A.a([],u)
switch(v.toUpperCase()){case"CPF":w.a=A.a([$.c5n()],u)
break
case"CNPJ":w.a=A.a([$.c5m()],u)
break
case"CELULAR":w.a=A.a([$.bR5()],u)
break
case"E-MAIL":case"CHAVE ALEAT\xd3RIA":w.a=A.a([new A.vK(A.aG("[A-Z]",!0,!1),!1,""),new C.a9k()],u)
break
default:w.a=A.a([],u)}this.t(new C.az9(w,this))},
b1U(){if(!this.cy)return
this.id.sah(0,this.xr.a.a)},
aGd(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q)
v=w.ax.a===B.v
q=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=this.cy
return A.B(r,A5.a2C(B.l,B.pC,B.nm,new C.azq(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),D.a1B,s),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,B.a0,r,r,r,r)},
Ms(d){return this.aGY(d)},
aGY(d){var w=0,v=A.n(x.H),u,t=this,s
var $async$Ms=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:w=3
return A.c(Au.tz(d,t.a.c),$async$Ms)
case 3:s=f
if(s==null){if(t.c==null){w=1
break}t.F8($.fX().a===B.bZ?"Motorista n\xe3o encontrado. Preencha os dados manualmente.":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.t(new C.azE(t,s))
t.ab6("Motorista encontrado! Dados preenchidos automaticamente.")
case 1:return A.l(u,v)}})
return A.m($async$Ms,v)},
aOZ(){if(this.z==="N\xc3O (ETC)")return this.y1.a.a
return""},
aPI(){if(this.z==="SIM (TAC)")return this.y1.a.a
return""},
PA(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$PA=A.j(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:if(!r.w.gZ().eD()){w=1
break}n=r.ax
m=n==null
if(m||n===0){r.F8("Selecione um cliente v\xe1lido",!0)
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
a2=r.aOZ()
a3=r.aPI()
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
b3=b3.a.a.length!==0?A.fn("yyyy-MM-dd",null).cZ(A.fn("dd/MM/yyyy",null).acl(b3.a.a,!1,!1)):null
q=A.A(["contratante",l,"ciot",k,"user_id",j,"cliente_id",n,"cliente_backup",m,"filial",i,"origem",h,"cpf_motorista",g,"volumes",f,"antt_cavalo",d,"antt_carreta",a0,"cpf_cnpj_tag",a1,"etc_cnpj",a2,"tac_cpf",a3,"frete_minimo",a4,"destino",a5,"motorista",a6,"tipo_veiculo",a7,"placa_cavalo",a8,"placa_car\u0640reta",a9,"placa_carreta",a9,"observacao",b0,"tabela_frete",b1,"valor",b2,"data_entrega",b3,"porcentagem",r.RG.a.a,"entrega",r.to.a.a,"rota",r.x1.a.a,"tag",r.x2.a.a,"antt",e.a.a,"doc_antt",r.y1.a.a,"tributos",r.b2.a.a,"desconto",r.b0.a.a,"responsavel",r.y2.a.a,"banco",r.B.a.a,"agencia",r.Y.a.a,"conta",r.a1.a.a,"tipo_pix",r.ab.a.a,"chave_pix",r.a0.a.a,"favorecido",r.aG.a.a],x.N,x.X)
p=null
t=4
w=7
return A.c(C.c95(q,r.a.c),$async$PA)
case 7:p=b7
t=2
w=6
break
case 4:t=3
b5=s.pop()
o=A.K(b5)
if(r.c!=null)r.F8(L.a0O(o),!0)
w=1
break
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}if(p){r.ab6($.fX().a===B.bZ?"Manifesto salvo com sucesso!":y.i)
n=r.c
n.toString
A.ap(n,!1).aC(null)}else r.F8("Erro ao salvar o manifesto",!0)
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$PA,v)},
qz(d,e,f,g,h,i,j,k,a0){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c
l.toString
w=A.w(l)
v=w.ax.a===B.v
if(a0)l=f==null||f.length===0
else l=!1
u=l?A.a([new A1.ct()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")u=A.a([$.pH(),new A.lJ(9,m)],x.V)
if(k)l=v?B.an:B.bK
else l=v?B.D:B.a5
t=A.u(12)
if(k)s=v?B.L:B.Q
else s=v?B.L:B.Q
s=A.aX(s,B.r,1)
if(d===n.a0)r=n.r
else r=u==null?A.a([],x.V):u
if(k)q=w.cy
else q=v?B.h:m
q=A.S(m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m)
p=w.cy
o=A.C(e,p,m,20)
p=A.bC(m,B.aa,m,B.bc,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,i,!0,!0,!1,m,o,m,m,m,m,m,m,g?new A.a4(B.a2,A.p("*",m,m,m,m,m,A.S(m,m,B.t,m,m,m,m,m,m,m,m,16,m,m,B.R,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m):new A.a4(B.a2,A.p("opcional",m,m,m,m,m,A.S(m,m,p,m,m,m,m,m,m,m,m,12,B.cr,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m),m,m,m,m,m)
o=g?new C.azs():m
return A.B(m,A.cM(!0,!1,d,p,!0,m,!1,m,m,r,m,h,m,j,m,!1,new C.azt(n,d),m,m,m,m,k,m,q,B.P,B.a8,m,o),B.j,m,m,new A.G(l,m,s,t,m,m,B.m),m,m,B.a0,m,m,m,m)},
Mr(d,e,f,g,h){return this.qz(d,e,f,g,B.aM,h,1,!1,!0)},
aHh(d,e,f,g){return this.qz(d,e,null,!0,B.aM,f,1,g,!0)},
t1(d,e,f){return this.qz(d,e,null,!0,B.aM,f,1,!1,!0)},
xa(d,e,f,g){return this.qz(d,e,null,f,B.aM,g,1,!1,!0)},
aHg(d,e,f,g){return this.qz(d,e,null,!0,B.aM,f,g,!1,!0)},
aHj(d,e,f,g,h){return this.qz(d,e,null,f,g,h,1,!1,!0)},
ab5(d,e,f,g){return this.qz(d,e,f,!0,B.aM,g,1,!1,!0)},
aHi(d,e,f,g,h){return this.qz(d,e,f,!0,g,h,1,!1,!0)},
aHk(d,e,f,g,h){return this.qz(d,e,null,f,B.aM,g,1,h,!0)},
aHl(d,e,f,g,h,i){return this.qz(d,e,f,g,B.aM,h,1,!1,i)},
XE(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=A.a7(f).i("a5<1,c3<i>>")
s=A.I(new A.a5(f,new C.azi(),s),s.i("as.E"))
r=A.C(d,w.cy,p,20)
q=A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=A.bC(p,B.aa,p,B.bp,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,r,p,p,p,p,p,p,new A.a4(B.a2,q,p),p,p,p,p,p)
q=v?B.D:B.h
return A.B(p,A.dW(r,q,p,p,i,!0,s,p,h,p,new C.azj(),p,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,p,p,p,p)},
aGv(){var w=null,v=this.c
v.toString
A.w(v)
return A.B(w,A.e2(Ap.qb,D.aP2,new C.azr(this),A.cc(w,w,B.l,w,w,w,0,w,w,B.h,w,w,w,w,new A.am(A.u(12),B.o),w,w,w,w,w)),B.j,w,w,w,w,50,B.aI,w,w,w,w)},
I(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=A.w(b2),b0=a9.ax.a===B.v,b1=b0?B.aF:B.h
b1=A.cD(a8,b1,a8,a8,0,a8,a8,A.bn(a8,a8,a8,A.C(B.dD,b0?B.h:B.l,a8,a8),a8,a8,new C.azL(b2),a8,a8,a8,a8),D.aLl,a8)
w=A.p("Buscar Motorista",a8,a8,a8,a8,a8,B.aA,a8,a8,a8)
v=x.V
u=a7.Mr(a7.dx,B.b0,A.a([$.a17()],v),!0,"CPF do Motorista")
t=a7.aGv()
s=A.p("Informa\xe7\xf5es da Empresa",a8,a8,a8,a8,a8,B.aA,a8,a8,a8)
r=a7.XE(X.zI,!0,D.AX,"CONTRATANTE",new C.azM(a7),a7.Q)
q=a7.aHe()
p=a7.aHf()
o=a7.aHh(a7.fx,B.c0,"TOMADOR DE SERVI\xc7O",!0)
n=A.p("Informa\xe7\xf5es do Transporte",a8,a8,a8,a8,a8,B.aA,a8,a8,a8)
m=a7.t1(a7.fy,D.HF,"ORIGEM")
l=a7.t1(a7.k3,Q.cU,"DESTINO")
k=a7.t1(a7.k4,B.b0,"MOTORISTA")
j=a7.aGG()
i=a7.t1(a7.p1,H.jO,"PLACA CAVALO")
h=a7.xa(a7.p2,H.jN,!1,"PLACA CARRETA")
g=a7.aHg(a7.p3,A0.ln,"OBSERVA\xc7\xc3O CTE",3)
f=a7.xa(a7.p4,A2.q5,!1,"TABELA DE FRETE")
e=a7.aHj(a7.go,A_.Ab,!1,B.cG,"VOLUMES")
d=a7.ab5(a7.R8,Y.ii,A.a([new G.kh()],v),"VALOR ACORDADO")
a0=a7.Mr(a7.k2,D.HJ,A.a([new G.kh()],v),!1,"FRETE MINIMO")
a1=a7.aHi(a7.RG,D.HP,A.a([new C.QC()],v),B.cG,"PORCENTAGEM DE ADIANTAMENTO")
a2=a7.xa(a7.ry,Z.eF,!1,"DATA DA ENTREGA")
a3=a7.xa(a7.to,I.dk,!1,"TIPO DE ENTREGA")
a4=a7.t1(a7.x1,U.ni,"ROTA")
a5=a7.t1(a7.x2,T.ij,"TAG VALE PED\xc1GIO")
a6=$.pH()
return A.cm(b1,a9.fx,A.cX(A.ej(a8,A.a_(A.a([new A.a4(E.bx,w,a8),u,t,new A.a4(E.bx,s,a8),r,q,p,o,new A.a4(E.bx,n,a8),m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a7.Mr(a7.k1,F.cN,A.a([a6,new C.zD()],v),!1,"CPF / CNPJ TAG"),a7.t1(a7.xr,F.cN,"ANTT"),a7.aGd(),a7.aHk(a7.id,F.cN,!1,"ANTT CARRETA",a7.cy),new A.a4(E.bx,A.p("Documenta\xe7\xe3o",a8,a8,a8,a8,a8,B.aA,a8,a8,a8),a8),a7.XE(P.jM,!0,a7.y,"CIOT",new C.azN(a7),a7.z),a7.ab5(a7.y1,F.cN,A.a([a6,new C.zD()],v),"CPF/CNPJ ANTT"),new A.a4(E.bx,A.p("Respons\xe1vel e Descontos",a8,a8,a8,a8,a8,B.aA,a8,a8,a8),a8),a7.t1(a7.y2,B.b0,"RESPONSAVEL"),a7.Mr(a7.b2,D.HE,A.a([new G.kh()],v),!1,"DESCONTO TRIBUTOS"),a7.XE(D.HQ,!0,a7.x,"DESCONTO",new C.azO(a7),a7.as),new A.a4(E.bx,A.p("Dados Banc\xe1rios (opcional)",a8,a8,a8,a8,a8,B.aA,a8,a8,a8),a8),a7.xa(a7.B,M.lm,!1,"BANCO"),a7.xa(a7.Y,A3.q7,!1,"AG\xcaNCIA"),a7.xa(a7.a1,M.q2,!1,"CONTA"),a7.aHm(),a7.aHl(a7.a0,K.hC,a7.r,!1,"Chave PIX",!1),a7.t1(a7.aG,B.b0,"FAVORECIDO"),B.bD,A.B(a8,A.dR(D.aNo,a7.gb0z(),A.cc(a8,a8,B.l,a8,a8,a8,0,a8,a8,B.h,a8,a8,a8,a8,new A.am(A.u(12),B.o),a8,a8,a8,a8,a8)),B.j,a8,a8,a8,a8,50,B.aI,a8,a8,a8,1/0)],x.p),B.z,B.f,B.i,0,B.n),a7.w),a8,B.K,B.E,a8,a8,B.ag),a8,a8,a8)},
aHe(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.ax
s=s==null?n:B.b.j(s)
r=o.e
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.azf(),q),q.i("as.E"))
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c0,w.cy,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,n,n,s,!0,r,n,new C.azg(o),n,new C.azh(),n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aHf(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.ch
r=o.f
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.azn(),q),q.i("as.E"))
q=w.cy
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.C(D.HC,q,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.cr,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,D.a1D,n,s,!0,r,n,new C.azo(o),n,n,n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aGG(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.cx
s=s==null?n:B.b.j(s)
r=o.d
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.azz(),q),q.i("as.E"))
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.C(I.dk,w.cy,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,n,n,s,!0,r,n,new C.azA(o),n,new C.azB(),n,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aHm(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=this.ab.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bC(p,B.aa,p,B.bp,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.C(K.hC,r,p,20),p,p,p,p,p,p,new A.a4(B.a2,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.D:B.h
return A.B(p,A.dW(r,q,p,p,s,!0,D.MA,p,new C.azv(this),p,p,p,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,p,p,p,p)}}
C.Ux.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.A4.prototype={
a2(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=x.s
v=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],w)
w=A.a(["SIM (TAC)","N\xc3O (ETC)"],w)
u=A.a([],x.V)
t=$.ag()
return new C.VL(new A.b_(null,x.w),r,q,s,v,w,u,new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),new A.ad(B.p,t),null,null)}}
C.VL.prototype={
ak(){var w=this
w.aH()
w.a0.ac(0,w.gaF_())
w.AC()},
l(){var w=this,v=w.dx,u=v.C$=$.ag()
v.E$=0
v=w.dy
v.C$=u
v.E$=0
v=w.fr
v.C$=u
v.E$=0
v=w.fx
v.C$=u
v.E$=0
v=w.fy
v.C$=u
v.E$=0
v=w.go
v.C$=u
v.E$=0
v=w.id
v.C$=u
v.E$=0
v=w.k1
v.C$=u
v.E$=0
v=w.k2
v.C$=u
v.E$=0
v=w.k3
v.C$=u
v.E$=0
v=w.k4
v.C$=u
v.E$=0
v=w.ok
v.C$=u
v.E$=0
v=w.p1
v.C$=u
v.E$=0
v=w.p2
v.C$=u
v.E$=0
v=w.p3
v.C$=u
v.E$=0
v=w.p4
v.C$=u
v.E$=0
v=w.R8
v.C$=u
v.E$=0
v=w.RG
v.C$=u
v.E$=0
v=w.rx
v.C$=u
v.E$=0
v=w.ry
v.C$=u
v.E$=0
v=w.to
v.C$=u
v.E$=0
v=w.x1
v.C$=u
v.E$=0
v=w.x2
v.C$=u
v.E$=0
v=w.xr
v.C$=u
v.E$=0
v=w.y1
v.C$=u
v.E$=0
v=w.y2
v.C$=u
v.E$=0
v=w.b2
v.C$=u
v.E$=0
v=w.b0
v.C$=u
v.E$=0
v=w.B
v.C$=u
v.E$=0
v=w.Y
v.C$=u
v.E$=0
v=w.a1
v.C$=u
v.E$=0
v=w.ab
v.C$=u
v.E$=0
v=w.a0
v.C$=u
v.E$=0
v=w.aG
v.C$=u
v.E$=0
v=w.aB
v.C$=u
v.E$=0
w.aBy()},
Nv(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aMi(d){return this.Nv(d,!1)},
AC(){var w=0,v=A.n(x.H),u=this
var $async$AC=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.Nu(),$async$AC)
case 2:w=3
return A.c(u.Nt(),$async$AC)
case 3:w=4
return A.c(u.Fh(),$async$AC)
case 4:return A.l(null,v)}})
return A.m($async$AC,v)},
Nu(){var w=0,v=A.n(x.H),u=this,t
var $async$Nu=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(W.v9(u.a.c),$async$Nu)
case 2:u.t(new t.bm2(u,e))
return A.l(null,v)}})
return A.m($async$Nu,v)},
Nt(){var w=0,v=A.n(x.H),u=this,t
var $async$Nt=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.oj(u.a.c),$async$Nt)
case 2:u.t(new t.blX(u,e))
return A.l(null,v)}})
return A.m($async$Nt,v)},
FK(d){return this.aI2(d)},
aI2(d){var w=0,v=A.n(x.H),u=this,t
var $async$FK=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(R.Lr(u.a.c,d),$async$FK)
case 2:u.t(new t.blZ(u,f))
return A.l(null,v)}})
return A.m($async$FK,v)},
YX(){if(!this.db)return
this.k1.sah(0,this.y1.a.a)},
aM8(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q)
v=w.ax.a===B.v
q=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=this.db
return A.B(r,A5.a2C(B.l,B.pC,B.nm,new C.blM(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),D.a1B,s),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,B.a0,r,r,r,r)},
Fh(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Fh=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.aD_(s.e,s.c),$async$Fh)
case 3:r=e
if(r==null){if(t.c==null){w=1
break}t.Nv("Erro ao carregar manifesto",!0)
s=t.c
s.toString
A.ap(s,!1).aC(null)
w=1
break}t.t(new C.bm1(t,r))
t.Xf()
s=t.Q
w=s!=null?4:5
break
case 4:w=6
return A.c(t.FK(B.b.j(s)),$async$Fh)
case 6:case 5:case 1:return A.l(u,v)}})
return A.m($async$Fh,v)},
aMg(){if(this.y==="N\xc3O (ETC)")return this.y2.a.a
return""},
aMh(){if(this.y==="SIM (TAC)")return this.y2.a.a
return""},
M6(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$M6=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eD()){w=1
break}if(r.Q==null||r.as==null){r.Nv("Selecione um cliente v\xe1lido",!0)
w=1
break}if(r.db)r.YX()
o=A.D(x.N,x.X)
n=r.CW
if(n!=null)o.n(0,"contratante",n)
o.n(0,"ciot",r.y)
o.n(0,"cliente_id",r.Q)
o.n(0,"cliente_backup",r.as)
n=r.ch
o.n(0,"filial",n==null?r.fx.a.a:n)
o.n(0,"origem",r.go.a.a)
o.n(0,"cpf_motorista",r.dy.a.a)
o.n(0,"volumes",r.id.a.a)
n=r.y1
o.n(0,"antt_cavalo",n.a.a)
o.n(0,"antt_carreta",r.k1.a.a)
o.n(0,"cpf_cnpj_tag",r.k2.a.a)
o.n(0,"etc_cnpj",r.aMg())
o.n(0,"tac_cpf",r.aMh())
o.n(0,"frete_minimo",r.k3.a.a)
o.n(0,"tomador_servico",r.fy.a.a)
o.n(0,"destino",r.k4.a.a)
o.n(0,"motorista",r.ok.a.a)
m=r.ax
o.n(0,"tipo_veiculo",m==null?"":m)
o.n(0,"placa_cavalo",r.p2.a.a)
o.n(0,"placa_carreta",r.p3.a.a)
o.n(0,"observacao",r.p4.a.a)
o.n(0,"tabela_frete",r.R8.a.a)
o.n(0,"valor",r.RG.a.a)
o.n(0,"porcentagem",r.rx.a.a)
o.n(0,"data_coleta",r.ry.a.a)
o.n(0,"data_entrega",r.to.a.a)
o.n(0,"entrega",r.x1.a.a)
o.n(0,"rota",r.x2.a.a)
o.n(0,"tag",r.xr.a.a)
o.n(0,"antt",n.a.a)
o.n(0,"doc_antt",r.y2.a.a)
o.n(0,"responsavel",r.b2.a.a)
o.n(0,"tributos",r.b0.a.a)
o.n(0,"desconto",r.B.a.a)
o.n(0,"banco",r.Y.a.a)
o.n(0,"agencia",r.a1.a.a)
o.n(0,"conta",r.ab.a.a)
o.n(0,"tipo_pix",r.a0.a.a)
o.n(0,"chave_pix",r.aG.a.a)
o.n(0,"favorecido",r.aB.a.a)
o.n(0,"user_id",r.a.d)
q=o
t=4
o=r.a
w=7
return A.c(C.c9v(o.e,o.c,q),$async$M6)
case 7:if(r.c==null){w=1
break}r.aMi($.fX().a===B.bZ?"Manifesto atualizado com sucesso!":y.i)
o=r.c
o.toString
A.ap(o,!1).aC(null)
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.K(k)
r.Nv(L.a0O(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$M6,v)},
tb(d,e,f,g,h,i,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.w(j)
v=w.ax.a===B.v
u=d===l.k1&&l.db
t=a1||u
if(a2)j=f==null||f.length===0
else j=!1
s=j?A.a([new A1.ct()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")s=A.a([$.pH(),new A.lJ(9,k)],x.V)
if(t)j=v?B.an:B.bK
else j=v?B.D:B.a5
r=A.u(12)
if(t)q=v?B.L:B.Q
else q=v?B.L:B.Q
q=A.aX(q,B.r,1)
if(d===l.aG)p=l.cx
else p=s==null?A.a([],x.V):s
if(t)o=w.cy
else o=v?B.h:k
o=A.S(k,k,o,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
n=w.cy
m=A.C(e,n,k,20)
if(u)n=new A.a4(B.a2,A.ID(A.C(B.zX,n,k,16),"Usando o mesmo ANTT do cavalo"),k)
else n=g?new A.a4(B.a2,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k):new A.a4(B.a2,A.p("opcional",k,k,k,k,k,A.S(k,k,n,k,k,k,k,k,k,k,k,12,B.cr,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k)
n=A.bC(k,B.aa,k,B.bc,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,i,!0,!0,!1,k,m,k,k,k,k,k,k,n,k,k,k,k,k)
m=g?new C.blN():k
return A.B(k,A.cM(!0,!1,d,n,!0,k,!1,k,k,p,k,h,k,a0,k,!1,new C.blO(l,d),k,k,k,k,t,k,o,B.P,B.a8,k,m),B.j,k,k,new A.G(j,k,q,r,k,k,B.m),k,k,B.a0,k,k,k,k)},
aMa(d,e,f,g){return this.tb(d,e,null,!0,B.aM,f,1,g,!0)},
ta(d,e,f){return this.tb(d,e,null,!0,B.aM,f,1,!1,!0)},
YV(d,e,f,g){return this.tb(d,e,f,!0,B.aM,g,1,!1,!0)},
v_(d,e,f,g){return this.tb(d,e,null,f,B.aM,g,1,!1,!0)},
aM9(d,e,f,g){return this.tb(d,e,null,!0,B.aM,f,g,!1,!0)},
aMc(d,e,f,g,h){return this.tb(d,e,null,f,g,h,1,!1,!0)},
YW(d,e,f,g,h){return this.tb(d,e,f,g,B.aM,h,1,!1,!0)},
aMb(d,e,f,g,h){return this.tb(d,e,f,!0,g,h,1,!1,!0)},
aMd(d,e,f,g,h,i){return this.tb(d,e,f,g,B.aM,h,1,!1,i)},
YU(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.v
n=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=A.a7(f).i("a5<1,c3<i>>")
s=A.I(new A.a5(f,new C.blE(),s),s.i("as.E"))
r=A.C(d,w.cy,o,20)
r=A.bC(o,B.aa,o,B.bp,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,e?new A.a4(B.a2,A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o):o,o,o,o,o,o)
q=v?B.D:B.h
p=e?new C.blF():o
return A.B(o,A.dW(r,q,o,o,i,!0,s,o,h,o,p,o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.a0,o,o,o,o)},
Xf(){var w,v=this,u=v.cx
B.c.a7(u)
switch(v.a0.a.a.toUpperCase()){case"CPF":u.push($.pH())
u.push($.a17())
break
case"CNPJ":u.push($.pH())
u.push($.c5l())
break
case"CELULAR":u.push($.pH())
u.push($.bR5())
break
default:u.push(new A.lJ(77,null))}u=v.aG
w=u.a.a
if(w.length!==0){u.be(0,B.V)
u.sah(0,w)}v.t(new C.blv())},
I(c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this,c6=null,c7=A.w(c9),c8=c7.ax.a===B.v
if(c5.cy)return A.cm(c6,c7.fx,B.bg,c6,c6,c6)
w=c8?B.aF:B.h
w=A.cD(c6,w,c6,c6,0,c6,c6,A.bn(c6,c6,c6,A.C(B.dD,c8?B.h:B.l,c6,c6),c6,c6,new C.bm6(c9),c6,c6,c6,c6),D.aOT,c6)
v=A.p("Informa\xe7\xf5es da Empresa",c6,c6,c6,c6,c6,B.aA,c6,c6,c6)
u=c5.YU(X.zI,!1,D.AX,"CONTRATANTE",new C.bm7(c5),c5.CW)
t=c5.aM6()
s=c5.aM7()
r=c5.aMa(c5.fy,B.c0,"TOMADOR DE SERVI\xc7O",!0)
q=A.p("Informa\xe7\xf5es do Transporte",c6,c6,c6,c6,c6,B.aA,c6,c6,c6)
p=c5.ta(c5.go,D.HF,"ORIGEM")
o=c5.ta(c5.k4,Q.cU,"DESTINO")
n=c5.ta(c5.ok,B.b0,"MOTORISTA")
m=x.V
l=c5.YV(c5.dy,F.cN,A.a([$.a17()],m),"CPF MOTORISTA")
k=c5.aMf()
j=c5.ta(c5.p2,H.jO,"PLACA CAVALO")
i=c5.v_(c5.p3,H.jN,!1,"PLACA CARRETA")
h=c5.aM9(c5.p4,A0.ln,"OBSERVA\xc7\xc3O CTE",3)
g=c5.v_(c5.R8,A2.q5,!1,"TABELA DE FRETE")
f=c5.aMc(c5.id,A_.Ab,!1,B.cG,"VOLUMES")
e=c5.YV(c5.RG,Y.ii,A.a([new G.kh()],m),"VALOR ACORDADO")
d=c5.YW(c5.k3,D.HJ,A.a([new G.kh()],m),!1,"FRETE MINIMO")
a0=c5.aMb(c5.rx,D.HP,A.a([new C.QC()],m),B.cG,"PORCENTAGEM DE ADIANTAMENTO")
a1=c5.v_(c5.to,Z.eF,!1,"DATA DA ENTREGA")
a2=c5.v_(c5.x1,I.dk,!1,"TIPO DE ENTREGA")
a3=c5.ta(c5.x2,U.ni,"ROTA")
a4=c5.ta(c5.xr,T.ij,"TAG VALE PED\xc1GIO")
a5=$.pH()
a6=c5.YW(c5.k2,F.cN,A.a([a5,new C.zD()],m),!1,"CPF / CNPJ TAG")
a7=c5.ta(c5.y1,F.cN,"ANTT")
a8=c5.aM8()
a9=c5.v_(c5.k1,F.cN,!1,"ANTT CARRETA")
b0=A.p("Documenta\xe7\xe3o",c6,c6,c6,c6,c6,B.aA,c6,c6,c6)
b1=c5.YU(P.jM,!0,c5.x,"CIOT",new C.bm8(c5),c5.y)
a5=c5.YV(c5.y2,F.cN,A.a([a5,new C.zD()],m),"CPF/CNPJ ANTT")
b2=A.p("Respons\xe1vel e Descontos",c6,c6,c6,c6,c6,B.aA,c6,c6,c6)
b3=c5.ta(c5.b2,B.b0,"RESPONSAVEL")
m=c5.YW(c5.b0,D.HE,A.a([new G.kh()],m),!1,"DESCONTO TRIBUTOS")
b4=c5.YU(D.HQ,!0,c5.w,"DESCONTO",new C.bm9(c5),c5.z)
b5=A.p("Dados Banc\xe1rios (opcional)",c6,c6,c6,c6,c6,B.aA,c6,c6,c6)
b6=c5.v_(c5.Y,M.lm,!1,"BANCO")
b7=c5.v_(c5.a1,A3.q7,!1,"AG\xcaNCIA")
b8=c5.v_(c5.ab,M.q2,!1,"CONTA")
b9=c5.aMe()
c0=c5.aMd(c5.aG,K.hC,c5.cx,!1,"Chave PIX",!1)
c1=c5.ta(c5.aB,B.b0,"FAVORECIDO")
c2=c7.cy
c3=A.R(B.e.R(76.5),c2.k()>>>16&255,c2.k()>>>8&255,c2.k()&255)
c4=x.p
return A.cm(w,c7.fx,A.cX(A.ej(c6,A.a_(A.a([new A.a4(E.bx,v,c6),u,t,s,r,new A.a4(E.bx,q,c6),p,o,n,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a6,a7,a8,a9,new A.a4(E.bx,b0,c6),b1,a5,new A.a4(E.bx,b2,c6),b3,m,b4,new A.a4(E.bx,b5,c6),b6,b7,b8,b9,c0,c1,B.bD,A.M(A.a([A.af(A.B(c6,A.GS(B.bv,new C.bma(c9),A.tE(c6,c6,c6,c6,c6,c6,c6,c6,c6,c2,c6,c6,c6,c6,new A.am(A.u(12),B.o),new A.aR(c3,1,B.r,-1),c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,Ao.cZ,c6,c6,c6,c6),1),A.af(A.B(c6,A.dR(D.aOL,c5.gaEZ(),A.cc(c6,c6,B.l,c6,c6,c6,0,c6,c6,B.h,c6,c6,c6,c6,new A.am(A.u(12),B.o),c6,c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,A9.jy,c6,c6,c6,c6),1)],c4),B.k,B.f,B.i,0,c6),B.ew],c4),B.z,B.f,B.i,0,B.n),c5.d),c6,B.K,B.E,c6,c6,B.ag),c6,c6,c6)},
aM6(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.Q
s=s==null?n:B.b.j(s)
r=o.f
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.blB(),q),q.i("as.E"))
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c0,w.cy,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,n,n,n,!0,r,n,new C.blC(o),n,new C.blD(),s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aM7(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.at
r=o.r
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.blJ(),q),q.i("as.E"))
q=w.cy
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.C(D.HC,q,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.cr,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,D.a1D,n,n,!0,r,n,new C.blK(o),n,n,s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aMf(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=w.ax.a===B.v
m=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=o.ay
s=s==null?n:B.b.j(s)
r=o.e
q=A.a7(r).i("a5<1,c3<i>>")
r=A.I(new A.a5(r,new C.blU(),q),q.i("as.E"))
q=A.bC(n,B.aa,n,B.bp,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.C(I.dk,w.cy,n,20),n,n,n,n,n,n,new A.a4(B.a2,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.D:B.h
return A.B(n,A.dW(q,p,n,n,n,!0,r,n,new C.blV(o),n,new C.blW(),s,x.N),B.j,n,n,new A.G(m,n,t,u,n,n,B.m),n,n,B.a0,n,n,n,n)},
aMe(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=this.a0.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bC(p,B.aa,p,B.bp,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.C(K.hC,r,p,20),p,p,p,p,p,p,new A.a4(B.a2,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.D:B.h
return A.B(p,A.dW(r,q,p,p,p,!0,D.MA,p,new C.blQ(this),p,p,s,x.N),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,p,p,p,p)}}
C.a_w.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.wu.prototype={
a2(){var w,v=null,u=x.t,t=A.a([],u)
u=A.a([],u)
w=A.a(["TODOS"],x.s)
return new C.WK(t,u,w,new A.ad(B.p,$.ag()),v,v,v,v)}}
C.WK.prototype={
ak(){var w=this
w.aH()
w.z.ac(0,w.gaEG())
w.d=w.pK()
w.lD(A.cO(["manifestos","clientes"],x.N),new C.btL(w))},
l(){var w=this.z
w.C$=$.ag()
w.E$=0
this.aBY()},
pK(){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$pK=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.c9m(r.a.c),$async$pK)
case 7:q=b2
f=J.ee(q,new C.btx(r))
e=A.I(f,f.$ti.i("t.E"))
p=e
o=new A.ak(Date.now(),0,!1)
f=p
d=A.a7(f).i("at<1>")
a0=A.I(new A.at(f,new C.bty(o),d),d.i("t.E"))
n=a0
J.nd(n,new C.btz())
f=p,d=f.length,a1=0
case 8:if(!(a1<f.length)){w=10
break}m=f[a1]
a2=J.e(m,"last_update")
a3=a2==null?J.e(m,"updated_at"):a2
l=a3==null?"":a3
t=12
k=A.lx(l).zj()
a2=o
a4=k
a5=a2.a
a6=a4.a
w=B.b.aO(a2.b-a4.b+1000*(a5-a6),36e8)>=48?15:16
break
case 15:w=17
return A.c(C.bSu(r.a.c,J.e(m,"id")),$async$pK)
case 17:case 16:t=4
w=14
break
case 12:t=11
a9=s.pop()
w=14
break
case 11:w=4
break
case 14:case 9:f.length===d||(0,A.O)(f),++a1
w=8
break
case 10:w=18
return A.c(r.OU(),$async$pK)
case 18:j=b2
f=n,d=f.length,a1=0
case 19:if(!(a1<f.length)){w=21
break}i=f[a1]
a2=J.e(j,A.d(J.e(i,"cliente_id")))
w=a2==null?22:23
break
case 22:w=24
return A.c(r.Ga(J.e(i,"cliente_id")),$async$pK)
case 24:a2=b2
case 23:J.aW(i,"empresa_nome",a2)
case 20:f.length===d||(0,A.O)(f),++a1
w=19
break
case 21:f=n
f=new A.a5(f,new C.btA(),A.a7(f).i("a5<1,@>")).dd(0)
a8=A.I(f,A.x(f).c)
h=a8
J.c6i(h)
r.t(new C.btB(r,n,h))
r.M1()
u=n
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
g=A.K(b0)
f=A.au("Erro ao carregar manifestos: "+A.d(g))
throw A.h(f)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$pK,v)},
M1(){this.t(new C.btc(this))},
OU(){var w=0,v=A.n(x.f),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$OU=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(S.oj(r.a.c),$async$OU)
case 7:q=e
n=x.N
p=A.D(n,n)
for(n=J.ba(q);n.v();){o=n.gN(n)
m=A.d(J.e(o,"id"))
l=J.e(o,"nome")
J.aW(p,m,J.U(l==null?"Desconhecido":l))}u=p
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
return A.m($async$OU,v)},
Ga(d){return this.aOU(d)},
aOU(d){var w=0,v=A.n(x.N),u,t=2,s=[],r=this,q,p,o,n
var $async$Ga=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(R.a1z(r.a.c,d),$async$Ga)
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
return A.m($async$Ga,v)},
a_L(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
agD(d){return this.a_L(d,!1)},
ae9(d,e){var w,v,u,t,s,r="contratante",q=new C.btv(),p=new C.btw(q),o=J.Q(d),n=q.$1(o.h(d,"ciot"))
if(n==="SIM (TAC)")w="TAC"
else w=n==="N\xc3O (ETC)"?"ETC":n
v=q.$1(o.h(d,"tipo_pix"))
u=q.$1(o.h(d,"chave_pix"))
t=v.length!==0&&u.length!==0?v+": "+u:u
s=J.b3(q.$1(o.h(d,r)))!==0?q.$1(o.h(d,r)):"CIA CARGAS"
q="\ud83d\ude9b *"+s+":*\n\ud83d\udcc4 *CTE / MANIFESTO*\n"+("*TIPO TRANSPORTADORA:* "+w+"\n")+"\n"+("\ud83d\udce6 *CLIENTE:* "+e+"\n")+("*FILIAL:* "+A.d(q.$1(o.h(d,"filial")))+"\n")+("*TOMADOR DO SERVI\xc7O:* "+A.d(q.$1(o.h(d,"cliente_backup")))+"\n")+("\ud83d\udccd *ORIGEM:* "+A.d(q.$1(o.h(d,"origem")))+"\n")+("\ud83d\udccd *DESTINO:* "+A.d(q.$1(o.h(d,"destino")))+"\n")+"\n"+("\ud83d\udc64 *MOTORISTA:* "+A.d(q.$1(o.h(d,"motorista")))+"\n")+("*CPF MOTORISTA:* "+A.d(q.$1(o.h(d,"cpf_motorista")))+"\n")+("*TIPO DE VEICULO:* "+A.d(q.$1(o.h(d,"tipo_veiculo")))+"\n")+("*PLACA CAVALO:* "+A.d(q.$1(o.h(d,"placa_cavalo")))+"\n")+("*PLACA CARRETA:* "+A.d(q.$1(o.h(d,"placa_carreta")))+"\n")+("*OBSERVA\xc7\xc3O:* "+A.d(q.$1(o.h(d,"observacao")))+"\n")+("*TABELA DE FRETE:* "+A.d(q.$1(o.h(d,"tabela_frete")))+"\n")+("*VOLUMES:* "+A.d(q.$1(o.h(d,"volumes")))+"\n")+("*TAG VALE PEDAGIO:* "+A.d(q.$1(o.h(d,"tag")))+"\n")+("*ANTT CAVALO:* "+A.d(q.$1(o.h(d,"antt_cavalo")))+"\n")+("*ANTT CARRETA:* "+A.d(q.$1(o.h(d,"antt_carreta")))+"\n")+("*CPF / CNPJ TAG:* "+A.d(q.$1(o.h(d,"cpf_cnpj_tag")))+"\n")+("*ROTA:* "+A.d(q.$1(o.h(d,"rota")))+"\n")+("*ETC - CNPJ:* "+A.d(q.$1(o.h(d,"etc_cnpj")))+"\n")+("*TAC - CPF:* "+A.d(q.$1(o.h(d,"tac_cpf")))+"\n")+"\n"+("\ud83d\udcb0 *VALOR ACORDADO:* "+A.d(p.$1(o.h(d,"valor")))+"\n")+("*FRETE MINIMO:* "+A.d(p.$1(o.h(d,"frete_minimo")))+"\n")+("*DESCONTO GR:* "+A.d(q.$1(o.h(d,"desconto")))+"\n")+("*PORCENTAGEM DE ADIANTAMENTO:* "+A.d(new C.btu(q).$1(o.h(d,"porcentagem")))+"\n")+"\n"+("\ud83d\udcc5 *DATA DE ENTREGA:* "+A.d(q.$1(o.h(d,"data_entrega")))+"\n")+("*TIPO DE ENTREGA:* "+A.d(q.$1(o.h(d,"entrega")))+"\n")+("*RESPONSAVEL:* "+A.d(q.$1(o.h(d,"responsavel")))+"\n")+"\n\ud83c\udfe6 *DADOS BANCARIOS:*\n"+("*BANCO:* "+A.d(q.$1(o.h(d,"banco")))+"\n")+("*AGENCIA:* "+A.d(q.$1(o.h(d,"agencia")))+"\n")+("*CONTA CORRENTE:* "+A.d(q.$1(o.h(d,"conta")))+"\n")+("*PIX:* "+t+"\n")+("*TITULAR DA CONTA:* "+A.d(q.$1(o.h(d,"favorecido")))+"\n")
return q.charCodeAt(0)==0?q:q},
aMI(d){var w,v=this.c
v.toString
w=A.du(new C.bts(this,d),null,x.z)
A.ap(v,!1).ei(w).bG(new C.btt(this),x.a)},
GB(d,e){return this.aN2(d,e)},
aN2(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$GB=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:s=A.iG(4,"https://wa.me/?text="+t.ae9(d,e),B.aY,!1)
w=6
return A.c(A6.kH(A.aK(s,0,null)),$async$GB)
case 6:w=g?3:5
break
case 3:w=7
return A.c(Am.jy(A.aK(s,0,null),An.e5),$async$GB)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.a_L("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$GB,v)},
Fz(d,e){return this.aKQ(d,e)},
aKQ(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Fz=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.btp(e),o,null,!0,x.y),$async$Fz)
case 3:if(g!==!0){w=1
break}t=5
w=8
return A.c(C.bSu(r.a.c,d),$async$Fz)
case 8:if(r.c==null){w=1
break}r.agD("Manifesto exclu\xeddo com sucesso")
r.t(new C.btq(r))
t=2
w=7
break
case 5:t=4
n=s.pop()
q=A.K(n)
if(r.c==null){w=1
break}r.a_L("Erro ao excluir manifesto: "+L.a0O(q),!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Fz,v)},
aW1(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(12)
v=w.go
v=A.a([new A.aS(0,B.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aJ,10)],x.E)
u=this.z
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(B.bd,r,p,p)
return A.il(p,A.h7(p,B.aW,!1,p,!0,B.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,B.aa,p,Aa.dC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista ou destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(Aq.d6,r,p,p),p,p,new C.btm(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bq,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.P,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.N,p,p,B.E,p)},
aW0(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.w(n)
n=w.ax.a===B.v?B.an:B.h
v=A.u(16)
u=w.go
u=A.a([new A.aS(0,B.X,A.R(13,u.k()>>>16&255,u.k()>>>8&255,u.k()&255),B.aJ,10)],x.E)
t=p.x
s=p.r
r=A.a7(s).i("a5<1,c3<i>>")
s=A.I(new A.a5(s,new C.btg(),r),r.i("as.E"))
r=A.S(o,o,w.cy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.C(B.c0,B.l,o,20)
return A.B(o,A.dW(A.bC(o,new A.eb(4,A.u(8),B.eR),o,B.ft,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,"Filtrar por cliente",!0,!0,!1,o,q,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,!1,s,o,new C.bth(p),o,o,t,x.N),B.j,o,o,new A.G(n,o,o,v,u,o,B.m),o,o,B.cB,B.a2,o,o,o)},
agC(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=this.x==="TODOS"
v=!o
u=v?Ac.eZ:P.jM
t=w.cy
u=A.C(u,A.R(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),p,80)
s=v?"Nenhum manifesto encontrado":"Nenhum manifesto cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.S,A.p(s,p,p,p,p,p,q==null?p:q.aN(t),p,p,p),B.a3],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando seu primeiro manifesto",p,p,p,p,p,o==null?p:o.aN(A.R(B.e.R(178.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)),p,p,p))}if(v)u.push(A.fE(B.dE,Ad.hT,new C.bte(this),p))
return A.bw(A.a_(u,B.k,B.az,B.i,0,B.n),p,p)},
aGb(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="motorista",i="ciot",h="SIM (TAC)",g=l.c
g.toString
w=A.w(g)
g=A.u(16)
v=A.a([B.l,A.R(B.e.R(178.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)],x.O)
u=A.u(12)
t=J.Q(d)
s=t.h(d,j)
s=s==null?k:J.eC(s)
v=A.B(k,A.bw(A.p(s===!0?J.ne(J.e(t.h(d,j),0)):"?",k,k,k,k,k,Af.on,k,k,k),k,k),B.j,k,k,new A.G(k,k,k,u,k,new A.i8(B.dh,B.eQ,B.ch,v,k,k),B.m),k,50,k,k,k,k,50)
u=t.h(d,j)
if(u==null)u="Sem nome"
s=w.ok
r=s.w
u=A.p(u,k,k,k,k,k,r==null?k:r.mK(B.al),k,k,k)
r=w.cy
q=A.C(B.c0,r,k,14)
s=s.Q
p=s==null
o=x.p
q=A.M(A.a([q,B.aO,A.af(A.p(e,k,1,B.au,k,k,p?k:s.aN(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)
n=A.C(Q.cU,r,k,14)
m=t.h(d,"destino")
if(m==null)m="N/A"
v=A.a([v,B.bH,A.af(A.a_(A.a([u,B.bs,q,A.M(A.a([n,B.aO,A.af(A.p(m,k,1,B.au,k,k,p?k:s.aN(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)],o),B.z,B.f,B.i,0,B.n),1)],o)
if(t.h(d,i)!=null){u=J.f(t.h(d,i),h)?A.R(B.e.R(25.5),B.H.k()>>>16&255,B.H.k()>>>8&255,B.H.k()&255):A.R(B.e.R(25.5),B.a6.k()>>>16&255,B.a6.k()>>>8&255,B.a6.k()&255)
s=A.u(12)
r=J.f(t.h(d,i),h)?"TAC":"ETC"
v.push(A.B(k,A.p(r,k,k,k,k,k,A.S(k,k,J.f(t.h(d,i),h)?B.H:B.a6,k,k,k,k,k,k,k,k,11,k,k,B.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.j,k,k,new A.G(u,k,k,s,k,k,B.m),k,k,k,B.cd,k,k,k))}return A.B(k,A.cJ(!1,B.N,!0,g,A.B(k,A.a_(A.a([A.M(v,B.k,B.f,B.i,0,k),B.S,A.M(A.a([l.OC(B.ck,Ar.f_,"Editar",new C.bti(l,d)),l.OC(B.l,A7.jL,"Copiar",new C.btj(l,d,e)),l.OC(B.H,A8.jQ,"WhatsApp",new C.btk(l,d,e)),l.OC(B.t,Ag.ej,"Excluir",new C.btl(l,d))],o),B.k,B.iX,B.i,0,k)],o),B.z,B.f,B.i,0,B.n),B.j,k,k,k,k,k,k,B.E,k,k,k),B.j,w.at,2,k,k,k,k,k,B.aN),B.j,k,k,k,k,k,B.a0,k,k,k,k)},
OC(d,e,f,g){var w,v,u,t=null,s=this.c
s.toString
w=A.w(s).ax.a===B.v
s=w?B.D:B.h
v=A.u(8)
u=A.aX(w?B.L:B.Q,B.r,1)
return A.af(A.B(t,A.cJ(!1,B.N,!0,t,A.cS(!1,A.u(8),!0,new A.a4(Ab.pF,A.a_(A.a([A.C(e,d,t,16),B.cW,A.p(f,t,1,B.au,t,t,A.S(t,t,d,t,t,t,t,t,t,t,t,10,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],x.p),B.k,B.f,B.U,0,B.n),t),t,!0,t,t,t,t,t,t,t,t,t,t,t,g,t,t,t,t,t,t,t),B.j,B.J,0,t,t,t,t,t,B.aN),B.j,t,t,new A.G(s,t,u,v,t,t,B.m),t,t,Ah.pD,t,t,t,t),1)},
I(d){var w=this,v=null,u=A.w(d),t=u.ax.a===B.v,s=t?B.aF:B.h,r=w.y?B.cM:B.bd
s=A.cD(A.a([A.bn(v,v,v,A.C(r,t?B.h:B.l,v,v),v,v,new C.btI(w),v,v,v,v)],x.p),s,v,v,0,v,v,v,D.aMc,v)
r=w.d
r===$&&A.b()
return A.cm(s,u.fx,A.kS(new C.btJ(w,u),r,x.D),v,v,Ai.oB(B.l,Aj.e4,D.aME,new C.btK(w,d)))}}
C.a_T.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.a_U.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aBX()}}
C.QC.prototype={
ly(d,e){var w,v=B.d.aL(A.bm(e.a,"%",""))
if(v.length===0)return e.I0("")
w=B.d.jM(v,A.aG("^0+",!0,!1),"")+"%"
return new A.cj(w,A.j7(B.F,w.length),B.aQ)}}
C.a9k.prototype={
ly(d,e){return e.a3_(e.b,e.a.toLowerCase())}}
C.zD.prototype={
ly(d,e){var w=A.aG("\\D",!0,!1),v=A.bm(e.a,w,""),u=v.length>11?"##.###.###/####-##":"###.###.###-##",t=A.jm(A.A(["#",A.aG("\\d",!0,!1)],x.N,x.g),v,u).r
return new A.cj(t,A.j7(B.F,t.length),B.aQ)}}
var z=a.updateTypes(["~()","ah<~>()","A4(P)","za(P)"])
C.aD0.prototype={
$0(){return C.aCw(this.a)},
$S:17}
C.aD1.prototype={
$0(){return Av.rk("/manifesto/s",this.a)},
$S:17}
C.aCJ.prototype={
$0(){return C.aCm(this.a,this.b)},
$S:44}
C.aDg.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aCF(t.a,t.b,t.c),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:44}
C.aCO.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aCp(t.a,t.b),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:44}
C.azH.prototype={
$0(){this.a.d=A.by(this.b,!0,x.P)},
$S:0}
C.azF.prototype={
$0(){this.a.e=A.by(this.b,!0,x.P)},
$S:0}
C.azG.prototype={
$0(){var w=this.a
w.f=A.by(this.b,!0,x.P)
w.ch=null
w.fr.be(0,B.V)},
$S:0}
C.az9.prototype={
$0(){this.b.r=this.a.a},
$S:0}
C.azq.prototype={
$1(d){var w=this.a
w.t(new C.azp(w,d))},
$S:39}
C.azp.prototype={
$0(){var w=this.a,v=this.b===!0
w.cy=v
if(v)w.id.sah(0,w.xr.a.a)},
$S:0}
C.azE.prototype={
$0(){var w,v,u=this.b,t=this.a,s=J.Q(u),r=s.h(u,"nome")
if(r==null)r=""
t.k4.sah(0,r)
r=s.h(u,"placa_cavalo")
if(r==null)r=""
t.p1.sah(0,r)
r=s.h(u,"placa_reboque")
if(r==null)r=""
t.p2.sah(0,r)
r=s.h(u,"antt")
if(r==null)r=""
t.xr.sah(0,r)
r=s.h(u,"doc_cavalo")
if(r==null)r=""
t.y1.sah(0,r)
w=s.h(u,"tag")
if(w==null)w=""
s=s.h(u,"eixos")
v=s==null?null:J.U(s)
if(v==null)v=""
s=J.eC(w)&&v.length!==0?A.d(w)+" | "+v+" EIXOS":w
t.x2.sah(0,s)
Ak.bVm(t.Y,t.B,t.a0,t.a1,t.aG,u,t.ab)
L.bVn(u,new C.azD(t),t.ok,t.d)
t.b1U()},
$S:0}
C.azD.prototype={
$1(d){var w=this.a
w.cx=d
w.CW=J.e(B.c.fu(w.d,new C.azC(d)),"nome")},
$S:51}
C.azC.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.azt.prototype={
$1(d){var w=this.a
if(this.b===w.xr&&w.cy)w.id.sah(0,d)},
$S:8}
C.azs.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.azi.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.azj.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.azr.prototype={
$0(){var w=this.a
return w.Ms(w.dx.a.a)},
$S:0}
C.azL.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.azM.prototype={
$1(d){var w=this.a
return w.t(new C.azK(w,d))},
$S:11}
C.azK.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.azN.prototype={
$1(d){var w=this.a
w.t(new C.azJ(w,d))},
$S:130}
C.azJ.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.db.sah(0,v)},
$S:0}
C.azO.prototype={
$1(d){var w=this.a
w.t(new C.azI(w,d))},
$S:130}
C.azI.prototype={
$0(){var w=this.a,v=w.as=this.b
if(v==null)v=""
w.b0.sah(0,v)},
$S:0}
C.azf.prototype={
$1(d){var w=null,v=J.Q(d),u=J.U(v.h(d,"id"))
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.azg.prototype={
$1(d){var w=this.a
w.t(new C.aze(w,d))
if(d!=null)w.ML(d)},
$S:11}
C.aze.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.ax=A.bu(u,null)
w=v.ay
if(w==null)w=""
v.dy.sah(0,w)
w=J.e(B.c.iw(v.e,new C.aza(u),new C.azb()),"nome")
if(w==null)w=""
v.fx.sah(0,w)
v.ay=J.e(B.c.iw(v.e,new C.azc(u),new C.azd()),"nome")},
$S:0}
C.aza.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.azb.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.azc.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.azd.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.azh.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.azn.prototype={
$1(d){var w=null,v=J.Q(d),u=v.h(d,"cidade")
return A.d0(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.azo.prototype={
$1(d){var w=this.a
w.t(new C.azk(w,d,B.c.iw(w.f,new C.azl(d),new C.azm())))},
$S:11}
C.azl.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a)},
$S:2}
C.azm.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.azk.prototype={
$0(){var w=this.a,v=w.ch=this.b
if(v==null)v=""
w.fr.sah(0,v)
w.at=J.e(this.c,"estado")},
$S:0}
C.azz.prototype={
$1(d){var w=null,v=J.Q(d),u=J.U(v.h(d,"id"))
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.azA.prototype={
$1(d){var w=this.a
w.t(new C.azy(w,d))},
$S:11}
C.azy.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.cx=A.bu(v,null)
v=w.CW=J.e(B.c.iw(w.d,new C.azw(v),new C.azx()),"nome")
if(v==null)v=""
w.ok.sah(0,v)},
$S:0}
C.azw.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.azx.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.azB.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.azv.prototype={
$1(d){var w=this.a
w.t(new C.azu(w,d))},
$S:11}
C.azu.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.ab.sah(0,v)
w.ab4()},
$S:0}
C.bm2.prototype={
$0(){this.a.e=A.by(this.b,!0,x.P)},
$S:0}
C.blX.prototype={
$0(){this.a.f=A.by(this.b,!0,x.P)},
$S:0}
C.blZ.prototype={
$0(){var w,v=this.a,u=A.by(this.b,!0,x.P)
v.r=u
w=v.fx
if(!B.c.h7(u,new C.blY(v))){v.at=null
w.be(0,B.V)}else{v=v.at
w.sah(0,v==null?"":v)}},
$S:0}
C.blY.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a.at)},
$S:2}
C.blM.prototype={
$1(d){var w=this.a
w.t(new C.blL(w,d))},
$S:39}
C.blL.prototype={
$0(){var w=this.a,v=this.b===!0
w.db=v
if(v)w.YX()},
$S:0}
C.bm1.prototype={
$0(){var w,v,u,t,s,r,q="cliente_backup",p=this.b,o=J.Q(p),n=o.h(p,"contratante"),m=n==null?null:J.U(n)
n=this.a
n.CW=B.c.p(D.AX,m)?m:null
n.y=o.h(p,"ciot")
n.Q=o.h(p,"cliente_id")
n.as=o.h(p,q)
w=n.at=o.h(p,"filial")
if(w==null)w=""
n.fx.sah(0,w)
n.ax=o.h(p,"tipo_veiculo")
n.ay=J.e(B.c.iw(n.e,new C.bm_(p),new C.bm0()),"id")
w=o.h(p,q)
if(w==null)w=""
n.fy.sah(0,w)
w=o.h(p,"origem")
if(w==null)w=""
n.go.sah(0,w)
w=o.h(p,"cpf_motorista")
if(w==null)w=""
n.dy.sah(0,w)
w=o.h(p,"volumes")
if(w==null)w=""
n.id.sah(0,w)
w=n.k1
v=o.h(p,"antt_carreta")
w.sah(0,v==null?"":v)
v=o.h(p,"cpf_cnpj_tag")
if(v==null)v=""
n.k2.sah(0,v)
v=o.h(p,"frete_minimo")
if(v==null)v=""
n.k3.sah(0,v)
v=o.h(p,"destino")
if(v==null)v=""
n.k4.sah(0,v)
v=o.h(p,"motorista")
if(v==null)v=""
n.ok.sah(0,v)
v=o.h(p,"placa_cavalo")
if(v==null)v=""
n.p2.sah(0,v)
v=o.h(p,"placa_carreta")
if(v==null)v=""
n.p3.sah(0,v)
v=o.h(p,"observacao")
if(v==null)v=""
n.p4.sah(0,v)
v=o.h(p,"tabela_frete")
if(v==null)v=""
n.R8.sah(0,v)
v=o.h(p,"valor")
if(v==null)v=""
n.RG.sah(0,v)
v=o.h(p,"porcentagem")
if(v==null)v=""
n.rx.sah(0,v)
v=o.h(p,"data_coleta")
if(v==null)v=""
n.ry.sah(0,v)
v=o.h(p,"data_entrega")
if(v==null)v=""
n.to.sah(0,v)
v=o.h(p,"entrega")
if(v==null)v=""
n.x1.sah(0,v)
v=o.h(p,"rota")
if(v==null)v=""
n.x2.sah(0,v)
v=o.h(p,"tag")
if(v==null)v=""
n.xr.sah(0,v)
v=n.y1
u=o.h(p,"antt_cavalo")
if(u==null)u=o.h(p,"antt")
v.sah(0,u==null?"":u)
u=n.y2
t=o.h(p,"doc_antt")
u.sah(0,t==null?"":t)
t=o.h(p,"responsavel")
if(t==null)t=""
n.b2.sah(0,t)
t=o.h(p,"tributos")
if(t==null)t=""
n.b0.sah(0,t)
t=n.z=o.h(p,"desconto")
if(t==null)t=""
n.B.sah(0,t)
t=o.h(p,"banco")
if(t==null)t=""
n.Y.sah(0,t)
t=o.h(p,"agencia")
if(t==null)t=""
n.a1.sah(0,t)
t=o.h(p,"conta")
if(t==null)t=""
n.ab.sah(0,t)
t=o.h(p,"tipo_pix")
if(t==null)t=""
n.a0.sah(0,t)
t=o.h(p,"chave_pix")
if(t==null)t=""
n.aG.sah(0,t)
t=o.h(p,"favorecido")
if(t==null)t=""
n.aB.sah(0,t)
s=B.d.aL(v.a.a)
r=B.d.aL(w.a.a)
if(s.length!==0&&r.length!==0&&s===r)n.db=!0
if(B.d.aL(u.a.a).length===0){w=n.y
if(w==="SIM (TAC)"){p=o.h(p,"tac_cpf")
u.sah(0,p==null?"":p)}else if(w==="N\xc3O (ETC)"){p=o.h(p,"etc_cnpj")
u.sah(0,p==null?"":p)}}n.cy=!1},
$S:0}
C.bm_.prototype={
$1(d){return J.f(J.e(d,"nome"),J.e(this.a,"tipo_veiculo"))},
$S:2}
C.bm0.prototype={
$0(){return A.A(["id",null],x.N,x.z)},
$S:18}
C.blO.prototype={
$1(d){var w=this.a
if(this.b===w.y1&&w.db)w.YX()},
$S:8}
C.blN.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.blE.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.blF.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.blv.prototype={
$0(){},
$S:0}
C.bm6.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bm7.prototype={
$1(d){var w=this.a
return w.t(new C.bm5(w,d))},
$S:11}
C.bm5.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.bm8.prototype={
$1(d){var w=this.a
w.t(new C.bm4(w,d))},
$S:130}
C.bm4.prototype={
$0(){var w=this.a,v=w.y=this.b
if(v==null)v=""
w.dx.sah(0,v)},
$S:0}
C.bm9.prototype={
$1(d){var w=this.a
w.t(new C.bm3(w,d))},
$S:130}
C.bm3.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.B.sah(0,v)},
$S:0}
C.bma.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.blB.prototype={
$1(d){var w=null,v=J.Q(d),u=J.U(v.h(d,"id"))
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.blC.prototype={
$1(d){var w=this.a
w.t(new C.blA(w,d))
if(d!=null)w.FK(d)},
$S:11}
C.blA.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.Q=A.bu(u,null)
w=v.as
if(w==null)w=""
v.fr.sah(0,w)
w=J.e(B.c.iw(v.f,new C.blw(u),new C.blx()),"nome")
if(w==null)w=""
v.fy.sah(0,w)
v.as=J.e(B.c.iw(v.f,new C.bly(u),new C.blz()),"nome")},
$S:0}
C.blw.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.blx.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.bly.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.blz.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.blD.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.blJ.prototype={
$1(d){var w=null,v=J.Q(d),u=v.h(d,"cidade")
return A.d0(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.blK.prototype={
$1(d){var w=this.a
w.t(new C.blG(w,d,B.c.iw(w.r,new C.blH(d),new C.blI())))},
$S:11}
C.blH.prototype={
$1(d){return J.f(J.e(d,"cidade"),this.a)},
$S:2}
C.blI.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.blG.prototype={
$0(){var w=this.a,v=w.at=this.b
if(v==null)v=""
w.fx.sah(0,v)
v=J.e(this.c,"estado")
w.ch=v==null?"":v},
$S:0}
C.blU.prototype={
$1(d){var w=null,v=J.Q(d),u=J.U(v.h(d,"id"))
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:61}
C.blV.prototype={
$1(d){var w=this.a
w.t(new C.blT(w,d))},
$S:11}
C.blT.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.ay=A.bu(v,null)
v=w.ax=J.e(B.c.iw(w.e,new C.blR(v),new C.blS()),"nome")
if(v==null)v=""
w.p1.sah(0,v)},
$S:0}
C.blR.prototype={
$1(d){return J.U(J.e(d,"id"))===this.a},
$S:2}
C.blS.prototype={
$0(){return A.A(["nome",""],x.N,x.z)},
$S:18}
C.blW.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.blQ.prototype={
$1(d){var w=this.a
w.t(new C.blP(w,d))},
$S:11}
C.blP.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.a0.sah(0,v)
w.Xf()},
$S:0}
C.btL.prototype={
$0(){var w=0,v=A.n(x.H),u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.a.pK(),$async$$0)
case 2:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:7}
C.btx.prototype={
$1(d){return J.U(J.e(d,"user_id"))===this.a.a.d},
$S:2}
C.bty.prototype={
$1(d){var w,v,u,t=J.Q(d),s=t.h(d,"last_update"),r=s==null?t.h(d,"updated_at"):s,q=r==null?"":r
try{w=A.lx(q).zj()
v=this.a.bF(w)
t=B.b.aO(v.a,36e8)
return t<48}catch(u){return!0}},
$S:2}
C.btz.prototype={
$2(d,e){var w,v,u,t,s="last_update",r="updated_at",q=J.Q(d),p=q.h(d,s)
q=p==null?q.h(d,r):p
u=A.ly(q==null?"":q)
w=u==null?A.cb(2000,1,1,0,0,0,0):u
q=J.Q(e)
p=q.h(e,s)
q=p==null?q.h(e,r):p
t=A.ly(q==null?"":q)
v=t==null?A.cb(2000,1,1,0,0,0,0):t
return J.iM(v,w)},
$S:20}
C.btA.prototype={
$1(d){var w=J.e(d,"empresa_nome")
return w==null?"":w},
$S:128}
C.btB.prototype={
$0(){var w,v,u,t,s,r,q=this.a
q.e=this.b
w=A.a(["TODOS"],x.s)
for(t=this.c,s=t.length,r=0;r<t.length;t.length===s||(0,A.O)(t),++r){v=t[r]
u=v
J.dh(w,u)}q.r=w},
$S:0}
C.btc.prototype={
$0(){var w=this.a,v=w.e,u=A.a7(v).i("at<1>")
v=A.I(new A.at(v,new C.btb(w),u),u.i("t.E"))
w.f=v},
$S:0}
C.btb.prototype={
$1(d){var w,v,u,t,s=J.Q(d),r=s.h(d,"motorista")
r=J.U(r==null?"":r)
w=s.h(d,"destino")
w=J.U(w==null?"":w)
s=s.h(d,"empresa_nome")
v=J.U(s==null?"":s)
u=B.d.p(r.toLowerCase(),"".toLowerCase())||B.d.p(w.toLowerCase(),"".toLowerCase())
s=this.a.x
t=s==="TODOS"||v===s
return u&&t},
$S:2}
C.btv.prototype={
$1(d){return B.d.aL(J.U(d==null?"":d))},
$S:63}
C.btw.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"R$"
if(B.d.cB(w,"R$"))return w
return"R$ "+w},
$S:63}
C.btu.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"%"
if(B.d.hZ(w,"%"))return w
return w+"%"},
$S:63}
C.bts.prototype={
$1(d){var w=J.e(this.b,"id"),v=this.a.a
return new C.A4(v.c,v.d,w,null)},
$S:z+2}
C.btt.prototype={
$1(d){var w=this.a
w.t(new C.btr(w))},
$S:21}
C.btr.prototype={
$0(){var w=this.a
w.d=w.pK()},
$S:0}
C.btp.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.M(A.a([A.C(At.d7,B.t,w,w),B.Z,A4.dt],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o manifesto "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dF(A.a([A.cF(B.bv,new C.btn(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dR(A4.cI,new C.bto(d),A.cc(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:12}
C.btn.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.bto.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.btq.prototype={
$0(){var w=this.a
w.d=w.pK()},
$S:0}
C.btm.prototype={
$0(){this.a.z.be(0,B.V)},
$S:0}
C.btg.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.bth.prototype={
$1(d){var w=this.a
w.t(new C.btf(w,d))},
$S:11}
C.btf.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.x=v
w.M1()},
$S:0}
C.bte.prototype={
$0(){var w=this.a
w.t(new C.btd(w))},
$S:0}
C.btd.prototype={
$0(){var w=this.a
w.z.be(0,B.V)
w.x="TODOS"
w.M1()},
$S:0}
C.bti.prototype={
$0(){return this.a.aMI(this.b)},
$S:0}
C.btj.prototype={
$0(){var w=this.a
A.kf(new A.jh(w.ae9(this.b,this.c)))
w.agD("Manifesto copiado para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.btk.prototype={
$0(){return this.a.GB(this.b,this.c)},
$S:0}
C.btl.prototype={
$0(){var w=this.b,v=J.Q(w),u=v.h(w,"id")
w=v.h(w,"motorista")
if(w==null)w="Sem nome"
return this.a.Fz(u,w)},
$S:0}
C.btI.prototype={
$0(){var w=this.a
w.t(new C.btH(w))},
$S:0}
C.btH.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.z.be(0,B.V)},
$S:0}
C.btJ.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e.a===B.eS)return B.bg
else if(e.c!=null){w=this.b
v=w.cy
return A.bw(A.a_(A.a([A.C(B.ax,A.R(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255),q,60),B.S,A.p("Erro ao carregar manifestos",q,q,q,q,q,w.ok.w,q,q,q)],x.p),B.k,B.az,B.i,0,B.n),q,q)}w=this.a
if(w.e.length===0)return w.agC()
v=x.p
u=A.a([],v)
if(w.y)u.push(w.aW1())
if(!w.y)u.push(w.aW0())
u.push(B.a3)
t=w.f.length
s=this.b
r=s.ok.Q
s=r==null?q:r.aN(s.cy)
u.push(new A.a4(B.cB,A.M(A.a([A.p(""+t+" manifesto(s) encontrado(s)",q,q,q,q,q,s,q,q,q)],v),B.k,B.f,B.i,0,q),q))
u.push(B.a3)
v=w.f.length
u.push(A.af(v===0?w.agC():Al.jU(new C.btG(w),v,B.E,!1),1))
return A.a_(u,B.k,B.f,B.i,0,B.n)},
$S:106}
C.btG.prototype={
$2(d,e){var w=this.a,v=w.f[e]
return A.kS(new C.btD(w,v,e),w.Ga(J.e(v,"cliente_id")),x.N)},
$S:874}
C.btD.prototype={
$2(d,e){var w=e.b
if(w==null)w="Carregando..."
return this.a.aGb(this.b,w,this.c)},
$S:875}
C.btK.prototype={
$0(){var w=this.a,v=A.du(new C.btE(w),null,x.z)
A.ap(this.b,!1).ei(v).bG(new C.btF(w),x.a)},
$S:0}
C.btE.prototype={
$1(d){var w=this.a.a
return new C.za(w.c,w.d,w.e,null)},
$S:z+3}
C.btF.prototype={
$1(d){var w=this.a
w.t(new C.btC(w))},
$S:21}
C.btC.prototype={
$0(){var w=this.a
w.d=w.pK()},
$S:0};(function aliases(){var w=C.Ux.prototype
w.azK=w.l
w=C.a_w.prototype
w.aBy=w.l
w=C.a_T.prototype
w.aBX=w.l
w=C.a_U.prototype
w.aBY=w.l})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.LT.prototype,"gaHd","ab4",0)
w(v,"gb0z","PA",1)
w(v=C.VL.prototype,"gaEZ","M6",1)
w(v,"gaF_","Xf",0)
w(C.WK.prototype,"gaEG","M1",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d_,[C.aD0,C.aD1,C.aCJ,C.aDg,C.aCO,C.azH,C.azF,C.azG,C.az9,C.azp,C.azE,C.azr,C.azL,C.azK,C.azJ,C.azI,C.aze,C.azb,C.azd,C.azm,C.azk,C.azy,C.azx,C.azu,C.bm2,C.blX,C.blZ,C.blL,C.bm1,C.bm0,C.blv,C.bm6,C.bm5,C.bm4,C.bm3,C.bma,C.blA,C.blx,C.blz,C.blI,C.blG,C.blT,C.blS,C.blP,C.btL,C.btB,C.btc,C.btr,C.btn,C.bto,C.btq,C.btm,C.btf,C.bte,C.btd,C.bti,C.btj,C.btk,C.btl,C.btI,C.btH,C.btK,C.btC])
v(A.W,[C.za,C.A4,C.wu])
v(A.a9,[C.Ux,C.a_w,C.a_T])
u(C.LT,C.Ux)
v(A.d9,[C.azq,C.azD,C.azC,C.azt,C.azs,C.azi,C.azj,C.azM,C.azN,C.azO,C.azf,C.azg,C.aza,C.azc,C.azh,C.azn,C.azo,C.azl,C.azz,C.azA,C.azw,C.azB,C.azv,C.blY,C.blM,C.bm_,C.blO,C.blN,C.blE,C.blF,C.bm7,C.bm8,C.bm9,C.blB,C.blC,C.blw,C.bly,C.blD,C.blJ,C.blK,C.blH,C.blU,C.blV,C.blR,C.blW,C.blQ,C.btx,C.bty,C.btA,C.btb,C.btv,C.btw,C.btu,C.bts,C.btt,C.btp,C.btg,C.bth,C.btE,C.btF])
u(C.VL,C.a_w)
u(C.a_U,C.a_T)
u(C.WK,C.a_U)
v(A.f3,[C.btz,C.btJ,C.btG,C.btD])
v(A.d7,[C.QC,C.a9k,C.zD])
w(C.Ux,A.co)
w(C.a_w,A.co)
w(C.a_T,A.co)
w(C.a_U,Ae.iX)})()
A.dC(b.typeUniverse,JSON.parse('{"za":{"W":[],"o":[]},"LT":{"a9":["za"]},"A4":{"W":[],"o":[]},"VL":{"a9":["A4"]},"wu":{"W":[],"o":[]},"WK":{"a9":["wu"]},"QC":{"d7":[]},"a9k":{"d7":[]},"zD":{"d7":[]}}'))
var y={i:"Salvo neste aparelho (modo offline). Ser\xe1 enviado automaticamente quando a conex\xe3o voltar.",m:"Usar o mesmo ANTT informado no cavalo para a carreta",j:"https://api-omnilog.omnyatech.com.br/api/manifesto/"}
var x=(function rtii(){var w=A.Y
return{r:w("c3<i>"),E:w("v<aS>"),O:w("v<N>"),t:w("v<X<i,@>>"),s:w("v<i>"),V:w("v<d7>"),p:w("v<o>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),f:w("X<i,i>"),P:w("X<i,@>"),a:w("bH"),g:w("tZ"),N:w("i"),q:w("f0"),y:w("L"),z:w("@"),h:w("X<i,@>?"),X:w("H?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.HC=new A.ac(61840,"MaterialIcons",!1)
D.HE=new A.ac(61919,"MaterialIcons",!1)
D.HF=new A.ac(61950,"MaterialIcons",!1)
D.HJ=new A.ac(62156,"MaterialIcons",!1)
D.HP=new A.ac(984639,"MaterialIcons",!1)
D.HQ=new A.ac(984739,"MaterialIcons",!1)
D.aLX=new A.aa("CPF",null,null,null,null,null,null,null,null,null,null)
D.aaa=new A.c3("CPF",!0,D.aLX,B.cz,null,x.r)
D.aMo=new A.aa("CNPJ",null,null,null,null,null,null,null,null,null,null)
D.aad=new A.c3("CNPJ",!0,D.aMo,B.cz,null,x.r)
D.aNt=new A.aa("CELULAR",null,null,null,null,null,null,null,null,null,null)
D.aae=new A.c3("CELULAR",!0,D.aNt,B.cz,null,x.r)
D.aLS=new A.aa("E-MAIL",null,null,null,null,null,null,null,null,null,null)
D.aab=new A.c3("E-MAIL",!0,D.aLS,B.cz,null,x.r)
D.aNn=new A.aa("CHAVE ALEAT\xd3RIA",null,null,null,null,null,null,null,null,null,null)
D.aaf=new A.c3("CHAVE ALEAT\xd3RIA",!0,D.aNn,B.cz,null,x.r)
D.MA=w([D.aaa,D.aad,D.aae,D.aab,D.aaf],A.Y("v<c3<i>>"))
D.AX=w(["LTM","CIA CARGAS","TMRC"],x.s)
D.aLl=new A.aa("Novo Manifesto",null,B.b7,null,null,null,null,null,null,null,null)
D.aMc=new A.aa("CTE / Manifesto",null,B.b7,null,null,null,null,null,null,null,null)
D.a1B=new A.aa("Mesmo do cavalo",null,B.x0,null,null,null,null,null,null,null,null)
D.aME=new A.aa("Novo manifesto",null,null,null,null,null,null,null,null,null,null)
D.a1D=new A.aa("Selecione uma filial (opcional)",null,null,null,null,null,null,null,null,null,null)
D.aNo=new A.aa("CADASTRAR MANIFESTO",null,V.hS,null,null,null,null,null,null,null,null)
D.aOL=new A.aa("ATUALIZAR",null,V.hS,null,null,null,null,null,null,null,null)
D.aOT=new A.aa("Editar Manifesto",null,B.b7,null,null,null,null,null,null,null,null)
D.aP2=new A.aa("Buscar Motorista por CPF",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cBW","c5n",()=>A.jm(null,null,"###.###.###-##"))
w($,"cBT","c5m",()=>A.jm(null,null,"##.###.###/####-##"))
w($,"cBQ","bR5",()=>A.jm(null,null,"(##) #####-####"))
w($,"cBS","c5l",()=>A.jm(A.A(["#",A.aG("[0-9]",!0,!1)],x.N,x.g),null,"##.###.###/####-##"))})()};
(a=>{a["TYktpNA4v64oUmoj4l/zKd7cBY8="]=a.current})($__dart_deferred_initializers__);