((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,R,S,G,T,U,H,V,W,X,Y,Z,C={
aFt(d,e){return C.cil(d,e)},
cil(a1,a2){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$aFt=A.j(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=A.aH("https://api-omnilog.omnyatech.com.br/api/lembrete/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
i=x.N
h=A.D(["Authorization","Bearer "+a1,"Content-Type","application/json"],i,i)
w=7
return A.c(A.f4(d,B.O.fT(A.D(["user_id",a2],i,x.S),null),h),$async$aFt)
case 7:q=a5
p=new A.aj(Date.now(),0,!1)
p.bl(r)
h=q
o=F.jz(A.b3(A.b2(h.e)).al(0,h.w))
i=q.b
if(i>=200&&i<300&&F.Fl(o))try{g=J.e(o,"data")
n=g==null?[]:g
i=A.bA(n,!0,x.P)
u=i
w=1
break}catch(a3){m=A.M(a3)
i=A.at("Erro ao converter dados de lembretes: "+A.d(m))
throw A.i(i)}if(o!=null&&J.e(o,"message")!=null)e=J.e(o,"message")
else{i=q
e="Falha em /lembrete/s: "+q.b+" \u2013 "+A.b3(A.b2(i.e)).al(0,i.w)}l=e
i=A.at(l)
throw A.i(i)
t=2
w=6
break
case 4:t=3
a0=s.pop()
k=A.M(a0)
j=A.bn(a0)
throw a0
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFt,v)},
aFs(d,e,f){return C.cik(d,e,f)},
cik(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aFs=A.j(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=""+d
i=A.aH(y.d+j+"?user_id="+f,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
l=x.N
w=7
return A.c(A.dv(i,A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aFs)
case 7:q=a0
p=new A.aj(Date.now(),0,!1)
p.bl(r)
l=q.b
if(l>=200&&l<300){l=q
o=F.jz(A.b3(A.b2(l.e)).al(0,l.w))
if(J.dG(o,"success")&&J.f(J.e(o,"success"),!0)){j=x.h.a(J.e(o,"data"))
u=j
w=1
break}else if(J.dG(o,"id")){u=o
w=1
break}}if(q.b===404){u=null
w=1
break}j=A.at("Erro em GET /lembrete/"+j+": "+q.b+" \u2013 "+J.e0(q))
throw A.i(j)
t=2
w=6
break
case 4:t=3
h=s.pop()
n=A.M(h)
m=A.bn(h)
throw h
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFs,v)},
aFj(d,e){return C.cic(d,e)},
cic(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFj=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.d,0,null)
k=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f4(l,B.O.fT(d,null),n),$async$aFj)
case 7:k=g
q=new A.aj(Date.now(),0,!1)
q.bl(r)
n=k.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.at("Erro ao criar: "+k.go_(0))
throw A.i(n)
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.M(j)
o=A.bn(j)
n=k
if(n!=null)A.b3(A.b2(n.e)).al(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFj,v)},
aFC(d,e,f){return C.cit(d,e,f)},
cit(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aFC=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:j=A.aH(y.d+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
l=x.N
l=A.D(["Authorization","Bearer "+f,"Content-Type","application/json"],l,l)
w=7
return A.c(A.nB(j,B.O.fT(d,null),l),$async$aFC)
case 7:q=h
p=new A.aj(Date.now(),0,!1)
p.bl(r)
l=q.b
o=l>=200&&l<300
u=o
w=1
break
t=2
w=6
break
case 4:t=3
i=s.pop()
n=A.M(i)
m=A.bn(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFC,v)},
aFm(d,e){return C.cif(d,e)},
cif(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aFm=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:j=A.aH(y.d+d,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
l=x.N
w=7
return A.c(A9.jx(j,A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aFm)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
l=q.b
o=l>=200&&l<300
u=o
w=1
break
t=2
w=6
break
case 4:t=3
i=s.pop()
n=A.M(i)
m=A.bn(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFm,v)},
aFo(d,e,f){return C.cih(d,e,f)},
cih(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aFo=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=A.aH(y.d+e+"/done",0,null)
j=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
m=A.D(["Authorization","Bearer "+f,"Content-Type","application/json"],n,n)
w=7
return A.c(C.cC9(k,B.O.fT(A.D(["feito",d],n,x.y),null),m),$async$aFo)
case 7:j=h
q=new A.aj(Date.now(),0,!1)
q.bl(r)
n=j.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.at("Erro ao atualizar: "+j.go_(0))
throw A.i(n)
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.M(i)
o=A.bn(i)
n=j
if(n!=null)A.b3(A.b2(n.e)).al(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFo,v)},
ciP(d,e){return A.kE("lembretes",new C.aG_(d,e),null,null,!0)},
ciO(d,e,f){return C.AB("lembretes",d,new C.aFZ(e,d,f))},
ciz(d,e){return E.fZ(d,null,"lembretes",new C.aFJ(e,d),"criar")},
ciZ(d,e,f){return E.fZ(d,e,"lembretes",new C.aGh(f,e,d),"editar")},
ciJ(d,e,f){return E.fZ(A.D(["feito",d],x.N,x.z),e,"lembretes",new C.aFT(f,e,d),"editar")},
ciF(d,e){return E.fZ(null,d,"lembretes",new C.aFO(e,d),"excluir")},
aG_:function aG_(d,e){this.a=d
this.b=e},
aFZ:function aFZ(d,e,f){this.a=d
this.b=e
this.c=f},
aFJ:function aFJ(d,e){this.a=d
this.b=e},
aGh:function aGh(d,e,f){this.a=d
this.b=e
this.c=f},
aFT:function aFT(d,e,f){this.a=d
this.b=e
this.c=f},
aFO:function aFO(d,e){this.a=d
this.b=e},
A_:function A_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W1:function W1(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=!0
_.Q=null
_.as=!0
_.cC$=j
_.a6$=k
_.c=_.a=null},
bga:function bga(d,e){this.a=d
this.b=e},
bgb:function bgb(){},
bgc:function bgc(d){this.a=d},
bgd:function bgd(d,e){this.a=d
this.b=e},
bge:function bge(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgk:function bgk(){},
bgf:function bgf(){},
bgg:function bgg(d){this.a=d},
bgh:function bgh(){},
bg1:function bg1(){},
bg0:function bg0(d){this.a=d},
bg_:function bg_(d,e){this.a=d
this.b=e},
bfZ:function bfZ(d,e){this.a=d
this.b=e},
bg7:function bg7(d){this.a=d},
bg6:function bg6(d,e){this.a=d
this.b=e},
bg8:function bg8(d){this.a=d},
bg5:function bg5(d,e){this.a=d
this.b=e},
bg9:function bg9(d,e){this.a=d
this.b=e},
bg4:function bg4(d,e){this.a=d
this.b=e},
bg3:function bg3(d,e){this.a=d
this.b=e},
bg2:function bg2(d,e,f){this.a=d
this.b=e
this.c=f},
bgi:function bgi(d){this.a=d},
a0J:function a0J(){},
AW:function AW(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Xg:function Xg(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=!0
_.Q=_.z=null
_.as=!0
_.at=!1
_.cC$=j
_.a6$=k
_.c=_.a=null},
bs5:function bs5(d){this.a=d},
bs6:function bs6(){},
brE:function brE(d){this.a=d},
brR:function brR(d,e){this.a=d
this.b=e},
brS:function brS(){},
brT:function brT(d){this.a=d},
brU:function brU(d){this.a=d},
brV:function brV(d){this.a=d},
brW:function brW(){},
brX:function brX(){},
brY:function brY(){},
brZ:function brZ(d){this.a=d},
bs_:function bs_(){},
bs0:function bs0(){},
bs1:function bs1(d){this.a=d},
bs2:function bs2(){},
brI:function brI(){},
brH:function brH(d){this.a=d},
brG:function brG(d,e){this.a=d
this.b=e},
brF:function brF(d,e){this.a=d
this.b=e},
brO:function brO(d){this.a=d},
brN:function brN(d,e){this.a=d
this.b=e},
brP:function brP(d){this.a=d},
brM:function brM(d,e){this.a=d
this.b=e},
brQ:function brQ(d,e){this.a=d
this.b=e},
brL:function brL(d,e){this.a=d
this.b=e},
brK:function brK(d,e){this.a=d
this.b=e},
brJ:function brJ(d,e,f){this.a=d
this.b=e
this.c=f},
bs3:function bs3(d){this.a=d},
bs4:function bs4(d){this.a=d},
a1i:function a1i(){},
cn1(d,e,f){return new C.x7(d,e,f,null)},
x7:function x7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Yf:function Yf(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.e=e
_.f=null
_.r=f
_.w=g
_.x=h
_.y=!1
_.z=!0
_.Q=i
_.fD$=j
_.fE$=k
_.cC$=l
_.a6$=m
_.c=_.a=null},
bzN:function bzN(d){this.a=d},
bzh:function bzh(d){this.a=d},
bz8:function bz8(d,e){this.a=d
this.b=e},
bzq:function bzq(d){this.a=d},
bzr:function bzr(){},
bzt:function bzt(d){this.a=d},
bzx:function bzx(){},
bzo:function bzo(d,e){this.a=d
this.b=e},
bzp:function bzp(d){this.a=d},
bzk:function bzk(d){this.a=d},
bzi:function bzi(d){this.a=d},
bzj:function bzj(d){this.a=d},
bzl:function bzl(){},
bzm:function bzm(d){this.a=d},
bzn:function bzn(d){this.a=d},
bzs:function bzs(d){this.a=d},
bzg:function bzg(d){this.a=d},
bza:function bza(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bzb:function bzb(d,e,f){this.a=d
this.b=e
this.c=f},
bz9:function bz9(d,e,f){this.a=d
this.b=e
this.c=f},
bzc:function bzc(d,e){this.a=d
this.b=e},
bzd:function bzd(d,e){this.a=d
this.b=e},
bze:function bze(d,e){this.a=d
this.b=e},
bzf:function bzf(d,e){this.a=d
this.b=e},
bzy:function bzy(d,e){this.a=d
this.b=e},
bzz:function bzz(d){this.a=d},
bzu:function bzu(){},
bzv:function bzv(d){this.a=d},
bzw:function bzw(d){this.a=d},
bzJ:function bzJ(d){this.a=d},
bzI:function bzI(d){this.a=d},
bzK:function bzK(d){this.a=d},
bzH:function bzH(d){this.a=d},
bzL:function bzL(d,e){this.a=d
this.b=e},
bzG:function bzG(d){this.a=d},
bzC:function bzC(d,e){this.a=d
this.b=e},
bzB:function bzB(d){this.a=d},
bzA:function bzA(d){this.a=d},
bzD:function bzD(d){this.a=d},
bzM:function bzM(d,e){this.a=d
this.b=e},
bzE:function bzE(d){this.a=d},
bzF:function bzF(d){this.a=d},
a1D:function a1D(){},
a1E:function a1E(){},
Gi:function Gi(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.a=p
_.$ti=q},
WB:function WB(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bn3:function bn3(d){this.a=d},
bn2:function bn2(d){this.a=d},
EE:function EE(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
as5:function as5(d){this.d=d
this.c=this.a=null},
bEC:function bEC(d){this.a=d},
bEB:function bEB(d){this.a=d},
bEA:function bEA(d){this.a=d},
as7:function as7(d){var _=this
_.dy=_.dx=null
_.fr=!1
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=null
_.E$=0
_.B$=d
_.aU$=_.b6$=0},
bEG:function bEG(d,e){this.a=d
this.b=e},
It:function It(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.as=k
_.at=l
_.ax=m
_.ch=n
_.CW=o
_.cx=p
_.cy=q
_.db=r
_.dx=s
_.dy=t
_.fr=u
_.a=v
_.$ti=w},
Z6:function Z6(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bEF:function bEF(d,e){this.a=d
this.b=e},
bEE:function bEE(d){this.a=d},
EF:function EF(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.a=p},
as6:function as6(d){this.d=d
this.c=this.a=null},
bED:function bED(d){this.a=d},
as8:function as8(d){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.E$=0
_.B$=d
_.aU$=_.b6$=0},
bEx:function bEx(d,e,f,g,h,i,j,k,l,m){var _=this
_.y=d
_.Q=_.z=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m},
bEy:function bEy(d){this.a=d},
bEz:function bEz(d){this.a=d},
aZn(d,e,f,g,h,i,j,k){return new C.Iu(j,e,f,d,i,h,g,null,k.i("Iu<0>"))},
bEH:function bEH(d,e){this.a=d
this.b=e},
Iu:function Iu(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.at=h
_.ax=i
_.ay=j
_.a=k
_.$ti=l},
Lf:function Lf(d,e){var _=this
_.d=null
_.e=$
_.wz$=d
_.c=_.a=null
_.$ti=e},
as9:function as9(d){this.a=d},
a20:function a20(){},
cpf(d,e){d.W(e.i("cux<0>"))
return null},
afo:function afo(){},
Sb:function Sb(){},
c4q(d,e,f,g,h,i,j,k,l){return new C.CZ(k,i,!1,g,!1,e,f,h,null,l.i("CZ<0>"))},
CZ:function CZ(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l
_.$ti=m},
Lg:function Lg(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.wz$=d
_.l_$=e
_.jd$=f
_.lO$=g
_.lP$=h
_.na$=i
_.pe$=j
_.nb$=k
_.pf$=l
_.zd$=m
_.DB$=n
_.o7$=o
_.nc$=p
_.nd$=q
_.cC$=r
_.a6$=s
_.c=_.a=null
_.$ti=t},
LO:function LO(){},
LP:function LP(){},
a24:function a24(){},
cC9(d,e,f){return A.EX(new C.bSJ(d,f,e,null),x.I)},
bSJ:function bSJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bWs(d){var w
d.W(x.T)
w=A.y(d)
return w.aU},
AB(d,e,f){return C.cjD(d,e,f)},
cjD(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n
var $async$AB=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=$.ha()
w=o.a===B.c3&&e>0?3:4
break
case 3:t=6
w=9
return A.c(f.$0(),$async$AB)
case 9:r=h
w=10
return A.c(A.nl(),$async$AB)
case 10:q=h
w=r!=null&&q!=null?11:12
break
case 11:w=13
return A.c(q.Fl(d,A.a([r],x.X)),$async$AB)
case 13:case 12:u=r
w=1
break
t=2
w=8
break
case 6:t=5
n=s.pop()
w=14
return A.c(o.pL(),$async$AB)
case 14:if(h)throw n
w=8
break
case 5:w=2
break
case 8:case 4:w=15
return A.c(A.nl(),$async$AB)
case 15:q=h
u=q==null?null:q.wW(d,e)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$AB,v)}},D,I,K,A_,E,L,A0,M,N,A1,O,A2,A3,A4,A5,A6,A7,A8,A9,P,Aa,Q
J=c[1]
A=c[0]
B=c[2]
F=c[71]
R=c[122]
S=c[92]
G=c[69]
T=c[173]
U=c[78]
H=c[114]
V=c[121]
W=c[175]
X=c[171]
Y=c[72]
Z=c[118]
C=a.updateHolder(c[13],C)
D=c[167]
I=c[43]
K=c[53]
A_=c[170]
E=c[44]
L=c[174]
A0=c[132]
M=c[168]
N=c[162]
A1=c[172]
O=c[76]
A2=c[77]
A3=c[157]
A4=c[156]
A5=c[100]
A6=c[145]
A7=c[116]
A8=c[130]
A9=c[80]
P=c[124]
Aa=c[123]
Q=c[169]
C.A_.prototype={
a_(){var w=$.ag()
return new C.W1(new A.aY(null,x.w),new A.ac(B.p,w),new A.ac(B.p,w),A.B(x.N,x.D),A.a([],x.X),A.bb(x.S),null,null)}}
C.W1.prototype={
NH(){var w=0,v=A.n(x.H),u=this
var $async$NH=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.azZ(u.a.c),$async$NH)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$NH,v)},
G5(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$G5=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(s.NH(),$async$G5)
case 6:w=7
return A.c(K.Fj(s.a.c,!1),$async$G5)
case 7:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GTE","L5_GER"],x.s)
l=J.ee(r,new C.bga(s,q))
k=A.G(l,l.$ti.i("r.E"))
B.d.eW(k,new C.bgb())
p=k
o=A.bYO(p,new C.bgc(s),x.P,x.N)
s.t(new C.bgd(s,o))
u=1
w=5
break
case 3:u=2
i=t.pop()
n=A.M(i)
m=A.bn(i)
if(s.c!=null){s.Zo("Erro ao carregar usu\xe1rios",!0)
s.t(new C.bge(s))}w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$G5,v)},
Xe(d){var w
if(d==null)return"N/A"
w=J.e(J.oS(this.w,new C.bgj(d),new C.bgk()),"filial")
return w==null?"N/A":w},
ai(){this.aG()
this.G5()},
k(){var w=this.e,v=$.ag()
w.B$=v
w.E$=0
w=this.f
w.B$=v
w.E$=0
this.aES()},
Zo(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.nv:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aLt(d){return this.Zo(d,!1)},
xR(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$xR=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=t.e
r=t.Fm(s.a.a)
q=t.Fm(t.f.a.a)
p=t.Q
p=p!=null?"#"+B.c.ei(B.b.jJ(p.gq(p)&16777215,16),6,"0").toUpperCase():null
o=t.a.d
if(t.y)n=[]
else{n=t.x
n=A.G(n,A.x(n).c)}w=6
return A.c(C.ciz(A.D(["titulo",r,"lembrete",q,"cor",p,"user_id",o,"visivel_users",n],x.N,x.R),t.a.c),$async$xR)
case 6:w=e&&t.c!=null?3:5
break
case 3:m=s.a.a
w=!t.y&&t.x.a!==0?7:9
break
case 7:s=t.x,s=A.d6(s,s.r,A.x(s).c),r=x.t,q=s.$ti.c
case 10:if(!s.v()){w=11
break}p=s.d
if(p==null)p=q.a(p)
o=t.a
n=o.e
o=o.d
p=A.a([p],r)
w=12
return A.c(A.dD(t.a.c,"lembretes",n+' compartilhou o lembrete "'+m+'" com voc\xea',"compartilhamento",o,n,null,null,null,p),$async$xR)
case 12:w=10
break
case 11:s=t.r
q=A.x(s).i("bz<2>")
p=q.i("fO<r.E,V<h,@>>")
l=new A.eP(new A.av(new A.fO(new A.bz(s,q),new C.bgf(),p),new C.bgg(t),p.i("av<r.E>")),new C.bgh(),p.i("eP<r.E,h>")).bi(0,", ")
p=t.a
q=p.e
p=p.d
r=A.a([p],r)
w=13
return A.c(A.dD(t.a.c,"lembretes",'Voc\xea compartilhou o lembrete "'+m+'" com: '+l,"compartilhamento",p,q,null,null,null,r),$async$xR)
case 13:w=8
break
case 9:s=t.a
r=s.e
s=s.d
q=A.a([s],x.t)
w=14
return A.c(A.dD(t.a.c,"lembretes",'Voc\xea criou um lembrete privado: "'+m+'"',"criacao",s,r,null,null,null,q),$async$xR)
case 14:case 8:t.aLt("Lembrete salvo com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).av(null)
w=4
break
case 5:if(t.c!=null)t.Zo("Erro ao salvar lembrete",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$xR,v)},
Fm(d){var w,v,u
try{w=new A.fp(d)
v=A.h5(w,0,null)
return v}catch(u){return""}},
ady(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.y(p).ax.a===B.v
p=w?B.A:B.Y
v=A.v(12)
u=A.aO(w?B.H:B.L,B.q,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
r=A.bu(q,B.a8,q,B.b9,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cy(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a5,q,new C.bg1()),B.j,q,q,new A.H(p,q,u,v,q,q,B.m),q,q,B.X,q,q,q,q)},
aLr(d,e,f,g){return this.ady(d,e,f,g,1)},
aLs(d,e,f,g){return this.ady(d,null,e,f,g)},
aJL(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=w.cy
r=x.p
s=A.N(A.a([A.C(D.IV,s,p,20),B.W,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.G(new A.a1(D.K5,new C.bg0(this),q),q.i("ar.E"))
return A.A(p,A.W(A.a([s,B.aZ,A.iy(B.cz,q,8,12)],r),B.y,B.f,B.i,0,B.n),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,B.E,p,p,p)},
aL2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
w=A.y(h)
v=w.ax.a===B.v
h=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=w.cy
r=x.p
s=A.N(A.a([A.C(B.hT,s,i,20),B.W,A.p("Visibilidade",i,i,i,i,i,A.S(i,i,s,i,i,i,i,i,i,i,i,14,i,i,B.ab,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],r),B.k,B.f,B.i,0,i)
q=j.y?A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255):B.M
p=A.v(8)
o=j.y
n=B.e.R(25.5)
m=A.U(n,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
l=A.v(8)
k=x.y
p=A.A(i,C.aZn(B.l,o,new C.bg7(j),A.A(i,A.C(B.cN,B.l,i,20),B.j,i,i,new A.H(m,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a2X,D.a2M,!0,k),B.j,i,i,new A.H(q,i,i,p,i,i,B.m),i,i,B.da,i,i,i,i)
q=!j.y?A.U(n,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255):B.M
o=A.v(8)
m=j.y
n=A.U(n,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
l=A.v(8)
o=A.a([s,B.aZ,p,A.A(i,C.aZn(B.l,m,new C.bg8(j),A.A(i,A.C(D.J_,B.l,i,20),B.j,i,i,new A.H(n,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a2Y,D.a2V,!1,k),B.j,i,i,new A.H(q,i,i,o,i,i,B.m),i,i,i,i,i,i,i)],r)
if(!j.y){s=A.a([B.T],r)
r=j.r
q=A.x(r).i("cG<1,2>")
B.d.S(s,A.eQ(new A.cG(r,q),new C.bg9(j,v),q.i("r.E"),x.l))
B.d.S(o,s)}return A.A(i,A.W(o,B.y,B.f,B.i,0,B.n),B.j,i,i,new A.H(h,i,t,u,i,i,B.m),i,i,B.X,B.E,i,i,i)},
I(d){var w,v,u,t,s,r,q=this,p=null,o=A.y(d),n=o.ax.a===B.v,m=n?B.aF:B.h
m=A.cB(p,m,p,p,0,p,p,A.bh(p,p,p,A.C(B.db,n?B.h:B.l,p,p),p,p,new C.bgi(d),p,p,p,p),D.aO2,p)
if(q.as)w=B.be
else{w=A.p("Informa\xe7\xf5es do Lembrete",p,p,p,p,p,B.az,p,p,p)
v=q.aLr(q.e,new O.ci(),M.AZ,"T\xedtulo")
u=q.aLs(q.f,N.hQ,"Lembrete",8)
t=q.aJL()
s=q.aL2()
r=A.c6(p,p,B.l,p,p,p,0,p,p,B.h,p,p,p,p,new A.am(A.v(12),B.o),p,p,p,p,p)
r=A.cT(A.eh(p,A.W(A.a([new A.a_(H.bB,w,p),v,u,B.a2,t,B.a2,s,B.bx,A.A(p,A.dX(A.N(D.anU,B.k,B.aD,B.i,0,p),q.gaLu(),r),B.j,p,p,p,p,50,B.aI,p,p,p,1/0)],x.p),B.y,B.f,B.i,0,B.n),q.d),p,B.K,B.E,p,p,B.af)
w=r}return A.cm(m,o.fx,w,p,p,p)}}
C.a0J.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.AW.prototype={
a_(){var w=$.ag()
return new C.Xg(new A.aY(null,x.w),new A.ac(B.p,w),new A.ac(B.p,w),A.B(x.N,x.D),A.a([],x.X),A.bb(x.S),null,null)}}
C.Xg.prototype={
Xe(d){var w
if(d==null)return"N/A"
w=J.e(J.oS(this.w,new C.bs5(d),new C.bs6()),"filial")
return w==null?"N/A":w},
aiF(d){var w
if(d==null||!B.c.cq(d,"#"))return null
w=A.bp(B.c.d6(d,1),16)
return w!=null?A.bL((w|4278190080)>>>0):null},
ai(){this.aG()
this.Bn()},
k(){var w=this.e,v=$.ag()
w.B$=v
w.E$=0
w=this.f
w.B$=v
w.E$=0
this.aFr()},
OV(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aQP(d){return this.OV(d,!1)},
Bn(){var w=0,v=A.n(x.H),u=this
var $async$Bn=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.OT(),$async$Bn)
case 2:w=3
return A.c(u.OU(),$async$Bn)
case 3:w=4
return A.c(u.Ob(),$async$Bn)
case 4:if(u.c!=null)u.t(new C.brE(u))
return A.l(null,v)}})
return A.m($async$Bn,v)},
OT(){var w=0,v=A.n(x.H),u=this
var $async$OT=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.azZ(u.a.c),$async$OT)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$OT,v)},
OU(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$OU=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(K.Fj(s.a.c,!1),$async$OU)
case 6:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GRT","L5_GER"],x.s)
m=J.ee(r,new C.brR(s,q))
l=A.G(m,m.$ti.i("r.E"))
B.d.eW(l,new C.brS())
p=l
s.r=A.bYO(p,new C.brT(s),x.P,x.N)
u=1
w=5
break
case 3:u=2
j=t.pop()
o=A.M(j)
n=A.bn(j)
if(s.c!=null)s.OV("Erro ao carregar usu\xe1rios",!0)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$OU,v)},
Ob(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Ob=A.j(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
i=r.a
h=i.c
w=7
return A.c(C.ciO(i.e,h,i.d),$async$Ob)
case 7:q=a1
if(q==null){i=r.c
if(i!=null)A.an(i,!1).av(null)
w=1
break}r.z=A.dJ(q,x.N,x.z)
i=J.e(q,"titulo")
i=i==null?null:J.K(i)
if(i==null)i=""
r.e.saf(0,i)
i=J.e(q,"lembrete")
i=i==null?null:J.K(i)
if(i==null)i=""
r.f.saf(0,i)
i=J.e(q,"cor")
r.Q=r.aiF(i==null?null:J.K(i))
p=J.e(q,"visivel_para")
i=r.x
i.a3(0)
if(p==null||J.ev(p))r.y=!0
else try{o=A.a([],x.t)
for(h=J.b7(p),g=x.P;h.v();){n=h.gN(h)
if(g.b(n)){m=J.e(n,"id")
if(m!=null)J.dp(o,B.e.H(A.hS(m)))}else if(typeof n=="number")J.dp(o,B.e.H(n))
else if(typeof n=="string"){l=A.bp(n,null)
if(l!=null)J.dp(o,l)}}i.S(0,o)
h=r.y=!1
if(i.a===1?i.p(0,r.a.d):h){r.y=!0
i.a3(0)}}catch(d){r.y=!0
i.a3(0)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.M(e)
j=A.bn(e)
A.d(k)
if(r.c!=null){r.OV("Erro ao carregar lembrete: "+A.d(k),!0)
i=r.c
i.toString
A.an(i,!1).av(null)}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ob,v)},
Fm(d){var w,v,u
try{w=new A.fp(d)
v=A.h5(w,0,null)
return v}catch(u){return""}},
vz(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$vz=A.j(function(a5,a6){if(a5===1)return A.k(a6,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()||t.at){w=1
break}t.t(new C.brU(t))
s=t.e
r=t.Fm(s.a.a)
q=t.f
p=t.Fm(q.a.a)
o=t.Q
o=o!=null?"#"+B.c.ei(B.b.jJ(o.gq(o)&16777215,16),6,"0").toUpperCase():null
n=x.z
m=A.D(["titulo",r,"lembrete",p,"cor",o],x.N,n)
if(t.ga35()){if(t.y)r=A.a([],x.t)
else{r=t.x
r=A.G(r,A.x(r).c)}m.n(0,"visivel_users",r)}r=t.a
p=r.c
w=3
return A.c(C.ciZ(m,r.e,p),$async$vz)
case 3:l=a6
if(t.c==null){w=1
break}t.t(new C.brV(t))
w=l?4:6
break
case 4:k=s.a.a
s=t.z
j=s==null?null:s.h(0,"titulo")
if(j==null)j=k
s=q.a.a
r=t.z
r=r==null?null:r.h(0,"lembrete")
if(r==null)r=""
q=t.Q
p=t.z
q=J.f(q,t.aiF(p==null?null:p.h(0,"cor")))
i=A.a([],x.s)
if(k!==j)i.push("t\xedtulo")
if(s!==r)i.push("conte\xfado")
if(!q)i.push("cor")
s=t.z
if(s==null)h=null
else{s=s.h(0,"visivel_para")
s=s==null?null:J.c_B(J.cU(s,new C.brW(),x.S))
h=s}if(h==null)h=A.bb(x.S)
g=t.ga35()?J.cU(x.j.a(m.h(0,"visivel_users")),new C.brX(),x.S).dj(0):h
f=g.bl(h)
e=h.bl(g)
s=A.cS([t.a.d],n)
s.S(0,h)
s.S(0,g)
w=i.length!==0||f.gc3(f)||e.gc3(e)?7:8
break
case 7:d='Voc\xea editou o lembrete "'+k+'"'
if(i.length!==0){r=B.d.bi(i,", ")
q=i.length>1?"s":""
d+=" ("+r+" alterado"+q+")"}if(f.gc3(f)){r=t.r
q=A.x(r).i("bz<2>")
p=q.i("fO<r.E,V<h,@>>")
d+="\n\n\u2705 Compartilhado com: "+new A.eP(new A.av(new A.fO(new A.bz(r,q),new C.brY(),p),new C.brZ(f),p.i("av<r.E>")),new C.bs_(),p.i("eP<r.E,h>")).bi(0,", ")}if(e.gc3(e)){r=t.r
q=A.x(r).i("bz<2>")
p=q.i("fO<r.E,V<h,@>>")
d+="\n\n\u274c Acesso removido de: "+new A.eP(new A.av(new A.fO(new A.bz(r,q),new C.bs0(),p),new C.bs1(e),p.i("av<r.E>")),new C.bs2(),p.i("eP<r.E,h>")).bi(0,", ")}r=t.a
q=r.f
r=r.d
p=A.a([r],x.t)
w=9
return A.c(A.dD(t.a.c,"lembretes",d,"edicao",r,q,null,null,null,p),$async$vz)
case 9:case 8:a0=s.bl(A.cS([t.a.d],x.R))
if(a0.gc3(a0))s=i.length!==0||f.gc3(f)||e.gc3(e)
else s=!1
w=s?10:11
break
case 10:s=i.length
if(s!==0){a1=s>1?""+s+" campos":B.d.gab(i)
s=t.a.f
r=i.length>1?"s":""
d=s+' editou o lembrete "'+k+'" ('+a1+" alterado"+r+")"}else if(f.gc3(f))d=t.a.f+' compartilhou o lembrete "'+k+'" com voc\xea'
else if(e.gc3(e)){a2=a0.bl(e)
d=a2.gc3(a2)?t.a.f+' atualizou o compartilhamento do lembrete "'+k+'"':""}else d=""
w=d.length!==0?12:13
break
case 12:a3=a0.bl(e)
s=a3.ga7(a3),r=x.t
case 14:if(!s.v()){w=15
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=16
return A.c(A.dD(t.a.c,"lembretes",d,"edicao",q,p,null,null,null,o),$async$vz)
case 16:w=14
break
case 15:case 13:case 11:s=f.ga7(f),r=x.t
case 17:if(!s.v()){w=18
break}q=s.gN(s)
p=t.a
o=p.f
p=p.d
q=A.a([q],r)
w=19
return A.c(A.dD(t.a.c,"lembretes",o+' compartilhou o lembrete "'+k+'" com voc\xea',"compartilhamento",p,o,null,null,null,q),$async$vz)
case 19:w=17
break
case 18:s=e.ga7(e)
case 20:if(!s.v()){w=21
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=22
return A.c(A.dD(t.a.c,"lembretes",p+' removeu seu acesso ao lembrete "'+k+'"',"acesso_removido",q,p,null,null,null,o),$async$vz)
case 22:w=20
break
case 21:t.aQP("Lembrete atualizado com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).av(null)
w=5
break
case 6:t.OV("Erro ao atualizar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$vz,v)},
afO(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.y(p).ax.a===B.v
p=w?B.A:B.Y
v=A.v(12)
u=A.aO(w?B.H:B.L,B.q,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
r=A.bu(q,B.a8,q,B.b9,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cy(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a5,q,new C.brI()),B.j,q,q,new A.H(p,q,u,v,q,q,B.m),q,q,B.X,q,q,q,q)},
aQM(d,e,f,g){return this.afO(d,e,f,g,1)},
aQN(d,e,f,g){return this.afO(d,null,e,f,g)},
aQL(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=w.cy
r=x.p
s=A.N(A.a([A.C(D.IV,s,p,20),B.W,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.G(new A.a1(D.K5,new C.brH(this),q),q.i("ar.E"))
return A.A(p,A.W(A.a([s,B.aZ,A.iy(B.cz,q,8,12)],r),B.y,B.f,B.i,0,B.n),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,B.E,p,p,p)},
ga35(){var w=this.z
return w==null||A.d(w.h(0,"user_id"))===""+this.a.d},
aQO(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(!i.ga35())return B.b5
w=i.c
w.toString
v=A.y(w)
u=v.ax.a===B.v
w=u?B.A:B.Y
t=A.v(12)
s=A.aO(u?B.H:B.L,B.q,1)
r=v.cy
q=x.p
r=A.N(A.a([A.C(B.hT,r,h,20),B.W,A.p("Visibilidade",h,h,h,h,h,A.S(h,h,r,h,h,h,h,h,h,h,h,14,h,h,B.ab,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q),B.k,B.f,B.i,0,h)
p=i.y?A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255):B.M
o=A.v(8)
n=i.y
m=B.e.R(25.5)
l=A.U(m,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
k=A.v(8)
j=x.y
o=A.A(h,C.aZn(B.l,n,new C.brO(i),A.A(h,A.C(B.cN,B.l,h,20),B.j,h,h,new A.H(l,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a2X,D.a2M,!0,j),B.j,h,h,new A.H(p,h,h,o,h,h,B.m),h,h,B.da,h,h,h,h)
p=!i.y?A.U(m,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255):B.M
n=A.v(8)
l=i.y
m=A.U(m,B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
k=A.v(8)
n=A.a([r,B.aZ,o,A.A(h,C.aZn(B.l,l,new C.brP(i),A.A(h,A.C(D.J_,B.l,h,20),B.j,h,h,new A.H(m,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a2Y,D.a2V,!1,j),B.j,h,h,new A.H(p,h,h,n,h,h,B.m),h,h,h,h,h,h,h)],q)
if(!i.y){r=A.a([B.T],q)
q=i.r
p=A.x(q).i("cG<1,2>")
B.d.S(r,A.eQ(new A.cG(q,p),new C.brQ(i,u),p.i("r.E"),x.l))
B.d.S(n,r)}return A.A(h,A.W(n,B.y,B.f,B.i,0,B.n),B.j,h,h,new A.H(w,h,s,t,h,h,B.m),h,h,B.X,B.E,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.y(d),k=l.ax.a===B.v,j=k?B.aF:B.h
j=A.cB(m,j,m,m,0,m,m,A.bh(m,m,m,A.C(B.db,k?B.h:B.l,m,m),m,m,new C.bs3(d),m,m,m,m),D.aOz,m)
if(n.as)w=B.be
else{w=A.p("Informa\xe7\xf5es do Lembrete",m,m,m,m,m,B.az,m,m,m)
v=n.aQM(n.e,new O.ci(),M.AZ,"T\xedtulo")
u=n.aQN(n.f,N.hQ,"Lembrete",8)
t=n.aQL()
s=n.aQO()
r=l.cy
q=A.U(B.e.R(76.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255)
q=A.ae(A.A(m,A.HZ(B.bo,new C.bs4(d),A.px(m,m,m,m,m,m,m,m,m,r,m,m,m,m,new A.am(A.v(12),B.o),new A.aS(q,1,B.q,-1),m,m,m,m)),B.j,m,m,m,m,50,A5.cX,m,m,m,m),1)
r=n.at?m:n.gaQQ()
p=A.c6(m,m,B.l,m,m,m,0,m,m,B.h,m,m,m,m,new A.am(A.v(12),B.o),m,m,m,m,m)
o=x.p
o=A.cT(A.eh(m,A.W(A.a([new A.a_(H.bB,w,m),v,u,B.a2,t,B.a2,s,B.bx,A.N(A.a([q,A.ae(A.A(m,A.dX(n.at?A4.a2b:V.xR,r,p),B.j,m,m,m,m,50,R.iw,m,m,m,m),1)],o),B.k,B.f,B.i,0,m)],o),B.y,B.f,B.i,0,B.n),n.d),m,B.K,B.E,m,m,B.af)
w=o}return A.cm(j,l.fx,w,m,m,m)}}
C.a1i.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.x7.prototype={
a_(){var w=null,v=x.X,u=A.e9(A.a([],v),x.D),t=x.S
return new C.Yf(u,A.bb(t),new A.ac(B.p,$.ag()),A.a([],v),A.a([],v),A.bb(t),w,w,w,w)}}
C.Yf.prototype={
ai(){var w=this
w.aG()
w.PZ()
w.r.ac(0,w.gajd())
w.f=A.q1(B.iu,new C.bzN(w))
w.lX(A.cS(["lembretes"],x.N),w.gaJb())},
k(){var w=this,v=w.f
if(v!=null)v.aD(0)
v=w.r
v.O(0,w.gajd())
v.B$=$.ag()
v.E$=0
w.aFO()},
b04(){this.a0_()},
PZ(){var w=0,v=A.n(x.H),u,t=this
var $async$PZ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(t.O9(),$async$PZ)
case 3:if(t.c==null){w=1
break}t.t(new C.bzh(t))
case 1:return A.l(u,v)}})
return A.m($async$PZ,v)},
FT(){var w=0,v=A.n(x.H),u,t=this,s
var $async$FT=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}w=3
return A.c(t.r2(),$async$FT)
case 3:s=e
if(t.c==null){w=1
break}t.t(new C.bz8(t,s))
case 1:return A.l(u,v)}})
return A.m($async$FT,v)},
a0_(){var w,v,u=this
if(u.c==null)return
w=B.c.a5(u.r.a.a.toLowerCase())
v=u.w
if(w.length===0)u.x=A.bA(v,!0,x.P)
else{v=J.ee(v,new C.bzq(w))
v=A.G(v,v.$ti.i("r.E"))
u.x=v}if(u.c!=null)u.t(new C.bzr())},
r2(){var w=0,v=A.n(x.D),u,t=this,s,r
var $async$r2=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.ciP(s.c,s.d),$async$r2)
case 3:r=e
J.nD(r,new C.bzt(t))
t.w=r
t.a0_()
u=r
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$r2,v)},
O9(){var w=0,v=A.n(x.H),u=this,t
var $async$O9=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fC(),$async$O9)
case 2:t=e.a9U("lembretes_fixados")
if(t==null)t=A.a([],x.s)
u.e=new A.a1(t,A.czW(),A.a9(t).i("a1<1,z>")).dj(0)
return A.l(null,v)}})
return A.m($async$O9,v)},
Ia(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Ia=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fC(),$async$Ia)
case 2:t=e
s=u.e
r=A.x(s).i("fN<1,h>")
s=A.G(new A.fN(s,new C.bzx(),r),r.i("r.E"))
w=3
return A.c(t.j7("StringList","lembretes_fixados",s),$async$Ia)
case 3:return A.l(null,v)}})
return A.m($async$Ia,v)},
P3(d){return this.aRF(d)},
aRF(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$P3=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=A.di(new C.bzo(t,d),null,x.z)
w=3
return A.c(A.an(r,!1).eb(s),$async$P3)
case 3:if(t.c==null){w=1
break}t.t(new C.bzp(t))
case 1:return A.l(u,v)}})
return A.m($async$P3,v)},
y_(d){return this.aPo(d)},
aPo(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$y_=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.R(d)
m=n.h(d,"id")
l=n.h(d,"titulo")
k=J.ayR(l==null?"Sem t\xedtulo":l,"'","\u2019")
j=J.f(n.h(d,"user_id"),t.a.d)
i=x.g.a(n.h(d,"visivel_para"))
if(i==null)i=[]
l=t.c
if(l==null){w=1
break}w=3
return A.c(A.dw(null,null,!0,null,new C.bzk(k),l,null,!0,x.y),$async$y_)
case 3:if(f!==!0){w=1
break}w=4
return A.c(C.ciF(m,t.a.c),$async$y_)
case 4:s=f
if(t.c==null){w=1
break}w=s?5:7
break
case 5:w=!j?8:10
break
case 8:l=t.a.e
r=A.d(k)
q=t.a
p=q.e
q=q.d
n=A.a([n.h(d,"user_id")],x.t)
w=11
return A.c(A.dD(t.a.c,"lembretes",l+" deletou o lembrete '"+r+"' compartilhado com ele","importante",q,p,null,null,null,n),$async$y_)
case 11:w=9
break
case 10:n=J.R(i)
w=n.gc3(i)?12:13
break
case 12:n=n.fb(i,new C.bzl(),x.S).xE(0,new C.bzm(t))
o=A.G(n,n.$ti.i("r.E"))
w=o.length!==0?14:15
break
case 14:n=t.a.e
l=A.d(k)
r=t.a
q=r.e
p=r.d
w=16
return A.c(A.dD(r.c,"lembretes",n+" deletou o lembrete '"+l+"' compartilhado com voc\xea","importante",p,q,null,null,null,o),$async$y_)
case 16:case 15:case 13:case 9:t.ajc("Lembrete exclu\xeddo com sucesso")
if(t.c==null){w=1
break}t.t(new C.bzn(t))
w=6
break
case 7:t.a1y("Erro ao excluir lembrete",!0)
case 6:case 1:return A.l(u,v)}})
return A.m($async$y_,v)},
a1y(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.ao,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
ajc(d){return this.a1y(d,!1)},
b3I(d){var w,v
if(d==null||!B.c.cq(d,"#"))return B.bu
try{w=A.bL(A.cH("FF"+B.c.d6(d,1),null,16))
return w}catch(v){return B.bu}},
aUm(d){var w,v,u=J.R(d),t=x.g.a(u.h(d,"visivel_para"))
if(t==null)t=[]
w=J.f(u.h(d,"user_id"),this.a.d)
v=J.ee(t,new C.bzs(this)).gu(0)
if(w){if(v===0)return"\ud83d\udd12 Privado"
u=v===1?"usu\xe1rio":"usu\xe1rios"
return"\ud83d\udc65 Compartilhado com "+v+" "+u}return"\ud83d\udce5 Compartilhado com voc\xea"},
b03(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aT(0,B.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.aK,10)],x.V)
u=this.r
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(B.bg,r,p,p)
return A.iH(p,A.h7(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,S.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar lembretes...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(A7.dc,r,p,p),p,p,new C.bzg(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a5,p,p,p,p),p,B.ah,new A.H(w.at,p,p,o,v,p,B.m),B.P,p,p,B.E,p)},
adf(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=a1.c
a3.toString
w=A.y(a3)
a3=J.R(a4)
v=a1.b3I(a3.h(a4,"cor"))
u=a3.h(a4,"titulo")
if(u==null)u="Sem t\xedtulo"
t=a3.h(a4,"lembrete")
if(t==null)t=""
s=J.f(a3.h(a4,"feito"),!0)
r=a1.e.p(0,a3.h(a4,"id"))
q=a1.aUm(a4)
p=a1.Q.p(0,a3.h(a4,"id"))
o=A.U(B.e.R(255*(w.ax.a===B.v?0.8:1)),v.l()>>>16&255,v.l()>>>8&255,v.l()&255)
n=A.v(16)
m=A.U(B.e.R(76.5),v.l()>>>16&255,v.l()>>>8&255,v.l()&255)
l=A.v(16)
k=B.e.R(25.5)
j=A.aO(A.U(k,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),B.q,1)
i=A.U(k,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
h=A.U(51,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255)
g=A.v(12)
f=x.p
g=A.a([A.A(a2,A.p(q,a2,a2,a2,a2,a2,Q.oW,a2,a2,a2),B.j,a2,a2,new A.H(h,a2,a2,g,a2,a2,B.m),a2,a2,a2,B.eK,a2,a2,a2)],f)
if(r)B.d.S(g,A.a([B.W,D.agW],f))
h=A.a([A.ae(A.N(g,B.k,B.f,B.i,0,a2),1)],f)
if(s)h.push(A.A(a2,D.aEa,B.j,a2,a2,new A.H(B.F,a2,a2,A.v(12),a2,a2,B.m),a2,a2,a2,B.eK,a2,a2,a2))
i=A.A(a2,A.N(h,B.k,B.f,B.i,0,a2),B.j,a2,a2,new A.H(i,a2,a2,B.e8,a2,a2,B.m),a2,a2,a2,D.acD,a2,a2,a2)
h=A.S(a2,a2,B.h,a2,a2,a2,a2,a2,a2,a2,a2,a5?16:18,a2,a2,B.R,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2)
h=A.a([A.p(u,a2,a5?2:3,B.au,a2,a2,h,a2,a2,a2)],f)
g=J.R(t)
if(g.gc3(t)){e=A.a([B.a2,A.lo(new C.bza(t,a5,r,p))],f)
if(!a5&&J.cfb(g.gu(t),150)){g=p?"Ver menos":"Ver mais"
d=B.e.R(229.5)
g=A.p(g,a2,a2,a2,a2,a2,A.S(a2,a2,A.U(d,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.ab,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
a0=p?B.dx:B.dw
e.push(A.hr(a2,new A.a_(A_.qb,A.N(A.a([g,A.C(a0,A.U(d,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),a2,18)],f),B.k,B.f,B.S,0,a2),a2),B.K,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.bzb(a1,p,a4),a2,a2,a2,a2,a2,a2))}B.d.S(h,e)}h=A.W(h,B.y,B.f,B.S,0,B.n)
k=A.U(k,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
g=r?D.Iv:D.afK
e=r?"Fixado":"Fixar"
e=a1.PY(B.aH,a5,g,e,new C.bzc(a1,a4))
g=s?B.fC:A6.AL
d=s?"Feito":"Marcar"
a0=s?B.F:B.aH
d=A.a([e,a1.PY(a0,a5,g,d,new C.bzd(a1,a4)),a1.PY(B.aH,a5,A8.f6,"Editar",new C.bze(a1,a4))],f)
if(A.d(a3.h(a4,"user_id"))===""+a1.a.d)d.push(a1.PY(B.aH,a5,A3.jZ,"Excluir",new C.bzf(a1,a4)))
return A.A(a2,A.cJ(!1,B.P,!0,n,A.A(a2,A.W(A.a([i,new A.a_(B.E,h,a2),A.A(a2,A.N(d,B.k,B.je,B.i,0,a2),B.j,a2,a2,new A.H(k,a2,a2,X.po,a2,a2,B.m),a2,a2,a2,B.aJ,a2,a2,a2)],f),B.y,B.f,B.S,0,B.n),B.j,a2,a2,new A.H(a2,a2,j,l,a2,a2,B.m),a2,a2,a2,a2,a2,a2,a2),B.j,o,2,a2,m,a2,a2,a2,B.aP),B.j,a2,a2,a2,a2,a2,B.X,a2,a2,a2,a2)},
PY(d,e,f,g,h){var w=null,v=A.v(8),u=e?4:8,t=A.a([A.C(f,d,w,e?18:20)],x.p),s=!e
if(s)t.push(B.cR)
if(s)t.push(A.p(g,w,w,w,w,w,A.S(w,w,d,w,w,w,w,w,w,w,w,10,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.cJ(!1,B.P,!0,w,A.cN(!1,v,!0,new A.a_(new A.aB(u,6,u,6),A.W(t,B.k,B.f,B.S,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),B.j,B.M,0,w,w,w,w,w,B.aP)},
RC(d){return this.b9N(d)},
b9N(d){var w=0,v=A.n(x.H),u,t=this
var $async$RC=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.bzy(t,d))
w=3
return A.c(t.Ia(),$async$RC)
case 3:if(t.c==null){w=1
break}t.t(new C.bzz(t))
case 1:return A.l(u,v)}})
return A.m($async$RC,v)},
HH(d){return this.b0J(d)},
b0J(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$HH=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.R(d)
m=!J.f(n.h(d,"feito"),!0)
l=t.a.c
w=3
return A.c(C.ciJ(m,n.h(d,"id"),l),$async$HH)
case 3:k=f
if(t.c==null){w=1
break}w=k?4:6
break
case 4:l=n.h(d,"titulo")
s=J.ayR(l==null?"Sem t\xedtulo":l,"'","\u2019")
r=x.g.a(n.h(d,"visivel_para"))
if(r==null)r=[]
n=J.cU(r,new C.bzu(),x.S).xE(0,new C.bzv(t))
q=A.G(n,n.$ti.i("r.E"))
n=t.a
p=m?n.e+" marcou o lembrete '"+A.d(s)+"' como feito":n.e+" desmarcou o lembrete '"+A.d(s)+"' como feito"
w=q.length!==0?7:8
break
case 7:n=t.a
l=n.e
o=n.d
w=9
return A.c(A.dD(n.c,"lembretes",p,"atencao",o,l,null,null,null,q),$async$HH)
case 9:case 8:t.ajc(m?"Lembrete marcado como feito":"Lembrete desmarcado")
if(t.c==null){w=1
break}t.t(new C.bzw(t))
w=5
break
case 6:t.a1y("Erro ao marcar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$HH,v)},
I(d){var w,v,u=this,t=null,s=A.y(d),r=s.ax.a===B.v,q=r?B.aF:B.h,p=A.p("Lembretes",t,t,t,t,t,A.S(t,t,r?B.h:B.l,t,t,t,t,t,t,t,t,t,t,t,B.R,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
r=r?B.h:B.l
w=A.bh(t,t,t,A.C(u.y?B.cM:B.bg,t,t,t),t,t,new C.bzJ(u),t,t,t,t)
v=x.p
p=A.cB(A.a([w,A.bh(t,t,t,A.C(u.z?D.afh:A1.AF,t,t,t),t,t,new C.bzK(u),t,t,t,t)],v),q,t,t,0,t,new A.eF(t,t,t,t,t,r,t,t,t),t,p,t)
v=A.a([],v)
if(u.y)v.push(u.b03())
v.push(A.ae(A.lj(new C.bzL(u,s),u.d,x.D),1))
return A.cm(p,s.fx,A.W(v,B.k,B.f,B.i,0,B.n),t,t,Y.pb(B.l,Z.eb,D.aOG,new C.bzM(u,d)))}}
C.a1D.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a1E.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFN()}}
C.Gi.prototype={
a_(){return new C.WB(this.$ti.i("WB<1>"))}}
C.WB.prototype={
gakY(){var w=this.a.as
return w},
gakZ(){var w=this.a.ay
return w},
gb56(){var w=this.a.ax
return w},
k(){var w=this.d
if(w!=null)w.k()
this.am()},
I(d){var w,v=this,u=v.a.c,t=v.gb56()
v.a.toString
w=v.gakY()
v.a.toString
return C.c4q(!1,new C.bn2(v),v.gakZ(),w,t,new A.br(new C.bn3(v),x.F),!1,u,v.$ti.c)}}
C.EE.prototype={
a_(){return new C.as5(new C.as7($.ag()))}}
C.as5.prototype={
k(){this.d.k()
this.am()},
gaf4(){return new A.br(new C.bEC(this),x.k)},
gaPc(){return new A.br(new C.bEB(this),x.k)},
gaP8(){return new A.br(new C.bEA(this),x.k)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c.gh2()
m.G(0,B.a0)
w=n.a.c.gh2()
w.K(0,B.a0)
v=n.a.c.gh2()
u=n.gaf4().a.$1(m)
t=n.gaf4().a.$1(w)
n.a.toString
s=A.Ph(u.bG(0.8))
r=new A.u_(s.a,s.b,0.835,0.69).Ly()
q=n.gaPc().a.$1(v)
p=n.gaP8().a.$1(v)
s=n.d
o=n.a.c.jd$
o===$&&A.b()
s.sdw(0,o)
o=n.a.c.lP$
o===$&&A.b()
s.sLd(o)
s.sqm(r)
s.sJB(n.a.c.o7$)
s.squ(n.a.y)
s.sIF(u)
s.sKe(t)
s.sjh(q)
o=n.a.c
s.sq(0,o.gq(o))
n.a.toString
s.sbdC(!1)
s.sus(n.a.x)
s.sbdb(0,p)
s.sk8(A.qI(d).gk8())
return A.ja(null,null,null,s,B.a21)}}
C.as7.prototype={
sq(d,e){if(this.dx==e)return
this.dx=e
this.an()},
sjh(d){if(d.m(0,this.dy))return
this.dy=d
this.an()},
sbdC(d){return},
sk8(d){if(this.fx==d)return
this.fx=d
this.an()},
sbdb(d,e){if(J.f(this.fy,e))return
this.fy=e
this.an()},
afA(d,e,f){var w
$.aA()
w=A.aU()
w.r=(this.fx===B.bV?A.U(38,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255):A.U(38,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255)).gq(0)
d.jC(e,f,w)},
afy(d,e,f,g,h){var w=A.a([g,h],x.O),v=A.rn(e,f),u=$.aA(),t=A.aU()
t.sxw(new A.is(B.jA,B.n7,B.cp,w,null,null).aru(0,v))
u=A.cb(u.r)
u.aM(new A.nG(v))
d.eA(u,t)},
afz(d,e){var w,v
$.aA()
w=A.aU()
w.b=B.c9
v=this.fy
w.r=v.gq(v)
w.c=0.3
d.jC(e,7,w)},
bf(d,e){var w,v,u,t,s,r,q=this,p=new A.a2(0,0,0+e.a,0+e.b).gcN(),o=q.dx
if(o===!0){$.aA()
w=A.aU()
o=q.e
o=o.gq(o)
w.r=o
if(q.fx===B.v){v=q.ax
v.toString
v=!v}else v=!1
if(v){o=A.bL(o)
v=q.ax
v.toString
o=A.U(B.e.R(255*(v?0.14:0.08)),o.l()>>>16&255,o.l()>>>8&255,o.l()&255)
u=A.bL(w.r)
v=q.ax
v.toString
q.afy(d,p,7,o,A.U(B.e.R(255*(v?0.29:0.14)),u.l()>>>16&255,u.l()>>>8&255,u.l()&255))}else d.jC(p,7,w)
if(q.Q!=null)q.afA(d,p,7)
t=A.aU()
o=q.dy
t.r=o.gq(o)
d.jC(p,2.975,t)
o=q.ax
o.toString
if(!o)q.afz(d,p)}else{$.aA()
s=A.aU()
o=q.ax
o.toString
if(o){o=q.f
o.toString}else o=$.c_2()
o=o.gq(o)
s.r=o
if(q.fx===B.v){o=A.bL(o)
v=q.ax
v.toString
o=A.U(B.e.R(255*(v?0.14:0.08)),o.l()>>>16&255,o.l()>>>8&255,o.l()&255)
u=A.bL(s.r)
v=q.ax
v.toString
q.afy(d,p,7,o,A.U(B.e.R(255*(v?0.29:0.14)),u.l()>>>16&255,u.l()>>>8&255,u.l()&255))}else d.jC(p,7,s)
if(q.Q!=null)q.afA(d,p,7)
q.afz(d,p)}o=q.as
o.toString
if(o){$.aA()
r=A.aU()
r.b=B.c9
o=q.y
r.r=o.gq(o)
r.c=3
d.jC(p,8.5,r)}}}
C.bEG.prototype={
P(){return"_RadioType."+this.b}}
C.It.prototype={
a_(){return new C.Z6(this.$ti.i("Z6<1>"))}}
C.Z6.prototype={
gagE(){var w,v=null
this.a.toString
w=this.d
if(w==null){w=A.kG(!0,v,!0,!0,v,v,!1)
this.d=w}return w},
gakW(){var w=this.a.db
return w},
gafZ(){var w=this.a.cx
return w},
k(){var w=this.d
if(w!=null)w.k()
this.am()},
I(d){var w,v,u,t,s,r,q=this
switch(q.a.cy.a){case 0:break
case 1:switch(A.y(d).w.a){case 0:case 1:case 3:case 5:break
case 2:case 4:w=q.a
v=w.c
u=w.d
t=w.f
w=w.w
s=q.gagE()
q.a.toString
return new C.Gi(v,u,null,t,!1,!1,w,null,s,!1,q.gafZ(),q.gakW(),null,q.$ti.i("Gi<1>"))}break}r=C.bWs(d)
w=q.a.c
v=q.gagE()
q.a.toString
u=q.gafZ()
return C.c4q(!1,new C.bEE(q),q.gakW(),v,u,new A.br(new C.bEF(q,r),x.F),!1,w,q.$ti.c)}}
C.EF.prototype={
a_(){return new C.as6(new C.as8($.ag()))}}
C.as6.prototype={
k(){this.d.k()
this.am()},
gakX(){return new A.br(new C.bED(this),x.n)},
QC(d,e){if(x.m.b(d))return A.cA(d,e,x.A)
if(!e.p(0,B.a0))return d
return null},
I(a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=C.bWs(a8)
A.y(a8)
w=new C.bEx(a8,a6,a6,a6,a6,a6,a6,a6,a6,a6)
v=a5.a.c.gh2()
v.G(0,B.a0)
u=a5.a.c.gh2()
u.K(0,B.a0)
a5.a.toString
t=a5.gakX().a.$1(v)
if(t==null){s=a7.b
t=s==null?a6:s.a8(v)}s=t==null
if(s){r=w.gjh().a.$1(v)
r.toString
q=r}else q=t
a5.a.toString
p=a5.gakX().a.$1(u)
if(p==null){r=a7.b
p=r==null?a6:r.a8(u)}r=p==null
if(r){o=w.gjh().a.$1(u)
o.toString
n=o}else n=p
a5.a.toString
o=a7.r
m=o==null?a6:o.a8(v)
l=m
if(l==null){m=w.gcM(0).a
m.toString
l=m}a5.a.toString
o=o==null?a6:o.a8(u)
k=o
if(k==null){o=w.gcM(0).a
o.toString
k=o}j=a5.a.c.gh2()
j.G(0,B.a4)
a5.a.toString
o=a7.c
m=o==null?a6:o.a8(j)
i=m
if(i==null){m=w.gdT().a.$1(j)
m.toString
i=m}h=a5.a.c.gh2()
h.G(0,B.a6)
a5.a.toString
m=o==null?a6:o.a8(h)
g=m
if(g==null){m=w.gdT().a.$1(h)
m.toString
g=m}v.G(0,B.ad)
a5.a.toString
m=o==null?a6:o.a8(v)
if(m==null){s=s?a6:t.fZ(31)
f=s}else f=m
if(f==null){s=w.gdT().a.$1(v)
s.toString
f=s}u.G(0,B.ad)
a5.a.toString
s=o==null?a6:o.a8(u)
if(s==null){s=r?a6:p.fZ(31)
e=s}else e=s
if(e==null){s=w.gdT().a.$1(u)
s.toString
e=s}s=a5.a.c
if(s.o7$!=null){g=s.gh2().p(0,B.a0)?f:e
i=a5.a.c.gh2().p(0,B.a0)?f:e}d=a5.a.z
a0=w.gfR()
switch(d.a){case 0:s=B.DR
break
case 1:s=B.DQ
break
default:s=a6}a1=s.a9(0,new A.u(a0.a,a0.b).aJ(0,4))
s=a5.QC(a5.a.as,v)
a2=s==null?a5.QC(a7.w,v):s
if(a2==null)a2=new A.aS(q,2,B.q,0)
s=a5.QC(a5.a.as,u)
a3=s==null?a5.QC(a7.w,u):s
if(a3==null)a3=new A.aS(n,2,B.q,0)
a5.a.toString
s=a7.x
s=s==null?a6:s.a8(v)
a4=s
if(a4==null)a4=4.5
s=a5.d
r=a5.a.c.jd$
r===$&&A.b()
s.sdw(0,r)
r=a5.a.c.lP$
r===$&&A.b()
s.sLd(r)
r=a5.a.c.nb$
r===$&&A.b()
s.sa8g(r)
r=a5.a.c.na$
r===$&&A.b()
s.sa8h(r)
s.sa6V(e)
s.sa8f(f)
s.suq(g)
s.sqm(i)
a5.a.toString
r=a7.d
s.sll(r==null?20:r)
s.sJB(a5.a.c.o7$)
s.squ(a5.a.c.gh2().p(0,B.a4))
s.sUF(a5.a.c.gh2().p(0,B.a6))
s.sIF(q)
s.sKe(n)
s.sbc6(l)
s.sbjO(k)
s.sa3Y(a2)
s.sa6W(a3)
s.sbk5(a4)
return A.ja(a6,a6,a6,s,a1)}}
C.as8.prototype={
sbjO(d){if(J.f(this.dx,d))return
this.dx=d
this.an()},
sbc6(d){if(J.f(this.dy,d))return
this.dy=d
this.an()},
sa6W(d){if(J.f(this.fr,d))return
this.fr=d
this.an()},
sa3Y(d){if(J.f(this.fx,d))return
this.fx=d
this.an()},
sbk5(d){if(this.fy===d)return
this.fy=d
this.an()},
bf(d,e){var w,v,u,t,s,r,q,p=this
p.a80(d,e.jy(B.u))
w=new A.a2(0,0,0+e.a,0+e.b).gcN()
v=w.a
u=w.b
t=new A.a2(v,u,v+16,u+16).qE(0,-8,-8)
$.aA()
s=A.aU()
u=p.dx
u.toString
v=p.dy
v.toString
s.r=A.ai(u,v,p.a.gq(0)).gq(0)
s.b=B.dF
d.jC(w,8,s)
v=p.fr
v.toString
u=p.fx
u.toString
new A.hC(0,A.cf(v,u,p.a.gq(0))).bf(d,t)
v=p.a
if(v.gbJ(0)!==B.aE){r=A.aU()
r.b=B.dF
u=p.f
u.toString
q=p.e
q.toString
r.r=A.ai(u,q,v.gq(0)).gq(0)
v=p.fy
v.toString
d.jC(w,v*p.a.gq(0),r)}}}
C.bEx.prototype={
ga2k(){var w,v=this,u=v.z
if(u===$){w=A.y(v.y)
v.z!==$&&A.ba()
v.z=w
u=w}return u},
glq(){var w,v=this,u=v.Q
if(u===$){w=v.ga2k()
v.Q!==$&&A.ba()
u=v.Q=w.ax}return u},
gjh(){return new A.br(new C.bEy(this),x.k)},
gdT(){return new A.br(new C.bEz(this),x.k)},
gnk(){return this.ga2k().f},
gfR(){return this.ga2k().Q},
gcM(d){return new A.bM(B.M,x.U)}}
C.bEH.prototype={
P(){return"_RadioType."+this.b}}
C.Iu.prototype={
a_(){return new C.Lf(null,this.$ti.i("Lf<1>"))}}
C.Lf.prototype={
gb57(){var w=this.e
return w===$?this.e=new C.as9(this):w},
gTx(){var w=this.wz$
w=w==null?null:w.gaa1()
return w==null?this.a.d:w},
ga2l(){this.a.toString
return!0},
aWU(){var w=this,v=w.a.c,u=w.gTx()
if(v===u)return
w.K_(v===w.gTx()?null:v)},
K_(d){var w=this.wz$
if(w!=null)w.gnm().$1(d)
this.a.e.$1(d)},
cP(){var w,v=this
v.em()
w=v.c
w.toString
v.sLi(C.cpf(w,v.$ti.c))},
k(){this.sLi(null)
var w=this.d
if(w!=null)w.k()
this.am()},
I(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a
n.toString
switch(0){case 0:w=p.gb57()
v=w.a.gTx()
u=p.a.w
t=new A.B5(!0,new C.It(n.c,v,o,!1,u,o,B.ff,o,o,o,!1,!1,w,D.aXD,p.ga2l(),o,o,o,o,p.$ti.i("It<1>")),o)
break}A.Qm(d)
n=p.a
A:{n=new A.aQ(t,n.ay)
break A}A.y(d)
C.bWs(d)
w=p.a
s=w.w
v=w.at
w=w.ax
u=p.ga2l()
r=p.ga2l()?p.gaWT():o
q=p.d
if(q==null){q=A.kG(!0,o,!0,!0,o,o,!1)
p.d=q}return new A.uk(A.jF(!1,o,o,o,u,q,o,o,!1,o,n.a,o,o,o,o,r,!1,s,o,o,o,w,o,v,o,n.b,o),o)}}
C.as9.prototype={
gaa1(){return this.a.gTx()},
gnm(){return this.a.gzk()},
bot(d){},
bqe(d){}}
C.a20.prototype={}
C.afo.prototype={}
C.Sb.prototype={
sLi(d){var w=this,v=w.wz$
if(v!=d)if(v!=null)v.bqe(w)
w.wz$=d
if(d!=null)d.bot(w)}}
C.CZ.prototype={
a_(){var w=null
return new C.Lg(w,$,$,$,$,$,$,$,$,B.ce,$,w,!1,!1,w,w,this.$ti.i("Lg<1>"))},
CN(d,e){return this.w.$2(d,e)}}
C.Lg.prototype={
ai(){this.sLi(this.a.y)
this.aG8()},
b5b(d){var w,v
if(d===!1)return
w=this.wz$
if(d===!0){w.toString
v=this.a.c
w.gnm().$1(v)}else w.gnm().$1(null)},
be(d){var w=this
w.bU(d)
w.sLi(w.a.y)
w.IM()},
k(){this.aG7()
this.sLi(null)},
gnm(){return this.wz$!=null?this.gb5a():null},
gLH(){this.a.toString
return!1},
gq(d){var w=this.a.c,v=this.wz$
return w===(v==null?null:v.gaa1())},
god(){return this.a.x},
I(d){var w,v,u,t,s=this,r=null,q=r,p=r
switch(A.bE().a){case 0:case 1:case 3:case 5:break
case 2:case 4:q=s.gq(0)
w=s.gq(0)
if(!w){w=A.cM(d,B.y1,x.a)
w.toString
p=w.gcG()}break}w=s.gq(0)
v=s.a
u=v.f
t=v.d
return A.bZ(r,r,w,s.bdh(!1,v.CN(d,s),u,t),!1,r,r,r,!1,r,!1,r,r,r,p,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,B.a3,r)}}
C.LO.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.LP.prototype={
ai(){var w,v=this,u=null
v.aG()
w=A.ck(u,B.P,u,1,!v.gq(0)?0:1,v)
v.l_$=w
v.jd$=A.cQ(B.e9,w,B.eY)
w=A.ck(u,v.zd$,u,1,u,v)
v.lO$=w
v.lP$=A.cQ(B.b0,w,u)
w=A.ck(u,B.hI,u,1,v.nd$||v.nc$?1:0,v)
v.pe$=w
v.na$=A.cQ(B.b0,w,u)
w=A.ck(u,B.hI,u,1,v.nd$||v.nc$?1:0,v)
v.pf$=w
v.nb$=A.cQ(B.b0,w,u)},
k(){var w=this,v=w.l_$
v===$&&A.b()
v.k()
v=w.jd$
v===$&&A.b()
v.k()
v=w.lO$
v===$&&A.b()
v.k()
v=w.lP$
v===$&&A.b()
v.k()
v=w.pe$
v===$&&A.b()
v.k()
v=w.na$
v===$&&A.b()
v.k()
v=w.pf$
v===$&&A.b()
v.k()
v=w.nb$
v===$&&A.b()
v.k()
w.aG6()}}
C.a24.prototype={}
var z=a.updateTypes(["ah<~>()","kF(V<h,@>)","~()","AW(O)","A_(O)","EE(O,ko<X>)","EF(O,ko<X>)","~(I?)","~(J?)"])
C.aG_.prototype={
$0(){return C.aFt(this.a,this.b)},
$S:17}
C.aFZ.prototype={
$0(){return C.aFs(this.b,this.a,this.c)},
$S:331}
C.aFJ.prototype={
$0(){return C.aFj(this.b,this.a)},
$S:46}
C.aGh.prototype={
$0(){return C.aFC(this.c,this.b,this.a)},
$S:46}
C.aFT.prototype={
$0(){return C.aFo(this.c,this.b,this.a)},
$S:46}
C.aFO.prototype={
$0(){return C.aFm(this.b,this.a)},
$S:46}
C.bga.prototype={
$1(d){var w=J.R(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bgb.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.j6(v,w==null?"":w)},
$S:21}
C.bgc.prototype={
$1(d){return this.a.Xe(J.e(d,"filial_id"))},
$S:62}
C.bgd.prototype={
$0(){var w=this.a
w.r=this.b
w.as=!1},
$S:0}
C.bge.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bgj.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bgk.prototype={
$0(){return A.D(["filial","N/A"],x.N,x.z)},
$S:18}
C.bgf.prototype={
$1(d){return d},
$S:134}
C.bgg.prototype={
$1(d){return this.a.x.p(0,J.e(d,"id"))},
$S:2}
C.bgh.prototype={
$1(d){return A.c4(J.e(d,"name"))},
$S:62}
C.bg1.prototype={
$1(d){if(d==null||B.c.a5(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bg0.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aN
r=A.aO(r,B.q,s?3:1)
w=s?A.a([new A.aT(2,B.Z,d.bG(0.3),B.u,8)],x.V):u
v=s?D.J8:u
return A.hr(u,A.A(u,v,B.j,u,u,new A.H(d,u,r,u,w,u,B.bd),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.bg_(t,d),u,u,u,u,u,u)},
$S:336}
C.bg_.prototype={
$0(){var w=this.a
return w.t(new C.bfZ(w,this.b))},
$S:0}
C.bfZ.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.bg7.prototype={
$1(d){var w=this.a
w.t(new C.bg6(w,d))},
$S:36}
C.bg6.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a3(0)},
$S:0}
C.bg8.prototype={
$1(d){var w=this.a
w.t(new C.bg5(w,d))},
$S:36}
C.bg5.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.bg9.prototype={
$1(d){var w=null,v=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255),u=A.v(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.H(v,w,w,u,w,w,B.m),w,w,w,B.cf,w,w,w)
v=J.cU(d.b,new C.bg4(this.a,this.b),x.M)
v=A.G(v,v.$ti.i("ar.E"))
return new A.a_(B.aI,A.W(A.a([u,B.a2,A.iy(B.cz,v,8,8)],x.p),B.y,B.f,B.i,0,B.n),w)},
$S:337}
C.bg4.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.R(d),p=A.bt(q.h(d,"id"))
q=q.h(d,"name")
w=J.K(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.H:B.L
return G.lg(r,B.M,B.h,u,t,r,new C.bg3(q,p),v,B.l,r,r,new A.aS(s,1,B.q,-1))},
$S:z+1}
C.bg3.prototype={
$1(d){var w=this.a
w.t(new C.bg2(w,d,this.b))},
$S:13}
C.bg2.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.G(0,w)
else v.K(0,w)},
$S:0}
C.bgi.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bs5.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bs6.prototype={
$0(){return A.D(["filial","N/A"],x.N,x.z)},
$S:18}
C.brE.prototype={
$0(){return this.a.as=!1},
$S:0}
C.brR.prototype={
$1(d){var w=J.R(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.brS.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.j6(v,w==null?"":w)},
$S:21}
C.brT.prototype={
$1(d){return this.a.Xe(J.e(d,"filial_id"))},
$S:62}
C.brU.prototype={
$0(){return this.a.at=!0},
$S:0}
C.brV.prototype={
$0(){return this.a.at=!1},
$S:0}
C.brW.prototype={
$1(d){return x.f.b(d)?A.bt(J.e(d,"id")):A.bt(d)},
$S:91}
C.brX.prototype={
$1(d){return A.bt(d)},
$S:91}
C.brY.prototype={
$1(d){return d},
$S:134}
C.brZ.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bs_.prototype={
$1(d){return A.c4(J.e(d,"name"))},
$S:62}
C.bs0.prototype={
$1(d){return d},
$S:134}
C.bs1.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bs2.prototype={
$1(d){return A.c4(J.e(d,"name"))},
$S:62}
C.brI.prototype={
$1(d){if(d==null||B.c.a5(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.brH.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aN
r=A.aO(r,B.q,s?3:1)
w=s?A.a([new A.aT(2,B.Z,d.bG(0.3),B.u,8)],x.V):u
v=s?D.J8:u
return A.hr(u,A.A(u,v,B.j,u,u,new A.H(d,u,r,u,w,u,B.bd),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.brG(t,d),u,u,u,u,u,u)},
$S:336}
C.brG.prototype={
$0(){var w=this.a
return w.t(new C.brF(w,this.b))},
$S:0}
C.brF.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.brO.prototype={
$1(d){var w=this.a
w.t(new C.brN(w,d))},
$S:36}
C.brN.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a3(0)},
$S:0}
C.brP.prototype={
$1(d){var w=this.a
w.t(new C.brM(w,d))},
$S:36}
C.brM.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.brQ.prototype={
$1(d){var w=null,v=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255),u=A.v(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.H(v,w,w,u,w,w,B.m),w,w,w,B.cf,w,w,w)
v=J.cU(d.b,new C.brL(this.a,this.b),x.M)
v=A.G(v,v.$ti.i("ar.E"))
return new A.a_(B.aI,A.W(A.a([u,B.a2,A.iy(B.cz,v,8,8)],x.p),B.y,B.f,B.i,0,B.n),w)},
$S:337}
C.brL.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.R(d),p=B.e.H(A.hS(q.h(d,"id")))
q=q.h(d,"name")
w=J.K(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.H:B.L
return G.lg(r,B.M,B.h,u,t,r,new C.brK(q,p),v,B.l,r,r,new A.aS(s,1,B.q,-1))},
$S:z+1}
C.brK.prototype={
$1(d){var w=this.a
w.t(new C.brJ(w,d,this.b))},
$S:13}
C.brJ.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.G(0,w)
else v.K(0,w)},
$S:0}
C.bs3.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bs4.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bzN.prototype={
$1(d){this.a.FT()},
$S:61}
C.bzh.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bz8.prototype={
$0(){var w=this.a
w.w=this.b
w.a0_()},
$S:0}
C.bzq.prototype={
$1(d){var w,v=J.R(d),u=v.h(d,"titulo")
u=J.K(u==null?"":u)
v=v.h(d,"lembrete")
v=J.K(v==null?"":v)
w=this.a
return B.c.p(u.toLowerCase(),w)||B.c.p(v.toLowerCase(),w)},
$S:2}
C.bzr.prototype={
$0(){},
$S:0}
C.bzt.prototype={
$2(d,e){var w,v,u=this.a,t=J.R(d),s=u.e.p(0,t.h(d,"id")),r=J.R(e),q=u.e.p(0,r.h(e,"id"))
if(s&&!q)return-1
if(!s&&q)return 1
w=J.f(t.h(d,"feito"),!0)
v=J.f(r.h(e,"feito"),!0)
if(w&&!v)return 1
if(!w&&v)return-1
u=t.h(d,"titulo")
u=J.K(u==null?"":u)
r=r.h(e,"titulo")
return B.c.bX(u.toLowerCase(),J.K(r==null?"":r).toLowerCase())},
$S:21}
C.bzx.prototype={
$1(d){return B.b.j(d)},
$S:81}
C.bzo.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d
w=w.e
return new C.AW(v,u,J.e(this.b,"id"),w,null)},
$S:z+3}
C.bzp.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bzk.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(Aa.dd,B.t,w,w),B.W,P.dG],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o lembrete "'+A.d(this.a)+'"?',w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.bzi(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(P.cS,new C.bzj(d),A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.v(8),B.o),w,w,w,w,w))],u),w,s,w,new A.am(v,B.o),t)},
$S:12}
C.bzi.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bzj.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bzl.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:91}
C.bzm.prototype={
$1(d){return d!==this.a.a.d},
$S:57}
C.bzn.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bzs.prototype={
$1(d){return!J.f(J.e(d,"id"),this.a.a.d)},
$S:22}
C.bzg.prototype={
$0(){this.a.r.ba(0,B.a_)},
$S:0}
C.bza.prototype={
$2(d,e){var w,v=this,u=null,t=v.b,s=A.S(u,u,B.aH,u,u,u,u,u,u,u,u,t?13:14,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u)
if(t)t=v.c?2:3
else t=v.d?u:5
w=v.d?B.a2G:B.au
return A.p(v.a,u,t,w,u,u,s,u,u,u)},
$S:908}
C.bzb.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bz9(w,this.b,this.c))},
$S:0}
C.bz9.prototype={
$0(){var w=this.c,v=J.R(w),u=this.a.Q
if(this.b)u.K(0,v.h(w,"id"))
else u.G(0,v.h(w,"id"))},
$S:0}
C.bzc.prototype={
$0(){return this.a.RC(J.e(this.b,"id"))},
$S:0}
C.bzd.prototype={
$0(){return this.a.HH(this.b)},
$S:0}
C.bze.prototype={
$0(){return this.a.P3(this.b)},
$S:0}
C.bzf.prototype={
$0(){return this.a.y_(this.b)},
$S:0}
C.bzy.prototype={
$0(){var w=this.a,v=this.b,u=w.e.p(0,v)
w=w.e
if(u)w.K(0,v)
else w.G(0,v)},
$S:0}
C.bzz.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bzu.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:91}
C.bzv.prototype={
$1(d){return d!==this.a.a.d},
$S:57}
C.bzw.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bzJ.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bzI(w))},
$S:0}
C.bzI.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.r.ba(0,B.a_)},
$S:0}
C.bzK.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bzH(w))},
$S:0}
C.bzH.prototype={
$0(){var w=this.a
w.z=!w.z},
$S:0}
C.bzL.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.a===B.eX&&J.ev(this.a.w))return B.be
if(e.c!=null){w=this.b
v=w.cy
return A.bx(A.W(A.a([A.C(B.aw,A.U(B.e.R(76.5),v.l()>>>16&255,v.l()>>>8&255,v.l()&255),o,60),B.T,A.p("Erro ao carregar lembretes",o,o,o,o,o,w.ok.w,o,o,o)],x.p),B.k,B.aD,B.i,0,B.n),o,o)}w=this.a
if(w.x.length===0){v=w.c
v.toString
u=A.y(v)
w=w.r.a.a.length===0
t=!w
v=t?T.f5:D.afD
s=u.cy
v=A.C(v,A.U(B.e.R(76.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255),o,80)
r=t?"Nenhum lembrete encontrado":"Nenhum lembrete criado"
q=u.ok
p=q.r
v=A.a([v,B.T,A.p(r,o,o,o,o,o,p==null?o:p.aO(s),o,o,o),B.a2],x.p)
if(w){w=q.z
v.push(A.p("Comece criando seu primeiro lembrete",o,o,o,o,o,w==null?o:w.aO(A.U(B.e.R(178.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255)),o,o,o))}return A.bx(A.W(v,B.k,B.aD,B.i,0,B.n),o,o)}return A.lo(new C.bzG(w))},
$S:113}
C.bzG.prototype={
$2(d,e){var w,v,u,t=e.b,s=this.a
if(s.z){if(t>=1400)w=4
else if(t>=1000)w=3
else w=t>=600?2:1
v=s.x
u=A.a9(v).i("a1<1,d_>")
s=A.G(new A.a1(v,new C.bzC(s,(t-(w+1)*16)/w),u),u.i("ar.E"))
return A.cT(A.iy(B.cz,s,16,16),null,B.K,B.E,null,null,B.af)}else return A2.kd(new C.bzD(s),s.x.length,B.E,!1)},
$S:909}
C.bzC.prototype={
$1(d){var w=null,v=this.a
return A.d5(A.hr(w,v.adf(d,!0),B.K,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bzB(v),w,w,w,w,w,w),w,this.b)},
$S:910}
C.bzB.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bzA(w))},
$S:0}
C.bzA.prototype={
$0(){this.a.z=!1},
$S:0}
C.bzD.prototype={
$2(d,e){var w=this.a
return w.adf(w.x[e],!1)},
$S:60}
C.bzM.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
r=A.di(new C.bzE(s),null,x.z)
w=3
return A.c(A.an(t.b,!1).eb(r),$async$$0)
case 3:if(s.c==null){w=1
break}s.t(new C.bzF(s))
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
C.bzE.prototype={
$1(d){var w=this.a.a
return new C.A_(w.c,w.d,w.e,null)},
$S:z+4}
C.bzF.prototype={
$0(){var w=this.a
w.d=w.r2()},
$S:0}
C.bn3.prototype={
$1(d){var w=A.cA(this.a.a.f,d,x.Q)
if(w==null){w=d.p(0,B.V)
w=!w?B.kH:B.eT}return w},
$S:74}
C.bn2.prototype={
$2(d,e){var w=this.a,v=w.a
return new C.EE(e,v.x,null,null,v.Q,!1,w.gakZ(),w.gakY().gdG(),null)},
$S:z+5}
C.bEC.prototype={
$1(d){var w
if(d.p(0,B.V)){w=$.c_2()
this.a.c.toString
return w}if(d.p(0,B.a0)){w=this.a.a.d
return w}this.a.a.toString
return B.h},
$S:6}
C.bEB.prototype={
$1(d){var w,v
if(d.p(0,B.V)&&d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.GW.ey(w)
return w}if(d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.GZ.ey(w)
return w}return B.h},
$S:6}
C.bEA.prototype={
$1(d){var w
if((d.p(0,B.a0)||d.p(0,B.a4))&&!d.p(0,B.V))return B.M
if(d.p(0,B.V)){w=this.a.c
w.toString
w=D.aaJ.ey(w)
return w}w=this.a.c
w.toString
w=D.aaP.ey(w)
return w},
$S:6}
C.bEF.prototype={
$1(d){var w=A.cA(this.a.a.f,d,x.Q)
if(w==null)w=null
return w==null?A.cA(B.fr,d,x.Y):w},
$S:74}
C.bEE.prototype={
$2(d,e){var w=this.a.a
return new C.EF(e,w.w,w.x,w.as,null,w.at,w.ax,null,w.y,w.dx,w.dy,w.fr,null)},
$S:z+6}
C.bED.prototype={
$1(d){if(d.p(0,B.V))return null
if(d.p(0,B.a0))return this.a.a.d
return null},
$S:28}
C.bEy.prototype={
$1(d){var w,v,u=this
if(d.p(0,B.a0)){if(d.p(0,B.V)){w=u.a.glq().k3
return A.U(97,w.l()>>>16&255,w.l()>>>8&255,w.l()&255)}if(d.p(0,B.ad))return u.a.glq().b
if(d.p(0,B.a6))return u.a.glq().b
if(d.p(0,B.a4))return u.a.glq().b
return u.a.glq().b}if(d.p(0,B.V)){w=u.a.glq().k3
return A.U(97,w.l()>>>16&255,w.l()>>>8&255,w.l()&255)}if(d.p(0,B.ad))return u.a.glq().k3
if(d.p(0,B.a6))return u.a.glq().k3
if(d.p(0,B.a4))return u.a.glq().k3
w=u.a.glq()
v=w.rx
return v==null?w.k3:v},
$S:6}
C.bEz.prototype={
$1(d){var w,v=this
if(d.p(0,B.a0)){if(d.p(0,B.ad)){w=v.a.glq().k3
return A.U(B.e.R(25.5),w.l()>>>16&255,w.l()>>>8&255,w.l()&255)}if(d.p(0,B.a6))return v.a.glq().b.bG(0.08)
if(d.p(0,B.a4))return v.a.glq().b.bG(0.1)
return B.M}if(d.p(0,B.ad))return v.a.glq().b.bG(0.1)
if(d.p(0,B.a6)){w=v.a.glq().k3
return A.U(20,w.l()>>>16&255,w.l()>>>8&255,w.l()&255)}if(d.p(0,B.a4)){w=v.a.glq().k3
return A.U(B.e.R(25.5),w.l()>>>16&255,w.l()>>>8&255,w.l()&255)}return B.M},
$S:6}
C.bSJ.prototype={
$1(d){var w=this
return d.vV("PATCH",w.a,w.b,w.c,w.d)},
$S:110};(function aliases(){var w=C.a0J.prototype
w.aES=w.k
w=C.a1i.prototype
w.aFr=w.k
w=C.a1D.prototype
w.aFN=w.k
w=C.a1E.prototype
w.aFO=w.k
w=C.LO.prototype
w.aG6=w.k
w=C.LP.prototype
w.aG8=w.ai
w.aG7=w.k})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
w(C.W1.prototype,"gaLu","xR",0)
w(C.Xg.prototype,"gaQQ","vz",0)
var u
w(u=C.Yf.prototype,"gajd","b04",2)
w(u,"gaJb","FT",0)
w(u=C.Lf.prototype,"gaWT","aWU",2)
v(u,"gzk","K_",7)
v(C.Lg.prototype,"gb5a","b5b",8)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.d8,[C.aG_,C.aFZ,C.aFJ,C.aGh,C.aFT,C.aFO,C.bgd,C.bge,C.bgk,C.bg_,C.bfZ,C.bg6,C.bg5,C.bg2,C.bgi,C.bs6,C.brE,C.brU,C.brV,C.brG,C.brF,C.brN,C.brM,C.brJ,C.bs3,C.bs4,C.bzh,C.bz8,C.bzr,C.bzp,C.bzi,C.bzj,C.bzn,C.bzg,C.bzb,C.bz9,C.bzc,C.bzd,C.bze,C.bzf,C.bzy,C.bzz,C.bzw,C.bzJ,C.bzI,C.bzK,C.bzH,C.bzB,C.bzA,C.bzM,C.bzF])
u(A.X,[C.A_,C.AW,C.x7,C.Gi,C.EE,C.It,C.EF,C.Iu,C.CZ])
u(A.aa,[C.a0J,C.a1i,C.a1D,C.WB,C.as5,C.Z6,C.as6,C.a20,C.LO])
t(C.W1,C.a0J)
u(A.dg,[C.bga,C.bgc,C.bgj,C.bgf,C.bgg,C.bgh,C.bg1,C.bg0,C.bg7,C.bg8,C.bg9,C.bg4,C.bg3,C.bs5,C.brR,C.brT,C.brW,C.brX,C.brY,C.brZ,C.bs_,C.bs0,C.bs1,C.bs2,C.brI,C.brH,C.brO,C.brP,C.brQ,C.brL,C.brK,C.bzN,C.bzq,C.bzx,C.bzo,C.bzk,C.bzl,C.bzm,C.bzs,C.bzu,C.bzv,C.bzC,C.bzE,C.bn3,C.bEC,C.bEB,C.bEA,C.bEF,C.bED,C.bEy,C.bEz,C.bSJ])
u(A.fd,[C.bgb,C.brS,C.bzt,C.bza,C.bzL,C.bzG,C.bzD,C.bn2,C.bEE])
t(C.Xg,C.a1i)
t(C.a1E,C.a1D)
t(C.Yf,C.a1E)
u(A.yr,[C.as7,C.as8])
u(A.mp,[C.bEG,C.bEH])
t(C.bEx,A.Iv)
t(C.Lf,C.a20)
u(A.I,[C.afo,C.Sb])
t(C.as9,C.afo)
t(C.LP,C.LO)
t(C.a24,C.LP)
t(C.Lg,C.a24)
w(C.a0J,A.cn)
w(C.a1i,A.cn)
w(C.a1D,A.cn)
w(C.a1E,U.jk)
v(C.a20,C.Sb)
w(C.LO,A.cn)
w(C.LP,A.ko)
v(C.a24,C.Sb)})()
A.dF(b.typeUniverse,JSON.parse('{"A_":{"X":[],"o":[]},"W1":{"aa":["A_"]},"AW":{"X":[],"o":[]},"Xg":{"aa":["AW"]},"x7":{"X":[],"o":[]},"Yf":{"aa":["x7"]},"Gi":{"X":[],"o":[]},"EE":{"X":[],"o":[]},"WB":{"aa":["Gi<1>"]},"as5":{"aa":["EE"]},"as7":{"by":[],"aK":[]},"It":{"X":[],"o":[]},"EF":{"X":[],"o":[]},"Z6":{"aa":["It<1>"]},"as6":{"aa":["EF"]},"as8":{"by":[],"aK":[]},"Iu":{"X":[],"o":[]},"Lf":{"aa":["Iu<1>"]},"cux":{"bV":[],"bG":[],"o":[]},"CZ":{"X":[],"o":[]},"Lg":{"ko":["CZ<1>"],"aa":["CZ<1>"]},"cpg":{"bV":[],"bG":[],"o":[]}}'))
A.aw3(b.typeUniverse,JSON.parse('{"as9":1,"a20":1,"afo":1,"Sb":1,"LO":1,"LP":1,"a24":1}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/lembrete/"}
var x=(function rtii(){var w=A.Y
return{M:w("kF"),V:w("w<aT>"),O:w("w<P>"),X:w("w<V<h,@>>"),s:w("w<h>"),E:w("w<d0>"),p:w("w<o>"),t:w("w<z>"),w:w("aY<ft>"),D:w("L<V<h,@>>"),j:w("L<@>"),P:w("V<h,@>"),f:w("V<@,@>"),b:w("a1<P,Bq>"),Y:w("eA"),T:w("cpg"),I:w("uM"),N:w("h"),l:w("o"),U:w("bM<P>"),m:w("d2<@>"),a:w("bd"),q:w("fb"),k:w("br<P>"),F:w("br<eA>"),n:w("br<P?>"),y:w("J"),z:w("@"),S:w("z"),A:w("aS?"),g:w("L<@>?"),h:w("V<h,@>?"),Q:w("eA?"),R:w("I?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aaJ=new A.ef(B.d8,null,null,B.d8,B.d8,B.d8,B.d8,B.d8,B.d8,B.d8,B.d8)
D.aaP=new A.ef(B.fW,null,null,B.fW,B.d8,B.fW,B.d8,B.fW,B.d8,B.fW,B.d8)
D.acD=new A.aB(16,12,12,8)
D.Iv=new A.ab(58612,"MaterialIcons",!1)
D.afh=new A.ab(59061,"MaterialIcons",!0)
D.afD=new A.ab(61999,"MaterialIcons",!0)
D.IV=new A.ab(62031,"MaterialIcons",!1)
D.afK=new A.ab(62167,"MaterialIcons",!1)
D.J_=new A.ab(62328,"MaterialIcons",!1)
D.J8=new A.bl(B.hO,20,B.h,null,null)
D.agW=new A.bl(D.Iv,16,B.aH,null,null)
D.a8H=new A.P(1,0,0.5882352941176471,0.5333333333333333,B.r)
D.a9V=new A.P(1,1,0.3411764705882353,0.13333333333333333,B.r)
D.K5=w([B.GK,L.a8J,D.a8H,A0.GG,D.a9V,B.GJ],x.O)
D.aQD=new A.a7("SALVAR LEMBRETE",null,W.i8,null,null,null,null,null,null,null,null)
D.anU=w([L.B1,B.W,D.aQD],x.p)
D.agI=new A.bl(B.fC,14,B.h,null,null)
D.aQr=new A.a7("Feito",null,Q.oW,null,null,null,null,null,null,null,null)
D.aoj=w([D.agI,B.aM,D.aQr],x.p)
D.aEa=new A.lv(B.br,B.f,B.S,B.k,null,B.n,null,0,D.aoj,null)
D.a2M=new A.a7("S\xf3 para mim",null,null,null,null,null,null,null,null,null,null)
D.aO2=new A.a7("Novo Lembrete",null,B.b4,null,null,null,null,null,null,null,null)
D.aOz=new A.a7("Editar Lembrete",null,B.b4,null,null,null,null,null,null,null,null)
D.aOG=new A.a7("Novo lembrete",null,null,null,null,null,null,null,null,null,null)
D.a2V=new A.a7("Compartilhar",null,null,null,null,null,null,null,null,null,null)
D.a2X=new A.a7("Apenas voc\xea poder\xe1 ver este lembrete",null,null,null,null,null,null,null,null,null,null)
D.a2Y=new A.a7("Selecione os usu\xe1rios que podem ver",null,null,null,null,null,null,null,null,null,null)
D.aXD=new C.bEG(0,"material")
D.aYP=new C.bEH(0,"material")})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cKF","c_2",()=>B.h.bG(0.5))})()};
(a=>{a["X8P0weDzeVjpke7rd/zO3g2bWlE="]=a.current})($__dart_deferred_initializers__);