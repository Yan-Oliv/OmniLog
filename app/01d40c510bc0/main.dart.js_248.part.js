((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,A8,H,A9,I,Aa,T,K,U,V,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,Ak,E,L,W,Al,Am,An,P,Q,X,M,Y,Z,R,A_,C={
cjc(d){return A.kG("manifestos",new C.aG2(d),null,new C.aG3(d),!0)},
aFv(d){return C.ciI(d)},
ciI(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aFv=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aH("https://api-omnilog.omnyatech.com.br/api/manifesto/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dv(f,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aFv)
case 7:q=a2
p=new A.aj(Date.now(),0,!1)
p.bk(r)
j=q
o=H.jz(A.b3(A.b2(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&H.Fl(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bA(n,!0,x.P)
u=j
w=1
break}catch(a0){m=A.M(a0)
j=A.at("Erro ao converter dados de manifestos: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar manifestos: "+A.b3(A.b2(j.e)).al(0,j.w)}l=g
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
return A.m($async$aFv,v)},
aG1(d,e){return C.cjb(d,e)},
cjb(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aG1=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.j+d,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aG1)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bk(r)
m=q.b
if(m>=200&&m<300){m=q
o=H.jz(A.b3(A.b2(m.e)).al(0,m.w))
if(x.P.b(o))if(J.dG(o,"success")&&J.h(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
u=m
w=1
break}else if(J.dG(o,"id")){u=o
w=1
break}A.d(o)
u=o
w=1
break}else{q.toString
m=q
A.b3(A.b2(m.e)).al(0,m.w)
u=null
w=1
break}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.M(j)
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
return A.m($async$aG1,v)},
ciW(d,e){return P.fZ(d,null,"manifestos",new C.aFL(d,e),"criar")},
aFl(d,e){return C.ciz(d,e)},
ciz(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFl=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.j,0,null)
k=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f5(l,B.O.hC(d),n),$async$aFl)
case 7:k=g
q=new A.aj(Date.now(),0,!1)
q.bk(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar manifesto: "+k.go_(0))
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
o=H.jz(A.b3(A.b2(n.e)).al(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFl,v)},
cjl(d,e,f){return P.fZ(f,d,"manifestos",new C.aGj(d,e,f),"editar")},
aFE(d,e,f){return C.ciQ(d,e,f)},
ciQ(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFE=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aH(y.j+d,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
o=A.D(["Content-Type","application/json","Authorization","Bearer "+e],o,o)
w=6
return A.c(A.nC(m,B.O.fT(f,null),o),$async$aFE)
case 6:r=h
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
o=A.at("Erro na atualiza\xe7\xe3o do manifesto: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFE,v)},
c0W(d,e){return P.fZ(null,e,"manifestos",new C.aFQ(d,e),"excluir")},
aFo(d,e){return C.ciC(d,e)},
ciC(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFo=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.j+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(Ax.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aFo)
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
o=A.at("Erro ao deletar manifesto: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFo,v)},
aG2:function aG2(d){this.a=d},
aG3:function aG3(d){this.a=d},
aFL:function aFL(d,e){this.a=d
this.b=e},
aGj:function aGj(d,e,f){this.a=d
this.b=e
this.c=f},
aFQ:function aFQ(d,e){this.a=d
this.b=e},
A1:function A1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
MY:function MY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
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
_.b3=b4
_.b0=b5
_.C=b6
_.Y=b7
_.a3=b8
_.ah=b9
_.a5=c0
_.aK=c1
_.cC$=c2
_.a6$=c3
_.c=_.a=null},
aCx:function aCx(d,e){this.a=d
this.b=e},
aCv:function aCv(d,e){this.a=d
this.b=e},
aCw:function aCw(d,e){this.a=d
this.b=e},
aC_:function aC_(d,e){this.a=d
this.b=e},
aCg:function aCg(d){this.a=d},
aCf:function aCf(d,e){this.a=d
this.b=e},
aCu:function aCu(d,e){this.a=d
this.b=e},
aCt:function aCt(d){this.a=d},
aCs:function aCs(d){this.a=d},
aCj:function aCj(d,e){this.a=d
this.b=e},
aCi:function aCi(){},
aC8:function aC8(){},
aC9:function aC9(){},
aCh:function aCh(d){this.a=d},
aCB:function aCB(d){this.a=d},
aCC:function aCC(d){this.a=d},
aCA:function aCA(d,e){this.a=d
this.b=e},
aCD:function aCD(d){this.a=d},
aCz:function aCz(d,e){this.a=d
this.b=e},
aCE:function aCE(d){this.a=d},
aCy:function aCy(d,e){this.a=d
this.b=e},
aC5:function aC5(){},
aC6:function aC6(d){this.a=d},
aC4:function aC4(d,e){this.a=d
this.b=e},
aC0:function aC0(d){this.a=d},
aC1:function aC1(){},
aC2:function aC2(d){this.a=d},
aC3:function aC3(){},
aC7:function aC7(){},
aCd:function aCd(){},
aCe:function aCe(d){this.a=d},
aCb:function aCb(d){this.a=d},
aCc:function aCc(){},
aCa:function aCa(d,e,f){this.a=d
this.b=e
this.c=f},
aCp:function aCp(){},
aCq:function aCq(d){this.a=d},
aCo:function aCo(d,e){this.a=d
this.b=e},
aCm:function aCm(d){this.a=d},
aCn:function aCn(){},
aCr:function aCr(){},
aCl:function aCl(d){this.a=d},
aCk:function aCk(d,e){this.a=d
this.b=e},
W3:function W3(){},
AY:function AY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xi:function Xi(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3){var _=this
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
_.b3=b3
_.b0=b4
_.C=b5
_.Y=b6
_.a3=b7
_.ah=b8
_.a5=b9
_.aK=c0
_.aI=c1
_.cC$=c2
_.a6$=c3
_.c=_.a=null},
bsU:function bsU(d,e){this.a=d
this.b=e},
bsO:function bsO(d,e){this.a=d
this.b=e},
bsQ:function bsQ(d,e){this.a=d
this.b=e},
bsP:function bsP(d){this.a=d},
bsD:function bsD(d){this.a=d},
bsC:function bsC(d,e){this.a=d
this.b=e},
bsT:function bsT(d,e){this.a=d
this.b=e},
bsR:function bsR(d){this.a=d},
bsS:function bsS(){},
bsF:function bsF(d,e){this.a=d
this.b=e},
bsE:function bsE(){},
bsv:function bsv(){},
bsw:function bsw(){},
bsm:function bsm(){},
bsY:function bsY(d){this.a=d},
bsZ:function bsZ(d){this.a=d},
bsX:function bsX(d,e){this.a=d
this.b=e},
bt_:function bt_(d){this.a=d},
bsW:function bsW(d,e){this.a=d
this.b=e},
bt0:function bt0(d){this.a=d},
bsV:function bsV(d,e){this.a=d
this.b=e},
bt1:function bt1(d){this.a=d},
bss:function bss(){},
bst:function bst(d){this.a=d},
bsr:function bsr(d,e){this.a=d
this.b=e},
bsn:function bsn(d){this.a=d},
bso:function bso(){},
bsp:function bsp(d){this.a=d},
bsq:function bsq(){},
bsu:function bsu(){},
bsA:function bsA(){},
bsB:function bsB(d){this.a=d},
bsy:function bsy(d){this.a=d},
bsz:function bsz(){},
bsx:function bsx(d,e,f){this.a=d
this.b=e
this.c=f},
bsL:function bsL(){},
bsM:function bsM(d){this.a=d},
bsK:function bsK(d,e){this.a=d
this.b=e},
bsI:function bsI(d){this.a=d},
bsJ:function bsJ(){},
bsN:function bsN(){},
bsH:function bsH(d){this.a=d},
bsG:function bsG(d,e){this.a=d
this.b=e},
a1j:function a1j(){},
cnI(d,e,f,g){return new C.xj(e,f,g,d,null)},
xj:function xj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Yl:function Yl(d,e,f,g,h,i,j,k){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x="TODOS"
_.y=!1
_.z=g
_.fD$=h
_.fE$=i
_.cC$=j
_.a6$=k
_.c=_.a=null},
bBE:function bBE(d){this.a=d},
bBq:function bBq(d){this.a=d},
bBr:function bBr(d){this.a=d},
bBs:function bBs(){},
bBt:function bBt(){},
bBu:function bBu(d,e,f){this.a=d
this.b=e
this.c=f},
bB5:function bB5(d){this.a=d},
bB4:function bB4(d){this.a=d},
bBo:function bBo(){},
bBp:function bBp(d){this.a=d},
bBn:function bBn(d){this.a=d},
bBl:function bBl(d,e){this.a=d
this.b=e},
bBm:function bBm(d){this.a=d},
bBk:function bBk(d){this.a=d},
bBi:function bBi(d){this.a=d},
bBg:function bBg(d){this.a=d},
bBh:function bBh(d){this.a=d},
bBj:function bBj(d){this.a=d},
bBf:function bBf(d){this.a=d},
bB9:function bB9(){},
bBa:function bBa(d){this.a=d},
bB8:function bB8(d,e){this.a=d
this.b=e},
bB7:function bB7(d){this.a=d},
bB6:function bB6(d){this.a=d},
bBb:function bBb(d,e){this.a=d
this.b=e},
bBc:function bBc(d,e,f){this.a=d
this.b=e
this.c=f},
bBd:function bBd(d,e,f){this.a=d
this.b=e
this.c=f},
bBe:function bBe(d,e){this.a=d
this.b=e},
bBB:function bBB(d){this.a=d},
bBA:function bBA(d){this.a=d},
bBC:function bBC(d,e){this.a=d
this.b=e},
bBz:function bBz(d){this.a=d},
bBw:function bBw(d,e,f){this.a=d
this.b=e
this.c=f},
bBD:function bBD(d,e){this.a=d
this.b=e},
bBx:function bBx(d){this.a=d},
bBy:function bBy(d){this.a=d},
bBv:function bBv(d){this.a=d},
a1K:function a1K(){},
a1L:function a1L(){},
S4:function S4(){},
abq:function abq(){}},D,Ao,N,A0,O,A1,A2,A3,Ap,A4,A5,A6,G,Aq,Ar,As,At,Au,Av,Aw,Ax,A7,Ay,F,S
J=c[1]
A=c[0]
B=c[2]
A8=c[62]
H=c[71]
A9=c[75]
I=c[104]
Aa=c[74]
T=c[57]
K=c[106]
U=c[160]
V=c[166]
Ab=c[131]
Ac=c[95]
Ad=c[122]
Ae=c[92]
Af=c[181]
Ag=c[173]
Ah=c[179]
Ai=c[78]
Aj=c[180]
Ak=c[119]
E=c[114]
L=c[159]
W=c[175]
Al=c[120]
Am=c[72]
An=c[118]
P=c[44]
Q=c[162]
X=c[58]
M=c[41]
Y=c[47]
Z=c[161]
R=c[102]
A_=c[105]
C=a.updateHolder(c[15],C)
D=c[177]
Ao=c[34]
N=c[33]
A0=c[176]
O=c[163]
A1=c[113]
A2=c[111]
A3=c[164]
Ap=c[32]
A4=c[150]
A5=c[76]
A6=c[178]
G=c[56]
Aq=c[77]
Ar=c[79]
As=c[97]
At=c[100]
Au=c[141]
Av=c[116]
Aw=c[130]
Ax=c[80]
A7=c[124]
Ay=c[123]
F=c[98]
S=c[63]
C.A1.prototype={
a_(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=A.a([],x.V)
v=x.s
u=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],v)
v=A.a(["SIM (TAC)","N\xc3O (ETC)"],v)
t=$.ag()
return new C.MY(r,q,s,w,new A.aY(null,x.w),u,v,new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),null,null)}}
C.MY.prototype={
ai(){var w=this
w.aG()
w.Of()
w.NL()
w.y2.saf(0,w.a.e)
w.ah.ac(0,w.gaLw())},
k(){var w=this,v=w.db,u=v.B$=$.ag()
v.E$=0
v=w.dx
v.B$=u
v.E$=0
v=w.dy
v.B$=u
v.E$=0
v=w.fr
v.B$=u
v.E$=0
v=w.fx
v.B$=u
v.E$=0
v=w.fy
v.B$=u
v.E$=0
v=w.go
v.B$=u
v.E$=0
v=w.id
v.B$=u
v.E$=0
v=w.k1
v.B$=u
v.E$=0
v=w.k2
v.B$=u
v.E$=0
v=w.k3
v.B$=u
v.E$=0
v=w.k4
v.B$=u
v.E$=0
v=w.ok
v.B$=u
v.E$=0
v=w.p1
v.B$=u
v.E$=0
v=w.p2
v.B$=u
v.E$=0
v=w.p3
v.B$=u
v.E$=0
v=w.p4
v.B$=u
v.E$=0
v=w.R8
v.B$=u
v.E$=0
v=w.RG
v.B$=u
v.E$=0
v=w.rx
v.B$=u
v.E$=0
v=w.ry
v.B$=u
v.E$=0
v=w.to
v.B$=u
v.E$=0
v=w.x1
v.B$=u
v.E$=0
v=w.x2
v.B$=u
v.E$=0
v=w.xr
v.B$=u
v.E$=0
v=w.y1
v.B$=u
v.E$=0
v=w.y2
v.B$=u
v.E$=0
v=w.b3
v.B$=u
v.E$=0
v=w.b0
v.B$=u
v.E$=0
v=w.C
v.B$=u
v.E$=0
v=w.Y
v.B$=u
v.E$=0
v=w.a3
v.B$=u
v.E$=0
v=w.ah
v.B$=u
v.E$=0
v=w.a5
v.B$=u
v.E$=0
v=w.aK
v.B$=u
v.E$=0
w.aDC()},
G6(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
adB(d){return this.G6(d,!1)},
Of(){var w=0,v=A.n(x.H),u=this,t
var $async$Of=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(X.qw(u.a.c),$async$Of)
case 2:u.q(new t.aCx(u,e))
return A.l(null,v)}})
return A.m($async$Of,v)},
NL(){var w=0,v=A.n(x.H),u=this,t
var $async$NL=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.oU(u.a.c),$async$NL)
case 2:u.q(new t.aCv(u,e))
return A.l(null,v)}})
return A.m($async$NL,v)},
O8(d){return this.aMx(d)},
aMx(d){var w=0,v=A.n(x.H),u=this,t
var $async$O8=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(Y.zE(u.a.c,d),$async$O8)
case 2:u.q(new t.aCw(u,f))
return A.l(null,v)}})
return A.m($async$O8,v)},
adz(){var w={},v=B.c.a1(this.ah.a.a),u=x.V
w.a=A.a([],u)
switch(v.toUpperCase()){case"CPF":w.a=A.a([$.bU4()],u)
break
case"CNPJ":w.a=A.a([$.bU3()],u)
break
case"CELULAR":w.a=A.a([$.ayL()],u)
break
case"E-MAIL":case"CHAVE ALEAT\xd3RIA":w.a=A.a([new A.pa(A.az("[A-Z]",!0,!1,!1),!1,""),new C.abq()],u)
break
default:w.a=A.a([],u)}this.q(new C.aC_(w,this))},
aLH(){if(!this.cy)return
this.id.saf(0,this.xr.a.a)},
aLz(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.y(q)
v=w.ax.a===B.v
q=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=this.cy
return A.A(r,T.FE(B.l,B.lk,B.k7,new C.aCg(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A0.xR,s),B.j,r,r,new A.H(q,r,t,u,r,r,B.m),r,r,B.X,r,r,r,r)},
NK(d){return this.aLe(d)},
aLe(d){var w=0,v=A.n(x.H),u,t=this,s
var $async$NK=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:w=3
return A.c(A8.um(d,t.a.c),$async$NK)
case 3:s=f
if(s==null){if(t.c==null){w=1
break}t.G6($.hb().a===B.c3?"Motorista n\xe3o encontrado. Preencha os dados manualmente.":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.q(new C.aCu(t,s))
t.adB("Motorista encontrado! Dados preenchidos automaticamente.")
case 1:return A.l(u,v)}})
return A.m($async$NK,v)},
aU1(){if(this.z==="N\xc3O (ETC)")return this.y1.a.a
return""},
aUM(){if(this.z==="SIM (TAC)")return this.y1.a.a
return""},
R3(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$R3=A.j(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:if(!r.w.gZ().eE()){w=1
break}n=r.ax
m=n==null
if(m||n===0){r.G6("Selecione um cliente v\xe1lido",!0)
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
a2=r.aU1()
a3=r.aUM()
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
b3=b3.a.a.length!==0?A.fq("yyyy-MM-dd",null).cY(A.fq("dd/MM/yyyy",null).aeV(b3.a.a,!1,!1)):null
q=A.D(["contratante",l,"ciot",k,"user_id",j,"cliente_id",n,"cliente_backup",m,"filial",i,"origem",h,"cpf_motorista",g,"volumes",f,"antt_cavalo",d,"antt_carreta",a0,"cpf_cnpj_tag",a1,"etc_cnpj",a2,"tac_cpf",a3,"frete_minimo",a4,"destino",a5,"motorista",a6,"tipo_veiculo",a7,"placa_cavalo",a8,"placa_car\u0640reta",a9,"placa_carreta",a9,"observacao",b0,"tabela_frete",b1,"valor",b2,"data_entrega",b3,"porcentagem",r.RG.a.a,"entrega",r.to.a.a,"rota",r.x1.a.a,"tag",r.x2.a.a,"antt",e.a.a,"doc_antt",r.y1.a.a,"tributos",r.b3.a.a,"desconto",r.b0.a.a,"responsavel",r.y2.a.a,"banco",r.C.a.a,"agencia",r.Y.a.a,"conta",r.a3.a.a,"tipo_pix",r.ah.a.a,"chave_pix",r.a5.a.a,"favorecido",r.aK.a.a],x.N,x.X)
p=null
t=4
w=7
return A.c(C.ciW(q,r.a.c),$async$R3)
case 7:p=b7
t=2
w=6
break
case 4:t=3
b5=s.pop()
o=A.M(b5)
if(r.c!=null)r.G6(M.a2M(o),!0)
w=1
break
w=6
break
case 3:w=2
break
case 6:if(r.c==null){w=1
break}if(p){r.adB($.hb().a===B.c3?"Manifesto salvo com sucesso!":y.i)
n=r.c
n.toString
A.an(n,!1).av(null)}else r.G6("Erro ao salvar o manifesto",!0)
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$R3,v)},
qV(d,e,f,g,h,i,j,k,a0){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c
l.toString
w=A.y(l)
v=w.ax.a===B.v
if(a0)l=f==null||f.length===0
else l=!1
u=l?A.a([new A5.ci()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")u=A.a([$.j3(),new A.iO(9,m)],x.V)
if(k)l=v?B.al:B.bN
else l=v?B.A:B.Y
t=A.v(12)
if(k)s=v?B.H:B.L
else s=v?B.H:B.L
s=A.aO(s,B.q,1)
if(d===n.a5)r=n.r
else r=u==null?A.a([],x.V):u
if(k)q=w.cy
else q=v?B.h:m
q=A.S(m,m,q,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m)
p=w.cy
o=A.C(e,p,m,20)
p=A.bu(m,B.a8,m,B.b9,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,i,!0,!0,!1,m,o,m,m,m,m,m,m,g?new A.a_(B.U,A.p("*",m,m,m,m,m,A.S(m,m,B.t,m,m,m,m,m,m,m,m,16,m,m,B.R,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m):new A.a_(B.U,A.p("opcional",m,m,m,m,m,A.S(m,m,p,m,m,m,m,m,m,m,m,12,B.bO,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m),m,m,m,m,m)
o=g?new C.aCi():m
return A.A(m,A.cy(!0,!1,d,p,!0,m,!1,m,m,r,m,h,m,j,m,!1,new C.aCj(n,d),m,m,m,m,k,m,q,B.Q,B.a5,m,o),B.j,m,m,new A.H(l,m,s,t,m,m,B.m),m,m,B.X,m,m,m,m)},
NJ(d,e,f,g,h){return this.qV(d,e,f,g,B.as,h,1,!1,!0)},
aLB(d,e,f,g){return this.qV(d,e,null,!0,B.as,f,1,g,!0)},
tv(d,e,f){return this.qV(d,e,null,!0,B.as,f,1,!1,!0)},
xS(d,e,f,g){return this.qV(d,e,null,f,B.as,g,1,!1,!0)},
aLA(d,e,f,g){return this.qV(d,e,null,!0,B.as,f,g,!1,!0)},
aLD(d,e,f,g,h){return this.qV(d,e,null,f,g,h,1,!1,!0)},
adA(d,e,f,g){return this.qV(d,e,f,!0,B.as,g,1,!1,!0)},
aLC(d,e,f,g,h){return this.qV(d,e,f,!0,g,h,1,!1,!0)},
aLE(d,e,f,g,h){return this.qV(d,e,null,f,B.as,g,1,h,!0)},
aLF(d,e,f,g,h,i){return this.qV(d,e,f,g,B.as,h,1,!1,i)},
Zp(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.a9(f).i("a0<1,bN<f>>")
s=A.G(new A.a0(f,new C.aC8(),s),s.i("ar.E"))
r=A.C(d,w.cy,p,20)
q=A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r=A.bu(p,B.a8,p,B.bh,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,r,p,p,p,p,p,p,new A.a_(B.U,q,p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dL(r,q,p,p,i,!0,s,p,h,p,p,new C.aC9(),p,x.N),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)},
aKK(){var w=null,v=this.c
v.toString
A.y(v)
return A.A(w,A.e1(Au.nV,D.aRl,new C.aCh(this),A.c6(w,w,B.l,w,w,w,0,w,w,B.h,w,w,w,w,new A.am(A.v(12),B.o),w,w,w,w,w)),B.j,w,w,w,w,50,B.aI,w,w,w,w)},
I(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=A.y(b2),b0=a9.ax.a===B.v,b1=b0?B.aF:B.h
b1=A.cB(a8,b1,a8,a8,0,a8,a8,A.bh(a8,a8,a8,A.C(B.db,b0?B.h:B.l,a8,a8),a8,a8,new C.aCB(b2),a8,a8,a8,a8),D.aNo,a8)
w=A.p("Buscar Motorista",a8,a8,a8,a8,a8,B.az,a8,a8,a8)
v=x.V
u=a7.NJ(a7.dx,B.aO,A.a([$.t9()],v),!0,"CPF do Motorista")
t=a7.aKK()
s=A.p("Informa\xe7\xf5es da Empresa",a8,a8,a8,a8,a8,B.az,a8,a8,a8)
r=a7.Zp(A6.lB,!0,D.BQ,"CONTRATANTE",new C.aCC(a7),a7.Q)
q=a7.aLx()
p=a7.aLy()
o=a7.aLB(a7.fx,B.c5,"TOMADOR DE SERVI\xc7O",!0)
n=A.p("Informa\xe7\xf5es do Transporte",a8,a8,a8,a8,a8,B.az,a8,a8,a8)
m=a7.tv(a7.fy,D.IU,"ORIGEM")
l=a7.tv(a7.k3,R.cZ,"DESTINO")
k=a7.tv(a7.k4,B.aO,"MOTORISTA")
j=a7.aKV()
i=a7.tv(a7.p1,I.hR,"PLACA CAVALO")
h=a7.xS(a7.p2,I.eM,!1,"PLACA CARRETA")
g=a7.aLA(a7.p3,A1.iD,"OBSERVA\xc7\xc3O CTE",3)
f=a7.xS(a7.p4,A2.qH,!1,"TABELA DE FRETE")
e=a7.aLD(a7.go,A4.AY,!1,B.bn,"VOLUMES")
d=a7.adA(a7.R8,Z.iC,A.a([new G.kF()],v),"VALOR ACORDADO")
a0=a7.NJ(a7.k2,D.IY,A.a([new G.kF()],v),!1,"FRETE MINIMO")
a1=a7.aLC(a7.RG,D.J4,A.a([new C.S4()],v),B.bn,"PORCENTAGEM DE ADIANTAMENTO")
a2=a7.xS(a7.ry,A_.eL,!1,"DATA DA ENTREGA")
a3=a7.xS(a7.to,K.cD,!1,"TIPO DE ENTREGA")
a4=a7.tv(a7.x1,V.nU,"ROTA")
a5=a7.tv(a7.x2,U.h1,"TAG VALE PED\xc1GIO")
a6=$.j3()
return A.cm(b1,a9.fx,A.cU(A.eh(a8,A.W(A.a([new A.a_(E.bB,w,a8),u,t,new A.a_(E.bB,s,a8),r,q,p,o,new A.a_(E.bB,n,a8),m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a7.NJ(a7.k1,F.c4,A.a([a6,new N.tB()],v),!1,"CPF / CNPJ TAG"),a7.tv(a7.xr,F.c4,"ANTT"),a7.aLz(),a7.aLE(a7.id,F.c4,!1,"ANTT CARRETA",a7.cy),new A.a_(E.bB,A.p("Documenta\xe7\xe3o",a8,a8,a8,a8,a8,B.az,a8,a8,a8),a8),a7.Zp(Q.hQ,!0,a7.y,"CIOT",new C.aCD(a7),a7.z),a7.adA(a7.y1,F.c4,A.a([a6,new N.tB()],v),"CPF/CNPJ ANTT"),new A.a_(E.bB,A.p("Respons\xe1vel e Descontos",a8,a8,a8,a8,a8,B.az,a8,a8,a8),a8),a7.tv(a7.y2,B.aO,"RESPONSAVEL"),a7.NJ(a7.b3,D.IT,A.a([new G.kF()],v),!1,"DESCONTO TRIBUTOS"),a7.Zp(D.J5,!0,a7.x,"DESCONTO",new C.aCE(a7),a7.as),new A.a_(E.bB,A.p("Dados Banc\xe1rios (opcional)",a8,a8,a8,a8,a8,B.az,a8,a8,a8),a8),a7.xS(a7.C,O.h0,!1,"BANCO"),a7.xS(a7.Y,A3.h2,!1,"AG\xcaNCIA"),a7.xS(a7.a3,O.lJ,!1,"CONTA"),a7.aLG(),a7.aLF(a7.a5,L.eN,a7.r,!1,"Chave PIX",!1),a7.tv(a7.aK,B.aO,"FAVORECIDO"),B.bx,A.A(a8,A.dX(D.aPA,a7.gb6W(),A.c6(a8,a8,B.l,a8,a8,a8,0,a8,a8,B.h,a8,a8,a8,a8,new A.am(A.v(12),B.o),a8,a8,a8,a8,a8)),B.j,a8,a8,a8,a8,50,B.aI,a8,a8,a8,1/0)],x.p),B.y,B.f,B.i,0,B.n),a7.w),a8,B.K,B.E,a8,a8,B.af),a8,a8,a8)},
aLx(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.ax
s=s==null?n:B.b.j(s)
r=o.e
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.aC5(),q),q.i("ar.E"))
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c5,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,n,n,s,!0,r,n,new C.aC6(o),n,n,new C.aC7(),n,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aLy(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.ch
r=o.f
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.aCd(),q),q.i("ar.E"))
q=w.cy
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.C(D.IR,q,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.bO,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,D.a2R,n,s,!0,r,n,new C.aCe(o),n,n,n,n,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aKV(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.cx
s=s==null?n:B.b.j(s)
r=o.d
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.aCp(),q),q.i("ar.E"))
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.C(K.cD,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,n,n,s,!0,r,n,new C.aCq(o),n,n,new C.aCr(),n,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aLG(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=this.ah.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bu(p,B.a8,p,B.bh,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.C(L.eN,r,p,20),p,p,p,p,p,p,new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dL(r,q,p,p,s,!0,D.NS,p,new C.aCl(this),p,p,p,p,x.N),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)}}
C.W3.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.AY.prototype={
a_(){var w,v,u,t,s=x.t,r=A.a([],s),q=A.a([],s)
s=A.a([],s)
w=x.s
v=A.a(["FICHA CONSULTA R$15,00","FICHA INTEGRAL R$40,00","FICHA ESPECIAL R$87,00 (CADASTRO)"],w)
w=A.a(["SIM (TAC)","N\xc3O (ETC)"],w)
u=A.a([],x.V)
t=$.ag()
return new C.Xi(new A.aY(null,x.w),r,q,s,v,w,u,new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),new A.ac(B.p,t),null,null)}}
C.Xi.prototype={
ai(){var w=this
w.aG()
w.a5.ac(0,w.gaJd())
w.Bo()},
k(){var w=this,v=w.dx,u=v.B$=$.ag()
v.E$=0
v=w.dy
v.B$=u
v.E$=0
v=w.fr
v.B$=u
v.E$=0
v=w.fx
v.B$=u
v.E$=0
v=w.fy
v.B$=u
v.E$=0
v=w.go
v.B$=u
v.E$=0
v=w.id
v.B$=u
v.E$=0
v=w.k1
v.B$=u
v.E$=0
v=w.k2
v.B$=u
v.E$=0
v=w.k3
v.B$=u
v.E$=0
v=w.k4
v.B$=u
v.E$=0
v=w.ok
v.B$=u
v.E$=0
v=w.p1
v.B$=u
v.E$=0
v=w.p2
v.B$=u
v.E$=0
v=w.p3
v.B$=u
v.E$=0
v=w.p4
v.B$=u
v.E$=0
v=w.R8
v.B$=u
v.E$=0
v=w.RG
v.B$=u
v.E$=0
v=w.rx
v.B$=u
v.E$=0
v=w.ry
v.B$=u
v.E$=0
v=w.to
v.B$=u
v.E$=0
v=w.x1
v.B$=u
v.E$=0
v=w.x2
v.B$=u
v.E$=0
v=w.xr
v.B$=u
v.E$=0
v=w.y1
v.B$=u
v.E$=0
v=w.y2
v.B$=u
v.E$=0
v=w.b3
v.B$=u
v.E$=0
v=w.b0
v.B$=u
v.E$=0
v=w.C
v.B$=u
v.E$=0
v=w.Y
v.B$=u
v.E$=0
v=w.a3
v.B$=u
v.E$=0
v=w.ah
v.B$=u
v.E$=0
v=w.a5
v.B$=u
v.E$=0
v=w.aK
v.B$=u
v.E$=0
v=w.aI
v.B$=u
v.E$=0
w.aFs()},
OY(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aR2(d){return this.OY(d,!1)},
Bo(){var w=0,v=A.n(x.H),u=this
var $async$Bo=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.OX(),$async$Bo)
case 2:w=3
return A.c(u.OW(),$async$Bo)
case 3:w=4
return A.c(u.Gh(),$async$Bo)
case 4:return A.l(null,v)}})
return A.m($async$Bo,v)},
OX(){var w=0,v=A.n(x.H),u=this,t
var $async$OX=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(X.qw(u.a.c),$async$OX)
case 2:u.q(new t.bsU(u,e))
return A.l(null,v)}})
return A.m($async$OX,v)},
OW(){var w=0,v=A.n(x.H),u=this,t
var $async$OW=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(S.oU(u.a.c),$async$OW)
case 2:u.q(new t.bsO(u,e))
return A.l(null,v)}})
return A.m($async$OW,v)},
GK(d){return this.aMy(d)},
aMy(d){var w=0,v=A.n(x.H),u=this,t
var $async$GK=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=C
w=2
return A.c(Y.zE(u.a.c,d),$async$GK)
case 2:u.q(new t.bsQ(u,f))
return A.l(null,v)}})
return A.m($async$GK,v)},
a_K(){if(!this.db)return
this.k1.saf(0,this.y1.a.a)},
aQT(){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.y(q)
v=w.ax.a===B.v
q=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=this.db
return A.A(r,T.FE(B.l,B.lk,B.k7,new C.bsD(this),r,A.p(y.m,r,r,r,r,r,A.S(r,r,w.cy,r,r,r,r,r,r,r,r,12,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),A0.xR,s),B.j,r,r,new A.H(q,r,t,u,r,r,B.m),r,r,B.X,r,r,r,r)},
Gh(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$Gh=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.aG1(s.e,s.c),$async$Gh)
case 3:r=e
if(r==null){if(t.c==null){w=1
break}t.OY("Erro ao carregar manifesto",!0)
s=t.c
s.toString
A.an(s,!1).av(null)
w=1
break}t.q(new C.bsT(t,r))
t.Z_()
s=t.Q
w=s!=null?4:5
break
case 4:w=6
return A.c(t.GK(B.b.j(s)),$async$Gh)
case 6:case 5:case 1:return A.l(u,v)}})
return A.m($async$Gh,v)},
aR0(){if(this.y==="N\xc3O (ETC)")return this.y2.a.a
return""},
aR1(){if(this.y==="SIM (TAC)")return this.y2.a.a
return""},
Nm(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Nm=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eE()){w=1
break}if(r.Q==null||r.as==null){r.OY("Selecione um cliente v\xe1lido",!0)
w=1
break}if(r.db)r.a_K()
o=A.B(x.N,x.X)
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
o.n(0,"etc_cnpj",r.aR0())
o.n(0,"tac_cpf",r.aR1())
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
o.n(0,"responsavel",r.b3.a.a)
o.n(0,"tributos",r.b0.a.a)
o.n(0,"desconto",r.C.a.a)
o.n(0,"banco",r.Y.a.a)
o.n(0,"agencia",r.a3.a.a)
o.n(0,"conta",r.ah.a.a)
o.n(0,"tipo_pix",r.a5.a.a)
o.n(0,"chave_pix",r.aK.a.a)
o.n(0,"favorecido",r.aI.a.a)
o.n(0,"user_id",r.a.d)
q=o
t=4
o=r.a
w=7
return A.c(C.cjl(o.e,o.c,q),$async$Nm)
case 7:if(r.c==null){w=1
break}r.aR2($.hb().a===B.c3?"Manifesto atualizado com sucesso!":y.i)
o=r.c
o.toString
A.an(o,!1).av(null)
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.M(k)
r.OY(M.a2M(p),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Nm,v)},
tF(d,e,f,g,h,i,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.y(j)
v=w.ax.a===B.v
u=d===l.k1&&l.db
t=a1||u
if(a2)j=f==null||f.length===0
else j=!1
s=j?A.a([new A5.ci()],x.V):f
if(i==="ANTT"||i==="ANTT CARRETA")s=A.a([$.j3(),new A.iO(9,k)],x.V)
if(t)j=v?B.al:B.bN
else j=v?B.A:B.Y
r=A.v(12)
if(t)q=v?B.H:B.L
else q=v?B.H:B.L
q=A.aO(q,B.q,1)
if(d===l.aK)p=l.cx
else p=s==null?A.a([],x.V):s
if(t)o=w.cy
else o=v?B.h:k
o=A.S(k,k,o,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
n=w.cy
m=A.C(e,n,k,20)
if(u)n=new A.a_(B.U,A.ot(A.C(B.nP,n,k,16),"Usando o mesmo ANTT do cavalo"),k)
else n=g?new A.a_(B.U,A.p("*",k,k,k,k,k,A.S(k,k,B.t,k,k,k,k,k,k,k,k,16,k,k,B.R,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k):new A.a_(B.U,A.p("opcional",k,k,k,k,k,A.S(k,k,n,k,k,k,k,k,k,k,k,12,B.bO,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),k)
n=A.bu(k,B.a8,k,B.b9,k,k,k,k,!0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,i,!0,!0,!1,k,m,k,k,k,k,k,k,n,k,k,k,k,k)
m=g?new C.bsE():k
return A.A(k,A.cy(!0,!1,d,n,!0,k,!1,k,k,p,k,h,k,a0,k,!1,new C.bsF(l,d),k,k,k,k,t,k,o,B.Q,B.a5,k,m),B.j,k,k,new A.H(j,k,q,r,k,k,B.m),k,k,B.X,k,k,k,k)},
aQV(d,e,f,g){return this.tF(d,e,null,!0,B.as,f,1,g,!0)},
tE(d,e,f){return this.tF(d,e,null,!0,B.as,f,1,!1,!0)},
a_I(d,e,f,g){return this.tF(d,e,f,!0,B.as,g,1,!1,!0)},
vB(d,e,f,g){return this.tF(d,e,null,f,B.as,g,1,!1,!0)},
aQU(d,e,f,g){return this.tF(d,e,null,!0,B.as,f,g,!1,!0)},
aQX(d,e,f,g,h){return this.tF(d,e,null,f,g,h,1,!1,!0)},
a_J(d,e,f,g,h){return this.tF(d,e,f,g,B.as,h,1,!1,!0)},
aQW(d,e,f,g,h){return this.tF(d,e,f,!0,g,h,1,!1,!0)},
aQY(d,e,f,g,h,i){return this.tF(d,e,f,g,B.as,h,1,!1,i)},
a_H(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.a9(f).i("a0<1,bN<f>>")
s=A.G(new A.a0(f,new C.bsv(),s),s.i("ar.E"))
r=A.C(d,w.cy,o,20)
r=A.bu(o,B.a8,o,B.bh,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,e?new A.a_(B.U,A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o):o,o,o,o,o,o)
q=v?B.A:B.h
p=e?new C.bsw():o
return A.A(o,A.dL(r,q,o,o,i,!0,s,o,h,o,o,p,o,x.N),B.j,o,o,new A.H(n,o,t,u,o,o,B.m),o,o,B.X,o,o,o,o)},
Z_(){var w,v=this,u=v.cx
B.d.a4(u)
switch(v.a5.a.a.toUpperCase()){case"CPF":u.push($.j3())
u.push($.t9())
break
case"CNPJ":u.push($.j3())
u.push($.ayM())
break
case"CELULAR":u.push($.j3())
u.push($.ayL())
break
default:u.push(new A.iO(77,null))}u=v.aK
w=u.a.a
if(w.length!==0){u.ba(0,B.a_)
u.saf(0,w)}v.q(new C.bsm())},
I(c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this,c6=null,c7=A.y(c9),c8=c7.ax.a===B.v
if(c5.cy)return A.cm(c6,c7.fx,B.be,c6,c6,c6)
w=c8?B.aF:B.h
w=A.cB(c6,w,c6,c6,0,c6,c6,A.bh(c6,c6,c6,A.C(B.db,c8?B.h:B.l,c6,c6),c6,c6,new C.bsY(c9),c6,c6,c6,c6),D.aRb,c6)
v=A.p("Informa\xe7\xf5es da Empresa",c6,c6,c6,c6,c6,B.az,c6,c6,c6)
u=c5.a_H(A6.lB,!1,D.BQ,"CONTRATANTE",new C.bsZ(c5),c5.CW)
t=c5.aQR()
s=c5.aQS()
r=c5.aQV(c5.fy,B.c5,"TOMADOR DE SERVI\xc7O",!0)
q=A.p("Informa\xe7\xf5es do Transporte",c6,c6,c6,c6,c6,B.az,c6,c6,c6)
p=c5.tE(c5.go,D.IU,"ORIGEM")
o=c5.tE(c5.k4,R.cZ,"DESTINO")
n=c5.tE(c5.ok,B.aO,"MOTORISTA")
m=x.V
l=c5.a_I(c5.dy,F.c4,A.a([$.t9()],m),"CPF MOTORISTA")
k=c5.aR_()
j=c5.tE(c5.p2,I.hR,"PLACA CAVALO")
i=c5.vB(c5.p3,I.eM,!1,"PLACA CARRETA")
h=c5.aQU(c5.p4,A1.iD,"OBSERVA\xc7\xc3O CTE",3)
g=c5.vB(c5.R8,A2.qH,!1,"TABELA DE FRETE")
f=c5.aQX(c5.id,A4.AY,!1,B.bn,"VOLUMES")
e=c5.a_I(c5.RG,Z.iC,A.a([new G.kF()],m),"VALOR ACORDADO")
d=c5.a_J(c5.k3,D.IY,A.a([new G.kF()],m),!1,"FRETE MINIMO")
a0=c5.aQW(c5.rx,D.J4,A.a([new C.S4()],m),B.bn,"PORCENTAGEM DE ADIANTAMENTO")
a1=c5.vB(c5.to,A_.eL,!1,"DATA DA ENTREGA")
a2=c5.vB(c5.x1,K.cD,!1,"TIPO DE ENTREGA")
a3=c5.tE(c5.x2,V.nU,"ROTA")
a4=c5.tE(c5.xr,U.h1,"TAG VALE PED\xc1GIO")
a5=$.j3()
a6=c5.a_J(c5.k2,F.c4,A.a([a5,new N.tB()],m),!1,"CPF / CNPJ TAG")
a7=c5.tE(c5.y1,F.c4,"ANTT")
a8=c5.aQT()
a9=c5.vB(c5.k1,F.c4,!1,"ANTT CARRETA")
b0=A.p("Documenta\xe7\xe3o",c6,c6,c6,c6,c6,B.az,c6,c6,c6)
b1=c5.a_H(Q.hQ,!0,c5.x,"CIOT",new C.bt_(c5),c5.y)
a5=c5.a_I(c5.y2,F.c4,A.a([a5,new N.tB()],m),"CPF/CNPJ ANTT")
b2=A.p("Respons\xe1vel e Descontos",c6,c6,c6,c6,c6,B.az,c6,c6,c6)
b3=c5.tE(c5.b3,B.aO,"RESPONSAVEL")
m=c5.a_J(c5.b0,D.IT,A.a([new G.kF()],m),!1,"DESCONTO TRIBUTOS")
b4=c5.a_H(D.J5,!0,c5.w,"DESCONTO",new C.bt0(c5),c5.z)
b5=A.p("Dados Banc\xe1rios (opcional)",c6,c6,c6,c6,c6,B.az,c6,c6,c6)
b6=c5.vB(c5.Y,O.h0,!1,"BANCO")
b7=c5.vB(c5.a3,A3.h2,!1,"AG\xcaNCIA")
b8=c5.vB(c5.ah,O.lJ,!1,"CONTA")
b9=c5.aQZ()
c0=c5.aQY(c5.aK,L.eN,c5.cx,!1,"Chave PIX",!1)
c1=c5.tE(c5.aI,B.aO,"FAVORECIDO")
c2=c7.cy
c3=A.U(B.e.R(76.5),c2.l()>>>16&255,c2.l()>>>8&255,c2.l()&255)
c4=x.p
return A.cm(w,c7.fx,A.cU(A.eh(c6,A.W(A.a([new A.a_(E.bB,v,c6),u,t,s,r,new A.a_(E.bB,q,c6),p,o,n,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a6,a7,a8,a9,new A.a_(E.bB,b0,c6),b1,a5,new A.a_(E.bB,b2,c6),b3,m,b4,new A.a_(E.bB,b5,c6),b6,b7,b8,b9,c0,c1,B.bx,A.N(A.a([A.ae(A.A(c6,A.HZ(B.bo,new C.bt1(c9),A.py(c6,c6,c6,c6,c6,c6,c6,c6,c6,c2,c6,c6,c6,c6,new A.am(A.v(12),B.o),new A.aS(c3,1,B.q,-1),c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,At.cX,c6,c6,c6,c6),1),A.ae(A.A(c6,A.dX(D.aR3,c5.gaJc(),A.c6(c6,c6,B.l,c6,c6,c6,0,c6,c6,B.h,c6,c6,c6,c6,new A.am(A.v(12),B.o),c6,c6,c6,c6,c6)),B.j,c6,c6,c6,c6,50,Ad.iw,c6,c6,c6,c6),1)],c4),B.k,B.f,B.i,0,c6),B.eD],c4),B.y,B.f,B.i,0,B.n),c5.d),c6,B.K,B.E,c6,c6,B.af),c6,c6,c6)},
aQR(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.Q
s=s==null?n:B.b.j(s)
r=o.f
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.bss(),q),q.i("ar.E"))
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Cliente",!0,!0,!1,n,A.C(B.c5,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,n,n,n,!0,r,n,new C.bst(o),n,n,new C.bsu(),s,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aQS(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.at
r=o.r
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.bsA(),q),q.i("ar.E"))
q=w.cy
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Filial (cidade)",!0,!0,!1,n,A.C(D.IR,q,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("opcional",n,n,n,n,n,A.S(n,n,q,n,n,n,n,n,n,n,n,12,B.bO,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,D.a2R,n,n,!0,r,n,new C.bsB(o),n,n,n,s,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aR_(){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=w.ax.a===B.v
m=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=o.ay
s=s==null?n:B.b.j(s)
r=o.e
q=A.a9(r).i("a0<1,bN<f>>")
r=A.G(new A.a0(r,new C.bsL(),q),q.i("ar.E"))
q=A.bu(n,B.a8,n,B.bh,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"TIPO DE VE\xcdCULO",!0,!0,!1,n,A.C(K.cD,w.cy,n,20),n,n,n,n,n,n,new A.a_(B.U,A.p("*",n,n,n,n,n,A.S(n,n,B.t,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n),n,n,n,n,n)
p=v?B.A:B.h
return A.A(n,A.dL(q,p,n,n,n,!0,r,n,new C.bsM(o),n,n,new C.bsN(),s,x.N),B.j,n,n,new A.H(m,n,t,u,n,n,B.m),n,n,B.X,n,n,n,n)},
aQZ(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=this.a5.a.a
s=s.length!==0?s:p
r=w.cy
r=A.bu(p,B.a8,p,B.bh,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,"TIPO PIX",!0,!0,!1,p,A.C(L.eN,r,p,20),p,p,p,p,p,p,new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
q=v?B.A:B.h
return A.A(p,A.dL(r,q,p,p,p,!0,D.NS,p,new C.bsH(this),p,p,p,s,x.N),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)}}
C.a1j.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.xj.prototype={
a_(){var w,v=null,u=x.t,t=A.a([],u)
u=A.a([],u)
w=A.a(["TODOS"],x.s)
return new C.Yl(t,u,w,new A.ac(B.p,$.ag()),v,v,v,v)}}
C.Yl.prototype={
ai(){var w=this
w.aG()
w.z.ac(0,w.gaIU())
w.d=w.q1()
w.lX(A.cT(["manifestos","clientes"],x.N),new C.bBE(w))},
k(){var w=this.z
w.B$=$.ag()
w.E$=0
this.aFV()},
q1(){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$q1=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.cjc(r.a.c),$async$q1)
case 7:q=b2
f=J.ee(q,new C.bBq(r))
e=A.G(f,f.$ti.i("r.E"))
p=e
o=new A.aj(Date.now(),0,!1)
f=p
d=A.a9(f).i("av<1>")
a0=A.G(new A.av(f,new C.bBr(o),d),d.i("r.E"))
n=a0
J.nE(n,new C.bBs())
f=p,d=f.length,a1=0
case 8:if(!(a1<f.length)){w=10
break}m=f[a1]
a2=J.e(m,"last_update")
a3=a2==null?J.e(m,"updated_at"):a2
l=a3==null?"":a3
t=12
k=A.m1(l).xb()
a2=o
a4=k
a5=a2.a
a6=a4.a
w=B.b.aQ(a2.b-a4.b+1000*(a5-a6),36e8)>=48?15:16
break
case 15:w=17
return A.c(C.c0W(r.a.c,J.e(m,"id")),$async$q1)
case 17:case 16:t=4
w=14
break
case 12:t=11
a9=s.pop()
w=14
break
case 11:w=4
break
case 14:case 9:f.length===d||(0,A.Q)(f),++a1
w=8
break
case 10:w=18
return A.c(r.Qp(),$async$q1)
case 18:j=b2
f=n,d=f.length,a1=0
case 19:if(!(a1<f.length)){w=21
break}i=f[a1]
a2=J.e(j,A.d(J.e(i,"cliente_id")))
w=a2==null?22:23
break
case 22:w=24
return A.c(r.Hf(J.e(i,"cliente_id")),$async$q1)
case 24:a2=b2
case 23:J.b_(i,"empresa_nome",a2)
case 20:f.length===d||(0,A.Q)(f),++a1
w=19
break
case 21:f=n
f=new A.a0(f,new C.bBt(),A.a9(f).i("a0<1,@>")).dj(0)
a8=A.G(f,A.x(f).c)
h=a8
J.cg2(h)
r.q(new C.bBu(r,n,h))
r.Nh()
u=n
w=1
break
t=2
w=6
break
case 4:t=3
b0=s.pop()
g=A.M(b0)
f=A.at("Erro ao carregar manifestos: "+A.d(g))
throw A.i(f)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$q1,v)},
Nh(){this.q(new C.bB5(this))},
Qp(){var w=0,v=A.n(x.f),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Qp=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(S.oU(r.a.c),$async$Qp)
case 7:q=e
n=x.N
p=A.B(n,n)
for(n=J.b7(q);n.v();){o=n.gN(n)
m=A.d(J.e(o,"id"))
l=J.e(o,"nome")
J.b_(p,m,J.K(l==null?"Desconhecido":l))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=x.N
u=A.B(p,p)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Qp,v)},
Hf(d){return this.aTX(d)},
aTX(d){var w=0,v=A.n(x.N),u,t=2,s=[],r=this,q,p,o,n
var $async$Hf=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(Ao.a3A(r.a.c,d),$async$Hf)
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
return A.m($async$Hf,v)},
a1H(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aju(d){return this.a1H(d,!1)},
agQ(d,e){var w,v,u,t,s,r="contratante",q=new C.bBo(),p=new C.bBp(q),o=J.R(d),n=q.$1(o.h(d,"ciot"))
if(n==="SIM (TAC)")w="TAC"
else w=n==="N\xc3O (ETC)"?"ETC":n
v=q.$1(o.h(d,"tipo_pix"))
u=q.$1(o.h(d,"chave_pix"))
t=v.length!==0&&u.length!==0?v+": "+u:u
s=J.aP(q.$1(o.h(d,r)))!==0?q.$1(o.h(d,r)):"CIA CARGAS"
q="\ud83d\ude9b *"+s+":*\n\ud83d\udcc4 *CTE / MANIFESTO*\n"+("*TIPO TRANSPORTADORA:* "+w+"\n")+"\n"+("\ud83d\udce6 *CLIENTE:* "+e+"\n")+("*FILIAL:* "+A.d(q.$1(o.h(d,"filial")))+"\n")+("*TOMADOR DO SERVI\xc7O:* "+A.d(q.$1(o.h(d,"cliente_backup")))+"\n")+("\ud83d\udccd *ORIGEM:* "+A.d(q.$1(o.h(d,"origem")))+"\n")+("\ud83d\udccd *DESTINO:* "+A.d(q.$1(o.h(d,"destino")))+"\n")+"\n"+("\ud83d\udc64 *MOTORISTA:* "+A.d(q.$1(o.h(d,"motorista")))+"\n")+("*CPF MOTORISTA:* "+A.d(q.$1(o.h(d,"cpf_motorista")))+"\n")+("*TIPO DE VEICULO:* "+A.d(q.$1(o.h(d,"tipo_veiculo")))+"\n")+("*PLACA CAVALO:* "+A.d(q.$1(o.h(d,"placa_cavalo")))+"\n")+("*PLACA CARRETA:* "+A.d(q.$1(o.h(d,"placa_carreta")))+"\n")+("*OBSERVA\xc7\xc3O:* "+A.d(q.$1(o.h(d,"observacao")))+"\n")+("*TABELA DE FRETE:* "+A.d(q.$1(o.h(d,"tabela_frete")))+"\n")+("*VOLUMES:* "+A.d(q.$1(o.h(d,"volumes")))+"\n")+("*TAG VALE PEDAGIO:* "+A.d(q.$1(o.h(d,"tag")))+"\n")+("*ANTT CAVALO:* "+A.d(q.$1(o.h(d,"antt_cavalo")))+"\n")+("*ANTT CARRETA:* "+A.d(q.$1(o.h(d,"antt_carreta")))+"\n")+("*CPF / CNPJ TAG:* "+A.d(q.$1(o.h(d,"cpf_cnpj_tag")))+"\n")+("*ROTA:* "+A.d(q.$1(o.h(d,"rota")))+"\n")+("*ETC - CNPJ:* "+A.d(q.$1(o.h(d,"etc_cnpj")))+"\n")+("*TAC - CPF:* "+A.d(q.$1(o.h(d,"tac_cpf")))+"\n")+"\n"+("\ud83d\udcb0 *VALOR ACORDADO:* "+A.d(p.$1(o.h(d,"valor")))+"\n")+("*FRETE MINIMO:* "+A.d(p.$1(o.h(d,"frete_minimo")))+"\n")+("*DESCONTO GR:* "+A.d(q.$1(o.h(d,"desconto")))+"\n")+("*PORCENTAGEM DE ADIANTAMENTO:* "+A.d(new C.bBn(q).$1(o.h(d,"porcentagem")))+"\n")+"\n"+("\ud83d\udcc5 *DATA DE ENTREGA:* "+A.d(q.$1(o.h(d,"data_entrega")))+"\n")+("*TIPO DE ENTREGA:* "+A.d(q.$1(o.h(d,"entrega")))+"\n")+("*RESPONSAVEL:* "+A.d(q.$1(o.h(d,"responsavel")))+"\n")+"\n\ud83c\udfe6 *DADOS BANCARIOS:*\n"+("*BANCO:* "+A.d(q.$1(o.h(d,"banco")))+"\n")+("*AGENCIA:* "+A.d(q.$1(o.h(d,"agencia")))+"\n")+("*CONTA CORRENTE:* "+A.d(q.$1(o.h(d,"conta")))+"\n")+("*PIX:* "+t+"\n")+("*TITULAR DA CONTA:* "+A.d(q.$1(o.h(d,"favorecido")))+"\n")
return q.charCodeAt(0)==0?q:q},
aRG(d){var w,v=this.c
v.toString
w=A.di(new C.bBl(this,d),null,x.z)
A.an(v,!1).eb(w).bg(new C.bBm(this),x.a)},
HF(d,e){return this.aS1(d,e)},
aS1(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$HF=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:s=A.iB(4,"https://wa.me/?text="+t.agQ(d,e),B.aV,!1)
w=6
return A.c(Aa.l6(A.aH(s,0,null)),$async$HF)
case 6:w=g?3:5
break
case 3:w=7
return A.c(Ar.iC(A.aH(s,0,null),As.dM),$async$HF)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.a1H("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$HF,v)},
Gz(d,e){return this.aPq(d,e)},
aPq(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gz=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.bBi(e),o,null,!0,x.y),$async$Gz)
case 3:if(g!==!0){w=1
break}t=5
w=8
return A.c(C.c0W(r.a.c,d),$async$Gz)
case 8:if(r.c==null){w=1
break}r.aju("Manifesto exclu\xeddo com sucesso")
r.q(new C.bBj(r))
t=2
w=7
break
case 5:t=4
n=s.pop()
q=A.M(n)
if(r.c==null){w=1
break}r.a1H("Erro ao excluir manifesto: "+M.a2M(q),!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Gz,v)},
b0B(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aT(0,B.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.aK,10)],x.E)
u=this.z
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(B.bg,r,p,p)
return A.iH(p,A.h8(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,Ae.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista ou destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(Av.dc,r,p,p),p,p,new C.bBf(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a5,p,p,p,p),p,B.ah,new A.H(w.at,p,p,o,v,p,B.m),B.P,p,p,B.E,p)},
b0A(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.y(n)
n=w.ax.a===B.v?B.al:B.h
v=A.v(16)
u=w.go
u=A.a([new A.aT(0,B.Z,A.U(13,u.l()>>>16&255,u.l()>>>8&255,u.l()&255),B.aK,10)],x.E)
t=p.x
s=p.r
r=A.a9(s).i("a0<1,bN<f>>")
s=A.G(new A.a0(s,new C.bB9(),r),r.i("ar.E"))
r=A.S(o,o,w.cy,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
q=A.C(B.c5,B.l,o,20)
return A.A(o,A.dL(A.bu(o,new A.ej(4,A.v(8),B.eW),o,B.fz,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,r,"Filtrar por cliente",!0,!0,!1,o,q,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,!1,s,o,new C.bBa(p),o,o,o,t,x.N),B.j,o,o,new A.H(n,o,o,v,u,o,B.m),o,o,B.cJ,B.U,o,o,o)},
ajt(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=this.x==="TODOS"
v=!o
u=v?Ag.f5:Q.hQ
t=w.cy
u=A.C(u,A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255),p,80)
s=v?"Nenhum manifesto encontrado":"Nenhum manifesto cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.T,A.p(s,p,p,p,p,p,q==null?p:q.aO(t),p,p,p),B.a2],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando seu primeiro manifesto",p,p,p,p,p,o==null?p:o.aO(A.U(B.e.R(178.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255)),p,p,p))}if(v)u.push(A.fD(B.de,Ah.i9,new C.bB7(this),p))
return A.bx(A.W(u,B.k,B.aD,B.i,0,B.n),p,p)},
aKq(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="motorista",i="ciot",h="SIM (TAC)",g=l.c
g.toString
w=A.y(g)
g=A.v(16)
v=A.a([B.l,A.U(B.e.R(178.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)],x.O)
u=A.v(12)
t=J.R(d)
s=t.h(d,j)
s=s==null?k:J.eu(s)
v=A.A(k,A.bx(A.p(s===!0?J.nF(J.e(t.h(d,j),0)):"?",k,k,k,k,k,Aj.oV,k,k,k),k,k),B.j,k,k,new A.H(k,k,k,u,k,new A.is(B.dp,B.eV,B.cp,v,k,k),B.m),k,50,k,k,k,k,50)
u=t.h(d,j)
if(u==null)u="Sem nome"
s=w.ok
r=s.w
u=A.p(u,k,k,k,k,k,r==null?k:r.n3(B.am),k,k,k)
r=w.cy
q=A.C(B.c5,r,k,14)
s=s.Q
p=s==null
o=x.p
q=A.N(A.a([q,B.aM,A.ae(A.p(e,k,1,B.au,k,k,p?k:s.aO(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)
n=A.C(R.cZ,r,k,14)
m=t.h(d,"destino")
if(m==null)m="N/A"
v=A.a([v,B.bL,A.ae(A.W(A.a([u,B.bv,q,A.N(A.a([n,B.aM,A.ae(A.p(m,k,1,B.au,k,k,p?k:s.aO(r),k,k,k),1)],o),B.k,B.f,B.i,0,k)],o),B.y,B.f,B.i,0,B.n),1)],o)
if(t.h(d,i)!=null){u=J.h(t.h(d,i),h)?A.U(B.e.R(25.5),B.F.l()>>>16&255,B.F.l()>>>8&255,B.F.l()&255):A.U(B.e.R(25.5),B.a7.l()>>>16&255,B.a7.l()>>>8&255,B.a7.l()&255)
s=A.v(12)
r=J.h(t.h(d,i),h)?"TAC":"ETC"
v.push(A.A(k,A.p(r,k,k,k,k,k,A.S(k,k,J.h(t.h(d,i),h)?B.F:B.a7,k,k,k,k,k,k,k,k,11,k,k,B.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.j,k,k,new A.H(u,k,k,s,k,k,B.m),k,k,k,B.cf,k,k,k))}return A.A(k,A.cK(!1,B.P,!0,g,A.A(k,A.W(A.a([A.N(v,B.k,B.f,B.i,0,k),B.T,A.N(A.a([l.Q7(B.ch,Aw.f6,"Editar",new C.bBb(l,d)),l.Q7(B.l,Ab.k4,"Copiar",new C.bBc(l,d,e)),l.Q7(B.F,Ac.k5,"WhatsApp",new C.bBd(l,d,e)),l.Q7(B.t,Ak.eq,"Excluir",new C.bBe(l,d))],o),B.k,B.je,B.i,0,k)],o),B.y,B.f,B.i,0,B.n),B.j,k,k,k,k,k,k,B.E,k,k,k),B.j,w.at,2,k,k,k,k,k,B.aP),B.j,k,k,k,k,k,B.X,k,k,k,k)},
Q7(d,e,f,g){var w,v,u,t=null,s=this.c
s.toString
w=A.y(s).ax.a===B.v
s=w?B.A:B.h
v=A.v(8)
u=A.aO(w?B.H:B.L,B.q,1)
return A.ae(A.A(t,A.cK(!1,B.P,!0,t,A.cO(!1,A.v(8),!0,new A.a_(Af.qg,A.W(A.a([A.C(e,d,t,16),B.cR,A.p(f,t,1,B.au,t,t,A.S(t,t,d,t,t,t,t,t,t,t,t,10,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],x.p),B.k,B.f,B.S,0,B.n),t),t,!0,t,t,t,t,t,t,t,t,t,t,t,g,t,t,t,t,t,t,t),B.j,B.M,0,t,t,t,t,t,B.aP),B.j,t,t,new A.H(s,t,u,v,t,t,B.m),t,t,Al.qe,t,t,t,t),1)},
I(d){var w=this,v=null,u=A.y(d),t=u.ax.a===B.v,s=t?B.aF:B.h,r=w.y?B.cM:B.bg
s=A.cB(A.a([A.bh(v,v,v,A.C(r,t?B.h:B.l,v,v),v,v,new C.bBB(w),v,v,v,v)],x.p),s,v,v,0,v,v,v,D.aOk,v)
r=w.d
r===$&&A.b()
return A.cm(s,u.fx,A.lk(new C.bBC(w,u),r,x.D),v,v,Am.pc(B.l,An.eb,D.aOO,new C.bBD(w,d)))}}
C.a1K.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a1L.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFU()}}
C.S4.prototype={
l2(d,e){var w,v=B.c.a1(A.aR(e.a,"%",""))
if(v.length===0)return e.J7("")
w=B.c.iL(v,A.az("^0+",!0,!1,!1),"")+"%"
return new A.cp(w,A.iV(B.G,w.length),B.aR)}}
C.abq.prototype={
l2(d,e){return e.a53(e.b,e.a.toLowerCase())}}
var z=a.updateTypes(["~()","ah<~>()","AY(O)","A1(O)"])
C.aG2.prototype={
$0(){return C.aFv(this.a)},
$S:17}
C.aG3.prototype={
$0(){return A9.t5("/manifesto/s",this.a)},
$S:17}
C.aFL.prototype={
$0(){return C.aFl(this.a,this.b)},
$S:46}
C.aGj.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aFE(t.a,t.b,t.c),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:46}
C.aFQ.prototype={
$0(){var w=0,v=A.n(x.y),u,t=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(C.aFo(t.a,t.b),$async$$0)
case 3:u=!0
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:46}
C.aCx.prototype={
$0(){this.a.d=A.bA(this.b,!0,x.P)},
$S:0}
C.aCv.prototype={
$0(){this.a.e=A.bA(this.b,!0,x.P)},
$S:0}
C.aCw.prototype={
$0(){var w=this.a
w.f=A.bA(this.b,!0,x.P)
w.ch=null
w.fr.ba(0,B.a_)},
$S:0}
C.aC_.prototype={
$0(){this.b.r=this.a.a},
$S:0}
C.aCg.prototype={
$1(d){var w=this.a
w.q(new C.aCf(w,d))},
$S:36}
C.aCf.prototype={
$0(){var w=this.a,v=this.b===!0
w.cy=v
if(v)w.id.saf(0,w.xr.a.a)},
$S:0}
C.aCu.prototype={
$0(){var w,v,u=this.b,t=this.a,s=J.R(u),r=s.h(u,"nome")
if(r==null)r=""
t.k4.saf(0,r)
r=s.h(u,"placa_cavalo")
if(r==null)r=""
t.p1.saf(0,r)
r=s.h(u,"placa_reboque")
if(r==null)r=""
t.p2.saf(0,r)
r=s.h(u,"antt")
if(r==null)r=""
t.xr.saf(0,r)
r=s.h(u,"doc_cavalo")
if(r==null)r=""
t.y1.saf(0,r)
w=s.h(u,"tag")
if(w==null)w=""
s=s.h(u,"eixos")
v=s==null?null:J.K(s)
if(v==null)v=""
s=J.eu(w)&&v.length!==0?A.d(w)+" | "+v+" EIXOS":w
t.x2.saf(0,s)
Ap.c3W(t.Y,t.C,t.a5,t.a3,t.aK,u,t.ah)
M.c3X(u,new C.aCt(t),t.ok,t.d)
t.aLH()},
$S:0}
C.aCt.prototype={
$1(d){var w=this.a
w.cx=d
w.CW=J.e(B.d.fn(w.d,new C.aCs(d)),"nome")},
$S:38}
C.aCs.prototype={
$1(d){return J.h(J.e(d,"id"),this.a)},
$S:2}
C.aCj.prototype={
$1(d){var w=this.a
if(this.b===w.xr&&w.cy)w.id.saf(0,d)},
$S:6}
C.aCi.prototype={
$1(d){if(d==null||B.c.a1(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.aC8.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.aC9.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.aCh.prototype={
$0(){var w=this.a
return w.NK(w.dx.a.a)},
$S:0}
C.aCB.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.aCC.prototype={
$1(d){var w=this.a
return w.q(new C.aCA(w,d))},
$S:9}
C.aCA.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.aCD.prototype={
$1(d){var w=this.a
w.q(new C.aCz(w,d))},
$S:147}
C.aCz.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.db.saf(0,v)},
$S:0}
C.aCE.prototype={
$1(d){var w=this.a
w.q(new C.aCy(w,d))},
$S:147}
C.aCy.prototype={
$0(){var w=this.a,v=w.as=this.b
if(v==null)v=""
w.b0.saf(0,v)},
$S:0}
C.aC5.prototype={
$1(d){var w=null,v=J.R(d),u=J.K(v.h(d,"id"))
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.aC6.prototype={
$1(d){var w=this.a
w.q(new C.aC4(w,d))
if(d!=null)w.O8(d)},
$S:9}
C.aC4.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.ax=A.bp(u,null)
w=v.ay
if(w==null)w=""
v.dy.saf(0,w)
w=J.e(B.d.iG(v.e,new C.aC0(u),new C.aC1()),"nome")
if(w==null)w=""
v.fx.saf(0,w)
v.ay=J.e(B.d.iG(v.e,new C.aC2(u),new C.aC3()),"nome")},
$S:0}
C.aC0.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.aC1.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.aC2.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.aC3.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.aC7.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.aCd.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"cidade")
return A.cs(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.aCe.prototype={
$1(d){var w=this.a
w.q(new C.aCa(w,d,B.d.iG(w.f,new C.aCb(d),new C.aCc())))},
$S:9}
C.aCb.prototype={
$1(d){return J.h(J.e(d,"cidade"),this.a)},
$S:2}
C.aCc.prototype={
$0(){return A.B(x.N,x.z)},
$S:18}
C.aCa.prototype={
$0(){var w=this.a,v=w.ch=this.b
if(v==null)v=""
w.fr.saf(0,v)
w.at=J.e(this.c,"estado")},
$S:0}
C.aCp.prototype={
$1(d){var w=null,v=J.R(d),u=J.K(v.h(d,"id"))
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.aCq.prototype={
$1(d){var w=this.a
w.q(new C.aCo(w,d))},
$S:9}
C.aCo.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.cx=A.bp(v,null)
v=w.CW=J.e(B.d.iG(w.d,new C.aCm(v),new C.aCn()),"nome")
if(v==null)v=""
w.ok.saf(0,v)},
$S:0}
C.aCm.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.aCn.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.aCr.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.aCl.prototype={
$1(d){var w=this.a
w.q(new C.aCk(w,d))},
$S:9}
C.aCk.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.ah.saf(0,v)
w.adz()},
$S:0}
C.bsU.prototype={
$0(){this.a.e=A.bA(this.b,!0,x.P)},
$S:0}
C.bsO.prototype={
$0(){this.a.f=A.bA(this.b,!0,x.P)},
$S:0}
C.bsQ.prototype={
$0(){var w,v=this.a,u=A.bA(this.b,!0,x.P)
v.r=u
w=v.fx
if(!B.d.fz(u,new C.bsP(v))){v.at=null
w.ba(0,B.a_)}else{v=v.at
w.saf(0,v==null?"":v)}},
$S:0}
C.bsP.prototype={
$1(d){return J.h(J.e(d,"cidade"),this.a.at)},
$S:2}
C.bsD.prototype={
$1(d){var w=this.a
w.q(new C.bsC(w,d))},
$S:36}
C.bsC.prototype={
$0(){var w=this.a,v=this.b===!0
w.db=v
if(v)w.a_K()},
$S:0}
C.bsT.prototype={
$0(){var w,v,u,t,s,r,q="cliente_backup",p=this.b,o=J.R(p),n=o.h(p,"contratante"),m=n==null?null:J.K(n)
n=this.a
n.CW=B.d.p(D.BQ,m)?m:null
n.y=o.h(p,"ciot")
n.Q=o.h(p,"cliente_id")
n.as=o.h(p,q)
w=n.at=o.h(p,"filial")
if(w==null)w=""
n.fx.saf(0,w)
n.ax=o.h(p,"tipo_veiculo")
n.ay=J.e(B.d.iG(n.e,new C.bsR(p),new C.bsS()),"id")
w=o.h(p,q)
if(w==null)w=""
n.fy.saf(0,w)
w=o.h(p,"origem")
if(w==null)w=""
n.go.saf(0,w)
w=o.h(p,"cpf_motorista")
if(w==null)w=""
n.dy.saf(0,w)
w=o.h(p,"volumes")
if(w==null)w=""
n.id.saf(0,w)
w=n.k1
v=o.h(p,"antt_carreta")
w.saf(0,v==null?"":v)
v=o.h(p,"cpf_cnpj_tag")
if(v==null)v=""
n.k2.saf(0,v)
v=o.h(p,"frete_minimo")
if(v==null)v=""
n.k3.saf(0,v)
v=o.h(p,"destino")
if(v==null)v=""
n.k4.saf(0,v)
v=o.h(p,"motorista")
if(v==null)v=""
n.ok.saf(0,v)
v=o.h(p,"placa_cavalo")
if(v==null)v=""
n.p2.saf(0,v)
v=o.h(p,"placa_carreta")
if(v==null)v=""
n.p3.saf(0,v)
v=o.h(p,"observacao")
if(v==null)v=""
n.p4.saf(0,v)
v=o.h(p,"tabela_frete")
if(v==null)v=""
n.R8.saf(0,v)
v=o.h(p,"valor")
if(v==null)v=""
n.RG.saf(0,v)
v=o.h(p,"porcentagem")
if(v==null)v=""
n.rx.saf(0,v)
v=o.h(p,"data_coleta")
if(v==null)v=""
n.ry.saf(0,v)
v=o.h(p,"data_entrega")
if(v==null)v=""
n.to.saf(0,v)
v=o.h(p,"entrega")
if(v==null)v=""
n.x1.saf(0,v)
v=o.h(p,"rota")
if(v==null)v=""
n.x2.saf(0,v)
v=o.h(p,"tag")
if(v==null)v=""
n.xr.saf(0,v)
v=n.y1
u=o.h(p,"antt_cavalo")
if(u==null)u=o.h(p,"antt")
v.saf(0,u==null?"":u)
u=n.y2
t=o.h(p,"doc_antt")
u.saf(0,t==null?"":t)
t=o.h(p,"responsavel")
if(t==null)t=""
n.b3.saf(0,t)
t=o.h(p,"tributos")
if(t==null)t=""
n.b0.saf(0,t)
t=n.z=o.h(p,"desconto")
if(t==null)t=""
n.C.saf(0,t)
t=o.h(p,"banco")
if(t==null)t=""
n.Y.saf(0,t)
t=o.h(p,"agencia")
if(t==null)t=""
n.a3.saf(0,t)
t=o.h(p,"conta")
if(t==null)t=""
n.ah.saf(0,t)
t=o.h(p,"tipo_pix")
if(t==null)t=""
n.a5.saf(0,t)
t=o.h(p,"chave_pix")
if(t==null)t=""
n.aK.saf(0,t)
t=o.h(p,"favorecido")
if(t==null)t=""
n.aI.saf(0,t)
s=B.c.a1(v.a.a)
r=B.c.a1(w.a.a)
if(s.length!==0&&r.length!==0&&s===r)n.db=!0
if(B.c.a1(u.a.a).length===0){w=n.y
if(w==="SIM (TAC)"){p=o.h(p,"tac_cpf")
u.saf(0,p==null?"":p)}else if(w==="N\xc3O (ETC)"){p=o.h(p,"etc_cnpj")
u.saf(0,p==null?"":p)}}n.cy=!1},
$S:0}
C.bsR.prototype={
$1(d){return J.h(J.e(d,"nome"),J.e(this.a,"tipo_veiculo"))},
$S:2}
C.bsS.prototype={
$0(){return A.D(["id",null],x.N,x.z)},
$S:18}
C.bsF.prototype={
$1(d){var w=this.a
if(this.b===w.y1&&w.db)w.a_K()},
$S:6}
C.bsE.prototype={
$1(d){if(d==null||B.c.a1(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bsv.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bsw.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bsm.prototype={
$0(){},
$S:0}
C.bsY.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bsZ.prototype={
$1(d){var w=this.a
return w.q(new C.bsX(w,d))},
$S:9}
C.bsX.prototype={
$0(){return this.a.CW=this.b},
$S:0}
C.bt_.prototype={
$1(d){var w=this.a
w.q(new C.bsW(w,d))},
$S:147}
C.bsW.prototype={
$0(){var w=this.a,v=w.y=this.b
if(v==null)v=""
w.dx.saf(0,v)},
$S:0}
C.bt0.prototype={
$1(d){var w=this.a
w.q(new C.bsV(w,d))},
$S:147}
C.bsV.prototype={
$0(){var w=this.a,v=w.z=this.b
if(v==null)v=""
w.C.saf(0,v)},
$S:0}
C.bt1.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bss.prototype={
$1(d){var w=null,v=J.R(d),u=J.K(v.h(d,"id"))
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.bst.prototype={
$1(d){var w=this.a
w.q(new C.bsr(w,d))
if(d!=null)w.GK(d)},
$S:9}
C.bsr.prototype={
$0(){var w,v=this.a,u=this.b
u.toString
v.Q=A.bp(u,null)
w=v.as
if(w==null)w=""
v.fr.saf(0,w)
w=J.e(B.d.iG(v.f,new C.bsn(u),new C.bso()),"nome")
if(w==null)w=""
v.fy.saf(0,w)
v.as=J.e(B.d.iG(v.f,new C.bsp(u),new C.bsq()),"nome")},
$S:0}
C.bsn.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.bso.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.bsp.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.bsq.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.bsu.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bsA.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"cidade")
return A.cs(A.p(v.h(d,"cidade"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.bsB.prototype={
$1(d){var w=this.a
w.q(new C.bsx(w,d,B.d.iG(w.r,new C.bsy(d),new C.bsz())))},
$S:9}
C.bsy.prototype={
$1(d){return J.h(J.e(d,"cidade"),this.a)},
$S:2}
C.bsz.prototype={
$0(){return A.B(x.N,x.z)},
$S:18}
C.bsx.prototype={
$0(){var w=this.a,v=w.at=this.b
if(v==null)v=""
w.fx.saf(0,v)
v=J.e(this.c,"estado")
w.ch=v==null?"":v},
$S:0}
C.bsL.prototype={
$1(d){var w=null,v=J.R(d),u=J.K(v.h(d,"id"))
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.N)},
$S:66}
C.bsM.prototype={
$1(d){var w=this.a
w.q(new C.bsK(w,d))},
$S:9}
C.bsK.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.ay=A.bp(v,null)
v=w.ax=J.e(B.d.iG(w.e,new C.bsI(v),new C.bsJ()),"nome")
if(v==null)v=""
w.p1.saf(0,v)},
$S:0}
C.bsI.prototype={
$1(d){return J.K(J.e(d,"id"))===this.a},
$S:2}
C.bsJ.prototype={
$0(){return A.D(["nome",""],x.N,x.z)},
$S:18}
C.bsN.prototype={
$1(d){return d==null||d.length===0?"Campo obrigat\xf3rio":null},
$S:3}
C.bsH.prototype={
$1(d){var w=this.a
w.q(new C.bsG(w,d))},
$S:9}
C.bsG.prototype={
$0(){var w=this.a,v=this.b
if(v==null)v=""
w.a5.saf(0,v)
w.Z_()},
$S:0}
C.bBE.prototype={
$0(){var w=0,v=A.n(x.H),u=this
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.a.q1(),$async$$0)
case 2:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
C.bBq.prototype={
$1(d){return J.K(J.e(d,"user_id"))===this.a.a.d},
$S:2}
C.bBr.prototype={
$1(d){var w,v,u,t=J.R(d),s=t.h(d,"last_update"),r=s==null?t.h(d,"updated_at"):s,q=r==null?"":r
try{w=A.m1(q).xb()
v=this.a.bk(w)
t=B.b.aQ(v.a,36e8)
return t<48}catch(u){return!0}},
$S:2}
C.bBs.prototype={
$2(d,e){var w,v,u,t,s="last_update",r="updated_at",q=J.R(d),p=q.h(d,s)
q=p==null?q.h(d,r):p
u=A.lf(q==null?"":q)
w=u==null?A.cg(2000,1,1,0,0,0,0):u
q=J.R(e)
p=q.h(e,s)
q=p==null?q.h(e,r):p
t=A.lf(q==null?"":q)
v=t==null?A.cg(2000,1,1,0,0,0,0):t
return J.j6(v,w)},
$S:20}
C.bBt.prototype={
$1(d){var w=J.e(d,"empresa_nome")
return w==null?"":w},
$S:149}
C.bBu.prototype={
$0(){var w,v,u,t,s,r,q=this.a
q.e=this.b
w=A.a(["TODOS"],x.s)
for(t=this.c,s=t.length,r=0;r<t.length;t.length===s||(0,A.Q)(t),++r){v=t[r]
u=v
J.dp(w,u)}q.r=w},
$S:0}
C.bB5.prototype={
$0(){var w=this.a,v=w.e,u=A.a9(v).i("av<1>")
v=A.G(new A.av(v,new C.bB4(w),u),u.i("r.E"))
w.f=v},
$S:0}
C.bB4.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"motorista")
r=J.K(r==null?"":r)
w=s.h(d,"destino")
w=J.K(w==null?"":w)
s=s.h(d,"empresa_nome")
v=J.K(s==null?"":s)
u=B.c.p(r.toLowerCase(),"".toLowerCase())||B.c.p(w.toLowerCase(),"".toLowerCase())
s=this.a.x
t=s==="TODOS"||v===s
return u&&t},
$S:2}
C.bBo.prototype={
$1(d){return B.c.a1(J.K(d==null?"":d))},
$S:54}
C.bBp.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"R$"
if(B.c.cq(w,"R$"))return w
return"R$ "+w},
$S:54}
C.bBn.prototype={
$1(d){var w=this.a.$1(d)
if(w.length===0)return"%"
if(B.c.i5(w,"%"))return w
return w+"%"},
$S:54}
C.bBl.prototype={
$1(d){var w=J.e(this.b,"id"),v=this.a.a
return new C.AY(v.c,v.d,w,null)},
$S:z+2}
C.bBm.prototype={
$1(d){var w=this.a
w.q(new C.bBk(w))},
$S:21}
C.bBk.prototype={
$0(){var w=this.a
w.d=w.q1()},
$S:0}
C.bBi.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(Ay.dd,B.t,w,w),B.W,A7.dG],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o manifesto "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.bBg(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(A7.cS,new C.bBh(d),A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.v(8),B.o),w,w,w,w,w))],u),w,s,w,new A.am(v,B.o),t)},
$S:12}
C.bBg.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bBh.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bBj.prototype={
$0(){var w=this.a
w.d=w.q1()},
$S:0}
C.bBf.prototype={
$0(){this.a.z.ba(0,B.a_)},
$S:0}
C.bB9.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bBa.prototype={
$1(d){var w=this.a
w.q(new C.bB8(w,d))},
$S:9}
C.bB8.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.x=v
w.Nh()},
$S:0}
C.bB7.prototype={
$0(){var w=this.a
w.q(new C.bB6(w))},
$S:0}
C.bB6.prototype={
$0(){var w=this.a
w.z.ba(0,B.a_)
w.x="TODOS"
w.Nh()},
$S:0}
C.bBb.prototype={
$0(){return this.a.aRG(this.b)},
$S:0}
C.bBc.prototype={
$0(){var w=this.a
A.k_(new A.j9(w.agQ(this.b,this.c)))
w.aju("Manifesto copiado para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.bBd.prototype={
$0(){return this.a.HF(this.b,this.c)},
$S:0}
C.bBe.prototype={
$0(){var w=this.b,v=J.R(w),u=v.h(w,"id")
w=v.h(w,"motorista")
if(w==null)w="Sem nome"
return this.a.Gz(u,w)},
$S:0}
C.bBB.prototype={
$0(){var w=this.a
w.q(new C.bBA(w))},
$S:0}
C.bBA.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.z.ba(0,B.a_)},
$S:0}
C.bBC.prototype={
$2(d,e){var w,v,u,t,s,r,q=null
if(e.a===B.eX)return B.be
else if(e.c!=null){w=this.b
v=w.cy
return A.bx(A.W(A.a([A.C(B.aw,A.U(B.e.R(76.5),v.l()>>>16&255,v.l()>>>8&255,v.l()&255),q,60),B.T,A.p("Erro ao carregar manifestos",q,q,q,q,q,w.ok.w,q,q,q)],x.p),B.k,B.aD,B.i,0,B.n),q,q)}w=this.a
if(w.e.length===0)return w.ajt()
v=x.p
u=A.a([],v)
if(w.y)u.push(w.b0B())
if(!w.y)u.push(w.b0A())
u.push(B.a2)
t=w.f.length
s=this.b
r=s.ok.Q
s=r==null?q:r.aO(s.cy)
u.push(new A.a_(B.cJ,A.N(A.a([A.p(""+t+" manifesto(s) encontrado(s)",q,q,q,q,q,s,q,q,q)],v),B.k,B.f,B.i,0,q),q))
u.push(B.a2)
v=w.f.length
u.push(A.ae(v===0?w.ajt():Aq.kd(new C.bBz(w),v,B.E,!1),1))
return A.W(u,B.k,B.f,B.i,0,B.n)},
$S:113}
C.bBz.prototype={
$2(d,e){var w=this.a,v=w.f[e]
return A.lk(new C.bBw(w,v,e),w.Hf(J.e(v,"cliente_id")),x.N)},
$S:902}
C.bBw.prototype={
$2(d,e){var w=e.b
if(w==null)w="Carregando..."
return this.a.aKq(this.b,w,this.c)},
$S:903}
C.bBD.prototype={
$0(){var w=this.a,v=A.di(new C.bBx(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.bBy(w),x.a)},
$S:0}
C.bBx.prototype={
$1(d){var w=this.a.a
return new C.A1(w.c,w.d,w.e,null)},
$S:z+3}
C.bBy.prototype={
$1(d){var w=this.a
w.q(new C.bBv(w))},
$S:21}
C.bBv.prototype={
$0(){var w=this.a
w.d=w.q1()},
$S:0};(function aliases(){var w=C.W3.prototype
w.aDC=w.k
w=C.a1j.prototype
w.aFs=w.k
w=C.a1K.prototype
w.aFU=w.k
w=C.a1L.prototype
w.aFV=w.k})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.MY.prototype,"gaLw","adz",0)
w(v,"gb6W","R3",1)
w(v=C.Xi.prototype,"gaJc","Nm",1)
w(v,"gaJd","Z_",0)
w(C.Yl.prototype,"gaIU","Nh",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[C.aG2,C.aG3,C.aFL,C.aGj,C.aFQ,C.aCx,C.aCv,C.aCw,C.aC_,C.aCf,C.aCu,C.aCh,C.aCB,C.aCA,C.aCz,C.aCy,C.aC4,C.aC1,C.aC3,C.aCc,C.aCa,C.aCo,C.aCn,C.aCk,C.bsU,C.bsO,C.bsQ,C.bsC,C.bsT,C.bsS,C.bsm,C.bsY,C.bsX,C.bsW,C.bsV,C.bt1,C.bsr,C.bso,C.bsq,C.bsz,C.bsx,C.bsK,C.bsJ,C.bsG,C.bBE,C.bBu,C.bB5,C.bBk,C.bBg,C.bBh,C.bBj,C.bBf,C.bB8,C.bB7,C.bB6,C.bBb,C.bBc,C.bBd,C.bBe,C.bBB,C.bBA,C.bBD,C.bBv])
v(A.Y,[C.A1,C.AY,C.xj])
v(A.aa,[C.W3,C.a1j,C.a1K])
u(C.MY,C.W3)
v(A.dg,[C.aCg,C.aCt,C.aCs,C.aCj,C.aCi,C.aC8,C.aC9,C.aCC,C.aCD,C.aCE,C.aC5,C.aC6,C.aC0,C.aC2,C.aC7,C.aCd,C.aCe,C.aCb,C.aCp,C.aCq,C.aCm,C.aCr,C.aCl,C.bsP,C.bsD,C.bsR,C.bsF,C.bsE,C.bsv,C.bsw,C.bsZ,C.bt_,C.bt0,C.bss,C.bst,C.bsn,C.bsp,C.bsu,C.bsA,C.bsB,C.bsy,C.bsL,C.bsM,C.bsI,C.bsN,C.bsH,C.bBq,C.bBr,C.bBt,C.bB4,C.bBo,C.bBp,C.bBn,C.bBl,C.bBm,C.bBi,C.bB9,C.bBa,C.bBx,C.bBy])
u(C.Xi,C.a1j)
u(C.a1L,C.a1K)
u(C.Yl,C.a1L)
v(A.fd,[C.bBs,C.bBC,C.bBz,C.bBw])
v(A.d1,[C.S4,C.abq])
w(C.W3,A.cn)
w(C.a1j,A.cn)
w(C.a1K,A.cn)
w(C.a1L,Ai.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A1":{"Y":[],"o":[]},"MY":{"aa":["A1"]},"AY":{"Y":[],"o":[]},"Xi":{"aa":["AY"]},"xj":{"Y":[],"o":[]},"Yl":{"aa":["xj"]},"S4":{"d1":[]},"abq":{"d1":[]}}'))
var y={i:"Salvo neste aparelho (modo offline). Ser\xe1 enviado automaticamente quando a conex\xe3o voltar.",m:"Usar o mesmo ANTT informado no cavalo para a carreta",j:"https://api-omnilog.omnyatech.com.br/api/manifesto/"}
var x=(function rtii(){var w=A.X
return{r:w("bN<f>"),E:w("w<aT>"),O:w("w<P>"),t:w("w<V<f,@>>"),s:w("w<f>"),V:w("w<d1>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),f:w("V<f,f>"),P:w("V<f,@>"),a:w("bC"),N:w("f"),q:w("fb"),y:w("J"),z:w("@"),h:w("V<f,@>?"),X:w("I?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.IR=new A.ab(61840,"MaterialIcons",!1)
D.IT=new A.ab(61919,"MaterialIcons",!1)
D.IU=new A.ab(61950,"MaterialIcons",!1)
D.IY=new A.ab(62156,"MaterialIcons",!1)
D.J4=new A.ab(984639,"MaterialIcons",!1)
D.J5=new A.ab(984739,"MaterialIcons",!1)
D.aO3=new A.a7("CPF",null,null,null,null,null,null,null,null,null,null)
D.abC=new A.bN("CPF",!0,D.aO3,B.cr,null,x.r)
D.aOw=new A.a7("CNPJ",null,null,null,null,null,null,null,null,null,null)
D.abG=new A.bN("CNPJ",!0,D.aOw,B.cr,null,x.r)
D.aPF=new A.a7("CELULAR",null,null,null,null,null,null,null,null,null,null)
D.abH=new A.bN("CELULAR",!0,D.aPF,B.cr,null,x.r)
D.aNZ=new A.a7("E-MAIL",null,null,null,null,null,null,null,null,null,null)
D.abD=new A.bN("E-MAIL",!0,D.aNZ,B.cr,null,x.r)
D.aPz=new A.a7("CHAVE ALEAT\xd3RIA",null,null,null,null,null,null,null,null,null,null)
D.abI=new A.bN("CHAVE ALEAT\xd3RIA",!0,D.aPz,B.cr,null,x.r)
D.NS=w([D.abC,D.abG,D.abH,D.abD,D.abI],A.X("w<bN<f>>"))
D.BQ=w(["LTM","CIA CARGAS","TMRC"],x.s)
D.aNo=new A.a7("Novo Manifesto",null,B.b4,null,null,null,null,null,null,null,null)
D.aOk=new A.a7("CTE / Manifesto",null,B.b4,null,null,null,null,null,null,null,null)
D.aOO=new A.a7("Novo manifesto",null,null,null,null,null,null,null,null,null,null)
D.a2R=new A.a7("Selecione uma filial (opcional)",null,null,null,null,null,null,null,null,null,null)
D.aPA=new A.a7("CADASTRAR MANIFESTO",null,W.i8,null,null,null,null,null,null,null,null)
D.aR3=new A.a7("ATUALIZAR",null,W.i8,null,null,null,null,null,null,null,null)
D.aRb=new A.a7("Editar Manifesto",null,B.b4,null,null,null,null,null,null,null,null)
D.aRl=new A.a7("Buscar Motorista por CPF",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["WiK3KLKQ4h8c/2dxlqF7OuUOlCI="]=a.current})($__dart_deferred_initializers__);