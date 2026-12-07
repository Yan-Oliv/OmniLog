((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,G,S,T,H,U,V,W,X,Y,C={
aCN(d,e){return C.cbm(d,e)},
cbm(a1,a2){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$aCN=A.j(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=A.aK("https://api-omnilog.omnyatech.com.br/api/lembrete/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
i=x.N
h=A.C(["Authorization","Bearer "+a1,"Content-Type","application/json"],i,i)
w=7
return A.c(A.f3(d,B.O.fV(A.C(["user_id",a2],i,x.S),null),h),$async$aCN)
case 7:q=a5
p=new A.ai(Date.now(),0,!1)
p.bh(r)
h=q
o=F.jg(A.b4(A.b3(h.e)).ak(0,h.w))
i=q.b
if(i>=200&&i<300&&F.El(o))try{g=J.e(o,"data")
n=g==null?[]:g
i=A.bz(n,!0,x.P)
u=i
w=1
break}catch(a3){m=A.J(a3)
i=A.at("Erro ao converter dados de lembretes: "+A.d(m))
throw A.i(i)}if(o!=null&&J.e(o,"message")!=null)e=J.e(o,"message")
else{i=q
e="Falha em /lembrete/s: "+q.b+" \u2013 "+A.b4(A.b3(i.e)).ak(0,i.w)}l=e
i=A.at(l)
throw A.i(i)
t=2
w=6
break
case 4:t=3
a0=s.pop()
k=A.J(a0)
j=A.bp(a0)
throw a0
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCN,v)},
aCM(d,e,f){return C.cbl(d,e,f)},
cbl(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aCM=A.j(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=""+d
i=A.aK(y.d+j+"?user_id="+f,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCM)
case 7:q=a0
p=new A.ai(Date.now(),0,!1)
p.bh(r)
l=q.b
if(l>=200&&l<300){l=q
o=F.jg(A.b4(A.b3(l.e)).ak(0,l.w))
if(J.dD(o,"success")&&J.f(J.e(o,"success"),!0)){j=x.h.a(J.e(o,"data"))
u=j
w=1
break}else if(J.dD(o,"id")){u=o
w=1
break}}if(q.b===404){u=null
w=1
break}j=A.at("Erro em GET /lembrete/"+j+": "+q.b+" \u2013 "+J.dU(q))
throw A.i(j)
t=2
w=6
break
case 4:t=3
h=s.pop()
n=A.J(h)
m=A.bp(h)
throw h
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCM,v)},
aCD(d,e){return C.cbd(d,e)},
cbd(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCD=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.O.fV(d,null),n),$async$aCD)
case 7:k=g
q=new A.ai(Date.now(),0,!1)
q.bh(r)
n=k.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.at("Erro ao criar: "+k.gnL(0))
throw A.i(n)
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.J(j)
o=A.bp(j)
n=k
if(n!=null)A.b4(A.b3(n.e)).ak(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCD,v)},
aCW(d,e,f){return C.cbu(d,e,f)},
cbu(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCW=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
l=A.C(["Authorization","Bearer "+f,"Content-Type","application/json"],l,l)
w=7
return A.c(A.ne(j,B.O.fV(d,null),l),$async$aCW)
case 7:q=h
p=new A.ai(Date.now(),0,!1)
p.bh(r)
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
n=A.J(i)
m=A.bp(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCW,v)},
aCG(d,e){return C.cbg(d,e)},
cbg(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCG=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
w=7
return A.c(A9.je(j,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCG)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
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
n=A.J(i)
m=A.bp(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCG,v)},
aCI(d,e,f){return C.cbi(d,e,f)},
cbi(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCI=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e+"/done",0,null)
j=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
m=A.C(["Authorization","Bearer "+f,"Content-Type","application/json"],n,n)
w=7
return A.c(C.cuP(k,B.O.fV(A.C(["feito",d],n,x.y),null),m),$async$aCI)
case 7:j=h
q=new A.ai(Date.now(),0,!1)
q.bh(r)
n=j.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.at("Erro ao atualizar: "+j.gnL(0))
throw A.i(n)
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.J(i)
o=A.bp(i)
n=j
if(n!=null)A.b4(A.b3(n.e)).ak(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCI,v)},
cbQ(d,e){return A.kk("lembretes",new C.aDj(d,e),null,null,!0)},
cbP(d,e,f){return C.zP("lembretes",d,new C.aDi(e,d,f))},
cbA(d,e){return E.fP(d,null,"lembretes",new C.aD2(e,d),"criar")},
cc0(d,e,f){return E.fP(d,e,"lembretes",new C.aDB(f,e,d),"editar")},
cbK(d,e,f){return E.fP(A.C(["feito",d],x.N,x.z),e,"lembretes",new C.aDc(f,e,d),"editar")},
cbG(d,e){return E.fP(null,d,"lembretes",new C.aD7(e,d),"excluir")},
aDj:function aDj(d,e){this.a=d
this.b=e},
aDi:function aDi(d,e,f){this.a=d
this.b=e
this.c=f},
aD2:function aD2(d,e){this.a=d
this.b=e},
aDB:function aDB(d,e,f){this.a=d
this.b=e
this.c=f},
aDc:function aDc(d,e,f){this.a=d
this.b=e
this.c=f},
aD7:function aD7(d,e){this.a=d
this.b=e},
zf:function zf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UE:function UE(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=!0
_.Q=null
_.as=!0
_.cM$=j
_.a9$=k
_.c=_.a=null},
bb0:function bb0(d,e){this.a=d
this.b=e},
bb1:function bb1(){},
bb2:function bb2(d){this.a=d},
bb3:function bb3(d,e){this.a=d
this.b=e},
bb4:function bb4(d){this.a=d},
bb9:function bb9(d){this.a=d},
bba:function bba(){},
bb5:function bb5(){},
bb6:function bb6(d){this.a=d},
bb7:function bb7(){},
baS:function baS(){},
baR:function baR(d){this.a=d},
baQ:function baQ(d,e){this.a=d
this.b=e},
baP:function baP(d,e){this.a=d
this.b=e},
baY:function baY(d){this.a=d},
baX:function baX(d,e){this.a=d
this.b=e},
baZ:function baZ(d){this.a=d},
baW:function baW(d,e){this.a=d
this.b=e},
bb_:function bb_(d,e){this.a=d
this.b=e},
baV:function baV(d,e){this.a=d
this.b=e},
baU:function baU(d,e){this.a=d
this.b=e},
baT:function baT(d,e,f){this.a=d
this.b=e
this.c=f},
bb8:function bb8(d){this.a=d},
a_7:function a_7(){},
A9:function A9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
VT:function VT(d,e,f,g,h,i,j,k){var _=this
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
_.cM$=j
_.a9$=k
_.c=_.a=null},
bmR:function bmR(d){this.a=d},
bmS:function bmS(){},
bmp:function bmp(d){this.a=d},
bmC:function bmC(d,e){this.a=d
this.b=e},
bmD:function bmD(){},
bmE:function bmE(d){this.a=d},
bmF:function bmF(d){this.a=d},
bmG:function bmG(d){this.a=d},
bmH:function bmH(){},
bmI:function bmI(){},
bmJ:function bmJ(){},
bmK:function bmK(d){this.a=d},
bmL:function bmL(){},
bmM:function bmM(){},
bmN:function bmN(d){this.a=d},
bmO:function bmO(){},
bmt:function bmt(){},
bms:function bms(d){this.a=d},
bmr:function bmr(d,e){this.a=d
this.b=e},
bmq:function bmq(d,e){this.a=d
this.b=e},
bmz:function bmz(d){this.a=d},
bmy:function bmy(d,e){this.a=d
this.b=e},
bmA:function bmA(d){this.a=d},
bmx:function bmx(d,e){this.a=d
this.b=e},
bmB:function bmB(d,e){this.a=d
this.b=e},
bmw:function bmw(d,e){this.a=d
this.b=e},
bmv:function bmv(d,e){this.a=d
this.b=e},
bmu:function bmu(d,e,f){this.a=d
this.b=e
this.c=f},
bmP:function bmP(d){this.a=d},
bmQ:function bmQ(d){this.a=d},
a_H:function a_H(){},
cg0(d,e,f){return new C.wr(d,e,f,null)},
wr:function wr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WP:function WP(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.e=e
_.f=null
_.r=f
_.w=g
_.x=h
_.y=!1
_.z=!0
_.Q=i
_.fq$=j
_.fs$=k
_.cM$=l
_.a9$=m
_.c=_.a=null},
buu:function buu(d){this.a=d},
btZ:function btZ(d){this.a=d},
btQ:function btQ(d,e){this.a=d
this.b=e},
bu7:function bu7(d){this.a=d},
bu8:function bu8(){},
bua:function bua(d){this.a=d},
bue:function bue(){},
bu5:function bu5(d,e){this.a=d
this.b=e},
bu6:function bu6(d){this.a=d},
bu1:function bu1(d){this.a=d},
bu_:function bu_(d){this.a=d},
bu0:function bu0(d){this.a=d},
bu2:function bu2(){},
bu3:function bu3(d){this.a=d},
bu4:function bu4(d){this.a=d},
bu9:function bu9(d){this.a=d},
btY:function btY(d){this.a=d},
btS:function btS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btT:function btT(d,e,f){this.a=d
this.b=e
this.c=f},
btR:function btR(d,e,f){this.a=d
this.b=e
this.c=f},
btU:function btU(d,e){this.a=d
this.b=e},
btV:function btV(d,e){this.a=d
this.b=e},
btW:function btW(d,e){this.a=d
this.b=e},
btX:function btX(d,e){this.a=d
this.b=e},
buf:function buf(d,e){this.a=d
this.b=e},
bug:function bug(d){this.a=d},
bub:function bub(){},
buc:function buc(d){this.a=d},
bud:function bud(d){this.a=d},
buq:function buq(d){this.a=d},
bup:function bup(d){this.a=d},
bur:function bur(d){this.a=d},
buo:function buo(d){this.a=d},
bus:function bus(d,e){this.a=d
this.b=e},
bun:function bun(d){this.a=d},
buj:function buj(d,e){this.a=d
this.b=e},
bui:function bui(d){this.a=d},
buh:function buh(d){this.a=d},
buk:function buk(d){this.a=d},
but:function but(d,e){this.a=d
this.b=e},
bul:function bul(d){this.a=d},
bum:function bum(d){this.a=d},
a_Z:function a_Z(){},
a0_:function a0_(){},
Fg:function Fg(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
Vd:function Vd(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bhU:function bhU(d){this.a=d},
bhT:function bhT(d){this.a=d},
DG:function DG(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
apG:function apG(d){this.d=d
this.c=this.a=null},
byM:function byM(d){this.a=d},
byL:function byL(d){this.a=d},
byK:function byK(d){this.a=d},
apI:function apI(d){var _=this
_.dy=_.dx=null
_.fr=!1
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=null
_.E$=0
_.A$=d
_.aU$=_.b4$=0},
byQ:function byQ(d,e){this.a=d
this.b=e},
Hs:function Hs(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
XB:function XB(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
byP:function byP(d,e){this.a=d
this.b=e},
byO:function byO(d){this.a=d},
DH:function DH(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
apH:function apH(d){this.d=d
this.c=this.a=null},
byN:function byN(d){this.a=d},
apJ:function apJ(d){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.E$=0
_.A$=d
_.aU$=_.b4$=0},
byH:function byH(d,e,f,g,h,i,j,k,l,m){var _=this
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
byI:function byI(d){this.a=d},
byJ:function byJ(d){this.a=d},
aVz(d,e,f,g,h,i,j,k){return new C.Ht(j,e,f,d,i,h,g,null,k.i("Ht<0>"))},
byR:function byR(d,e){this.a=d
this.b=e},
Ht:function Ht(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.at=h
_.ax=i
_.ay=j
_.a=k
_.$ti=l},
Kb:function Kb(d,e){var _=this
_.d=null
_.e=$
_.w3$=d
_.c=_.a=null
_.$ti=e},
apK:function apK(d){this.a=d},
a0h:function a0h(){},
cib(d,e){d.X(e.i("cnk<0>"))
return null},
adg:function adg(){},
QS:function QS(){},
bYH(d,e,f,g,h,i,j,k,l){return new C.C8(k,i,!1,g,!1,e,f,h,null,l.i("C8<0>"))},
C8:function C8(d,e,f,g,h,i,j,k,l,m){var _=this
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
Kc:function Kc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.w3$=d
_.kN$=e
_.j3$=f
_.lw$=g
_.lx$=h
_.mT$=i
_.oU$=j
_.mU$=k
_.oV$=l
_.yw$=m
_.CQ$=n
_.nT$=o
_.mV$=p
_.mW$=q
_.cM$=r
_.a9$=s
_.c=_.a=null
_.$ti=t},
KK:function KK(){},
KL:function KL(){},
a0l:function a0l(){},
cuP(d,e,f){return A.E_(new C.bMg(d,f,e,null),x.I)},
bMg:function bMg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bPX(d){var w
d.X(x.T)
w=A.w(d)
return w.aU},
zP(d,e,f){return C.ccF(d,e,f)},
ccF(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n
var $async$zP=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=$.fY()
w=o.a===B.c1&&e>0?3:4
break
case 3:t=6
w=9
return A.c(f.$0(),$async$zP)
case 9:r=h
w=10
return A.c(A.mZ(),$async$zP)
case 10:q=h
w=r!=null&&q!=null?11:12
break
case 11:w=13
return A.c(q.EA(d,A.a([r],x.X)),$async$zP)
case 13:case 12:u=r
w=1
break
t=2
w=8
break
case 6:t=5
n=s.pop()
w=14
return A.c(o.pv(),$async$zP)
case 14:if(h)throw n
w=8
break
case 5:w=2
break
case 8:case 4:w=15
return A.c(A.mZ(),$async$zP)
case 15:q=h
u=q==null?null:q.wt(d,e)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$zP,v)}},D,I,K,Z,E,A_,L,M,A0,A1,N,A2,A3,A4,A5,A6,A7,A8,A9,O,Aa,P,F
J=c[1]
A=c[0]
B=c[2]
Q=c[120]
R=c[90]
G=c[68]
S=c[170]
T=c[78]
H=c[112]
U=c[119]
V=c[171]
W=c[168]
X=c[71]
Y=c[116]
C=a.updateHolder(c[13],C)
D=c[164]
I=c[45]
K=c[52]
Z=c[167]
E=c[46]
A_=c[129]
L=c[165]
M=c[159]
A0=c[172]
A1=c[169]
N=c[75]
A2=c[77]
A3=c[154]
A4=c[153]
A5=c[98]
A6=c[142]
A7=c[114]
A8=c[127]
A9=c[79]
O=c[122]
Aa=c[121]
P=c[166]
F=c[70]
C.zf.prototype={
a1(){var w=$.ag()
return new C.UE(new A.aU(null,x.w),new A.ab(B.p,w),new A.ab(B.p,w),A.D(x.N,x.D),A.a([],x.X),A.b8(x.S),null,null)}}
C.UE.prototype={
MJ(){var w=0,v=A.n(x.H),u=this
var $async$MJ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.axn(u.a.c),$async$MJ)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$MJ,v)},
Fl(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Fl=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(s.MJ(),$async$Fl)
case 6:w=7
return A.c(K.Ej(s.a.c,!1),$async$Fl)
case 7:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GTE","L5_GER"],x.s)
l=J.eg(r,new C.bb0(s,q))
k=A.H(l,l.$ti.i("u.E"))
B.d.eW(k,new C.bb1())
p=k
o=A.bSc(p,new C.bb2(s),x.P,x.N)
s.t(new C.bb3(s,o))
u=1
w=5
break
case 3:u=2
i=t.pop()
n=A.J(i)
m=A.bp(i)
if(s.c!=null){s.Y5("Erro ao carregar usu\xe1rios",!0)
s.t(new C.bb4(s))}w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Fl,v)},
W3(d){var w
if(d==null)return"N/A"
w=J.e(J.ok(this.w,new C.bb9(d),new C.bba()),"filial")
return w==null?"N/A":w},
am(){this.aH()
this.Fl()},
l(){var w=this.e,v=$.ag()
w.A$=v
w.E$=0
w=this.f
w.A$=v
w.E$=0
this.aBE()},
Y5(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.n1:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aI2(d){return this.Y5(d,!1)},
xg(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$xg=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=t.e
r=t.EB(s.a.a)
q=t.EB(t.f.a.a)
p=t.Q
p=p!=null?"#"+B.c.ec(B.b.jB(p.gq(p)&16777215,16),6,"0").toUpperCase():null
o=t.a.d
if(t.y)n=[]
else{n=t.x
n=A.H(n,A.x(n).c)}w=6
return A.c(C.cbA(A.C(["titulo",r,"lembrete",q,"cor",p,"user_id",o,"visivel_users",n],x.N,x.R),t.a.c),$async$xg)
case 6:w=e&&t.c!=null?3:5
break
case 3:m=s.a.a
w=!t.y&&t.x.a!==0?7:9
break
case 7:s=t.x,s=A.df(s,s.r,A.x(s).c),r=x.t,q=s.$ti.c
case 10:if(!s.v()){w=11
break}p=s.d
if(p==null)p=q.a(p)
o=t.a
n=o.e
o=o.d
p=A.a([p],r)
w=12
return A.c(A.dy(t.a.c,"lembretes",n+' compartilhou o lembrete "'+m+'" com voc\xea',"compartilhamento",o,n,null,null,null,p),$async$xg)
case 12:w=10
break
case 11:s=t.r
q=A.x(s).i("bE<2>")
p=q.i("h1<u.E,V<h,@>>")
l=new A.eY(new A.au(new A.h1(new A.bE(s,q),new C.bb5(),p),new C.bb6(t),p.i("au<u.E>")),new C.bb7(),p.i("eY<u.E,h>")).bc(0,", ")
p=t.a
q=p.e
p=p.d
r=A.a([p],r)
w=13
return A.c(A.dy(t.a.c,"lembretes",'Voc\xea compartilhou o lembrete "'+m+'" com: '+l,"compartilhamento",p,q,null,null,null,r),$async$xg)
case 13:w=8
break
case 9:s=t.a
r=s.e
s=s.d
q=A.a([s],x.t)
w=14
return A.c(A.dy(t.a.c,"lembretes",'Voc\xea criou um lembrete privado: "'+m+'"',"criacao",s,r,null,null,null,q),$async$xg)
case 14:case 8:t.aI2("Lembrete salvo com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=4
break
case 5:if(t.c!=null)t.Y5("Erro ao salvar lembrete",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$xg,v)},
EB(d){var w,v,u
try{w=new A.fh(d)
v=A.fU(w,0,null)
return v}catch(u){return""}},
abB(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.u
p=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.P,B.q,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
r=A.bs(q,B.a8,q,B.b6,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cx(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.N,B.a5,q,new C.baS()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.W,q,q,q,q)},
aI0(d,e,f,g){return this.abB(d,e,f,g,1)},
aI1(d,e,f,g){return this.abB(d,null,e,f,g)},
aGm(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(D.HU,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.H(new A.a3(D.J1,new C.baR(this),q),q.i("ar.E"))
return A.A(p,A.Y(A.a([s,B.ba,A.ja(B.cC,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,B.E,p,p,p)},
aHE(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
w=A.w(h)
v=w.ax.a===B.u
h=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(B.hK,s,i,20),B.Z,A.p("Visibilidade",i,i,i,i,i,A.S(i,i,s,i,i,i,i,i,i,i,i,14,i,i,B.ab,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],r),B.k,B.f,B.i,0,i)
q=j.y?A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
p=A.t(8)
o=j.y
n=B.e.R(25.5)
m=A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.t(8)
k=x.y
p=A.A(i,C.aVz(B.l,o,new C.baY(j),A.A(i,A.B(B.cH,B.l,i,20),B.j,i,i,new A.G(m,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a1T,D.a1J,!0,k),B.j,i,i,new A.G(q,i,i,p,i,i,B.m),i,i,B.d6,i,i,i,i)
q=!j.y?A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
o=A.t(8)
m=j.y
n=A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.t(8)
o=A.a([s,B.ba,p,A.A(i,C.aVz(B.l,m,new C.baZ(j),A.A(i,A.B(D.HZ,B.l,i,20),B.j,i,i,new A.G(n,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a1U,D.a1R,!1,k),B.j,i,i,new A.G(q,i,i,o,i,i,B.m),i,i,i,i,i,i,i)],r)
if(!j.y){s=A.a([B.R],r)
r=j.r
q=A.x(r).i("cE<1,2>")
B.d.U(s,A.ft(new A.cE(r,q),new C.bb_(j,v),q.i("u.E"),x.l))
B.d.U(o,s)}return A.A(i,A.Y(o,B.z,B.f,B.i,0,B.n),B.j,i,i,new A.G(h,i,t,u,i,i,B.m),i,i,B.W,B.E,i,i,i)},
I(d){var w,v,u,t,s,r,q=this,p=null,o=A.w(d),n=o.ax.a===B.u,m=n?B.aE:B.h
m=A.cC(p,m,p,p,0,p,p,A.bh(p,p,p,A.B(B.d7,n?B.h:B.l,p,p),p,p,new C.bb8(d),p,p,p,p),D.aM9,p)
if(q.as)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Lembrete",p,p,p,p,p,B.ax,p,p,p)
v=q.aI0(q.e,new N.cj(),L.Al,"T\xedtulo")
u=q.aI1(q.f,M.hH,"Lembrete",8)
t=q.aGm()
s=q.aHE()
r=A.c4(p,p,B.l,p,p,p,0,p,p,B.h,p,p,p,p,new A.am(A.t(12),B.o),p,p,p,p,p)
r=A.cS(A.ec(p,A.Y(A.a([new A.a0(H.bz,w,p),v,u,B.a4,t,B.a4,s,B.bu,A.A(p,A.dQ(A.M(D.ami,B.k,B.aB,B.i,0,p),q.gaI3(),r),B.j,p,p,p,p,50,B.aI,p,p,p,1/0)],x.p),B.z,B.f,B.i,0,B.n),q.d),p,B.K,B.E,p,p,B.ag)
w=r}return A.ck(m,o.fx,w,p,p,p)}}
C.a_7.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.A9.prototype={
a1(){var w=$.ag()
return new C.VT(new A.aU(null,x.w),new A.ab(B.p,w),new A.ab(B.p,w),A.D(x.N,x.D),A.a([],x.X),A.b8(x.S),null,null)}}
C.VT.prototype={
W3(d){var w
if(d==null)return"N/A"
w=J.e(J.ok(this.w,new C.bmR(d),new C.bmS()),"filial")
return w==null?"N/A":w},
agx(d){var w
if(d==null||!B.c.cz(d,"#"))return null
w=A.bl(B.c.d3(d,1),16)
return w!=null?A.bI((w|4278190080)>>>0):null},
am(){this.aH()
this.AI()},
l(){var w=this.e,v=$.ag()
w.A$=v
w.E$=0
w=this.f
w.A$=v
w.E$=0
this.aCd()},
NS(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aN8(d){return this.NS(d,!1)},
AI(){var w=0,v=A.n(x.H),u=this
var $async$AI=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.NQ(),$async$AI)
case 2:w=3
return A.c(u.NR(),$async$AI)
case 3:w=4
return A.c(u.Nb(),$async$AI)
case 4:if(u.c!=null)u.t(new C.bmp(u))
return A.l(null,v)}})
return A.m($async$AI,v)},
NQ(){var w=0,v=A.n(x.H),u=this
var $async$NQ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.axn(u.a.c),$async$NQ)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$NQ,v)},
NR(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$NR=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(K.Ej(s.a.c,!1),$async$NR)
case 6:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GRT","L5_GER"],x.s)
m=J.eg(r,new C.bmC(s,q))
l=A.H(m,m.$ti.i("u.E"))
B.d.eW(l,new C.bmD())
p=l
s.r=A.bSc(p,new C.bmE(s),x.P,x.N)
u=1
w=5
break
case 3:u=2
j=t.pop()
o=A.J(j)
n=A.bp(j)
if(s.c!=null)s.NS("Erro ao carregar usu\xe1rios",!0)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$NR,v)},
Nb(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Nb=A.j(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
i=r.a
h=i.c
w=7
return A.c(C.cbP(i.e,h,i.d),$async$Nb)
case 7:q=a1
if(q==null){i=r.c
if(i!=null)A.an(i,!1).aB(null)
w=1
break}r.z=A.e6(q,x.N,x.z)
i=J.e(q,"titulo")
i=i==null?null:J.L(i)
if(i==null)i=""
r.e.sae(0,i)
i=J.e(q,"lembrete")
i=i==null?null:J.L(i)
if(i==null)i=""
r.f.sae(0,i)
i=J.e(q,"cor")
r.Q=r.agx(i==null?null:J.L(i))
p=J.e(q,"visivel_para")
i=r.x
i.a8(0)
if(p==null||J.f4(p))r.y=!0
else try{o=A.a([],x.t)
for(h=J.bb(p),g=x.P;h.v();){n=h.gN(h)
if(g.b(n)){m=J.e(n,"id")
if(m!=null)J.dk(o,B.e.G(A.iJ(m)))}else if(typeof n=="number")J.dk(o,B.e.G(n))
else if(typeof n=="string"){l=A.bl(n,null)
if(l!=null)J.dk(o,l)}}i.U(0,o)
h=r.y=!1
if(i.a===1?i.p(0,r.a.d):h){r.y=!0
i.a8(0)}}catch(d){r.y=!0
i.a8(0)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.J(e)
j=A.bp(e)
A.d(k)
if(r.c!=null){r.NS("Erro ao carregar lembrete: "+A.d(k),!0)
i=r.c
i.toString
A.an(i,!1).aB(null)}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Nb,v)},
EB(d){var w,v,u
try{w=new A.fh(d)
v=A.fU(w,0,null)
return v}catch(u){return""}},
v4(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$v4=A.j(function(a5,a6){if(a5===1)return A.k(a6,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()||t.at){w=1
break}t.t(new C.bmF(t))
s=t.e
r=t.EB(s.a.a)
q=t.f
p=t.EB(q.a.a)
o=t.Q
o=o!=null?"#"+B.c.ec(B.b.jB(o.gq(o)&16777215,16),6,"0").toUpperCase():null
n=x.z
m=A.C(["titulo",r,"lembrete",p,"cor",o],x.N,n)
if(t.ga1z()){if(t.y)r=A.a([],x.t)
else{r=t.x
r=A.H(r,A.x(r).c)}m.m(0,"visivel_users",r)}r=t.a
p=r.c
w=3
return A.c(C.cc0(m,r.e,p),$async$v4)
case 3:l=a6
if(t.c==null){w=1
break}t.t(new C.bmG(t))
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
q=J.f(q,t.agx(p==null?null:p.h(0,"cor")))
i=A.a([],x.s)
if(k!==j)i.push("t\xedtulo")
if(s!==r)i.push("conte\xfado")
if(!q)i.push("cor")
s=t.z
if(s==null)h=null
else{s=s.h(0,"visivel_para")
s=s==null?null:J.bU_(J.cP(s,new C.bmH(),x.S))
h=s}if(h==null)h=A.b8(x.S)
g=t.ga1z()?J.cP(x.j.a(m.h(0,"visivel_users")),new C.bmI(),x.S).de(0):h
f=g.bh(h)
e=h.bh(g)
s=A.cR([t.a.d],n)
s.U(0,h)
s.U(0,g)
w=i.length!==0||f.gc1(f)||e.gc1(e)?7:8
break
case 7:d='Voc\xea editou o lembrete "'+k+'"'
if(i.length!==0){r=B.d.bc(i,", ")
q=i.length>1?"s":""
d+=" ("+r+" alterado"+q+")"}if(f.gc1(f)){r=t.r
q=A.x(r).i("bE<2>")
p=q.i("h1<u.E,V<h,@>>")
d+="\n\n\u2705 Compartilhado com: "+new A.eY(new A.au(new A.h1(new A.bE(r,q),new C.bmJ(),p),new C.bmK(f),p.i("au<u.E>")),new C.bmL(),p.i("eY<u.E,h>")).bc(0,", ")}if(e.gc1(e)){r=t.r
q=A.x(r).i("bE<2>")
p=q.i("h1<u.E,V<h,@>>")
d+="\n\n\u274c Acesso removido de: "+new A.eY(new A.au(new A.h1(new A.bE(r,q),new C.bmM(),p),new C.bmN(e),p.i("au<u.E>")),new C.bmO(),p.i("eY<u.E,h>")).bc(0,", ")}r=t.a
q=r.f
r=r.d
p=A.a([r],x.t)
w=9
return A.c(A.dy(t.a.c,"lembretes",d,"edicao",r,q,null,null,null,p),$async$v4)
case 9:case 8:a0=s.bh(A.cR([t.a.d],x.R))
if(a0.gc1(a0))s=i.length!==0||f.gc1(f)||e.gc1(e)
else s=!1
w=s?10:11
break
case 10:s=i.length
if(s!==0){a1=s>1?""+s+" campos":B.d.gab(i)
s=t.a.f
r=i.length>1?"s":""
d=s+' editou o lembrete "'+k+'" ('+a1+" alterado"+r+")"}else if(f.gc1(f))d=t.a.f+' compartilhou o lembrete "'+k+'" com voc\xea'
else if(e.gc1(e)){a2=a0.bh(e)
d=a2.gc1(a2)?t.a.f+' atualizou o compartilhamento do lembrete "'+k+'"':""}else d=""
w=d.length!==0?12:13
break
case 12:a3=a0.bh(e)
s=a3.ga5(a3),r=x.t
case 14:if(!s.v()){w=15
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=16
return A.c(A.dy(t.a.c,"lembretes",d,"edicao",q,p,null,null,null,o),$async$v4)
case 16:w=14
break
case 15:case 13:case 11:s=f.ga5(f),r=x.t
case 17:if(!s.v()){w=18
break}q=s.gN(s)
p=t.a
o=p.f
p=p.d
q=A.a([q],r)
w=19
return A.c(A.dy(t.a.c,"lembretes",o+' compartilhou o lembrete "'+k+'" com voc\xea',"compartilhamento",p,o,null,null,null,q),$async$v4)
case 19:w=17
break
case 18:s=e.ga5(e)
case 20:if(!s.v()){w=21
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=22
return A.c(A.dy(t.a.c,"lembretes",p+' removeu seu acesso ao lembrete "'+k+'"',"acesso_removido",q,p,null,null,null,o),$async$v4)
case 22:w=20
break
case 21:t.aN8("Lembrete atualizado com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=5
break
case 6:t.NS("Erro ao atualizar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$v4,v)},
adN(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.u
p=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.P,B.q,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
r=A.bs(q,B.a8,q,B.b6,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cx(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.N,B.a5,q,new C.bmt()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.W,q,q,q,q)},
aN5(d,e,f,g){return this.adN(d,e,f,g,1)},
aN6(d,e,f,g){return this.adN(d,null,e,f,g)},
aN4(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(D.HU,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.H(new A.a3(D.J1,new C.bms(this),q),q.i("ar.E"))
return A.A(p,A.Y(A.a([s,B.ba,A.ja(B.cC,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,B.E,p,p,p)},
ga1z(){var w=this.z
return w==null||A.d(w.h(0,"user_id"))===""+this.a.d},
aN7(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(!i.ga1z())return B.b9
w=i.c
w.toString
v=A.w(w)
u=v.ax.a===B.u
w=u?B.A:B.X
t=A.t(12)
s=A.aO(u?B.I:B.P,B.q,1)
r=v.cy
q=x.p
r=A.M(A.a([A.B(B.hK,r,h,20),B.Z,A.p("Visibilidade",h,h,h,h,h,A.S(h,h,r,h,h,h,h,h,h,h,h,14,h,h,B.ab,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q),B.k,B.f,B.i,0,h)
p=i.y?A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
o=A.t(8)
n=i.y
m=B.e.R(25.5)
l=A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.t(8)
j=x.y
o=A.A(h,C.aVz(B.l,n,new C.bmz(i),A.A(h,A.B(B.cH,B.l,h,20),B.j,h,h,new A.G(l,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a1T,D.a1J,!0,j),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,B.d6,h,h,h,h)
p=!i.y?A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
n=A.t(8)
l=i.y
m=A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.t(8)
n=A.a([r,B.ba,o,A.A(h,C.aVz(B.l,l,new C.bmA(i),A.A(h,A.B(D.HZ,B.l,h,20),B.j,h,h,new A.G(m,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a1U,D.a1R,!1,j),B.j,h,h,new A.G(p,h,h,n,h,h,B.m),h,h,h,h,h,h,h)],q)
if(!i.y){r=A.a([B.R],q)
q=i.r
p=A.x(q).i("cE<1,2>")
B.d.U(r,A.ft(new A.cE(q,p),new C.bmB(i,u),p.i("u.E"),x.l))
B.d.U(n,r)}return A.A(h,A.Y(n,B.z,B.f,B.i,0,B.n),B.j,h,h,new A.G(w,h,s,t,h,h,B.m),h,h,B.W,B.E,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.w(d),k=l.ax.a===B.u,j=k?B.aE:B.h
j=A.cC(m,j,m,m,0,m,m,A.bh(m,m,m,A.B(B.d7,k?B.h:B.l,m,m),m,m,new C.bmP(d),m,m,m,m),D.aME,m)
if(n.as)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Lembrete",m,m,m,m,m,B.ax,m,m,m)
v=n.aN5(n.e,new N.cj(),L.Al,"T\xedtulo")
u=n.aN6(n.f,M.hH,"Lembrete",8)
t=n.aN4()
s=n.aN7()
r=l.cy
q=A.T(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)
q=A.ae(A.A(m,A.GY(B.bo,new C.bmQ(d),A.qB(m,m,m,m,m,m,m,m,m,r,m,m,m,m,new A.am(A.t(12),B.o),new A.aT(q,1,B.q,-1),m,m,m,m)),B.j,m,m,m,m,50,A5.cU,m,m,m,m),1)
r=n.at?m:n.gaN9()
p=A.c4(m,m,B.l,m,m,m,0,m,m,B.h,m,m,m,m,new A.am(A.t(12),B.o),m,m,m,m,m)
o=x.p
o=A.cS(A.ec(m,A.Y(A.a([new A.a0(H.bz,w,m),v,u,B.a4,t,B.a4,s,B.bu,A.M(A.a([q,A.ae(A.A(m,A.dQ(n.at?A4.a17:U.xd,r,p),B.j,m,m,m,m,50,Q.il,m,m,m,m),1)],o),B.k,B.f,B.i,0,m)],o),B.z,B.f,B.i,0,B.n),n.d),m,B.K,B.E,m,m,B.ag)
w=o}return A.ck(j,l.fx,w,m,m,m)}}
C.a_H.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.wr.prototype={
a1(){var w=null,v=x.X,u=A.e5(A.a([],v),x.D),t=x.S
return new C.WP(u,A.b8(t),new A.ab(B.p,$.ag()),A.a([],v),A.a([],v),A.b8(t),w,w,w,w)}}
C.WP.prototype={
am(){var w=this
w.aH()
w.OU()
w.r.ag(0,w.gah1())
w.f=A.pl(B.jG,new C.buu(w))
w.lD(A.cR(["lembretes"],x.N),w.gaFN())},
l(){var w=this,v=w.f
if(v!=null)v.aR(0)
v=w.r
v.O(0,w.gah1())
v.A$=$.ag()
v.E$=0
w.aCy()},
aWQ(){this.ZF()},
OU(){var w=0,v=A.n(x.H),u,t=this
var $async$OU=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(t.N9(),$async$OU)
case 3:if(t.c==null){w=1
break}t.t(new C.btZ(t))
case 1:return A.l(u,v)}})
return A.m($async$OU,v)},
F8(){var w=0,v=A.n(x.H),u,t=this,s
var $async$F8=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}w=3
return A.c(t.qK(),$async$F8)
case 3:s=e
if(t.c==null){w=1
break}t.t(new C.btQ(t,s))
case 1:return A.l(u,v)}})
return A.m($async$F8,v)},
ZF(){var w,v,u=this
if(u.c==null)return
w=B.c.a3(u.r.a.a.toLowerCase())
v=u.w
if(w.length===0)u.x=A.bz(v,!0,x.P)
else{v=J.eg(v,new C.bu7(w))
v=A.H(v,v.$ti.i("u.E"))
u.x=v}if(u.c!=null)u.t(new C.bu8())},
qK(){var w=0,v=A.n(x.D),u,t=this,s,r
var $async$qK=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.cbQ(s.c,s.d),$async$qK)
case 3:r=e
J.ng(r,new C.bua(t))
t.w=r
t.ZF()
u=r
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$qK,v)},
N9(){var w=0,v=A.n(x.H),u=this,t
var $async$N9=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fv(),$async$N9)
case 2:t=e.a80("lembretes_fixados")
if(t==null)t=A.a([],x.s)
u.e=new A.a3(t,A.csE(),A.a8(t).i("a3<1,z>")).de(0)
return A.l(null,v)}})
return A.m($async$N9,v)},
Hn(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Hn=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fv(),$async$Hn)
case 2:t=e
s=u.e
r=A.x(s).i("fD<1,h>")
s=A.H(new A.fD(s,new C.bue(),r),r.i("u.E"))
w=3
return A.c(t.iZ("StringList","lembretes_fixados",s),$async$Hn)
case 3:return A.l(null,v)}})
return A.m($async$Hn,v)},
O0(d){return this.aNZ(d)},
aNZ(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$O0=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=A.dr(new C.bu5(t,d),null,x.z)
w=3
return A.c(A.an(r,!1).eh(s),$async$O0)
case 3:if(t.c==null){w=1
break}t.t(new C.bu6(t))
case 1:return A.l(u,v)}})
return A.m($async$O0,v)},
xp(d){return this.aLQ(d)},
aLQ(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$xp=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.R(d)
m=n.h(d,"id")
l=n.h(d,"titulo")
k=J.awg(l==null?"Sem t\xedtulo":l,"'","\u2019")
j=J.f(n.h(d,"user_id"),t.a.d)
i=x.g.a(n.h(d,"visivel_para"))
if(i==null)i=[]
l=t.c
if(l==null){w=1
break}w=3
return A.c(A.du(null,null,!0,null,new C.bu1(k),l,null,!0,x.y),$async$xp)
case 3:if(f!==!0){w=1
break}w=4
return A.c(C.cbG(m,t.a.c),$async$xp)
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
return A.c(A.dy(t.a.c,"lembretes",l+" deletou o lembrete '"+r+"' compartilhado com ele","importante",q,p,null,null,null,n),$async$xp)
case 11:w=9
break
case 10:n=J.R(i)
w=n.gc1(i)?12:13
break
case 12:n=n.f2(i,new C.bu2(),x.S).x5(0,new C.bu3(t))
o=A.H(n,n.$ti.i("u.E"))
w=o.length!==0?14:15
break
case 14:n=t.a.e
l=A.d(k)
r=t.a
q=r.e
p=r.d
w=16
return A.c(A.dy(r.c,"lembretes",n+" deletou o lembrete '"+l+"' compartilhado com voc\xea","importante",p,q,null,null,null,o),$async$xp)
case 16:case 15:case 13:case 9:t.ah0("Lembrete exclu\xeddo com sucesso")
if(t.c==null){w=1
break}t.t(new C.bu4(t))
w=6
break
case 7:t.a07("Erro ao excluir lembrete",!0)
case 6:case 1:return A.l(u,v)}})
return A.m($async$xp,v)},
a07(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.ap,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
ah0(d){return this.a07(d,!1)},
aZS(d){var w,v
if(d==null||!B.c.cz(d,"#"))return B.bB
try{w=A.bI(A.cI("FF"+B.c.d3(d,1),null,16))
return w}catch(v){return B.bB}},
aQB(d){var w,v,u=J.R(d),t=x.g.a(u.h(d,"visivel_para"))
if(t==null)t=[]
w=J.f(u.h(d,"user_id"),this.a.d)
v=J.eg(t,new C.bu9(this)).gu(0)
if(w){if(v===0)return"\ud83d\udd12 Privado"
u=v===1?"usu\xe1rio":"usu\xe1rios"
return"\ud83d\udc65 Compartilhado com "+v+" "+u}return"\ud83d\udce5 Compartilhado com voc\xea"},
aWP(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aK,10)],x.V)
u=this.r
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,p)
return A.io(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,B.a8,p,R.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar lembretes...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(A7.d8,r,p,p),p,p,new C.btY(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.N,p,B.a5,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.Q,p,p,B.E,p)},
abh(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=a1.c
a3.toString
w=A.w(a3)
a3=J.R(a4)
v=a1.aZS(a3.h(a4,"cor"))
u=a3.h(a4,"titulo")
if(u==null)u="Sem t\xedtulo"
t=a3.h(a4,"lembrete")
if(t==null)t=""
s=J.f(a3.h(a4,"feito"),!0)
r=a1.e.p(0,a3.h(a4,"id"))
q=a1.aQB(a4)
p=a1.Q.p(0,a3.h(a4,"id"))
o=A.T(B.e.R(255*(w.ax.a===B.u?0.8:1)),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
n=A.t(16)
m=A.T(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
l=A.t(16)
k=B.e.R(25.5)
j=A.aO(A.T(k,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),B.q,1)
i=A.T(k,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
h=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
g=A.t(12)
f=x.p
g=A.a([A.A(a2,A.p(q,a2,a2,a2,a2,a2,P.ow,a2,a2,a2),B.j,a2,a2,new A.G(h,a2,a2,g,a2,a2,B.m),a2,a2,a2,B.eG,a2,a2,a2)],f)
if(r)B.d.U(g,A.a([B.Z,D.afr],f))
h=A.a([A.ae(A.M(g,B.k,B.f,B.i,0,a2),1)],f)
if(s)h.push(A.A(a2,D.aCm,B.j,a2,a2,new A.G(B.F,a2,a2,A.t(12),a2,a2,B.m),a2,a2,a2,B.eG,a2,a2,a2))
i=A.A(a2,A.M(h,B.k,B.f,B.i,0,a2),B.j,a2,a2,new A.G(i,a2,a2,B.e2,a2,a2,B.m),a2,a2,a2,D.abl,a2,a2,a2)
h=A.S(a2,a2,B.h,a2,a2,a2,a2,a2,a2,a2,a2,a5?16:18,a2,a2,B.S,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2)
h=A.a([A.p(u,a2,a5?2:3,B.av,a2,a2,h,a2,a2,a2)],f)
g=J.R(t)
if(g.gc1(t)){e=A.a([B.a4,A.lO(new C.btS(t,a5,r,p))],f)
if(!a5&&J.c8j(g.gu(t),150)){g=p?"Ver menos":"Ver mais"
d=B.e.R(229.5)
g=A.p(g,a2,a2,a2,a2,a2,A.S(a2,a2,A.T(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.ab,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
a0=p?B.dq:B.dp
e.push(A.hM(a2,new A.a0(Z.pI,A.M(A.a([g,A.B(a0,A.T(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,18)],f),B.k,B.f,B.T,0,a2),a2),B.K,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.btT(a1,p,a4),a2,a2,a2,a2,a2,a2))}B.d.U(h,e)}h=A.Y(h,B.z,B.f,B.T,0,B.n)
k=A.T(k,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
g=r?D.Hw:D.aek
e=r?"Fixado":"Fixar"
e=a1.OT(B.aG,a5,g,e,new C.btU(a1,a4))
g=s?B.fz:A6.A7
d=s?"Feito":"Marcar"
a0=s?B.F:B.aG
d=A.a([e,a1.OT(a0,a5,g,d,new C.btV(a1,a4)),a1.OT(B.aG,a5,A8.f2,"Editar",new C.btW(a1,a4))],f)
if(A.d(a3.h(a4,"user_id"))===""+a1.a.d)d.push(a1.OT(B.aG,a5,A3.jP,"Excluir",new C.btX(a1,a4)))
return A.A(a2,A.cL(!1,B.Q,!0,n,A.A(a2,A.Y(A.a([i,new A.a0(B.E,h,a2),A.A(a2,A.M(d,B.k,B.j5,B.i,0,a2),B.j,a2,a2,new A.G(k,a2,a2,W.oU,a2,a2,B.m),a2,a2,a2,B.aJ,a2,a2,a2)],f),B.z,B.f,B.T,0,B.n),B.j,a2,a2,new A.G(a2,a2,j,l,a2,a2,B.m),a2,a2,a2,a2,a2,a2,a2),B.j,o,2,a2,m,a2,a2,a2,B.aR),B.j,a2,a2,a2,a2,a2,B.W,a2,a2,a2,a2)},
OT(d,e,f,g,h){var w=null,v=A.t(8),u=e?4:8,t=A.a([A.B(f,d,w,e?18:20)],x.p),s=!e
if(s)t.push(B.cY)
if(s)t.push(A.p(g,w,w,w,w,w,A.S(w,w,d,w,w,w,w,w,w,w,w,10,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.cL(!1,B.Q,!0,w,A.cO(!1,v,!0,new A.a0(new A.aD(u,6,u,6),A.Y(t,B.k,B.f,B.T,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),B.j,B.L,0,w,w,w,w,w,B.aR)},
Qx(d){return this.b4s(d)},
b4s(d){var w=0,v=A.n(x.H),u,t=this
var $async$Qx=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.buf(t,d))
w=3
return A.c(t.Hn(),$async$Qx)
case 3:if(t.c==null){w=1
break}t.t(new C.bug(t))
case 1:return A.l(u,v)}})
return A.m($async$Qx,v)},
GV(d){return this.aXm(d)},
aXm(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$GV=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.R(d)
m=!J.f(n.h(d,"feito"),!0)
l=t.a.c
w=3
return A.c(C.cbK(m,n.h(d,"id"),l),$async$GV)
case 3:k=f
if(t.c==null){w=1
break}w=k?4:6
break
case 4:l=n.h(d,"titulo")
s=J.awg(l==null?"Sem t\xedtulo":l,"'","\u2019")
r=x.g.a(n.h(d,"visivel_para"))
if(r==null)r=[]
n=J.cP(r,new C.bub(),x.S).x5(0,new C.buc(t))
q=A.H(n,n.$ti.i("u.E"))
n=t.a
p=m?n.e+" marcou o lembrete '"+A.d(s)+"' como feito":n.e+" desmarcou o lembrete '"+A.d(s)+"' como feito"
w=q.length!==0?7:8
break
case 7:n=t.a
l=n.e
o=n.d
w=9
return A.c(A.dy(n.c,"lembretes",p,"atencao",o,l,null,null,null,q),$async$GV)
case 9:case 8:t.ah0(m?"Lembrete marcado como feito":"Lembrete desmarcado")
if(t.c==null){w=1
break}t.t(new C.bud(t))
w=5
break
case 6:t.a07("Erro ao marcar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$GV,v)},
I(d){var w,v,u=this,t=null,s=A.w(d),r=s.ax.a===B.u,q=r?B.aE:B.h,p=A.p("Lembretes",t,t,t,t,t,A.S(t,t,r?B.h:B.l,t,t,t,t,t,t,t,t,t,t,t,B.S,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
r=r?B.h:B.l
w=A.bh(t,t,t,A.B(u.y?B.cG:B.be,t,t,t),t,t,new C.buq(u),t,t,t,t)
v=x.p
p=A.cC(A.a([w,A.bh(t,t,t,A.B(u.z?D.adU:A1.A1,t,t,t),t,t,new C.bur(u),t,t,t,t)],v),q,t,t,0,t,new A.ez(t,t,t,t,t,r,t,t,t),t,p,t)
v=A.a([],v)
if(u.y)v.push(u.aWP())
v.push(A.ae(A.kX(new C.bus(u,s),u.d,x.D),1))
return A.ck(p,s.fx,A.Y(v,B.k,B.f,B.i,0,B.n),t,t,X.oD(B.l,Y.e6,D.aMK,new C.but(u,d)))}}
C.a_Z.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a0_.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCx()}}
C.Fg.prototype={
a1(){return new C.Vd(this.$ti.i("Vd<1>"))}}
C.Vd.prototype={
gaiE(){var w=this.a.as
return w},
gaiF(){var w=this.a.ay
return w},
gb08(){var w=this.a.ax
return w},
l(){var w=this.d
if(w!=null)w.l()
this.ao()},
I(d){var w,v=this,u=v.a.c,t=v.gb08()
v.a.toString
w=v.gaiE()
v.a.toString
return C.bYH(!1,new C.bhT(v),v.gaiF(),w,t,new A.bo(new C.bhU(v),x.F),!1,u,v.$ti.c)}}
C.DG.prototype={
a1(){return new C.apG(new C.apI($.ag()))}}
C.apG.prototype={
l(){this.d.l()
this.ao()},
gad3(){return new A.bo(new C.byM(this),x.k)},
gaLE(){return new A.bo(new C.byL(this),x.k)},
gaLA(){return new A.bo(new C.byK(this),x.k)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c.gfS()
m.H(0,B.a0)
w=n.a.c.gfS()
w.K(0,B.a0)
v=n.a.c.gfS()
u=n.gad3().a.$1(m)
t=n.gad3().a.$1(w)
n.a.toString
s=A.aL7(u.bF(0.8))
r=new A.w4(s.a,s.b,0.835,0.69).Vj()
q=n.gaLE().a.$1(v)
p=n.gaLA().a.$1(v)
s=n.d
o=n.a.c.j3$
o===$&&A.b()
s.sdS(0,o)
o=n.a.c.lx$
o===$&&A.b()
s.sKk(o)
s.sq6(r)
s.sIM(n.a.c.nT$)
s.sqd(n.a.y)
s.sHR(u)
s.sJq(t)
s.sj7(q)
o=n.a.c
s.sq(0,o.gq(o))
n.a.toString
s.sb83(!1)
s.su_(n.a.x)
s.sb7E(0,p)
s.sjT(A.q3(d).gjT())
return A.jM(null,null,null,s,B.a1_)}}
C.apI.prototype={
sq(d,e){if(this.dx==e)return
this.dx=e
this.ap()},
sj7(d){if(d.n(0,this.dy))return
this.dy=d
this.ap()},
sb83(d){return},
sjT(d){if(this.fx==d)return
this.fx=d
this.ap()},
sb7E(d,e){if(J.f(this.fy,e))return
this.fy=e
this.ap()},
ady(d,e,f){var w
$.ay()
w=A.b0()
w.r=(this.fx===B.bS?A.T(38,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255):A.T(38,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)).gq(0)
d.jt(e,f,w)},
adw(d,e,f,g,h){var w=A.a([g,h],x.O),v=A.qM(e,f),u=$.ay(),t=A.b0()
t.swW(new A.ia(B.kH,B.mK,B.cm,w,null,null).aoX(0,v))
u=A.co(u.r)
u.aL(new A.nj(v))
d.eO(u,t)},
adx(d,e){var w,v
$.ay()
w=A.b0()
w.b=B.cj
v=this.fy
w.r=v.gq(v)
w.c=0.3
d.jt(e,7,w)},
bi(d,e){var w,v,u,t,s,r,q=this,p=new A.a1(0,0,0+e.a,0+e.b).gcP(),o=q.dx
if(o===!0){$.ay()
w=A.b0()
o=q.e
o=o.gq(o)
w.r=o
if(q.fx===B.u){v=q.ax
v.toString
v=!v}else v=!1
if(v){o=A.bI(o)
v=q.ax
v.toString
o=A.T(B.e.R(255*(v?0.14:0.08)),o.k()>>>16&255,o.k()>>>8&255,o.k()&255)
u=A.bI(w.r)
v=q.ax
v.toString
q.adw(d,p,7,o,A.T(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.jt(p,7,w)
if(q.Q!=null)q.ady(d,p,7)
t=A.b0()
o=q.dy
t.r=o.gq(o)
d.jt(p,2.975,t)
o=q.ax
o.toString
if(!o)q.adx(d,p)}else{$.ay()
s=A.b0()
o=q.ax
o.toString
if(o){o=q.f
o.toString}else o=$.bTq()
o=o.gq(o)
s.r=o
if(q.fx===B.u){o=A.bI(o)
v=q.ax
v.toString
o=A.T(B.e.R(255*(v?0.14:0.08)),o.k()>>>16&255,o.k()>>>8&255,o.k()&255)
u=A.bI(s.r)
v=q.ax
v.toString
q.adw(d,p,7,o,A.T(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.jt(p,7,s)
if(q.Q!=null)q.ady(d,p,7)
q.adx(d,p)}o=q.as
o.toString
if(o){$.ay()
r=A.b0()
r.b=B.cj
o=q.y
r.r=o.gq(o)
r.c=3
d.jt(p,8.5,r)}}}
C.byQ.prototype={
P(){return"_RadioType."+this.b}}
C.Hs.prototype={
a1(){return new C.XB(this.$ti.i("XB<1>"))}}
C.XB.prototype={
gaeB(){var w,v=null
this.a.toString
w=this.d
if(w==null){w=A.kU(!0,v,!0,!0,v,v,!1)
this.d=w}return w},
gaiC(){var w=this.a.db
return w},
gadY(){var w=this.a.cx
return w},
l(){var w=this.d
if(w!=null)w.l()
this.ao()},
I(d){var w,v,u,t,s,r,q=this
switch(q.a.cy.a){case 0:break
case 1:switch(A.w(d).w.a){case 0:case 1:case 3:case 5:break
case 2:case 4:w=q.a
v=w.c
u=w.d
t=w.f
w=w.w
s=q.gaeB()
q.a.toString
return new C.Fg(v,u,null,t,!1,!1,w,null,s,!1,q.gadY(),q.gaiC(),null,q.$ti.i("Fg<1>"))}break}r=C.bPX(d)
w=q.a.c
v=q.gaeB()
q.a.toString
u=q.gadY()
return C.bYH(!1,new C.byO(q),q.gaiC(),v,u,new A.bo(new C.byP(q,r),x.F),!1,w,q.$ti.c)}}
C.DH.prototype={
a1(){return new C.apH(new C.apJ($.ag()))}}
C.apH.prototype={
l(){this.d.l()
this.ao()},
gaiD(){return new A.bo(new C.byN(this),x.n)},
Py(d,e){if(x.m.b(d))return A.cz(d,e,x.A)
if(!e.p(0,B.a0))return d
return null},
I(a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=C.bPX(a8)
A.w(a8)
w=new C.byH(a8,a6,a6,a6,a6,a6,a6,a6,a6,a6)
v=a5.a.c.gfS()
v.H(0,B.a0)
u=a5.a.c.gfS()
u.K(0,B.a0)
a5.a.toString
t=a5.gaiD().a.$1(v)
if(t==null){s=a7.b
t=s==null?a6:s.a7(v)}s=t==null
if(s){r=w.gj7().a.$1(v)
r.toString
q=r}else q=t
a5.a.toString
p=a5.gaiD().a.$1(u)
if(p==null){r=a7.b
p=r==null?a6:r.a7(u)}r=p==null
if(r){o=w.gj7().a.$1(u)
o.toString
n=o}else n=p
a5.a.toString
o=a7.r
m=o==null?a6:o.a7(v)
l=m
if(l==null){m=w.gcJ(0).a
m.toString
l=m}a5.a.toString
o=o==null?a6:o.a7(u)
k=o
if(k==null){o=w.gcJ(0).a
o.toString
k=o}j=a5.a.c.gfS()
j.H(0,B.a3)
a5.a.toString
o=a7.c
m=o==null?a6:o.a7(j)
i=m
if(i==null){m=w.gdM().a.$1(j)
m.toString
i=m}h=a5.a.c.gfS()
h.H(0,B.a6)
a5.a.toString
m=o==null?a6:o.a7(h)
g=m
if(g==null){m=w.gdM().a.$1(h)
m.toString
g=m}v.H(0,B.ad)
a5.a.toString
m=o==null?a6:o.a7(v)
if(m==null){s=s?a6:t.fP(31)
f=s}else f=m
if(f==null){s=w.gdM().a.$1(v)
s.toString
f=s}u.H(0,B.ad)
a5.a.toString
s=o==null?a6:o.a7(u)
if(s==null){s=r?a6:p.fP(31)
e=s}else e=s
if(e==null){s=w.gdM().a.$1(u)
s.toString
e=s}s=a5.a.c
if(s.nT$!=null){g=s.gfS().p(0,B.a0)?f:e
i=a5.a.c.gfS().p(0,B.a0)?f:e}d=a5.a.z
a0=w.gfH()
switch(d.a){case 0:s=B.CZ
break
case 1:s=B.CY
break
default:s=a6}a1=s.ah(0,new A.y(a0.a,a0.b).aM(0,4))
s=a5.Py(a5.a.as,v)
a2=s==null?a5.Py(a7.w,v):s
if(a2==null)a2=new A.aT(q,2,B.q,0)
s=a5.Py(a5.a.as,u)
a3=s==null?a5.Py(a7.w,u):s
if(a3==null)a3=new A.aT(n,2,B.q,0)
a5.a.toString
s=a7.x
s=s==null?a6:s.a7(v)
a4=s
if(a4==null)a4=4.5
s=a5.d
r=a5.a.c.j3$
r===$&&A.b()
s.sdS(0,r)
r=a5.a.c.lx$
r===$&&A.b()
s.sKk(r)
r=a5.a.c.mU$
r===$&&A.b()
s.sa6v(r)
r=a5.a.c.mT$
r===$&&A.b()
s.sa6w(r)
s.sa5d(e)
s.sa6u(f)
s.stY(g)
s.sq6(i)
a5.a.toString
r=a7.d
s.sl5(r==null?20:r)
s.sIM(a5.a.c.nT$)
s.sqd(a5.a.c.gfS().p(0,B.a3))
s.sTz(a5.a.c.gfS().p(0,B.a6))
s.sHR(q)
s.sJq(n)
s.sb6B(l)
s.sbe9(k)
s.sa2r(a2)
s.sa5e(a3)
s.sber(a4)
return A.jM(a6,a6,a6,s,a1)}}
C.apJ.prototype={
sbe9(d){if(J.f(this.dx,d))return
this.dx=d
this.ap()},
sb6B(d){if(J.f(this.dy,d))return
this.dy=d
this.ap()},
sa5e(d){if(J.f(this.fr,d))return
this.fr=d
this.ap()},
sa2r(d){if(J.f(this.fx,d))return
this.fx=d
this.ap()},
sber(d){if(this.fy===d)return
this.fy=d
this.ap()},
bi(d,e){var w,v,u,t,s,r,q,p=this
p.a6e(d,e.lf(B.v))
w=new A.a1(0,0,0+e.a,0+e.b).gcP()
v=w.a
u=w.b
t=new A.a1(v,u,v+16,u+16).qn(0,-8,-8)
$.ay()
s=A.b0()
u=p.dx
u.toString
v=p.dy
v.toString
s.r=A.af(u,v,p.a.gq(0)).gq(0)
s.b=B.dx
d.jt(w,8,s)
v=p.fr
v.toString
u=p.fx
u.toString
new A.hq(0,A.cb(v,u,p.a.gq(0))).bi(d,t)
v=p.a
if(v.gbQ(0)!==B.aD){r=A.b0()
r.b=B.dx
u=p.f
u.toString
q=p.e
q.toString
r.r=A.af(u,q,v.gq(0)).gq(0)
v=p.fy
v.toString
d.jt(w,v*p.a.gq(0),r)}}}
C.byH.prototype={
ga0Q(){var w,v=this,u=v.z
if(u===$){w=A.w(v.y)
v.z!==$&&A.ba()
v.z=w
u=w}return u},
gl9(){var w,v=this,u=v.Q
if(u===$){w=v.ga0Q()
v.Q!==$&&A.ba()
u=v.Q=w.ax}return u},
gj7(){return new A.bo(new C.byI(this),x.k)},
gdM(){return new A.bo(new C.byJ(this),x.k)},
gn2(){return this.ga0Q().f},
gfH(){return this.ga0Q().Q},
gcJ(d){return new A.bK(B.L,x.U)}}
C.byR.prototype={
P(){return"_RadioType."+this.b}}
C.Ht.prototype={
a1(){return new C.Kb(null,this.$ti.i("Kb<1>"))}}
C.Kb.prototype={
gb09(){var w=this.e
return w===$?this.e=new C.apK(this):w},
gSu(){var w=this.w3$
w=w==null?null:w.ga87()
return w==null?this.a.d:w},
ga0R(){this.a.toString
return!0},
aT_(){var w=this,v=w.a.c,u=w.gSu()
if(v===u)return
w.Ja(v===w.gSu()?null:v)},
Ja(d){var w=this.w3$
if(w!=null)w.gn4().$1(d)
this.a.e.$1(d)},
cR(){var w,v=this
v.ej()
w=v.c
w.toString
v.sKp(C.cib(w,v.$ti.c))},
l(){this.sKp(null)
var w=this.d
if(w!=null)w.l()
this.ao()},
I(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a
n.toString
switch(0){case 0:w=p.gb09()
v=w.a.gSu()
u=p.a.w
t=new A.Aj(!0,new C.Hs(n.c,v,o,!1,u,o,B.fb,o,o,o,!1,!1,w,D.aVx,p.ga0R(),o,o,o,o,p.$ti.i("Hs<1>")),o)
break}A.Ph(d)
n=p.a
A:{n=new A.aX(t,n.ay)
break A}A.w(d)
C.bPX(d)
w=p.a
s=w.w
v=w.at
w=w.ax
u=p.ga0R()
r=p.ga0R()?p.gaSZ():o
q=p.d
if(q==null){q=A.kU(!0,o,!0,!0,o,o,!1)
p.d=q}return new A.tF(A.l2(!1,o,o,o,u,q,o,o,!1,o,n.a,o,o,o,o,r,!1,s,o,o,o,w,o,v,o,n.b,o),o)}}
C.apK.prototype={
ga87(){return this.a.gSu()},
gn4(){return this.a.gyE()},
biG(d){},
bkq(d){}}
C.a0h.prototype={}
C.adg.prototype={}
C.QS.prototype={
sKp(d){var w=this,v=w.w3$
if(v!=d)if(v!=null)v.bkq(w)
w.w3$=d
if(d!=null)d.biG(w)}}
C.C8.prototype={
a1(){var w=null
return new C.Kc(w,$,$,$,$,$,$,$,$,B.cM,$,w,!1,!1,w,w,this.$ti.i("Kc<1>"))},
C1(d,e){return this.w.$2(d,e)}}
C.Kc.prototype={
am(){this.sKp(this.a.y)
this.aCT()},
b0d(d){var w,v
if(d===!1)return
w=this.w3$
if(d===!0){w.toString
v=this.a.c
w.gn4().$1(v)}else w.gn4().$1(null)},
bn(d){var w=this
w.bX(d)
w.sKp(w.a.y)
w.HX()},
l(){this.aCS()
this.sKp(null)},
gn4(){return this.w3$!=null?this.gb0c():null},
gKN(){this.a.toString
return!1},
gq(d){var w=this.a.c,v=this.w3$
return w===(v==null?null:v.ga87())},
go_(){return this.a.x},
I(d){var w,v,u,t,s=this,r=null,q=r,p=r
switch(A.bC().a){case 0:case 1:case 3:case 5:break
case 2:case 4:q=s.gq(0)
w=s.gq(0)
if(!w){w=A.cJ(d,B.xq,x.a)
w.toString
p=w.gcB()}break}w=s.gq(0)
v=s.a
u=v.f
t=v.d
return A.bX(r,r,w,s.b7K(!1,v.C1(d,s),u,t),!1,r,r,r,!1,r,!1,r,r,r,p,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,B.a2,r)}}
C.KK.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.KL.prototype={
am(){var w,v=this,u=null
v.aH()
w=A.cv(u,B.Q,u,1,!v.gq(0)?0:1,v)
v.kN$=w
v.j3$=A.cN(B.e4,w,B.eX)
w=A.cv(u,v.yw$,u,1,u,v)
v.lw$=w
v.lx$=A.cN(B.b5,w,u)
w=A.cv(u,B.hB,u,1,v.mW$||v.mV$?1:0,v)
v.oU$=w
v.mT$=A.cN(B.b5,w,u)
w=A.cv(u,B.hB,u,1,v.mW$||v.mV$?1:0,v)
v.oV$=w
v.mU$=A.cN(B.b5,w,u)},
l(){var w=this,v=w.kN$
v===$&&A.b()
v.l()
v=w.j3$
v===$&&A.b()
v.l()
v=w.lw$
v===$&&A.b()
v.l()
v=w.lx$
v===$&&A.b()
v.l()
v=w.oU$
v===$&&A.b()
v.l()
v=w.mT$
v===$&&A.b()
v.l()
v=w.oV$
v===$&&A.b()
v.l()
v=w.mU$
v===$&&A.b()
v.l()
w.aCR()}}
C.a0l.prototype={}
var z=a.updateTypes(["ah<~>()","kl(V<h,@>)","~()","A9(Q)","zf(Q)","DG(Q,k4<Z>)","DH(Q,k4<Z>)","~(I?)","~(N?)"])
C.aDj.prototype={
$0(){return C.aCN(this.a,this.b)},
$S:17}
C.aDi.prototype={
$0(){return C.aCM(this.b,this.a,this.c)},
$S:302}
C.aD2.prototype={
$0(){return C.aCD(this.b,this.a)},
$S:46}
C.aDB.prototype={
$0(){return C.aCW(this.c,this.b,this.a)},
$S:46}
C.aDc.prototype={
$0(){return C.aCI(this.c,this.b,this.a)},
$S:46}
C.aD7.prototype={
$0(){return C.aCG(this.b,this.a)},
$S:46}
C.bb0.prototype={
$1(d){var w=J.R(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bb1.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iP(v,w==null?"":w)},
$S:20}
C.bb2.prototype={
$1(d){return this.a.W3(J.e(d,"filial_id"))},
$S:63}
C.bb3.prototype={
$0(){var w=this.a
w.r=this.b
w.as=!1},
$S:0}
C.bb4.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bb9.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bba.prototype={
$0(){return A.C(["filial","N/A"],x.N,x.z)},
$S:16}
C.bb5.prototype={
$1(d){return d},
$S:123}
C.bb6.prototype={
$1(d){return this.a.x.p(0,J.e(d,"id"))},
$S:2}
C.bb7.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:63}
C.baS.prototype={
$1(d){if(d==null||B.c.a3(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.baR.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aM
r=A.aO(r,B.q,s?3:1)
w=s?A.a([new A.aQ(2,B.Y,d.bF(0.3),B.v,8)],x.V):u
v=s?D.I8:u
return A.hM(u,A.A(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bi),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.baQ(t,d),u,u,u,u,u,u)},
$S:301}
C.baQ.prototype={
$0(){var w=this.a
return w.t(new C.baP(w,this.b))},
$S:0}
C.baP.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.baY.prototype={
$1(d){var w=this.a
w.t(new C.baX(w,d))},
$S:37}
C.baX.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a8(0)},
$S:0}
C.baZ.prototype={
$1(d){var w=this.a
w.t(new C.baW(w,d))},
$S:37}
C.baW.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.bb_.prototype={
$1(d){var w=null,v=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.t(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cb,w,w,w)
v=J.cP(d.b,new C.baV(this.a,this.b),x.M)
v=A.H(v,v.$ti.i("ar.E"))
return new A.a0(B.aI,A.Y(A.a([u,B.a4,A.ja(B.cC,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:267}
C.baV.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.R(d),p=A.bt(q.h(d,"id"))
q=q.h(d,"name")
w=J.L(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.I:B.P
return G.kT(r,B.L,B.h,u,t,r,new C.baU(q,p),v,B.l,r,r,new A.aT(s,1,B.q,-1))},
$S:z+1}
C.baU.prototype={
$1(d){var w=this.a
w.t(new C.baT(w,d,this.b))},
$S:12}
C.baT.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.bb8.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bmR.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bmS.prototype={
$0(){return A.C(["filial","N/A"],x.N,x.z)},
$S:16}
C.bmp.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bmC.prototype={
$1(d){var w=J.R(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bmD.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iP(v,w==null?"":w)},
$S:20}
C.bmE.prototype={
$1(d){return this.a.W3(J.e(d,"filial_id"))},
$S:63}
C.bmF.prototype={
$0(){return this.a.at=!0},
$S:0}
C.bmG.prototype={
$0(){return this.a.at=!1},
$S:0}
C.bmH.prototype={
$1(d){return x.f.b(d)?A.bt(J.e(d,"id")):A.bt(d)},
$S:86}
C.bmI.prototype={
$1(d){return A.bt(d)},
$S:86}
C.bmJ.prototype={
$1(d){return d},
$S:123}
C.bmK.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bmL.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:63}
C.bmM.prototype={
$1(d){return d},
$S:123}
C.bmN.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bmO.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:63}
C.bmt.prototype={
$1(d){if(d==null||B.c.a3(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bms.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aM
r=A.aO(r,B.q,s?3:1)
w=s?A.a([new A.aQ(2,B.Y,d.bF(0.3),B.v,8)],x.V):u
v=s?D.I8:u
return A.hM(u,A.A(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bi),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.bmr(t,d),u,u,u,u,u,u)},
$S:301}
C.bmr.prototype={
$0(){var w=this.a
return w.t(new C.bmq(w,this.b))},
$S:0}
C.bmq.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.bmz.prototype={
$1(d){var w=this.a
w.t(new C.bmy(w,d))},
$S:37}
C.bmy.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a8(0)},
$S:0}
C.bmA.prototype={
$1(d){var w=this.a
w.t(new C.bmx(w,d))},
$S:37}
C.bmx.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.bmB.prototype={
$1(d){var w=null,v=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.t(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cb,w,w,w)
v=J.cP(d.b,new C.bmw(this.a,this.b),x.M)
v=A.H(v,v.$ti.i("ar.E"))
return new A.a0(B.aI,A.Y(A.a([u,B.a4,A.ja(B.cC,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:267}
C.bmw.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.R(d),p=B.e.G(A.iJ(q.h(d,"id")))
q=q.h(d,"name")
w=J.L(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.I:B.P
return G.kT(r,B.L,B.h,u,t,r,new C.bmv(q,p),v,B.l,r,r,new A.aT(s,1,B.q,-1))},
$S:z+1}
C.bmv.prototype={
$1(d){var w=this.a
w.t(new C.bmu(w,d,this.b))},
$S:12}
C.bmu.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.bmP.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bmQ.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.buu.prototype={
$1(d){this.a.F8()},
$S:57}
C.btZ.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.btQ.prototype={
$0(){var w=this.a
w.w=this.b
w.ZF()},
$S:0}
C.bu7.prototype={
$1(d){var w,v=J.R(d),u=v.h(d,"titulo")
u=J.L(u==null?"":u)
v=v.h(d,"lembrete")
v=J.L(v==null?"":v)
w=this.a
return B.c.p(u.toLowerCase(),w)||B.c.p(v.toLowerCase(),w)},
$S:2}
C.bu8.prototype={
$0(){},
$S:0}
C.bua.prototype={
$2(d,e){var w,v,u=this.a,t=J.R(d),s=u.e.p(0,t.h(d,"id")),r=J.R(e),q=u.e.p(0,r.h(e,"id"))
if(s&&!q)return-1
if(!s&&q)return 1
w=J.f(t.h(d,"feito"),!0)
v=J.f(r.h(e,"feito"),!0)
if(w&&!v)return 1
if(!w&&v)return-1
u=t.h(d,"titulo")
u=J.L(u==null?"":u)
r=r.h(e,"titulo")
return B.c.bY(u.toLowerCase(),J.L(r==null?"":r).toLowerCase())},
$S:20}
C.bue.prototype={
$1(d){return B.b.j(d)},
$S:81}
C.bu5.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d
w=w.e
return new C.A9(v,u,J.e(this.b,"id"),w,null)},
$S:z+3}
C.bu6.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bu1.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Aa.d9,B.t,w,w),B.Z,O.dy],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o lembrete "'+A.d(this.a)+'"?',w,w,w,w,w,w,w,w,w)
return A.dE(A.a([A.cF(B.bo,new C.bu_(d),A.dJ(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(O.cL,new C.bu0(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.bu_.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bu0.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bu2.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:86}
C.bu3.prototype={
$1(d){return d!==this.a.a.d},
$S:55}
C.bu4.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bu9.prototype={
$1(d){return!J.f(J.e(d,"id"),this.a.a.d)},
$S:21}
C.btY.prototype={
$0(){this.a.r.be(0,B.a_)},
$S:0}
C.btS.prototype={
$2(d,e){var w,v=this,u=null,t=v.b,s=A.S(u,u,B.aG,u,u,u,u,u,u,u,u,t?13:14,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u)
if(t)t=v.c?2:3
else t=v.d?u:5
w=v.d?B.a1D:B.av
return A.p(v.a,u,t,w,u,u,s,u,u,u)},
$S:884}
C.btT.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.btR(w,this.b,this.c))},
$S:0}
C.btR.prototype={
$0(){var w=this.c,v=J.R(w),u=this.a.Q
if(this.b)u.K(0,v.h(w,"id"))
else u.H(0,v.h(w,"id"))},
$S:0}
C.btU.prototype={
$0(){return this.a.Qx(J.e(this.b,"id"))},
$S:0}
C.btV.prototype={
$0(){return this.a.GV(this.b)},
$S:0}
C.btW.prototype={
$0(){return this.a.O0(this.b)},
$S:0}
C.btX.prototype={
$0(){return this.a.xp(this.b)},
$S:0}
C.buf.prototype={
$0(){var w=this.a,v=this.b,u=w.e.p(0,v)
w=w.e
if(u)w.K(0,v)
else w.H(0,v)},
$S:0}
C.bug.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bub.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:86}
C.buc.prototype={
$1(d){return d!==this.a.a.d},
$S:55}
C.bud.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.buq.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bup(w))},
$S:0}
C.bup.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.r.be(0,B.a_)},
$S:0}
C.bur.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.buo(w))},
$S:0}
C.buo.prototype={
$0(){var w=this.a
w.z=!w.z},
$S:0}
C.bus.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.a===B.eW&&J.f4(this.a.w))return B.bd
if(e.c!=null){w=this.b
v=w.cy
return A.by(A.Y(A.a([A.B(B.aw,A.T(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255),o,60),B.R,A.p("Erro ao carregar lembretes",o,o,o,o,o,w.ok.w,o,o,o)],x.p),B.k,B.aB,B.i,0,B.n),o,o)}w=this.a
if(w.x.length===0){v=w.c
v.toString
u=A.w(v)
w=w.r.a.a.length===0
t=!w
v=t?S.f1:D.aed
s=u.cy
v=A.B(v,A.T(B.e.R(76.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255),o,80)
r=t?"Nenhum lembrete encontrado":"Nenhum lembrete criado"
q=u.ok
p=q.r
v=A.a([v,B.R,A.p(r,o,o,o,o,o,p==null?o:p.aN(s),o,o,o),B.a4],x.p)
if(w){w=q.z
v.push(A.p("Comece criando seu primeiro lembrete",o,o,o,o,o,w==null?o:w.aN(A.T(B.e.R(178.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)),o,o,o))}return A.by(A.Y(v,B.k,B.aB,B.i,0,B.n),o,o)}return A.lO(new C.bun(w))},
$S:118}
C.bun.prototype={
$2(d,e){var w,v,u,t=e.b,s=this.a
if(s.z){if(t>=1400)w=4
else if(t>=1000)w=3
else w=t>=600?2:1
v=s.x
u=A.a8(v).i("a3<1,cW>")
s=A.H(new A.a3(v,new C.buj(s,(t-(w+1)*16)/w),u),u.i("ar.E"))
return A.cS(A.ja(B.cC,s,16,16),null,B.K,B.E,null,null,B.ag)}else return A2.jW(new C.buk(s),s.x.length,B.E,!1)},
$S:885}
C.buj.prototype={
$1(d){var w=null,v=this.a
return A.d6(A.hM(w,v.abh(d,!0),B.K,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bui(v),w,w,w,w,w,w),w,this.b)},
$S:886}
C.bui.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.buh(w))},
$S:0}
C.buh.prototype={
$0(){this.a.z=!1},
$S:0}
C.buk.prototype={
$2(d,e){var w=this.a
return w.abh(w.x[e],!1)},
$S:58}
C.but.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
r=A.dr(new C.bul(s),null,x.z)
w=3
return A.c(A.an(t.b,!1).eh(r),$async$$0)
case 3:if(s.c==null){w=1
break}s.t(new C.bum(s))
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
C.bul.prototype={
$1(d){var w=this.a.a
return new C.zf(w.c,w.d,w.e,null)},
$S:z+4}
C.bum.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bhU.prototype={
$1(d){var w=A.cz(this.a.a.f,d,x.Q)
if(w==null){w=d.p(0,B.U)
w=!w?B.mn:B.eR}return w},
$S:67}
C.bhT.prototype={
$2(d,e){var w=this.a,v=w.a
return new C.DG(e,v.x,null,null,v.Q,!1,w.gaiF(),w.gaiE().gdz(),null)},
$S:z+5}
C.byM.prototype={
$1(d){var w
if(d.p(0,B.U)){w=$.bTq()
this.a.c.toString
return w}if(d.p(0,B.a0)){w=this.a.a.d
return w}this.a.a.toString
return B.h},
$S:6}
C.byL.prototype={
$1(d){var w,v
if(d.p(0,B.U)&&d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.G_.eo(w)
return w}if(d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.G2.eo(w)
return w}return B.h},
$S:6}
C.byK.prototype={
$1(d){var w
if((d.p(0,B.a0)||d.p(0,B.a3))&&!d.p(0,B.U))return B.L
if(d.p(0,B.U)){w=this.a.c
w.toString
w=D.a9s.eo(w)
return w}w=this.a.c
w.toString
w=D.a9y.eo(w)
return w},
$S:6}
C.byP.prototype={
$1(d){var w=A.cz(this.a.a.f,d,x.Q)
if(w==null)w=null
return w==null?A.cz(B.fn,d,x.Y):w},
$S:67}
C.byO.prototype={
$2(d,e){var w=this.a.a
return new C.DH(e,w.w,w.x,w.as,null,w.at,w.ax,null,w.y,w.dx,w.dy,w.fr,null)},
$S:z+6}
C.byN.prototype={
$1(d){if(d.p(0,B.U))return null
if(d.p(0,B.a0))return this.a.a.d
return null},
$S:27}
C.byI.prototype={
$1(d){var w,v,u=this
if(d.p(0,B.a0)){if(d.p(0,B.U)){w=u.a.gl9().k3
return A.T(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl9().b
if(d.p(0,B.a6))return u.a.gl9().b
if(d.p(0,B.a3))return u.a.gl9().b
return u.a.gl9().b}if(d.p(0,B.U)){w=u.a.gl9().k3
return A.T(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl9().k3
if(d.p(0,B.a6))return u.a.gl9().k3
if(d.p(0,B.a3))return u.a.gl9().k3
w=u.a.gl9()
v=w.rx
return v==null?w.k3:v},
$S:6}
C.byJ.prototype={
$1(d){var w,v=this
if(d.p(0,B.a0)){if(d.p(0,B.ad)){w=v.a.gl9().k3
return A.T(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a6))return v.a.gl9().b.bF(0.08)
if(d.p(0,B.a3))return v.a.gl9().b.bF(0.1)
return B.L}if(d.p(0,B.ad))return v.a.gl9().b.bF(0.1)
if(d.p(0,B.a6)){w=v.a.gl9().k3
return A.T(20,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a3)){w=v.a.gl9().k3
return A.T(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}return B.L},
$S:6}
C.bMg.prototype={
$1(d){var w=this
return d.vo("PATCH",w.a,w.b,w.c,w.d)},
$S:107};(function aliases(){var w=C.a_7.prototype
w.aBE=w.l
w=C.a_H.prototype
w.aCd=w.l
w=C.a_Z.prototype
w.aCx=w.l
w=C.a0_.prototype
w.aCy=w.l
w=C.KK.prototype
w.aCR=w.l
w=C.KL.prototype
w.aCT=w.am
w.aCS=w.l})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
w(C.UE.prototype,"gaI3","xg",0)
w(C.VT.prototype,"gaN9","v4",0)
var u
w(u=C.WP.prototype,"gah1","aWQ",2)
w(u,"gaFN","F8",0)
w(u=C.Kb.prototype,"gaSZ","aT_",2)
v(u,"gyE","Ja",7)
v(C.Kc.prototype,"gb0c","b0d",8)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.d3,[C.aDj,C.aDi,C.aD2,C.aDB,C.aDc,C.aD7,C.bb3,C.bb4,C.bba,C.baQ,C.baP,C.baX,C.baW,C.baT,C.bb8,C.bmS,C.bmp,C.bmF,C.bmG,C.bmr,C.bmq,C.bmy,C.bmx,C.bmu,C.bmP,C.bmQ,C.btZ,C.btQ,C.bu8,C.bu6,C.bu_,C.bu0,C.bu4,C.btY,C.btT,C.btR,C.btU,C.btV,C.btW,C.btX,C.buf,C.bug,C.bud,C.buq,C.bup,C.bur,C.buo,C.bui,C.buh,C.but,C.bum])
u(A.Z,[C.zf,C.A9,C.wr,C.Fg,C.DG,C.Hs,C.DH,C.Ht,C.C8])
u(A.a9,[C.a_7,C.a_H,C.a_Z,C.Vd,C.apG,C.XB,C.apH,C.a0h,C.KK])
t(C.UE,C.a_7)
u(A.db,[C.bb0,C.bb2,C.bb9,C.bb5,C.bb6,C.bb7,C.baS,C.baR,C.baY,C.baZ,C.bb_,C.baV,C.baU,C.bmR,C.bmC,C.bmE,C.bmH,C.bmI,C.bmJ,C.bmK,C.bmL,C.bmM,C.bmN,C.bmO,C.bmt,C.bms,C.bmz,C.bmA,C.bmB,C.bmw,C.bmv,C.buu,C.bu7,C.bue,C.bu5,C.bu1,C.bu2,C.bu3,C.bu9,C.bub,C.buc,C.buj,C.bul,C.bhU,C.byM,C.byL,C.byK,C.byP,C.byN,C.byI,C.byJ,C.bMg])
u(A.f6,[C.bb1,C.bmD,C.bua,C.btS,C.bus,C.bun,C.buk,C.bhT,C.byO])
t(C.VT,C.a_H)
t(C.a0_,C.a_Z)
t(C.WP,C.a0_)
u(A.xL,[C.apI,C.apJ])
u(A.m5,[C.byQ,C.byR])
t(C.byH,A.Hu)
t(C.Kb,C.a0h)
u(A.I,[C.adg,C.QS])
t(C.apK,C.adg)
t(C.KL,C.KK)
t(C.a0l,C.KL)
t(C.Kc,C.a0l)
w(C.a_7,A.cm)
w(C.a_H,A.cm)
w(C.a_Z,A.cm)
w(C.a0_,T.j0)
v(C.a0h,C.QS)
w(C.KK,A.cm)
w(C.KL,A.k4)
v(C.a0l,C.QS)})()
A.dA(b.typeUniverse,JSON.parse('{"zf":{"Z":[],"o":[]},"UE":{"a9":["zf"]},"A9":{"Z":[],"o":[]},"VT":{"a9":["A9"]},"wr":{"Z":[],"o":[]},"WP":{"a9":["wr"]},"Fg":{"Z":[],"o":[]},"DG":{"Z":[],"o":[]},"Vd":{"a9":["Fg<1>"]},"apG":{"a9":["DG"]},"apI":{"bx":[],"aL":[]},"Hs":{"Z":[],"o":[]},"DH":{"Z":[],"o":[]},"XB":{"a9":["Hs<1>"]},"apH":{"a9":["DH"]},"apJ":{"bx":[],"aL":[]},"Ht":{"Z":[],"o":[]},"Kb":{"a9":["Ht<1>"]},"cnk":{"bT":[],"bF":[],"o":[]},"C8":{"Z":[],"o":[]},"Kc":{"k4":["C8<1>"],"a9":["C8<1>"]},"cic":{"bT":[],"bF":[],"o":[]}}'))
A.bGl(b.typeUniverse,JSON.parse('{"apK":1,"a0h":1,"adg":1,"QS":1,"KK":1,"KL":1,"a0l":1}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/lembrete/"}
var x=(function rtii(){var w=A.X
return{M:w("kl"),V:w("v<aQ>"),O:w("v<O>"),X:w("v<V<h,@>>"),s:w("v<h>"),E:w("v<cX>"),p:w("v<o>"),t:w("v<z>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),j:w("K<@>"),P:w("V<h,@>"),f:w("V<@,@>"),b:w("a3<O,AC>"),Y:w("es"),T:w("cic"),I:w("xc"),N:w("h"),l:w("o"),U:w("bK<O>"),m:w("cZ<@>"),a:w("b7"),q:w("f1"),k:w("bo<O>"),F:w("bo<es>"),n:w("bo<O?>"),y:w("N"),z:w("@"),S:w("z"),A:w("aT?"),g:w("K<@>?"),h:w("V<h,@>?"),Q:w("es?"),R:w("I?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9s=new A.ea(B.d5,null,null,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5)
D.a9y=new A.ea(B.fS,null,null,B.fS,B.d5,B.fS,B.d5,B.fS,B.d5,B.fS,B.d5)
D.abl=new A.aD(16,12,12,8)
D.Hw=new A.ac(58612,"MaterialIcons",!1)
D.adU=new A.ac(59061,"MaterialIcons",!0)
D.aed=new A.ac(61999,"MaterialIcons",!0)
D.HU=new A.ac(62031,"MaterialIcons",!1)
D.aek=new A.ac(62167,"MaterialIcons",!1)
D.HZ=new A.ac(62328,"MaterialIcons",!1)
D.I8=new A.bv(B.ir,20,B.h,null,null)
D.afr=new A.bv(D.Hw,16,B.aG,null,null)
D.a7v=new A.O(1,1,0.7568627450980392,0.027450980392156862,B.r)
D.a7t=new A.O(1,0,0.5882352941176471,0.5333333333333333,B.r)
D.a8F=new A.O(1,1,0.3411764705882353,0.13333333333333333,B.r)
D.J1=w([B.FO,D.a7v,D.a7t,A_.FK,D.a8F,B.FN],x.O)
D.aOE=new A.a7("SALVAR LEMBRETE",null,V.i_,null,null,null,null,null,null,null,null)
D.ami=w([A0.Am,B.Z,D.aOE],x.p)
D.afe=new A.bv(B.fz,14,B.h,null,null)
D.aOu=new A.a7("Feito",null,P.ow,null,null,null,null,null,null,null,null)
D.amI=w([D.afe,B.aL,D.aOu],x.p)
D.aCm=new A.lU(B.bq,B.f,B.T,B.k,null,B.n,null,0,D.amI,null)
D.a1J=new A.a7("S\xf3 para mim",null,null,null,null,null,null,null,null,null,null)
D.aM9=new A.a7("Novo Lembrete",null,B.b1,null,null,null,null,null,null,null,null)
D.aME=new A.a7("Editar Lembrete",null,B.b1,null,null,null,null,null,null,null,null)
D.aMK=new A.a7("Novo lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1R=new A.a7("Compartilhar",null,null,null,null,null,null,null,null,null,null)
D.a1T=new A.a7("Apenas voc\xea poder\xe1 ver este lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1U=new A.a7("Selecione os usu\xe1rios que podem ver",null,null,null,null,null,null,null,null,null,null)
D.aVx=new C.byQ(0,"material")
D.aWE=new C.byR(0,"material")})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cDc","bTq",()=>B.h.bF(0.5))})()};
(a=>{a["xur++skaQBQOT85ljtJQVBM5WC0="]=a.current})($__dart_deferred_initializers__);