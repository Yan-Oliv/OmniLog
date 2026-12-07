((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,G,S,T,H,U,V,W,X,Y,C={
aCE(d,e){return C.cb_(d,e)},
cb_(a1,a2){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$aCE=A.j(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=A.aK("https://api-omnilog.omnyatech.com.br/api/lembrete/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
i=x.N
h=A.C(["Authorization","Bearer "+a1,"Content-Type","application/json"],i,i)
w=7
return A.c(A.f3(d,B.N.fV(A.C(["user_id",a2],i,x.S),null),h),$async$aCE)
case 7:q=a5
p=new A.ai(Date.now(),0,!1)
p.bh(r)
h=q
o=F.jg(A.b5(A.b4(h.e)).al(0,h.w))
i=q.b
if(i>=200&&i<300&&F.Ek(o))try{g=J.e(o,"data")
n=g==null?[]:g
i=A.by(n,!0,x.P)
u=i
w=1
break}catch(a3){m=A.J(a3)
i=A.at("Erro ao converter dados de lembretes: "+A.d(m))
throw A.i(i)}if(o!=null&&J.e(o,"message")!=null)e=J.e(o,"message")
else{i=q
e="Falha em /lembrete/s: "+q.b+" \u2013 "+A.b5(A.b4(i.e)).al(0,i.w)}l=e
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
return A.m($async$aCE,v)},
aCD(d,e,f){return C.caZ(d,e,f)},
caZ(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aCD=A.j(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=""+d
i=A.aK(y.d+j+"?user_id="+f,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
w=7
return A.c(A.dC(i,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCD)
case 7:q=a0
p=new A.ai(Date.now(),0,!1)
p.bh(r)
l=q.b
if(l>=200&&l<300){l=q
o=F.jg(A.b5(A.b4(l.e)).al(0,l.w))
if(J.dB(o,"success")&&J.f(J.e(o,"success"),!0)){j=x.h.a(J.e(o,"data"))
u=j
w=1
break}else if(J.dB(o,"id")){u=o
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
return A.m($async$aCD,v)},
aCu(d,e){return C.caR(d,e)},
caR(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCu=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.N.fV(d,null),n),$async$aCu)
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
if(n!=null)A.b5(A.b4(n.e)).al(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCu,v)},
aCN(d,e,f){return C.cb7(d,e,f)},
cb7(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCN=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
l=A.C(["Authorization","Bearer "+f,"Content-Type","application/json"],l,l)
w=7
return A.c(A.ne(j,B.N.fV(d,null),l),$async$aCN)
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
return A.m($async$aCN,v)},
aCx(d,e){return C.caU(d,e)},
caU(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCx=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
l=x.N
w=7
return A.c(A9.je(j,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCx)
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
return A.m($async$aCx,v)},
aCz(d,e,f){return C.caW(d,e,f)},
caW(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCz=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e+"/done",0,null)
j=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
m=A.C(["Authorization","Bearer "+f,"Content-Type","application/json"],n,n)
w=7
return A.c(C.cus(k,B.N.fV(A.C(["feito",d],n,x.y),null),m),$async$aCz)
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
if(n!=null)A.b5(A.b4(n.e)).al(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCz,v)},
cbt(d,e){return A.kk("lembretes",new C.aDa(d,e),null,null,!0)},
cbs(d,e,f){return C.zP("lembretes",d,new C.aD9(e,d,f))},
cbd(d,e){return E.fP(d,null,"lembretes",new C.aCU(e,d),"criar")},
cbE(d,e,f){return E.fP(d,e,"lembretes",new C.aDs(f,e,d),"editar")},
cbn(d,e,f){return E.fP(A.C(["feito",d],x.N,x.z),e,"lembretes",new C.aD3(f,e,d),"editar")},
cbj(d,e){return E.fP(null,d,"lembretes",new C.aCZ(e,d),"excluir")},
aDa:function aDa(d,e){this.a=d
this.b=e},
aD9:function aD9(d,e,f){this.a=d
this.b=e
this.c=f},
aCU:function aCU(d,e){this.a=d
this.b=e},
aDs:function aDs(d,e,f){this.a=d
this.b=e
this.c=f},
aD3:function aD3(d,e,f){this.a=d
this.b=e
this.c=f},
aCZ:function aCZ(d,e){this.a=d
this.b=e},
zf:function zf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UB:function UB(d,e,f,g,h,i,j,k){var _=this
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
baM:function baM(d,e){this.a=d
this.b=e},
baN:function baN(){},
baO:function baO(d){this.a=d},
baP:function baP(d,e){this.a=d
this.b=e},
baQ:function baQ(d){this.a=d},
baV:function baV(d){this.a=d},
baW:function baW(){},
baR:function baR(){},
baS:function baS(d){this.a=d},
baT:function baT(){},
baD:function baD(){},
baC:function baC(d){this.a=d},
baB:function baB(d,e){this.a=d
this.b=e},
baA:function baA(d,e){this.a=d
this.b=e},
baJ:function baJ(d){this.a=d},
baI:function baI(d,e){this.a=d
this.b=e},
baK:function baK(d){this.a=d},
baH:function baH(d,e){this.a=d
this.b=e},
baL:function baL(d,e){this.a=d
this.b=e},
baG:function baG(d,e){this.a=d
this.b=e},
baF:function baF(d,e){this.a=d
this.b=e},
baE:function baE(d,e,f){this.a=d
this.b=e
this.c=f},
baU:function baU(d){this.a=d},
a_4:function a_4(){},
A9:function A9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
VQ:function VQ(d,e,f,g,h,i,j,k){var _=this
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
bmy:function bmy(d){this.a=d},
bmz:function bmz(){},
bm6:function bm6(d){this.a=d},
bmj:function bmj(d,e){this.a=d
this.b=e},
bmk:function bmk(){},
bml:function bml(d){this.a=d},
bmm:function bmm(d){this.a=d},
bmn:function bmn(d){this.a=d},
bmo:function bmo(){},
bmp:function bmp(){},
bmq:function bmq(){},
bmr:function bmr(d){this.a=d},
bms:function bms(){},
bmt:function bmt(){},
bmu:function bmu(d){this.a=d},
bmv:function bmv(){},
bma:function bma(){},
bm9:function bm9(d){this.a=d},
bm8:function bm8(d,e){this.a=d
this.b=e},
bm7:function bm7(d,e){this.a=d
this.b=e},
bmg:function bmg(d){this.a=d},
bmf:function bmf(d,e){this.a=d
this.b=e},
bmh:function bmh(d){this.a=d},
bme:function bme(d,e){this.a=d
this.b=e},
bmi:function bmi(d,e){this.a=d
this.b=e},
bmd:function bmd(d,e){this.a=d
this.b=e},
bmc:function bmc(d,e){this.a=d
this.b=e},
bmb:function bmb(d,e,f){this.a=d
this.b=e
this.c=f},
bmw:function bmw(d){this.a=d},
bmx:function bmx(d){this.a=d},
a_E:function a_E(){},
cfE(d,e,f){return new C.wr(d,e,f,null)},
wr:function wr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WM:function WM(d,e,f,g,h,i,j,k,l,m){var _=this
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
bub:function bub(d){this.a=d},
btG:function btG(d){this.a=d},
btx:function btx(d,e){this.a=d
this.b=e},
btP:function btP(d){this.a=d},
btQ:function btQ(){},
btS:function btS(d){this.a=d},
btW:function btW(){},
btN:function btN(d,e){this.a=d
this.b=e},
btO:function btO(d){this.a=d},
btJ:function btJ(d){this.a=d},
btH:function btH(d){this.a=d},
btI:function btI(d){this.a=d},
btK:function btK(){},
btL:function btL(d){this.a=d},
btM:function btM(d){this.a=d},
btR:function btR(d){this.a=d},
btF:function btF(d){this.a=d},
btz:function btz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btA:function btA(d,e,f){this.a=d
this.b=e
this.c=f},
bty:function bty(d,e,f){this.a=d
this.b=e
this.c=f},
btB:function btB(d,e){this.a=d
this.b=e},
btC:function btC(d,e){this.a=d
this.b=e},
btD:function btD(d,e){this.a=d
this.b=e},
btE:function btE(d,e){this.a=d
this.b=e},
btX:function btX(d,e){this.a=d
this.b=e},
btY:function btY(d){this.a=d},
btT:function btT(){},
btU:function btU(d){this.a=d},
btV:function btV(d){this.a=d},
bu7:function bu7(d){this.a=d},
bu6:function bu6(d){this.a=d},
bu8:function bu8(d){this.a=d},
bu5:function bu5(d){this.a=d},
bu9:function bu9(d,e){this.a=d
this.b=e},
bu4:function bu4(d){this.a=d},
bu0:function bu0(d,e){this.a=d
this.b=e},
bu_:function bu_(d){this.a=d},
btZ:function btZ(d){this.a=d},
bu1:function bu1(d){this.a=d},
bua:function bua(d,e){this.a=d
this.b=e},
bu2:function bu2(d){this.a=d},
bu3:function bu3(d){this.a=d},
a_W:function a_W(){},
a_X:function a_X(){},
Ff:function Ff(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
Va:function Va(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bhF:function bhF(d){this.a=d},
bhE:function bhE(d){this.a=d},
DF:function DF(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
apC:function apC(d){this.d=d
this.c=this.a=null},
byt:function byt(d){this.a=d},
bys:function bys(d){this.a=d},
byr:function byr(d){this.a=d},
apE:function apE(d){var _=this
_.dy=_.dx=null
_.fr=!1
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=null
_.E$=0
_.B$=d
_.aU$=_.b5$=0},
byx:function byx(d,e){this.a=d
this.b=e},
Hr:function Hr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
Xy:function Xy(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
byw:function byw(d,e){this.a=d
this.b=e},
byv:function byv(d){this.a=d},
DG:function DG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
apD:function apD(d){this.d=d
this.c=this.a=null},
byu:function byu(d){this.a=d},
apF:function apF(d){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.E$=0
_.B$=d
_.aU$=_.b5$=0},
byo:function byo(d,e,f,g,h,i,j,k,l,m){var _=this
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
byp:function byp(d){this.a=d},
byq:function byq(d){this.a=d},
aVo(d,e,f,g,h,i,j,k){return new C.Hs(j,e,f,d,i,h,g,null,k.i("Hs<0>"))},
byy:function byy(d,e){this.a=d
this.b=e},
Hs:function Hs(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.at=h
_.ax=i
_.ay=j
_.a=k
_.$ti=l},
Ka:function Ka(d,e){var _=this
_.d=null
_.e=$
_.w3$=d
_.c=_.a=null
_.$ti=e},
apG:function apG(d){this.a=d},
a0e:function a0e(){},
chP(d,e){d.X(e.i("cmY<0>"))
return null},
add:function add(){},
QO:function QO(){},
bYm(d,e,f,g,h,i,j,k,l){return new C.C8(k,i,!1,g,!1,e,f,h,null,l.i("C8<0>"))},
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
Kb:function Kb(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.w3$=d
_.kM$=e
_.j3$=f
_.lv$=g
_.lw$=h
_.mS$=i
_.oU$=j
_.mT$=k
_.oV$=l
_.yw$=m
_.CP$=n
_.nT$=o
_.mU$=p
_.mV$=q
_.cM$=r
_.a9$=s
_.c=_.a=null
_.$ti=t},
KJ:function KJ(){},
KK:function KK(){},
a0i:function a0i(){},
cus(d,e,f){return A.DZ(new C.bLY(d,f,e,null),x.I)},
bLY:function bLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bPD(d){var w
d.X(x.T)
w=A.w(d)
return w.aU},
zP(d,e,f){return C.cci(d,e,f)},
cci(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n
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
return A.c(q.Ez(d,A.a([r],x.X)),$async$zP)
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
return new C.UB(new A.aT(null,x.w),new A.ad(B.q,w),new A.ad(B.q,w),A.D(x.N,x.D),A.a([],x.X),A.b7(x.S),null,null)}}
C.UB.prototype={
MG(){var w=0,v=A.n(x.H),u=this
var $async$MG=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.axi(u.a.c),$async$MG)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$MG,v)},
Fj(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Fj=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(s.MG(),$async$Fj)
case 6:w=7
return A.c(K.Ei(s.a.c,!1),$async$Fj)
case 7:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GTE","L5_GER"],x.s)
l=J.eg(r,new C.baM(s,q))
k=A.H(l,l.$ti.i("u.E"))
B.d.eW(k,new C.baN())
p=k
o=A.bRT(p,new C.baO(s),x.P,x.N)
s.t(new C.baP(s,o))
u=1
w=5
break
case 3:u=2
i=t.pop()
n=A.J(i)
m=A.bp(i)
if(s.c!=null){s.Y1("Erro ao carregar usu\xe1rios",!0)
s.t(new C.baQ(s))}w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Fj,v)},
W_(d){var w
if(d==null)return"N/A"
w=J.e(J.ok(this.w,new C.baV(d),new C.baW()),"filial")
return w==null?"N/A":w},
am(){this.aH()
this.Fj()},
l(){var w=this.e,v=$.ag()
w.B$=v
w.E$=0
w=this.f
w.B$=v
w.E$=0
this.aBz()},
Y1(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.n1:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aHT(d){return this.Y1(d,!1)},
xg(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$xg=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=t.e
r=t.EA(s.a.a)
q=t.EA(t.f.a.a)
p=t.Q
p=p!=null?"#"+B.c.ec(B.b.jA(p.gq(p)&16777215,16),6,"0").toUpperCase():null
o=t.a.d
if(t.y)n=[]
else{n=t.x
n=A.H(n,A.x(n).c)}w=6
return A.c(C.cbd(A.C(["titulo",r,"lembrete",q,"cor",p,"user_id",o,"visivel_users",n],x.N,x.R),t.a.c),$async$xg)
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
return A.c(A.dx(t.a.c,"lembretes",n+' compartilhou o lembrete "'+m+'" com voc\xea',"compartilhamento",o,n,null,null,null,p),$async$xg)
case 12:w=10
break
case 11:s=t.r
q=A.x(s).i("bE<2>")
p=q.i("h1<u.E,X<h,@>>")
l=new A.eY(new A.au(new A.h1(new A.bE(s,q),new C.baR(),p),new C.baS(t),p.i("au<u.E>")),new C.baT(),p.i("eY<u.E,h>")).bc(0,", ")
p=t.a
q=p.e
p=p.d
r=A.a([p],r)
w=13
return A.c(A.dx(t.a.c,"lembretes",'Voc\xea compartilhou o lembrete "'+m+'" com: '+l,"compartilhamento",p,q,null,null,null,r),$async$xg)
case 13:w=8
break
case 9:s=t.a
r=s.e
s=s.d
q=A.a([s],x.t)
w=14
return A.c(A.dx(t.a.c,"lembretes",'Voc\xea criou um lembrete privado: "'+m+'"',"criacao",s,r,null,null,null,q),$async$xg)
case 14:case 8:t.aHT("Lembrete salvo com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=4
break
case 5:if(t.c!=null)t.Y1("Erro ao salvar lembrete",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$xg,v)},
EA(d){var w,v,u
try{w=new A.fg(d)
v=A.fU(w,0,null)
return v}catch(u){return""}},
abx(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.u
p=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.O,B.p,1)
t=e!=null?A.a([e],x.E):q
s=A.R(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
r=A.bv(q,B.a7,q,B.b6,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cH(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a8,q,new C.baD()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.W,q,q,q,q)},
aHR(d,e,f,g){return this.abx(d,e,f,g,1)},
aHS(d,e,f,g){return this.abx(d,null,e,f,g)},
aGe(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(D.HR,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.R(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.H(new A.a3(D.J_,new C.baC(this),q),q.i("ar.E"))
return A.A(p,A.Z(A.a([s,B.ba,A.ja(B.cC,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,B.E,p,p,p)},
aHw(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
w=A.w(h)
v=w.ax.a===B.u
h=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(B.hK,s,i,20),B.Z,A.p("Visibilidade",i,i,i,i,i,A.R(i,i,s,i,i,i,i,i,i,i,i,14,i,i,B.ab,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],r),B.k,B.f,B.i,0,i)
q=j.y?A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
p=A.t(8)
o=j.y
n=B.e.R(25.5)
m=A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.t(8)
k=x.y
p=A.A(i,C.aVo(B.l,o,new C.baJ(j),A.A(i,A.B(B.cH,B.l,i,20),B.j,i,i,new A.G(m,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a1T,D.a1J,!0,k),B.j,i,i,new A.G(q,i,i,p,i,i,B.m),i,i,B.d6,i,i,i,i)
q=!j.y?A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
o=A.t(8)
m=j.y
n=A.T(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.t(8)
o=A.a([s,B.ba,p,A.A(i,C.aVo(B.l,m,new C.baK(j),A.A(i,A.B(D.HW,B.l,i,20),B.j,i,i,new A.G(n,i,i,l,i,i,B.m),i,i,i,B.aJ,i,i,i),D.a1U,D.a1R,!1,k),B.j,i,i,new A.G(q,i,i,o,i,i,B.m),i,i,i,i,i,i,i)],r)
if(!j.y){s=A.a([B.S],r)
r=j.r
q=A.x(r).i("cD<1,2>")
B.d.U(s,A.ft(new A.cD(r,q),new C.baL(j,v),q.i("u.E"),x.l))
B.d.U(o,s)}return A.A(i,A.Z(o,B.z,B.f,B.i,0,B.n),B.j,i,i,new A.G(h,i,t,u,i,i,B.m),i,i,B.W,B.E,i,i,i)},
I(d){var w,v,u,t,s,r,q=this,p=null,o=A.w(d),n=o.ax.a===B.u,m=n?B.aE:B.h
m=A.cB(p,m,p,p,0,p,p,A.bj(p,p,p,A.B(B.d7,n?B.h:B.l,p,p),p,p,new C.baU(d),p,p,p,p),D.aMa,p)
if(q.as)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Lembrete",p,p,p,p,p,B.ax,p,p,p)
v=q.aHR(q.e,new N.cm(),L.Ak,"T\xedtulo")
u=q.aHS(q.f,M.hH,"Lembrete",8)
t=q.aGe()
s=q.aHw()
r=A.c4(p,p,B.l,p,p,p,0,p,p,B.h,p,p,p,p,new A.am(A.t(12),B.o),p,p,p,p,p)
r=A.cS(A.eb(p,A.Z(A.a([new A.a0(H.bz,w,p),v,u,B.a4,t,B.a4,s,B.bu,A.A(p,A.dQ(A.M(D.amj,B.k,B.aB,B.i,0,p),q.gaHU(),r),B.j,p,p,p,p,50,B.aI,p,p,p,1/0)],x.p),B.z,B.f,B.i,0,B.n),q.d),p,B.K,B.E,p,p,B.ag)
w=r}return A.cj(m,o.fx,w,p,p,p)}}
C.a_4.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.A9.prototype={
a1(){var w=$.ag()
return new C.VQ(new A.aT(null,x.w),new A.ad(B.q,w),new A.ad(B.q,w),A.D(x.N,x.D),A.a([],x.X),A.b7(x.S),null,null)}}
C.VQ.prototype={
W_(d){var w
if(d==null)return"N/A"
w=J.e(J.ok(this.w,new C.bmy(d),new C.bmz()),"filial")
return w==null?"N/A":w},
agt(d){var w
if(d==null||!B.c.cz(d,"#"))return null
w=A.bl(B.c.d9(d,1),16)
return w!=null?A.bI((w|4278190080)>>>0):null},
am(){this.aH()
this.AH()},
l(){var w=this.e,v=$.ag()
w.B$=v
w.E$=0
w=this.f
w.B$=v
w.E$=0
this.aC8()},
NP(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aMY(d){return this.NP(d,!1)},
AH(){var w=0,v=A.n(x.H),u=this
var $async$AH=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.NN(),$async$AH)
case 2:w=3
return A.c(u.NO(),$async$AH)
case 3:w=4
return A.c(u.N9(),$async$AH)
case 4:if(u.c!=null)u.t(new C.bm6(u))
return A.l(null,v)}})
return A.m($async$AH,v)},
NN(){var w=0,v=A.n(x.H),u=this
var $async$NN=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.axi(u.a.c),$async$NN)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$NN,v)},
NO(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$NO=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(K.Ei(s.a.c,!1),$async$NO)
case 6:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GRT","L5_GER"],x.s)
m=J.eg(r,new C.bmj(s,q))
l=A.H(m,m.$ti.i("u.E"))
B.d.eW(l,new C.bmk())
p=l
s.r=A.bRT(p,new C.bml(s),x.P,x.N)
u=1
w=5
break
case 3:u=2
j=t.pop()
o=A.J(j)
n=A.bp(j)
if(s.c!=null)s.NP("Erro ao carregar usu\xe1rios",!0)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$NO,v)},
N9(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$N9=A.j(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
i=r.a
h=i.c
w=7
return A.c(C.cbs(i.e,h,i.d),$async$N9)
case 7:q=a1
if(q==null){i=r.c
if(i!=null)A.an(i,!1).aB(null)
w=1
break}r.z=A.ed(q,x.N,x.z)
i=J.e(q,"titulo")
i=i==null?null:J.L(i)
if(i==null)i=""
r.e.sag(0,i)
i=J.e(q,"lembrete")
i=i==null?null:J.L(i)
if(i==null)i=""
r.f.sag(0,i)
i=J.e(q,"cor")
r.Q=r.agt(i==null?null:J.L(i))
p=J.e(q,"visivel_para")
i=r.x
i.a8(0)
if(p==null||J.fm(p))r.y=!0
else try{o=A.a([],x.t)
for(h=J.bd(p),g=x.P;h.v();){n=h.gN(h)
if(g.b(n)){m=J.e(n,"id")
if(m!=null)J.dj(o,B.e.G(A.iJ(m)))}else if(typeof n=="number")J.dj(o,B.e.G(n))
else if(typeof n=="string"){l=A.bl(n,null)
if(l!=null)J.dj(o,l)}}i.U(0,o)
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
if(r.c!=null){r.NP("Erro ao carregar lembrete: "+A.d(k),!0)
i=r.c
i.toString
A.an(i,!1).aB(null)}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$N9,v)},
EA(d){var w,v,u
try{w=new A.fg(d)
v=A.fU(w,0,null)
return v}catch(u){return""}},
v4(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$v4=A.j(function(a5,a6){if(a5===1)return A.k(a6,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()||t.at){w=1
break}t.t(new C.bmm(t))
s=t.e
r=t.EA(s.a.a)
q=t.f
p=t.EA(q.a.a)
o=t.Q
o=o!=null?"#"+B.c.ec(B.b.jA(o.gq(o)&16777215,16),6,"0").toUpperCase():null
n=x.z
m=A.C(["titulo",r,"lembrete",p,"cor",o],x.N,n)
if(t.ga1v()){if(t.y)r=A.a([],x.t)
else{r=t.x
r=A.H(r,A.x(r).c)}m.m(0,"visivel_users",r)}r=t.a
p=r.c
w=3
return A.c(C.cbE(m,r.e,p),$async$v4)
case 3:l=a6
if(t.c==null){w=1
break}t.t(new C.bmn(t))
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
q=J.f(q,t.agt(p==null?null:p.h(0,"cor")))
i=A.a([],x.s)
if(k!==j)i.push("t\xedtulo")
if(s!==r)i.push("conte\xfado")
if(!q)i.push("cor")
s=t.z
if(s==null)h=null
else{s=s.h(0,"visivel_para")
s=s==null?null:J.bTG(J.cP(s,new C.bmo(),x.S))
h=s}if(h==null)h=A.b7(x.S)
g=t.ga1v()?J.cP(x.j.a(m.h(0,"visivel_users")),new C.bmp(),x.S).de(0):h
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
p=q.i("h1<u.E,X<h,@>>")
d+="\n\n\u2705 Compartilhado com: "+new A.eY(new A.au(new A.h1(new A.bE(r,q),new C.bmq(),p),new C.bmr(f),p.i("au<u.E>")),new C.bms(),p.i("eY<u.E,h>")).bc(0,", ")}if(e.gc1(e)){r=t.r
q=A.x(r).i("bE<2>")
p=q.i("h1<u.E,X<h,@>>")
d+="\n\n\u274c Acesso removido de: "+new A.eY(new A.au(new A.h1(new A.bE(r,q),new C.bmt(),p),new C.bmu(e),p.i("au<u.E>")),new C.bmv(),p.i("eY<u.E,h>")).bc(0,", ")}r=t.a
q=r.f
r=r.d
p=A.a([r],x.t)
w=9
return A.c(A.dx(t.a.c,"lembretes",d,"edicao",r,q,null,null,null,p),$async$v4)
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
s=a3.ga4(a3),r=x.t
case 14:if(!s.v()){w=15
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=16
return A.c(A.dx(t.a.c,"lembretes",d,"edicao",q,p,null,null,null,o),$async$v4)
case 16:w=14
break
case 15:case 13:case 11:s=f.ga4(f),r=x.t
case 17:if(!s.v()){w=18
break}q=s.gN(s)
p=t.a
o=p.f
p=p.d
q=A.a([q],r)
w=19
return A.c(A.dx(t.a.c,"lembretes",o+' compartilhou o lembrete "'+k+'" com voc\xea',"compartilhamento",p,o,null,null,null,q),$async$v4)
case 19:w=17
break
case 18:s=e.ga4(e)
case 20:if(!s.v()){w=21
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=22
return A.c(A.dx(t.a.c,"lembretes",p+' removeu seu acesso ao lembrete "'+k+'"',"acesso_removido",q,p,null,null,null,o),$async$v4)
case 22:w=20
break
case 21:t.aMY("Lembrete atualizado com sucesso!")
s=t.c
if(s==null){w=1
break}A.an(s,!1).aB(null)
w=5
break
case 6:t.NP("Erro ao atualizar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$v4,v)},
adJ(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.u
p=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.O,B.p,1)
t=e!=null?A.a([e],x.E):q
s=A.R(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
r=A.bv(q,B.a7,q,B.b6,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.A(q,A.cH(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a8,q,new C.bma()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.W,q,q,q,q)},
aMV(d,e,f,g){return this.adJ(d,e,f,g,1)},
aMW(d,e,f,g){return this.adJ(d,null,e,f,g)},
aMU(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=w.cy
r=x.p
s=A.M(A.a([A.B(D.HR,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.R(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.H(new A.a3(D.J_,new C.bm9(this),q),q.i("ar.E"))
return A.A(p,A.Z(A.a([s,B.ba,A.ja(B.cC,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,B.E,p,p,p)},
ga1v(){var w=this.z
return w==null||A.d(w.h(0,"user_id"))===""+this.a.d},
aMX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(!i.ga1v())return B.b9
w=i.c
w.toString
v=A.w(w)
u=v.ax.a===B.u
w=u?B.A:B.X
t=A.t(12)
s=A.aO(u?B.I:B.O,B.p,1)
r=v.cy
q=x.p
r=A.M(A.a([A.B(B.hK,r,h,20),B.Z,A.p("Visibilidade",h,h,h,h,h,A.R(h,h,r,h,h,h,h,h,h,h,h,14,h,h,B.ab,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q),B.k,B.f,B.i,0,h)
p=i.y?A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
o=A.t(8)
n=i.y
m=B.e.R(25.5)
l=A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.t(8)
j=x.y
o=A.A(h,C.aVo(B.l,n,new C.bmg(i),A.A(h,A.B(B.cH,B.l,h,20),B.j,h,h,new A.G(l,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a1T,D.a1J,!0,j),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,B.d6,h,h,h,h)
p=!i.y?A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.L
n=A.t(8)
l=i.y
m=A.T(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.t(8)
n=A.a([r,B.ba,o,A.A(h,C.aVo(B.l,l,new C.bmh(i),A.A(h,A.B(D.HW,B.l,h,20),B.j,h,h,new A.G(m,h,h,k,h,h,B.m),h,h,h,B.aJ,h,h,h),D.a1U,D.a1R,!1,j),B.j,h,h,new A.G(p,h,h,n,h,h,B.m),h,h,h,h,h,h,h)],q)
if(!i.y){r=A.a([B.S],q)
q=i.r
p=A.x(q).i("cD<1,2>")
B.d.U(r,A.ft(new A.cD(q,p),new C.bmi(i,u),p.i("u.E"),x.l))
B.d.U(n,r)}return A.A(h,A.Z(n,B.z,B.f,B.i,0,B.n),B.j,h,h,new A.G(w,h,s,t,h,h,B.m),h,h,B.W,B.E,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.w(d),k=l.ax.a===B.u,j=k?B.aE:B.h
j=A.cB(m,j,m,m,0,m,m,A.bj(m,m,m,A.B(B.d7,k?B.h:B.l,m,m),m,m,new C.bmw(d),m,m,m,m),D.aMF,m)
if(n.as)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Lembrete",m,m,m,m,m,B.ax,m,m,m)
v=n.aMV(n.e,new N.cm(),L.Ak,"T\xedtulo")
u=n.aMW(n.f,M.hH,"Lembrete",8)
t=n.aMU()
s=n.aMX()
r=l.cy
q=A.T(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)
q=A.ae(A.A(m,A.GX(B.bo,new C.bmx(d),A.qB(m,m,m,m,m,m,m,m,m,r,m,m,m,m,new A.am(A.t(12),B.o),new A.aS(q,1,B.p,-1),m,m,m,m)),B.j,m,m,m,m,50,A5.cU,m,m,m,m),1)
r=n.at?m:n.gaMZ()
p=A.c4(m,m,B.l,m,m,m,0,m,m,B.h,m,m,m,m,new A.am(A.t(12),B.o),m,m,m,m,m)
o=x.p
o=A.cS(A.eb(m,A.Z(A.a([new A.a0(H.bz,w,m),v,u,B.a4,t,B.a4,s,B.bu,A.M(A.a([q,A.ae(A.A(m,A.dQ(n.at?A4.a16:U.xc,r,p),B.j,m,m,m,m,50,Q.il,m,m,m,m),1)],o),B.k,B.f,B.i,0,m)],o),B.z,B.f,B.i,0,B.n),n.d),m,B.K,B.E,m,m,B.ag)
w=o}return A.cj(j,l.fx,w,m,m,m)}}
C.a_E.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.wr.prototype={
a1(){var w=null,v=x.X,u=A.e5(A.a([],v),x.D),t=x.S
return new C.WM(u,A.b7(t),new A.ad(B.q,$.ag()),A.a([],v),A.a([],v),A.b7(t),w,w,w,w)}}
C.WM.prototype={
am(){var w=this
w.aH()
w.OR()
w.r.ae(0,w.gagY())
w.f=A.pk(B.jG,new C.bub(w))
w.lD(A.cR(["lembretes"],x.N),w.gaFF())},
l(){var w=this,v=w.f
if(v!=null)v.aR(0)
v=w.r
v.O(0,w.gagY())
v.B$=$.ag()
v.E$=0
w.aCt()},
aWF(){this.ZB()},
OR(){var w=0,v=A.n(x.H),u,t=this
var $async$OR=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(t.N7(),$async$OR)
case 3:if(t.c==null){w=1
break}t.t(new C.btG(t))
case 1:return A.l(u,v)}})
return A.m($async$OR,v)},
F7(){var w=0,v=A.n(x.H),u,t=this,s
var $async$F7=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}w=3
return A.c(t.qK(),$async$F7)
case 3:s=e
if(t.c==null){w=1
break}t.t(new C.btx(t,s))
case 1:return A.l(u,v)}})
return A.m($async$F7,v)},
ZB(){var w,v,u=this
if(u.c==null)return
w=B.c.a7(u.r.a.a.toLowerCase())
v=u.w
if(w.length===0)u.x=A.by(v,!0,x.P)
else{v=J.eg(v,new C.btP(w))
v=A.H(v,v.$ti.i("u.E"))
u.x=v}if(u.c!=null)u.t(new C.btQ())},
qK(){var w=0,v=A.n(x.D),u,t=this,s,r
var $async$qK=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.cbt(s.c,s.d),$async$qK)
case 3:r=e
J.ng(r,new C.btS(t))
t.w=r
t.ZB()
u=r
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$qK,v)},
N7(){var w=0,v=A.n(x.H),u=this,t
var $async$N7=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fv(),$async$N7)
case 2:t=e.a7X("lembretes_fixados")
if(t==null)t=A.a([],x.s)
u.e=new A.a3(t,A.csh(),A.a8(t).i("a3<1,z>")).de(0)
return A.l(null,v)}})
return A.m($async$N7,v)},
Hl(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Hl=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.fv(),$async$Hl)
case 2:t=e
s=u.e
r=A.x(s).i("fD<1,h>")
s=A.H(new A.fD(s,new C.btW(),r),r.i("u.E"))
w=3
return A.c(t.iZ("StringList","lembretes_fixados",s),$async$Hl)
case 3:return A.l(null,v)}})
return A.m($async$Hl,v)},
NY(d){return this.aNO(d)},
aNO(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NY=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=A.dq(new C.btN(t,d),null,x.z)
w=3
return A.c(A.an(r,!1).eh(s),$async$NY)
case 3:if(t.c==null){w=1
break}t.t(new C.btO(t))
case 1:return A.l(u,v)}})
return A.m($async$NY,v)},
xp(d){return this.aLG(d)},
aLG(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$xp=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.S(d)
m=n.h(d,"id")
l=n.h(d,"titulo")
k=J.awc(l==null?"Sem t\xedtulo":l,"'","\u2019")
j=J.f(n.h(d,"user_id"),t.a.d)
i=x.g.a(n.h(d,"visivel_para"))
if(i==null)i=[]
l=t.c
if(l==null){w=1
break}w=3
return A.c(A.dt(null,null,!0,null,new C.btJ(k),l,null,!0,x.y),$async$xp)
case 3:if(f!==!0){w=1
break}w=4
return A.c(C.cbj(m,t.a.c),$async$xp)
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
return A.c(A.dx(t.a.c,"lembretes",l+" deletou o lembrete '"+r+"' compartilhado com ele","importante",q,p,null,null,null,n),$async$xp)
case 11:w=9
break
case 10:n=J.S(i)
w=n.gc1(i)?12:13
break
case 12:n=n.f2(i,new C.btK(),x.S).x5(0,new C.btL(t))
o=A.H(n,n.$ti.i("u.E"))
w=o.length!==0?14:15
break
case 14:n=t.a.e
l=A.d(k)
r=t.a
q=r.e
p=r.d
w=16
return A.c(A.dx(r.c,"lembretes",n+" deletou o lembrete '"+l+"' compartilhado com voc\xea","importante",p,q,null,null,null,o),$async$xp)
case 16:case 15:case 13:case 9:t.agX("Lembrete exclu\xeddo com sucesso")
if(t.c==null){w=1
break}t.t(new C.btM(t))
w=6
break
case 7:t.a03("Erro ao excluir lembrete",!0)
case 6:case 1:return A.l(u,v)}})
return A.m($async$xp,v)},
a03(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.ap,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
agX(d){return this.a03(d,!1)},
aZH(d){var w,v
if(d==null||!B.c.cz(d,"#"))return B.bB
try{w=A.bI(A.cI("FF"+B.c.d9(d,1),null,16))
return w}catch(v){return B.bB}},
aQq(d){var w,v,u=J.S(d),t=x.g.a(u.h(d,"visivel_para"))
if(t==null)t=[]
w=J.f(u.h(d,"user_id"),this.a.d)
v=J.eg(t,new C.btR(this)).gu(0)
if(w){if(v===0)return"\ud83d\udd12 Privado"
u=v===1?"usu\xe1rio":"usu\xe1rios"
return"\ud83d\udc65 Compartilhado com "+v+" "+u}return"\ud83d\udce5 Compartilhado com voc\xea"},
aWE(){var w,v,u,t,s,r,q,p=null,o=this.c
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
return A.io(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,B.a7,p,R.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar lembretes...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(A7.d8,r,p,p),p,p,new C.btF(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.P,p,p,B.E,p)},
abd(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=a1.c
a3.toString
w=A.w(a3)
a3=J.S(a4)
v=a1.aZH(a3.h(a4,"cor"))
u=a3.h(a4,"titulo")
if(u==null)u="Sem t\xedtulo"
t=a3.h(a4,"lembrete")
if(t==null)t=""
s=J.f(a3.h(a4,"feito"),!0)
r=a1.e.p(0,a3.h(a4,"id"))
q=a1.aQq(a4)
p=a1.Q.p(0,a3.h(a4,"id"))
o=A.T(B.e.R(255*(w.ax.a===B.u?0.8:1)),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
n=A.t(16)
m=A.T(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
l=A.t(16)
k=B.e.R(25.5)
j=A.aO(A.T(k,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),B.p,1)
i=A.T(k,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
h=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
g=A.t(12)
f=x.p
g=A.a([A.A(a2,A.p(q,a2,a2,a2,a2,a2,P.ov,a2,a2,a2),B.j,a2,a2,new A.G(h,a2,a2,g,a2,a2,B.m),a2,a2,a2,B.eF,a2,a2,a2)],f)
if(r)B.d.U(g,A.a([B.Z,D.afr],f))
h=A.a([A.ae(A.M(g,B.k,B.f,B.i,0,a2),1)],f)
if(s)h.push(A.A(a2,D.aCn,B.j,a2,a2,new A.G(B.F,a2,a2,A.t(12),a2,a2,B.m),a2,a2,a2,B.eF,a2,a2,a2))
i=A.A(a2,A.M(h,B.k,B.f,B.i,0,a2),B.j,a2,a2,new A.G(i,a2,a2,B.e2,a2,a2,B.m),a2,a2,a2,D.abl,a2,a2,a2)
h=A.R(a2,a2,B.h,a2,a2,a2,a2,a2,a2,a2,a2,a5?16:18,a2,a2,B.R,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2)
h=A.a([A.p(u,a2,a5?2:3,B.av,a2,a2,h,a2,a2,a2)],f)
g=J.S(t)
if(g.gc1(t)){e=A.a([B.a4,A.lO(new C.btz(t,a5,r,p))],f)
if(!a5&&J.c7X(g.gu(t),150)){g=p?"Ver menos":"Ver mais"
d=B.e.R(229.5)
g=A.p(g,a2,a2,a2,a2,a2,A.R(a2,a2,A.T(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.ab,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
a0=p?B.dq:B.dp
e.push(A.hM(a2,new A.a0(Z.pH,A.M(A.a([g,A.B(a0,A.T(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,18)],f),B.k,B.f,B.T,0,a2),a2),B.K,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.btA(a1,p,a4),a2,a2,a2,a2,a2,a2))}B.d.U(h,e)}h=A.Z(h,B.z,B.f,B.T,0,B.n)
k=A.T(k,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
g=r?D.Ht:D.aek
e=r?"Fixado":"Fixar"
e=a1.OQ(B.aG,a5,g,e,new C.btB(a1,a4))
g=s?B.fx:A6.A6
d=s?"Feito":"Marcar"
a0=s?B.F:B.aG
d=A.a([e,a1.OQ(a0,a5,g,d,new C.btC(a1,a4)),a1.OQ(B.aG,a5,A8.f1,"Editar",new C.btD(a1,a4))],f)
if(A.d(a3.h(a4,"user_id"))===""+a1.a.d)d.push(a1.OQ(B.aG,a5,A3.jP,"Excluir",new C.btE(a1,a4)))
return A.A(a2,A.cL(!1,B.P,!0,n,A.A(a2,A.Z(A.a([i,new A.a0(B.E,h,a2),A.A(a2,A.M(d,B.k,B.j5,B.i,0,a2),B.j,a2,a2,new A.G(k,a2,a2,W.oT,a2,a2,B.m),a2,a2,a2,B.aJ,a2,a2,a2)],f),B.z,B.f,B.T,0,B.n),B.j,a2,a2,new A.G(a2,a2,j,l,a2,a2,B.m),a2,a2,a2,a2,a2,a2,a2),B.j,o,2,a2,m,a2,a2,a2,B.aQ),B.j,a2,a2,a2,a2,a2,B.W,a2,a2,a2,a2)},
OQ(d,e,f,g,h){var w=null,v=A.t(8),u=e?4:8,t=A.a([A.B(f,d,w,e?18:20)],x.p),s=!e
if(s)t.push(B.cY)
if(s)t.push(A.p(g,w,w,w,w,w,A.R(w,w,d,w,w,w,w,w,w,w,w,10,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.cL(!1,B.P,!0,w,A.cO(!1,v,!0,new A.a0(new A.aC(u,6,u,6),A.Z(t,B.k,B.f,B.T,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),B.j,B.L,0,w,w,w,w,w,B.aQ)},
Qu(d){return this.b4h(d)},
b4h(d){var w=0,v=A.n(x.H),u,t=this
var $async$Qu=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.btX(t,d))
w=3
return A.c(t.Hl(),$async$Qu)
case 3:if(t.c==null){w=1
break}t.t(new C.btY(t))
case 1:return A.l(u,v)}})
return A.m($async$Qu,v)},
GT(d){return this.aXb(d)},
aXb(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$GT=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.S(d)
m=!J.f(n.h(d,"feito"),!0)
l=t.a.c
w=3
return A.c(C.cbn(m,n.h(d,"id"),l),$async$GT)
case 3:k=f
if(t.c==null){w=1
break}w=k?4:6
break
case 4:l=n.h(d,"titulo")
s=J.awc(l==null?"Sem t\xedtulo":l,"'","\u2019")
r=x.g.a(n.h(d,"visivel_para"))
if(r==null)r=[]
n=J.cP(r,new C.btT(),x.S).x5(0,new C.btU(t))
q=A.H(n,n.$ti.i("u.E"))
n=t.a
p=m?n.e+" marcou o lembrete '"+A.d(s)+"' como feito":n.e+" desmarcou o lembrete '"+A.d(s)+"' como feito"
w=q.length!==0?7:8
break
case 7:n=t.a
l=n.e
o=n.d
w=9
return A.c(A.dx(n.c,"lembretes",p,"atencao",o,l,null,null,null,q),$async$GT)
case 9:case 8:t.agX(m?"Lembrete marcado como feito":"Lembrete desmarcado")
if(t.c==null){w=1
break}t.t(new C.btV(t))
w=5
break
case 6:t.a03("Erro ao marcar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$GT,v)},
I(d){var w,v,u=this,t=null,s=A.w(d),r=s.ax.a===B.u,q=r?B.aE:B.h,p=A.p("Lembretes",t,t,t,t,t,A.R(t,t,r?B.h:B.l,t,t,t,t,t,t,t,t,t,t,t,B.R,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
r=r?B.h:B.l
w=A.bj(t,t,t,A.B(u.y?B.cG:B.be,t,t,t),t,t,new C.bu7(u),t,t,t,t)
v=x.p
p=A.cB(A.a([w,A.bj(t,t,t,A.B(u.z?D.adU:A1.A0,t,t,t),t,t,new C.bu8(u),t,t,t,t)],v),q,t,t,0,t,new A.ez(t,t,t,t,t,r,t,t,t),t,p,t)
v=A.a([],v)
if(u.y)v.push(u.aWE())
v.push(A.ae(A.kX(new C.bu9(u,s),u.d,x.D),1))
return A.cj(p,s.fx,A.Z(v,B.k,B.f,B.i,0,B.n),t,t,X.oD(B.l,Y.e6,D.aML,new C.bua(u,d)))}}
C.a_W.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a_X.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCs()}}
C.Ff.prototype={
a1(){return new C.Va(this.$ti.i("Va<1>"))}}
C.Va.prototype={
gaiA(){var w=this.a.as
return w},
gaiB(){var w=this.a.ay
return w},
gb_Y(){var w=this.a.ax
return w},
l(){var w=this.d
if(w!=null)w.l()
this.ao()},
I(d){var w,v=this,u=v.a.c,t=v.gb_Y()
v.a.toString
w=v.gaiA()
v.a.toString
return C.bYm(!1,new C.bhE(v),v.gaiB(),w,t,new A.bo(new C.bhF(v),x.F),!1,u,v.$ti.c)}}
C.DF.prototype={
a1(){return new C.apC(new C.apE($.ag()))}}
C.apC.prototype={
l(){this.d.l()
this.ao()},
gad_(){return new A.bo(new C.byt(this),x.k)},
gaLu(){return new A.bo(new C.bys(this),x.k)},
gaLq(){return new A.bo(new C.byr(this),x.k)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c.gfS()
m.H(0,B.a0)
w=n.a.c.gfS()
w.K(0,B.a0)
v=n.a.c.gfS()
u=n.gad_().a.$1(m)
t=n.gad_().a.$1(w)
n.a.toString
s=A.aKX(u.bF(0.8))
r=new A.w4(s.a,s.b,0.835,0.69).Vf()
q=n.gaLu().a.$1(v)
p=n.gaLq().a.$1(v)
s=n.d
o=n.a.c.j3$
o===$&&A.b()
s.sdS(0,o)
o=n.a.c.lw$
o===$&&A.b()
s.sKi(o)
s.sq6(r)
s.sIK(n.a.c.nT$)
s.sqd(n.a.y)
s.sHP(u)
s.sJo(t)
s.sj7(q)
o=n.a.c
s.sq(0,o.gq(o))
n.a.toString
s.sb7T(!1)
s.su_(n.a.x)
s.sb7t(0,p)
s.sjT(A.q2(d).gjT())
return A.jM(null,null,null,s,B.a0Z)}}
C.apE.prototype={
sq(d,e){if(this.dx==e)return
this.dx=e
this.ap()},
sj7(d){if(d.n(0,this.dy))return
this.dy=d
this.ap()},
sb7T(d){return},
sjT(d){if(this.fx==d)return
this.fx=d
this.ap()},
sb7t(d,e){if(J.f(this.fy,e))return
this.fy=e
this.ap()},
adu(d,e,f){var w
$.ay()
w=A.aZ()
w.r=(this.fx===B.bS?A.T(38,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255):A.T(38,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)).gq(0)
d.jt(e,f,w)},
ads(d,e,f,g,h){var w=A.a([g,h],x.O),v=A.qM(e,f),u=$.ay(),t=A.aZ()
t.swW(new A.ia(B.kH,B.mK,B.cm,w,null,null).aoT(0,v))
u=A.co(u.r)
u.aL(new A.nj(v))
d.eO(u,t)},
adt(d,e){var w,v
$.ay()
w=A.aZ()
w.b=B.cj
v=this.fy
w.r=v.gq(v)
w.c=0.3
d.jt(e,7,w)},
bi(d,e){var w,v,u,t,s,r,q=this,p=new A.a1(0,0,0+e.a,0+e.b).gcP(),o=q.dx
if(o===!0){$.ay()
w=A.aZ()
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
q.ads(d,p,7,o,A.T(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.jt(p,7,w)
if(q.Q!=null)q.adu(d,p,7)
t=A.aZ()
o=q.dy
t.r=o.gq(o)
d.jt(p,2.975,t)
o=q.ax
o.toString
if(!o)q.adt(d,p)}else{$.ay()
s=A.aZ()
o=q.ax
o.toString
if(o){o=q.f
o.toString}else o=$.bT6()
o=o.gq(o)
s.r=o
if(q.fx===B.u){o=A.bI(o)
v=q.ax
v.toString
o=A.T(B.e.R(255*(v?0.14:0.08)),o.k()>>>16&255,o.k()>>>8&255,o.k()&255)
u=A.bI(s.r)
v=q.ax
v.toString
q.ads(d,p,7,o,A.T(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.jt(p,7,s)
if(q.Q!=null)q.adu(d,p,7)
q.adt(d,p)}o=q.as
o.toString
if(o){$.ay()
r=A.aZ()
r.b=B.cj
o=q.y
r.r=o.gq(o)
r.c=3
d.jt(p,8.5,r)}}}
C.byx.prototype={
P(){return"_RadioType."+this.b}}
C.Hr.prototype={
a1(){return new C.Xy(this.$ti.i("Xy<1>"))}}
C.Xy.prototype={
gaex(){var w,v=null
this.a.toString
w=this.d
if(w==null){w=A.kU(!0,v,!0,!0,v,v,!1)
this.d=w}return w},
gaiy(){var w=this.a.db
return w},
gadU(){var w=this.a.cx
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
s=q.gaex()
q.a.toString
return new C.Ff(v,u,null,t,!1,!1,w,null,s,!1,q.gadU(),q.gaiy(),null,q.$ti.i("Ff<1>"))}break}r=C.bPD(d)
w=q.a.c
v=q.gaex()
q.a.toString
u=q.gadU()
return C.bYm(!1,new C.byv(q),q.gaiy(),v,u,new A.bo(new C.byw(q,r),x.F),!1,w,q.$ti.c)}}
C.DG.prototype={
a1(){return new C.apD(new C.apF($.ag()))}}
C.apD.prototype={
l(){this.d.l()
this.ao()},
gaiz(){return new A.bo(new C.byu(this),x.n)},
Pv(d,e){if(x.m.b(d))return A.cy(d,e,x.A)
if(!e.p(0,B.a0))return d
return null},
I(a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=C.bPD(a8)
A.w(a8)
w=new C.byo(a8,a6,a6,a6,a6,a6,a6,a6,a6,a6)
v=a5.a.c.gfS()
v.H(0,B.a0)
u=a5.a.c.gfS()
u.K(0,B.a0)
a5.a.toString
t=a5.gaiz().a.$1(v)
if(t==null){s=a7.b
t=s==null?a6:s.a6(v)}s=t==null
if(s){r=w.gj7().a.$1(v)
r.toString
q=r}else q=t
a5.a.toString
p=a5.gaiz().a.$1(u)
if(p==null){r=a7.b
p=r==null?a6:r.a6(u)}r=p==null
if(r){o=w.gj7().a.$1(u)
o.toString
n=o}else n=p
a5.a.toString
o=a7.r
m=o==null?a6:o.a6(v)
l=m
if(l==null){m=w.gcJ(0).a
m.toString
l=m}a5.a.toString
o=o==null?a6:o.a6(u)
k=o
if(k==null){o=w.gcJ(0).a
o.toString
k=o}j=a5.a.c.gfS()
j.H(0,B.a3)
a5.a.toString
o=a7.c
m=o==null?a6:o.a6(j)
i=m
if(i==null){m=w.gdM().a.$1(j)
m.toString
i=m}h=a5.a.c.gfS()
h.H(0,B.a5)
a5.a.toString
m=o==null?a6:o.a6(h)
g=m
if(g==null){m=w.gdM().a.$1(h)
m.toString
g=m}v.H(0,B.ad)
a5.a.toString
m=o==null?a6:o.a6(v)
if(m==null){s=s?a6:t.fP(31)
f=s}else f=m
if(f==null){s=w.gdM().a.$1(v)
s.toString
f=s}u.H(0,B.ad)
a5.a.toString
s=o==null?a6:o.a6(u)
if(s==null){s=r?a6:p.fP(31)
e=s}else e=s
if(e==null){s=w.gdM().a.$1(u)
s.toString
e=s}s=a5.a.c
if(s.nT$!=null){g=s.gfS().p(0,B.a0)?f:e
i=a5.a.c.gfS().p(0,B.a0)?f:e}d=a5.a.z
a0=w.gfH()
switch(d.a){case 0:s=B.CW
break
case 1:s=B.CV
break
default:s=a6}a1=s.ah(0,new A.y(a0.a,a0.b).aM(0,4))
s=a5.Pv(a5.a.as,v)
a2=s==null?a5.Pv(a7.w,v):s
if(a2==null)a2=new A.aS(q,2,B.p,0)
s=a5.Pv(a5.a.as,u)
a3=s==null?a5.Pv(a7.w,u):s
if(a3==null)a3=new A.aS(n,2,B.p,0)
a5.a.toString
s=a7.x
s=s==null?a6:s.a6(v)
a4=s
if(a4==null)a4=4.5
s=a5.d
r=a5.a.c.j3$
r===$&&A.b()
s.sdS(0,r)
r=a5.a.c.lw$
r===$&&A.b()
s.sKi(r)
r=a5.a.c.mT$
r===$&&A.b()
s.sa6r(r)
r=a5.a.c.mS$
r===$&&A.b()
s.sa6s(r)
s.sa59(e)
s.sa6q(f)
s.stY(g)
s.sq6(i)
a5.a.toString
r=a7.d
s.sl4(r==null?20:r)
s.sIK(a5.a.c.nT$)
s.sqd(a5.a.c.gfS().p(0,B.a3))
s.sTv(a5.a.c.gfS().p(0,B.a5))
s.sHP(q)
s.sJo(n)
s.sb6q(l)
s.sbdX(k)
s.sa2n(a2)
s.sa5a(a3)
s.sbee(a4)
return A.jM(a6,a6,a6,s,a1)}}
C.apF.prototype={
sbdX(d){if(J.f(this.dx,d))return
this.dx=d
this.ap()},
sb6q(d){if(J.f(this.dy,d))return
this.dy=d
this.ap()},
sa5a(d){if(J.f(this.fr,d))return
this.fr=d
this.ap()},
sa2n(d){if(J.f(this.fx,d))return
this.fx=d
this.ap()},
sbee(d){if(this.fy===d)return
this.fy=d
this.ap()},
bi(d,e){var w,v,u,t,s,r,q,p=this
p.a6a(d,e.le(B.v))
w=new A.a1(0,0,0+e.a,0+e.b).gcP()
v=w.a
u=w.b
t=new A.a1(v,u,v+16,u+16).qn(0,-8,-8)
$.ay()
s=A.aZ()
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
if(v.gbQ(0)!==B.aD){r=A.aZ()
r.b=B.dx
u=p.f
u.toString
q=p.e
q.toString
r.r=A.af(u,q,v.gq(0)).gq(0)
v=p.fy
v.toString
d.jt(w,v*p.a.gq(0),r)}}}
C.byo.prototype={
ga0M(){var w,v=this,u=v.z
if(u===$){w=A.w(v.y)
v.z!==$&&A.b9()
v.z=w
u=w}return u},
gl8(){var w,v=this,u=v.Q
if(u===$){w=v.ga0M()
v.Q!==$&&A.b9()
u=v.Q=w.ax}return u},
gj7(){return new A.bo(new C.byp(this),x.k)},
gdM(){return new A.bo(new C.byq(this),x.k)},
gn1(){return this.ga0M().f},
gfH(){return this.ga0M().Q},
gcJ(d){return new A.bK(B.L,x.U)}}
C.byy.prototype={
P(){return"_RadioType."+this.b}}
C.Hs.prototype={
a1(){return new C.Ka(null,this.$ti.i("Ka<1>"))}}
C.Ka.prototype={
gb_Z(){var w=this.e
return w===$?this.e=new C.apG(this):w},
gSq(){var w=this.w3$
w=w==null?null:w.ga83()
return w==null?this.a.d:w},
ga0N(){this.a.toString
return!0},
aSP(){var w=this,v=w.a.c,u=w.gSq()
if(v===u)return
w.J8(v===w.gSq()?null:v)},
J8(d){var w=this.w3$
if(w!=null)w.gn3().$1(d)
this.a.e.$1(d)},
cR(){var w,v=this
v.ej()
w=v.c
w.toString
v.sKn(C.chP(w,v.$ti.c))},
l(){this.sKn(null)
var w=this.d
if(w!=null)w.l()
this.ao()},
I(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a
n.toString
switch(0){case 0:w=p.gb_Z()
v=w.a.gSq()
u=p.a.w
t=new A.Aj(!0,new C.Hr(n.c,v,o,!1,u,o,B.fa,o,o,o,!1,!1,w,D.aVy,p.ga0N(),o,o,o,o,p.$ti.i("Hr<1>")),o)
break}A.Pd(d)
n=p.a
A:{n=new A.aW(t,n.ay)
break A}A.w(d)
C.bPD(d)
w=p.a
s=w.w
v=w.at
w=w.ax
u=p.ga0N()
r=p.ga0N()?p.gaSO():o
q=p.d
if(q==null){q=A.kU(!0,o,!0,!0,o,o,!1)
p.d=q}return new A.tF(A.l2(!1,o,o,o,u,q,o,o,!1,o,n.a,o,o,o,o,r,!1,s,o,o,o,w,o,v,o,n.b,o),o)}}
C.apG.prototype={
ga83(){return this.a.gSq()},
gn3(){return this.a.gyE()},
bit(d){},
bkd(d){}}
C.a0e.prototype={}
C.add.prototype={}
C.QO.prototype={
sKn(d){var w=this,v=w.w3$
if(v!=d)if(v!=null)v.bkd(w)
w.w3$=d
if(d!=null)d.bit(w)}}
C.C8.prototype={
a1(){var w=null
return new C.Kb(w,$,$,$,$,$,$,$,$,B.cM,$,w,!1,!1,w,w,this.$ti.i("Kb<1>"))},
C0(d,e){return this.w.$2(d,e)}}
C.Kb.prototype={
am(){this.sKn(this.a.y)
this.aCO()},
b02(d){var w,v
if(d===!1)return
w=this.w3$
if(d===!0){w.toString
v=this.a.c
w.gn3().$1(v)}else w.gn3().$1(null)},
bn(d){var w=this
w.bX(d)
w.sKn(w.a.y)
w.HV()},
l(){this.aCN()
this.sKn(null)},
gn3(){return this.w3$!=null?this.gb01():null},
gKL(){this.a.toString
return!1},
gq(d){var w=this.a.c,v=this.w3$
return w===(v==null?null:v.ga83())},
go_(){return this.a.x},
I(d){var w,v,u,t,s=this,r=null,q=r,p=r
switch(A.bC().a){case 0:case 1:case 3:case 5:break
case 2:case 4:q=s.gq(0)
w=s.gq(0)
if(!w){w=A.cJ(d,B.xp,x.a)
w.toString
p=w.gcB()}break}w=s.gq(0)
v=s.a
u=v.f
t=v.d
return A.bX(r,r,w,s.b7z(!1,v.C0(d,s),u,t),!1,r,r,r,!1,r,!1,r,r,r,p,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,B.a2,r)}}
C.KJ.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.KK.prototype={
am(){var w,v=this,u=null
v.aH()
w=A.cv(u,B.P,u,1,!v.gq(0)?0:1,v)
v.kM$=w
v.j3$=A.cN(B.e4,w,B.eW)
w=A.cv(u,v.yw$,u,1,u,v)
v.lv$=w
v.lw$=A.cN(B.b5,w,u)
w=A.cv(u,B.hB,u,1,v.mV$||v.mU$?1:0,v)
v.oU$=w
v.mS$=A.cN(B.b5,w,u)
w=A.cv(u,B.hB,u,1,v.mV$||v.mU$?1:0,v)
v.oV$=w
v.mT$=A.cN(B.b5,w,u)},
l(){var w=this,v=w.kM$
v===$&&A.b()
v.l()
v=w.j3$
v===$&&A.b()
v.l()
v=w.lv$
v===$&&A.b()
v.l()
v=w.lw$
v===$&&A.b()
v.l()
v=w.oU$
v===$&&A.b()
v.l()
v=w.mS$
v===$&&A.b()
v.l()
v=w.oV$
v===$&&A.b()
v.l()
v=w.mT$
v===$&&A.b()
v.l()
w.aCM()}}
C.a0i.prototype={}
var z=a.updateTypes(["ah<~>()","kl(X<h,@>)","~()","A9(Q)","zf(Q)","DF(Q,k4<Y>)","DG(Q,k4<Y>)","~(I?)","~(N?)"])
C.aDa.prototype={
$0(){return C.aCE(this.a,this.b)},
$S:17}
C.aD9.prototype={
$0(){return C.aCD(this.b,this.a,this.c)},
$S:302}
C.aCU.prototype={
$0(){return C.aCu(this.b,this.a)},
$S:47}
C.aDs.prototype={
$0(){return C.aCN(this.c,this.b,this.a)},
$S:47}
C.aD3.prototype={
$0(){return C.aCz(this.c,this.b,this.a)},
$S:47}
C.aCZ.prototype={
$0(){return C.aCx(this.b,this.a)},
$S:47}
C.baM.prototype={
$1(d){var w=J.S(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.baN.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iP(v,w==null?"":w)},
$S:20}
C.baO.prototype={
$1(d){return this.a.W_(J.e(d,"filial_id"))},
$S:66}
C.baP.prototype={
$0(){var w=this.a
w.r=this.b
w.as=!1},
$S:0}
C.baQ.prototype={
$0(){return this.a.as=!1},
$S:0}
C.baV.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.baW.prototype={
$0(){return A.C(["filial","N/A"],x.N,x.z)},
$S:18}
C.baR.prototype={
$1(d){return d},
$S:136}
C.baS.prototype={
$1(d){return this.a.x.p(0,J.e(d,"id"))},
$S:2}
C.baT.prototype={
$1(d){return A.c2(J.e(d,"name"))},
$S:66}
C.baD.prototype={
$1(d){if(d==null||B.c.a7(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.baC.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aM
r=A.aO(r,B.p,s?3:1)
w=s?A.a([new A.aQ(2,B.Y,d.bF(0.3),B.v,8)],x.V):u
v=s?D.I5:u
return A.hM(u,A.A(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bi),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.baB(t,d),u,u,u,u,u,u)},
$S:301}
C.baB.prototype={
$0(){var w=this.a
return w.t(new C.baA(w,this.b))},
$S:0}
C.baA.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.baJ.prototype={
$1(d){var w=this.a
w.t(new C.baI(w,d))},
$S:37}
C.baI.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a8(0)},
$S:0}
C.baK.prototype={
$1(d){var w=this.a
w.t(new C.baH(w,d))},
$S:37}
C.baH.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.baL.prototype={
$1(d){var w=null,v=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.t(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.R(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cb,w,w,w)
v=J.cP(d.b,new C.baG(this.a,this.b),x.M)
v=A.H(v,v.$ti.i("ar.E"))
return new A.a0(B.aI,A.Z(A.a([u,B.a4,A.ja(B.cC,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:267}
C.baG.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.S(d),p=A.bs(q.h(d,"id"))
q=q.h(d,"name")
w=J.L(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.R(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.I:B.O
return G.kT(r,B.L,B.h,u,t,r,new C.baF(q,p),v,B.l,r,r,new A.aS(s,1,B.p,-1))},
$S:z+1}
C.baF.prototype={
$1(d){var w=this.a
w.t(new C.baE(w,d,this.b))},
$S:12}
C.baE.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.baU.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bmy.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bmz.prototype={
$0(){return A.C(["filial","N/A"],x.N,x.z)},
$S:18}
C.bm6.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bmj.prototype={
$1(d){var w=J.S(d)
return B.d.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bmk.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iP(v,w==null?"":w)},
$S:20}
C.bml.prototype={
$1(d){return this.a.W_(J.e(d,"filial_id"))},
$S:66}
C.bmm.prototype={
$0(){return this.a.at=!0},
$S:0}
C.bmn.prototype={
$0(){return this.a.at=!1},
$S:0}
C.bmo.prototype={
$1(d){return x.f.b(d)?A.bs(J.e(d,"id")):A.bs(d)},
$S:89}
C.bmp.prototype={
$1(d){return A.bs(d)},
$S:89}
C.bmq.prototype={
$1(d){return d},
$S:136}
C.bmr.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bms.prototype={
$1(d){return A.c2(J.e(d,"name"))},
$S:66}
C.bmt.prototype={
$1(d){return d},
$S:136}
C.bmu.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.bmv.prototype={
$1(d){return A.c2(J.e(d,"name"))},
$S:66}
C.bma.prototype={
$1(d){if(d==null||B.c.a7(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bm9.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aM
r=A.aO(r,B.p,s?3:1)
w=s?A.a([new A.aQ(2,B.Y,d.bF(0.3),B.v,8)],x.V):u
v=s?D.I5:u
return A.hM(u,A.A(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bi),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.bm8(t,d),u,u,u,u,u,u)},
$S:301}
C.bm8.prototype={
$0(){var w=this.a
return w.t(new C.bm7(w,this.b))},
$S:0}
C.bm7.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.bmg.prototype={
$1(d){var w=this.a
w.t(new C.bmf(w,d))},
$S:37}
C.bmf.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a8(0)},
$S:0}
C.bmh.prototype={
$1(d){var w=this.a
w.t(new C.bme(w,d))},
$S:37}
C.bme.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.bmi.prototype={
$1(d){var w=null,v=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.t(12)
u=A.A(w,A.p("Filial "+d.a,w,w,w,w,w,A.R(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cb,w,w,w)
v=J.cP(d.b,new C.bmd(this.a,this.b),x.M)
v=A.H(v,v.$ti.i("ar.E"))
return new A.a0(B.aI,A.Z(A.a([u,B.a4,A.ja(B.cC,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:267}
C.bmd.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.S(d),p=B.e.G(A.iJ(q.h(d,"id")))
q=q.h(d,"name")
w=J.L(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.R(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.I:B.O
return G.kT(r,B.L,B.h,u,t,r,new C.bmc(q,p),v,B.l,r,r,new A.aS(s,1,B.p,-1))},
$S:z+1}
C.bmc.prototype={
$1(d){var w=this.a
w.t(new C.bmb(w,d,this.b))},
$S:12}
C.bmb.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.bmw.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bmx.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bub.prototype={
$1(d){this.a.F7()},
$S:57}
C.btG.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.btx.prototype={
$0(){var w=this.a
w.w=this.b
w.ZB()},
$S:0}
C.btP.prototype={
$1(d){var w,v=J.S(d),u=v.h(d,"titulo")
u=J.L(u==null?"":u)
v=v.h(d,"lembrete")
v=J.L(v==null?"":v)
w=this.a
return B.c.p(u.toLowerCase(),w)||B.c.p(v.toLowerCase(),w)},
$S:2}
C.btQ.prototype={
$0(){},
$S:0}
C.btS.prototype={
$2(d,e){var w,v,u=this.a,t=J.S(d),s=u.e.p(0,t.h(d,"id")),r=J.S(e),q=u.e.p(0,r.h(e,"id"))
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
C.btW.prototype={
$1(d){return B.b.j(d)},
$S:79}
C.btN.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d
w=w.e
return new C.A9(v,u,J.e(this.b,"id"),w,null)},
$S:z+3}
C.btO.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.btJ.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Aa.d9,B.t,w,w),B.Z,O.dy],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o lembrete "'+A.d(this.a)+'"?',w,w,w,w,w,w,w,w,w)
return A.dD(A.a([A.cE(B.bo,new C.btH(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(O.cL,new C.btI(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.btH.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.btI.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.btK.prototype={
$1(d){return A.bs(J.e(d,"id"))},
$S:89}
C.btL.prototype={
$1(d){return d!==this.a.a.d},
$S:55}
C.btM.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.btR.prototype={
$1(d){return!J.f(J.e(d,"id"),this.a.a.d)},
$S:26}
C.btF.prototype={
$0(){this.a.r.be(0,B.a_)},
$S:0}
C.btz.prototype={
$2(d,e){var w,v=this,u=null,t=v.b,s=A.R(u,u,B.aG,u,u,u,u,u,u,u,u,t?13:14,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u)
if(t)t=v.c?2:3
else t=v.d?u:5
w=v.d?B.a1D:B.av
return A.p(v.a,u,t,w,u,u,s,u,u,u)},
$S:884}
C.btA.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bty(w,this.b,this.c))},
$S:0}
C.bty.prototype={
$0(){var w=this.c,v=J.S(w),u=this.a.Q
if(this.b)u.K(0,v.h(w,"id"))
else u.H(0,v.h(w,"id"))},
$S:0}
C.btB.prototype={
$0(){return this.a.Qu(J.e(this.b,"id"))},
$S:0}
C.btC.prototype={
$0(){return this.a.GT(this.b)},
$S:0}
C.btD.prototype={
$0(){return this.a.NY(this.b)},
$S:0}
C.btE.prototype={
$0(){return this.a.xp(this.b)},
$S:0}
C.btX.prototype={
$0(){var w=this.a,v=this.b,u=w.e.p(0,v)
w=w.e
if(u)w.K(0,v)
else w.H(0,v)},
$S:0}
C.btY.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.btT.prototype={
$1(d){return A.bs(J.e(d,"id"))},
$S:89}
C.btU.prototype={
$1(d){return d!==this.a.a.d},
$S:55}
C.btV.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bu7.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bu6(w))},
$S:0}
C.bu6.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.r.be(0,B.a_)},
$S:0}
C.bu8.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bu5(w))},
$S:0}
C.bu5.prototype={
$0(){var w=this.a
w.z=!w.z},
$S:0}
C.bu9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.a===B.eV&&J.fm(this.a.w))return B.bd
if(e.c!=null){w=this.b
v=w.cy
return A.bx(A.Z(A.a([A.B(B.aw,A.T(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255),o,60),B.S,A.p("Erro ao carregar lembretes",o,o,o,o,o,w.ok.w,o,o,o)],x.p),B.k,B.aB,B.i,0,B.n),o,o)}w=this.a
if(w.x.length===0){v=w.c
v.toString
u=A.w(v)
w=w.r.a.a.length===0
t=!w
v=t?S.f0:D.aed
s=u.cy
v=A.B(v,A.T(B.e.R(76.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255),o,80)
r=t?"Nenhum lembrete encontrado":"Nenhum lembrete criado"
q=u.ok
p=q.r
v=A.a([v,B.S,A.p(r,o,o,o,o,o,p==null?o:p.aN(s),o,o,o),B.a4],x.p)
if(w){w=q.z
v.push(A.p("Comece criando seu primeiro lembrete",o,o,o,o,o,w==null?o:w.aN(A.T(B.e.R(178.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)),o,o,o))}return A.bx(A.Z(v,B.k,B.aB,B.i,0,B.n),o,o)}return A.lO(new C.bu4(w))},
$S:116}
C.bu4.prototype={
$2(d,e){var w,v,u,t=e.b,s=this.a
if(s.z){if(t>=1400)w=4
else if(t>=1000)w=3
else w=t>=600?2:1
v=s.x
u=A.a8(v).i("a3<1,cW>")
s=A.H(new A.a3(v,new C.bu0(s,(t-(w+1)*16)/w),u),u.i("ar.E"))
return A.cS(A.ja(B.cC,s,16,16),null,B.K,B.E,null,null,B.ag)}else return A2.jW(new C.bu1(s),s.x.length,B.E,!1)},
$S:885}
C.bu0.prototype={
$1(d){var w=null,v=this.a
return A.d5(A.hM(w,v.abd(d,!0),B.K,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.bu_(v),w,w,w,w,w,w),w,this.b)},
$S:886}
C.bu_.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.btZ(w))},
$S:0}
C.btZ.prototype={
$0(){this.a.z=!1},
$S:0}
C.bu1.prototype={
$2(d,e){var w=this.a
return w.abd(w.x[e],!1)},
$S:58}
C.bua.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
r=A.dq(new C.bu2(s),null,x.z)
w=3
return A.c(A.an(t.b,!1).eh(r),$async$$0)
case 3:if(s.c==null){w=1
break}s.t(new C.bu3(s))
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
C.bu2.prototype={
$1(d){var w=this.a.a
return new C.zf(w.c,w.d,w.e,null)},
$S:z+4}
C.bu3.prototype={
$0(){var w=this.a
w.d=w.qK()},
$S:0}
C.bhF.prototype={
$1(d){var w=A.cy(this.a.a.f,d,x.Q)
if(w==null){w=d.p(0,B.U)
w=!w?B.mn:B.eQ}return w},
$S:67}
C.bhE.prototype={
$2(d,e){var w=this.a,v=w.a
return new C.DF(e,v.x,null,null,v.Q,!1,w.gaiB(),w.gaiA().gdz(),null)},
$S:z+5}
C.byt.prototype={
$1(d){var w
if(d.p(0,B.U)){w=$.bT6()
this.a.c.toString
return w}if(d.p(0,B.a0)){w=this.a.a.d
return w}this.a.a.toString
return B.h},
$S:6}
C.bys.prototype={
$1(d){var w,v
if(d.p(0,B.U)&&d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.FX.eo(w)
return w}if(d.p(0,B.a0)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.G_.eo(w)
return w}return B.h},
$S:6}
C.byr.prototype={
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
C.byw.prototype={
$1(d){var w=A.cy(this.a.a.f,d,x.Q)
if(w==null)w=null
return w==null?A.cy(B.fm,d,x.Y):w},
$S:67}
C.byv.prototype={
$2(d,e){var w=this.a.a
return new C.DG(e,w.w,w.x,w.as,null,w.at,w.ax,null,w.y,w.dx,w.dy,w.fr,null)},
$S:z+6}
C.byu.prototype={
$1(d){if(d.p(0,B.U))return null
if(d.p(0,B.a0))return this.a.a.d
return null},
$S:27}
C.byp.prototype={
$1(d){var w,v,u=this
if(d.p(0,B.a0)){if(d.p(0,B.U)){w=u.a.gl8().k3
return A.T(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl8().b
if(d.p(0,B.a5))return u.a.gl8().b
if(d.p(0,B.a3))return u.a.gl8().b
return u.a.gl8().b}if(d.p(0,B.U)){w=u.a.gl8().k3
return A.T(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl8().k3
if(d.p(0,B.a5))return u.a.gl8().k3
if(d.p(0,B.a3))return u.a.gl8().k3
w=u.a.gl8()
v=w.rx
return v==null?w.k3:v},
$S:6}
C.byq.prototype={
$1(d){var w,v=this
if(d.p(0,B.a0)){if(d.p(0,B.ad)){w=v.a.gl8().k3
return A.T(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a5))return v.a.gl8().b.bF(0.08)
if(d.p(0,B.a3))return v.a.gl8().b.bF(0.1)
return B.L}if(d.p(0,B.ad))return v.a.gl8().b.bF(0.1)
if(d.p(0,B.a5)){w=v.a.gl8().k3
return A.T(20,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a3)){w=v.a.gl8().k3
return A.T(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}return B.L},
$S:6}
C.bLY.prototype={
$1(d){var w=this
return d.vo("PATCH",w.a,w.b,w.c,w.d)},
$S:111};(function aliases(){var w=C.a_4.prototype
w.aBz=w.l
w=C.a_E.prototype
w.aC8=w.l
w=C.a_W.prototype
w.aCs=w.l
w=C.a_X.prototype
w.aCt=w.l
w=C.KJ.prototype
w.aCM=w.l
w=C.KK.prototype
w.aCO=w.am
w.aCN=w.l})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
w(C.UB.prototype,"gaHU","xg",0)
w(C.VQ.prototype,"gaMZ","v4",0)
var u
w(u=C.WM.prototype,"gagY","aWF",2)
w(u,"gaFF","F7",0)
w(u=C.Ka.prototype,"gaSO","aSP",2)
v(u,"gyE","J8",7)
v(C.Kb.prototype,"gb01","b02",8)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.d2,[C.aDa,C.aD9,C.aCU,C.aDs,C.aD3,C.aCZ,C.baP,C.baQ,C.baW,C.baB,C.baA,C.baI,C.baH,C.baE,C.baU,C.bmz,C.bm6,C.bmm,C.bmn,C.bm8,C.bm7,C.bmf,C.bme,C.bmb,C.bmw,C.bmx,C.btG,C.btx,C.btQ,C.btO,C.btH,C.btI,C.btM,C.btF,C.btA,C.bty,C.btB,C.btC,C.btD,C.btE,C.btX,C.btY,C.btV,C.bu7,C.bu6,C.bu8,C.bu5,C.bu_,C.btZ,C.bua,C.bu3])
u(A.Y,[C.zf,C.A9,C.wr,C.Ff,C.DF,C.Hr,C.DG,C.Hs,C.C8])
u(A.a9,[C.a_4,C.a_E,C.a_W,C.Va,C.apC,C.Xy,C.apD,C.a0e,C.KJ])
t(C.UB,C.a_4)
u(A.db,[C.baM,C.baO,C.baV,C.baR,C.baS,C.baT,C.baD,C.baC,C.baJ,C.baK,C.baL,C.baG,C.baF,C.bmy,C.bmj,C.bml,C.bmo,C.bmp,C.bmq,C.bmr,C.bms,C.bmt,C.bmu,C.bmv,C.bma,C.bm9,C.bmg,C.bmh,C.bmi,C.bmd,C.bmc,C.bub,C.btP,C.btW,C.btN,C.btJ,C.btK,C.btL,C.btR,C.btT,C.btU,C.bu0,C.bu2,C.bhF,C.byt,C.bys,C.byr,C.byw,C.byu,C.byp,C.byq,C.bLY])
u(A.f5,[C.baN,C.bmk,C.btS,C.btz,C.bu9,C.bu4,C.bu1,C.bhE,C.byv])
t(C.VQ,C.a_E)
t(C.a_X,C.a_W)
t(C.WM,C.a_X)
u(A.xL,[C.apE,C.apF])
u(A.m5,[C.byx,C.byy])
t(C.byo,A.Ht)
t(C.Ka,C.a0e)
u(A.I,[C.add,C.QO])
t(C.apG,C.add)
t(C.KK,C.KJ)
t(C.a0i,C.KK)
t(C.Kb,C.a0i)
w(C.a_4,A.cl)
w(C.a_E,A.cl)
w(C.a_W,A.cl)
w(C.a_X,T.j_)
v(C.a0e,C.QO)
w(C.KJ,A.cl)
w(C.KK,A.k4)
v(C.a0i,C.QO)})()
A.dz(b.typeUniverse,JSON.parse('{"zf":{"Y":[],"o":[]},"UB":{"a9":["zf"]},"A9":{"Y":[],"o":[]},"VQ":{"a9":["A9"]},"wr":{"Y":[],"o":[]},"WM":{"a9":["wr"]},"Ff":{"Y":[],"o":[]},"DF":{"Y":[],"o":[]},"Va":{"a9":["Ff<1>"]},"apC":{"a9":["DF"]},"apE":{"bz":[],"aL":[]},"Hr":{"Y":[],"o":[]},"DG":{"Y":[],"o":[]},"Xy":{"a9":["Hr<1>"]},"apD":{"a9":["DG"]},"apF":{"bz":[],"aL":[]},"Hs":{"Y":[],"o":[]},"Ka":{"a9":["Hs<1>"]},"cmY":{"bT":[],"bF":[],"o":[]},"C8":{"Y":[],"o":[]},"Kb":{"k4":["C8<1>"],"a9":["C8<1>"]},"chQ":{"bT":[],"bF":[],"o":[]}}'))
A.bG2(b.typeUniverse,JSON.parse('{"apG":1,"a0e":1,"add":1,"QO":1,"KJ":1,"KK":1,"a0i":1}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/lembrete/"}
var x=(function rtii(){var w=A.W
return{M:w("kl"),V:w("v<aQ>"),O:w("v<O>"),X:w("v<X<h,@>>"),s:w("v<h>"),E:w("v<d6>"),p:w("v<o>"),t:w("v<z>"),w:w("aT<fj>"),D:w("K<X<h,@>>"),j:w("K<@>"),P:w("X<h,@>"),f:w("X<@,@>"),b:w("a3<O,AC>"),Y:w("es"),T:w("chQ"),I:w("xc"),N:w("h"),l:w("o"),U:w("bK<O>"),m:w("cY<@>"),a:w("b6"),q:w("f1"),k:w("bo<O>"),F:w("bo<es>"),n:w("bo<O?>"),y:w("N"),z:w("@"),S:w("z"),A:w("aS?"),g:w("K<@>?"),h:w("X<h,@>?"),Q:w("es?"),R:w("I?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9s=new A.e9(B.d5,null,null,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5,B.d5)
D.a9y=new A.e9(B.fR,null,null,B.fR,B.d5,B.fR,B.d5,B.fR,B.d5,B.fR,B.d5)
D.abl=new A.aC(16,12,12,8)
D.Ht=new A.ab(58612,"MaterialIcons",!1)
D.adU=new A.ab(59061,"MaterialIcons",!0)
D.aed=new A.ab(61999,"MaterialIcons",!0)
D.HR=new A.ab(62031,"MaterialIcons",!1)
D.aek=new A.ab(62167,"MaterialIcons",!1)
D.HW=new A.ab(62328,"MaterialIcons",!1)
D.I5=new A.bu(B.ir,20,B.h,null,null)
D.afr=new A.bu(D.Ht,16,B.aG,null,null)
D.a7v=new A.O(1,1,0.7568627450980392,0.027450980392156862,B.r)
D.a7t=new A.O(1,0,0.5882352941176471,0.5333333333333333,B.r)
D.a8F=new A.O(1,1,0.3411764705882353,0.13333333333333333,B.r)
D.J_=w([B.FL,D.a7v,D.a7t,A_.FH,D.a8F,B.FK],x.O)
D.aOF=new A.a7("SALVAR LEMBRETE",null,V.i_,null,null,null,null,null,null,null,null)
D.amj=w([A0.Al,B.Z,D.aOF],x.p)
D.afe=new A.bu(B.fx,14,B.h,null,null)
D.aOv=new A.a7("Feito",null,P.ov,null,null,null,null,null,null,null,null)
D.amJ=w([D.afe,B.aL,D.aOv],x.p)
D.aCn=new A.lU(B.bq,B.f,B.T,B.k,null,B.n,null,0,D.amJ,null)
D.a1J=new A.a7("S\xf3 para mim",null,null,null,null,null,null,null,null,null,null)
D.aMa=new A.a7("Novo Lembrete",null,B.b1,null,null,null,null,null,null,null,null)
D.aMF=new A.a7("Editar Lembrete",null,B.b1,null,null,null,null,null,null,null,null)
D.aML=new A.a7("Novo lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1R=new A.a7("Compartilhar",null,null,null,null,null,null,null,null,null,null)
D.a1T=new A.a7("Apenas voc\xea poder\xe1 ver este lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1U=new A.a7("Selecione os usu\xe1rios que podem ver",null,null,null,null,null,null,null,null,null,null)
D.aVy=new C.byx(0,"material")
D.aWF=new C.byy(0,"material")})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cCQ","bT6",()=>B.h.bF(0.5))})()};
(a=>{a["Z8E8uRkBwRaXIetbSLDj07gPDS8="]=a.current})($__dart_deferred_initializers__);