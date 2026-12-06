((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,G,S,T,H,U,V,W,X,Y,C={
aCv(d,e){return C.c8S(d,e)},
c8S(a1,a2){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$aCv=A.j(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=A.aK("https://api-omnilog.omnyatech.com.br/api/lembrete/s",0,null)
t=4
r=new A.ak(Date.now(),0,!1)
i=x.N
h=A.A(["Authorization","Bearer "+a1,"Content-Type","application/json"],i,i)
w=7
return A.c(A.fd(d,B.O.hb(A.A(["user_id",a2],i,x.S),null),h),$async$aCv)
case 7:q=a5
p=new A.ak(Date.now(),0,!1)
p.bF(r)
h=q
o=F.jD(A.be(A.bd(h.e)).ao(0,h.w))
i=q.b
if(i>=200&&i<300&&F.Ef(o))try{g=J.e(o,"data")
n=g==null?[]:g
i=A.by(n,!0,x.P)
u=i
w=1
break}catch(a3){m=A.K(a3)
i=A.au("Erro ao converter dados de lembretes: "+A.d(m))
throw A.h(i)}if(o!=null&&J.e(o,"message")!=null)e=J.e(o,"message")
else{i=q
e="Falha em /lembrete/s: "+q.b+" \u2013 "+A.be(A.bd(i.e)).ao(0,i.w)}l=e
i=A.au(l)
throw A.h(i)
t=2
w=6
break
case 4:t=3
a0=s.pop()
k=A.K(a0)
j=A.bo(a0)
throw a0
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCv,v)},
aCu(d,e,f){return C.c8R(d,e,f)},
c8R(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$aCu=A.j(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=""+d
i=A.aK(y.d+j+"?user_id="+f,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
l=x.N
w=7
return A.c(A.dD(i,A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCu)
case 7:q=a0
p=new A.ak(Date.now(),0,!1)
p.bF(r)
l=q.b
if(l>=200&&l<300){l=q
o=F.jD(A.be(A.bd(l.e)).ao(0,l.w))
if(J.ed(o,"success")&&J.f(J.e(o,"success"),!0)){j=x.h.a(J.e(o,"data"))
u=j
w=1
break}else if(J.ed(o,"id")){u=o
w=1
break}}if(q.b===404){u=null
w=1
break}j=A.au("Erro em GET /lembrete/"+j+": "+q.b+" \u2013 "+J.dQ(q))
throw A.h(j)
t=2
w=6
break
case 4:t=3
h=s.pop()
n=A.K(h)
m=A.bo(h)
throw h
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCu,v)},
aCl(d,e){return C.c8J(d,e)},
c8J(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCl=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.d,0,null)
k=null
t=4
r=new A.ak(Date.now(),0,!1)
n=x.N
n=A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.fd(l,B.O.hb(d,null),n),$async$aCl)
case 7:k=g
q=new A.ak(Date.now(),0,!1)
q.bF(r)
n=k.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.au("Erro ao criar: "+k.gnJ(0))
throw A.h(n)
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.K(j)
o=A.bo(j)
n=k
if(n!=null)A.be(A.bd(n.e)).ao(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCl,v)},
aCE(d,e,f){return C.c9_(d,e,f)},
c9_(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCE=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+e,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
l=x.N
l=A.A(["Authorization","Bearer "+f,"Content-Type","application/json"],l,l)
w=7
return A.c(A.og(j,B.O.hb(d,null),l),$async$aCE)
case 7:q=h
p=new A.ak(Date.now(),0,!1)
p.bF(r)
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
n=A.K(i)
m=A.bo(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCE,v)},
aCo(d,e){return C.c8M(d,e)},
c8M(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCo=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:j=A.aK(y.d+d,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
l=x.N
w=7
return A.c(A9.jc(j,A.A(["Authorization","Bearer "+e,"Content-Type","application/json"],l,l)),$async$aCo)
case 7:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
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
n=A.K(i)
m=A.bo(i)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCo,v)},
aCq(d,e,f){return C.c8O(d,e,f)},
c8O(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$aCq=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=A.aK(y.d+e+"/done",0,null)
j=null
t=4
r=new A.ak(Date.now(),0,!1)
n=x.N
m=A.A(["Authorization","Bearer "+f,"Content-Type","application/json"],n,n)
w=7
return A.c(C.csg(k,B.O.hb(A.A(["feito",d],n,x.y),null),m),$async$aCq)
case 7:j=h
q=new A.ak(Date.now(),0,!1)
q.bF(r)
n=j.b
if(n>=200&&n<300){u=!0
w=1
break}n=A.au("Erro ao atualizar: "+j.gnJ(0))
throw A.h(n)
t=2
w=6
break
case 4:t=3
i=s.pop()
p=A.K(i)
o=A.bo(i)
n=j
if(n!=null)A.be(A.bd(n.e)).ao(0,n.w)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCq,v)},
c9k(d,e){return A.ki("lembretes",new C.aCZ(d,e),null,null,!0)},
c9j(d,e,f){return C.zI("lembretes",d,new C.aCY(e,d,f))},
c94(d,e){return E.fN(d,null,"lembretes",new C.aCI(e,d),"criar")},
c9u(d,e,f){return E.fN(d,e,"lembretes",new C.aDf(f,e,d),"editar")},
c9e(d,e,f){return E.fN(A.A(["feito",d],x.N,x.z),e,"lembretes",new C.aCS(f,e,d),"editar")},
c9a(d,e){return E.fN(null,d,"lembretes",new C.aCN(e,d),"excluir")},
aCZ:function aCZ(d,e){this.a=d
this.b=e},
aCY:function aCY(d,e,f){this.a=d
this.b=e
this.c=f},
aCI:function aCI(d,e){this.a=d
this.b=e},
aDf:function aDf(d,e,f){this.a=d
this.b=e
this.c=f},
aCS:function aCS(d,e,f){this.a=d
this.b=e
this.c=f},
aCN:function aCN(d,e){this.a=d
this.b=e},
z8:function z8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uv:function Uv(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=!0
_.Q=null
_.as=!0
_.cP$=j
_.aa$=k
_.c=_.a=null},
bak:function bak(d,e){this.a=d
this.b=e},
bal:function bal(){},
bam:function bam(d){this.a=d},
ban:function ban(d,e){this.a=d
this.b=e},
bao:function bao(d){this.a=d},
bat:function bat(d){this.a=d},
bau:function bau(){},
bap:function bap(){},
baq:function baq(d){this.a=d},
bar:function bar(){},
bab:function bab(){},
baa:function baa(d){this.a=d},
ba9:function ba9(d,e){this.a=d
this.b=e},
ba8:function ba8(d,e){this.a=d
this.b=e},
bah:function bah(d){this.a=d},
bag:function bag(d,e){this.a=d
this.b=e},
bai:function bai(d){this.a=d},
baf:function baf(d,e){this.a=d
this.b=e},
baj:function baj(d,e){this.a=d
this.b=e},
bae:function bae(d,e){this.a=d
this.b=e},
bad:function bad(d,e){this.a=d
this.b=e},
bac:function bac(d,e,f){this.a=d
this.b=e
this.c=f},
bas:function bas(d){this.a=d},
ZX:function ZX(){},
A2:function A2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
VJ:function VJ(d,e,f,g,h,i,j,k){var _=this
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
_.cP$=j
_.aa$=k
_.c=_.a=null},
bln:function bln(d){this.a=d},
blo:function blo(){},
bkW:function bkW(d){this.a=d},
bl8:function bl8(d,e){this.a=d
this.b=e},
bl9:function bl9(){},
bla:function bla(d){this.a=d},
blb:function blb(d){this.a=d},
blc:function blc(d){this.a=d},
bld:function bld(){},
ble:function ble(){},
blf:function blf(){},
blg:function blg(d){this.a=d},
blh:function blh(){},
bli:function bli(){},
blj:function blj(d){this.a=d},
blk:function blk(){},
bl_:function bl_(){},
bkZ:function bkZ(d){this.a=d},
bkY:function bkY(d,e){this.a=d
this.b=e},
bkX:function bkX(d,e){this.a=d
this.b=e},
bl5:function bl5(d){this.a=d},
bl4:function bl4(d,e){this.a=d
this.b=e},
bl6:function bl6(d){this.a=d},
bl3:function bl3(d,e){this.a=d
this.b=e},
bl7:function bl7(d,e){this.a=d
this.b=e},
bl2:function bl2(d,e){this.a=d
this.b=e},
bl1:function bl1(d,e){this.a=d
this.b=e},
bl0:function bl0(d,e,f){this.a=d
this.b=e
this.c=f},
bll:function bll(d){this.a=d},
blm:function blm(d){this.a=d},
a_v:function a_v(){},
cdt(d,e,f){return new C.wi(d,e,f,null)},
wi:function wi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WE:function WE(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.e=e
_.f=null
_.r=f
_.w=g
_.x=h
_.y=!1
_.z=!0
_.Q=i
_.fp$=j
_.fq$=k
_.cP$=l
_.aa$=m
_.c=_.a=null},
bs7:function bs7(d){this.a=d},
brC:function brC(d){this.a=d},
brt:function brt(d,e){this.a=d
this.b=e},
brL:function brL(d){this.a=d},
brM:function brM(){},
brO:function brO(d){this.a=d},
brS:function brS(){},
brJ:function brJ(d,e){this.a=d
this.b=e},
brK:function brK(d){this.a=d},
brF:function brF(d){this.a=d},
brD:function brD(d){this.a=d},
brE:function brE(d){this.a=d},
brG:function brG(){},
brH:function brH(d){this.a=d},
brI:function brI(d){this.a=d},
brN:function brN(d){this.a=d},
brB:function brB(d){this.a=d},
brv:function brv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brw:function brw(d,e,f){this.a=d
this.b=e
this.c=f},
bru:function bru(d,e,f){this.a=d
this.b=e
this.c=f},
brx:function brx(d,e){this.a=d
this.b=e},
bry:function bry(d,e){this.a=d
this.b=e},
brz:function brz(d,e){this.a=d
this.b=e},
brA:function brA(d,e){this.a=d
this.b=e},
brT:function brT(d,e){this.a=d
this.b=e},
brU:function brU(d){this.a=d},
brP:function brP(){},
brQ:function brQ(d){this.a=d},
brR:function brR(d){this.a=d},
bs3:function bs3(d){this.a=d},
bs2:function bs2(d){this.a=d},
bs4:function bs4(d){this.a=d},
bs1:function bs1(d){this.a=d},
bs5:function bs5(d,e){this.a=d
this.b=e},
bs0:function bs0(d){this.a=d},
brX:function brX(d,e){this.a=d
this.b=e},
brW:function brW(d){this.a=d},
brV:function brV(d){this.a=d},
brY:function brY(d){this.a=d},
bs6:function bs6(d,e){this.a=d
this.b=e},
brZ:function brZ(d){this.a=d},
bs_:function bs_(d){this.a=d},
a_M:function a_M(){},
a_N:function a_N(){},
Fa:function Fa(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
V3:function V3(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bgw:function bgw(d){this.a=d},
bgv:function bgv(d){this.a=d},
DA:function DA(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
apu:function apu(d){this.d=d
this.c=this.a=null},
bwk:function bwk(d){this.a=d},
bwj:function bwj(d){this.a=d},
bwi:function bwi(d){this.a=d},
apw:function apw(d){var _=this
_.dy=_.dx=null
_.fr=!1
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=null
_.E$=0
_.C$=d
_.aU$=_.b5$=0},
bwo:function bwo(d,e){this.a=d
this.b=e},
Hm:function Hm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
Xq:function Xq(d){var _=this
_.c=_.a=_.e=_.d=null
_.$ti=d},
bwn:function bwn(d,e){this.a=d
this.b=e},
bwm:function bwm(d){this.a=d},
DB:function DB(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
apv:function apv(d){this.d=d
this.c=this.a=null},
bwl:function bwl(d){this.a=d},
apx:function apx(d){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.E$=0
_.C$=d
_.aU$=_.b5$=0},
bwf:function bwf(d,e,f,g,h,i,j,k,l,m){var _=this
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
bwg:function bwg(d){this.a=d},
bwh:function bwh(d){this.a=d},
aV7(d,e,f,g,h,i,j,k){return new C.Hn(j,e,f,d,i,h,g,null,k.i("Hn<0>"))},
bwp:function bwp(d,e){this.a=d
this.b=e},
Hn:function Hn(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.w=g
_.at=h
_.ax=i
_.ay=j
_.a=k
_.$ti=l},
K6:function K6(d,e){var _=this
_.d=null
_.e=$
_.vY$=d
_.c=_.a=null
_.$ti=e},
apy:function apy(d){this.a=d},
a04:function a04(){},
cfE(d,e){d.X(e.i("ckN<0>"))
return null},
ad5:function ad5(){},
QI:function QI(){},
bWc(d,e,f,g,h,i,j,k,l){return new C.C3(k,i,!1,g,!1,e,f,h,null,l.i("C3<0>"))},
C3:function C3(d,e,f,g,h,i,j,k,l,m){var _=this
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
K7:function K7(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.vY$=d
_.kM$=e
_.j2$=f
_.lv$=g
_.lw$=h
_.mR$=i
_.oR$=j
_.mS$=k
_.oS$=l
_.yp$=m
_.CG$=n
_.nR$=o
_.mT$=p
_.mU$=q
_.cP$=r
_.aa$=s
_.c=_.a=null
_.$ti=t},
KF:function KF(){},
KG:function KG(){},
a08:function a08(){},
csg(d,e,f){return A.DU(new C.bJP(d,f,e,null),x.I)},
bJP:function bJP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNr(d){var w
d.X(x.T)
w=A.w(d)
return w.aU},
zI(d,e,f){return C.ca7(d,e,f)},
ca7(d,e,f){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n
var $async$zI=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=$.fX()
w=o.a===B.bZ&&e>0?3:4
break
case 3:t=6
w=9
return A.c(f.$0(),$async$zI)
case 9:r=h
w=10
return A.c(A.mW(),$async$zI)
case 10:q=h
w=r!=null&&q!=null?11:12
break
case 11:w=13
return A.c(q.Ep(d,A.a([r],x.X)),$async$zI)
case 13:case 12:u=r
w=1
break
t=2
w=8
break
case 6:t=5
n=s.pop()
w=14
return A.c(o.ps(),$async$zI)
case 14:if(h)throw n
w=8
break
case 5:w=2
break
case 8:case 4:w=15
return A.c(A.mW(),$async$zI)
case 15:q=h
u=q==null?null:q.wn(d,e)
w=1
break
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$zI,v)}},D,I,K,Z,E,A_,L,M,A0,A1,N,A2,A3,A4,A5,A6,A7,A8,A9,O,Aa,P,F
J=c[1]
A=c[0]
B=c[2]
Q=c[117]
R=c[87]
G=c[65]
S=c[167]
T=c[75]
H=c[109]
U=c[116]
V=c[168]
W=c[165]
X=c[68]
Y=c[113]
C=a.updateHolder(c[13],C)
D=c[161]
I=c[43]
K=c[51]
Z=c[164]
E=c[44]
A_=c[126]
L=c[162]
M=c[156]
A0=c[169]
A1=c[166]
N=c[72]
A2=c[74]
A3=c[151]
A4=c[150]
A5=c[95]
A6=c[139]
A7=c[111]
A8=c[124]
A9=c[76]
O=c[119]
Aa=c[118]
P=c[163]
F=c[67]
C.z8.prototype={
a2(){var w=$.ag()
return new C.Uv(new A.b_(null,x.w),new A.ad(B.p,w),new A.ad(B.p,w),A.D(x.N,x.D),A.a([],x.X),A.b6(x.S),null,null)}}
C.Uv.prototype={
Mp(){var w=0,v=A.n(x.H),u=this
var $async$Mp=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.ax9(u.a.c),$async$Mp)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$Mp,v)},
F7(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$F7=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(s.Mp(),$async$F7)
case 6:w=7
return A.c(K.Ed(s.a.c,!1),$async$F7)
case 7:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GTE","L5_GER"],x.s)
l=J.ee(r,new C.bak(s,q))
k=A.I(l,l.$ti.i("t.E"))
B.c.eV(k,new C.bal())
p=k
o=A.bPH(p,new C.bam(s),x.P,x.N)
s.t(new C.ban(s,o))
u=1
w=5
break
case 3:u=2
i=t.pop()
n=A.K(i)
m=A.bo(i)
if(s.c!=null){s.XD("Erro ao carregar usu\xe1rios",!0)
s.t(new C.bao(s))}w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$F7,v)},
VB(d){var w
if(d==null)return"N/A"
w=J.e(J.oi(this.w,new C.bat(d),new C.bau()),"filial")
return w==null?"N/A":w},
ak(){this.aH()
this.F7()},
l(){var w=this.e,v=$.ag()
w.C$=v
w.E$=0
w=this.f
w.C$=v
w.E$=0
this.aAZ()},
XD(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.mX:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aHa(d){return this.XD(d,!1)},
x9(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$x9=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()){w=1
break}s=t.e
r=t.Eq(s.a.a)
q=t.Eq(t.f.a.a)
p=t.Q
p=p!=null?"#"+B.d.ec(B.b.jz(p.gq(p)&16777215,16),6,"0").toUpperCase():null
o=t.a.d
if(t.y)n=[]
else{n=t.x
n=A.I(n,A.x(n).c)}w=6
return A.c(C.c94(A.A(["titulo",r,"lembrete",q,"cor",p,"user_id",o,"visivel_users",n],x.N,x.R),t.a.c),$async$x9)
case 6:w=e&&t.c!=null?3:5
break
case 3:m=s.a.a
w=!t.y&&t.x.a!==0?7:9
break
case 7:s=t.x,s=A.dk(s,s.r,A.x(s).c),r=x.t,q=s.$ti.c
case 10:if(!s.v()){w=11
break}p=s.d
if(p==null)p=q.a(p)
o=t.a
n=o.e
o=o.d
p=A.a([p],r)
w=12
return A.c(A.dz(t.a.c,"lembretes",n+' compartilhou o lembrete "'+m+'" com voc\xea',"compartilhamento",o,n,null,null,null,p),$async$x9)
case 12:w=10
break
case 11:s=t.r
q=A.x(s).i("bE<2>")
p=q.i("h0<t.E,X<i,@>>")
l=new A.eX(new A.at(new A.h0(new A.bE(s,q),new C.bap(),p),new C.baq(t),p.i("at<t.E>")),new C.bar(),p.i("eX<t.E,i>")).by(0,", ")
p=t.a
q=p.e
p=p.d
r=A.a([p],r)
w=13
return A.c(A.dz(t.a.c,"lembretes",'Voc\xea compartilhou o lembrete "'+m+'" com: '+l,"compartilhamento",p,q,null,null,null,r),$async$x9)
case 13:w=8
break
case 9:s=t.a
r=s.e
s=s.d
q=A.a([s],x.t)
w=14
return A.c(A.dz(t.a.c,"lembretes",'Voc\xea criou um lembrete privado: "'+m+'"',"criacao",s,r,null,null,null,q),$async$x9)
case 14:case 8:t.aHa("Lembrete salvo com sucesso!")
s=t.c
if(s==null){w=1
break}A.ap(s,!1).aC(null)
w=4
break
case 5:if(t.c!=null)t.XD("Erro ao salvar lembrete",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$x9,v)},
Eq(d){var w,v,u
try{w=new A.ff(d)
v=A.fS(w,0,null)
return v}catch(u){return""}},
ab3(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.v
p=w?B.D:B.a5
v=A.u(12)
u=A.aX(w?B.L:B.Q,B.r,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
r=A.bC(q,B.aa,q,B.bc,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.B(q,A.cM(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.P,B.a8,q,new C.bab()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.a0,q,q,q,q)},
aH8(d,e,f,g){return this.ab3(d,e,f,g,1)},
aH9(d,e,f,g){return this.ab3(d,null,e,f,g)},
aFx(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=w.cy
r=x.p
s=A.M(A.a([A.C(D.HG,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.I(new A.a5(D.IP,new C.baa(this),q),q.i("as.E"))
return A.B(p,A.a_(A.a([s,B.b9,A.j8(B.cy,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,B.E,p,p,p)},
aGO(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
w=A.w(h)
v=w.ax.a===B.v
h=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=w.cy
r=x.p
s=A.M(A.a([A.C(B.jS,s,i,20),B.Z,A.p("Visibilidade",i,i,i,i,i,A.S(i,i,s,i,i,i,i,i,i,i,i,14,i,i,B.ab,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],r),B.k,B.f,B.i,0,i)
q=j.y?A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.J
p=A.u(8)
o=j.y
n=B.e.R(25.5)
m=A.R(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.u(8)
k=x.y
p=A.B(i,C.aV7(B.l,o,new C.bah(j),A.B(i,A.C(B.cT,B.l,i,20),B.j,i,i,new A.G(m,i,i,l,i,i,B.m),i,i,i,B.aL,i,i,i),D.a1J,D.a1y,!0,k),B.j,i,i,new A.G(q,i,i,p,i,i,B.m),i,i,B.d5,i,i,i,i)
q=!j.y?A.R(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.J
o=A.u(8)
m=j.y
n=A.R(n,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
l=A.u(8)
o=A.a([s,B.b9,p,A.B(i,C.aV7(B.l,m,new C.bai(j),A.B(i,A.C(D.HK,B.l,i,20),B.j,i,i,new A.G(n,i,i,l,i,i,B.m),i,i,i,B.aL,i,i,i),D.a1K,D.a1H,!1,k),B.j,i,i,new A.G(q,i,i,o,i,i,B.m),i,i,i,i,i,i,i)],r)
if(!j.y){s=A.a([B.S],r)
r=j.r
q=A.x(r).i("cB<1,2>")
B.c.U(s,A.ft(new A.cB(r,q),new C.baj(j,v),q.i("t.E"),x.l))
B.c.U(o,s)}return A.B(i,A.a_(o,B.z,B.f,B.i,0,B.n),B.j,i,i,new A.G(h,i,t,u,i,i,B.m),i,i,B.a0,B.E,i,i,i)},
I(d){var w,v,u,t,s,r,q=this,p=null,o=A.w(d),n=o.ax.a===B.v,m=n?B.aF:B.h
m=A.cD(p,m,p,p,0,p,p,A.bn(p,p,p,A.C(B.dD,n?B.h:B.l,p,p),p,p,new C.bas(d),p,p,p,p),D.aLY,p)
if(q.as)w=B.bg
else{w=A.p("Informa\xe7\xf5es do Lembrete",p,p,p,p,p,B.aA,p,p,p)
v=q.aH8(q.e,new N.ct(),L.Ac,"T\xedtulo")
u=q.aH9(q.f,M.jM,"Lembrete",8)
t=q.aFx()
s=q.aGO()
r=A.cc(p,p,B.l,p,p,p,0,p,p,B.h,p,p,p,p,new A.am(A.u(12),B.o),p,p,p,p,p)
r=A.cX(A.ej(p,A.a_(A.a([new A.a4(H.bx,w,p),v,u,B.a3,t,B.a3,s,B.bD,A.B(p,A.dR(A.M(D.am9,B.k,B.az,B.i,0,p),q.gaHb(),r),B.j,p,p,p,p,50,B.aI,p,p,p,1/0)],x.p),B.z,B.f,B.i,0,B.n),q.d),p,B.K,B.E,p,p,B.ag)
w=r}return A.cm(m,o.fx,w,p,p,p)}}
C.ZX.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.A2.prototype={
a2(){var w=$.ag()
return new C.VJ(new A.b_(null,x.w),new A.ad(B.p,w),new A.ad(B.p,w),A.D(x.N,x.D),A.a([],x.X),A.b6(x.S),null,null)}}
C.VJ.prototype={
VB(d){var w
if(d==null)return"N/A"
w=J.e(J.oi(this.w,new C.bln(d),new C.blo()),"filial")
return w==null?"N/A":w},
afU(d){var w
if(d==null||!B.d.cB(d,"#"))return null
w=A.bu(B.d.de(d,1),16)
return w!=null?A.bI((w|4278190080)>>>0):null},
ak(){this.aH()
this.AB()},
l(){var w=this.e,v=$.ag()
w.C$=v
w.E$=0
w=this.f
w.C$=v
w.E$=0
this.aBx()},
Ns(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aM4(d){return this.Ns(d,!1)},
AB(){var w=0,v=A.n(x.H),u=this
var $async$AB=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(u.Nq(),$async$AB)
case 2:w=3
return A.c(u.Nr(),$async$AB)
case 3:w=4
return A.c(u.MO(),$async$AB)
case 4:if(u.c!=null)u.t(new C.bkW(u))
return A.l(null,v)}})
return A.m($async$AB,v)},
Nq(){var w=0,v=A.n(x.H),u=this
var $async$Nq=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(I.ax9(u.a.c),$async$Nq)
case 2:u.w=e
return A.l(null,v)}})
return A.m($async$Nq,v)},
Nr(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Nr=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(K.Ed(s.a.c,!1),$async$Nr)
case 6:r=e
q=A.a(["L1_CAP","L1_CAP_ANL","L2_GSR","L3_GRT","L5_GER"],x.s)
m=J.ee(r,new C.bl8(s,q))
l=A.I(m,m.$ti.i("t.E"))
B.c.eV(l,new C.bl9())
p=l
s.r=A.bPH(p,new C.bla(s),x.P,x.N)
u=1
w=5
break
case 3:u=2
j=t.pop()
o=A.K(j)
n=A.bo(j)
if(s.c!=null)s.Ns("Erro ao carregar usu\xe1rios",!0)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Nr,v)},
MO(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$MO=A.j(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
i=r.a
h=i.c
w=7
return A.c(C.c9j(i.e,h,i.d),$async$MO)
case 7:q=a1
if(q==null){i=r.c
if(i!=null)A.ap(i,!1).aC(null)
w=1
break}r.z=A.ef(q,x.N,x.z)
i=J.e(q,"titulo")
i=i==null?null:J.U(i)
if(i==null)i=""
r.e.sah(0,i)
i=J.e(q,"lembrete")
i=i==null?null:J.U(i)
if(i==null)i=""
r.f.sah(0,i)
i=J.e(q,"cor")
r.Q=r.afU(i==null?null:J.U(i))
p=J.e(q,"visivel_para")
i=r.x
i.a7(0)
if(p==null||J.fl(p))r.y=!0
else try{o=A.a([],x.t)
for(h=J.ba(p),g=x.P;h.v();){n=h.gN(h)
if(g.b(n)){m=J.e(n,"id")
if(m!=null)J.dh(o,B.e.G(A.iH(m)))}else if(typeof n=="number")J.dh(o,B.e.G(n))
else if(typeof n=="string"){l=A.bu(n,null)
if(l!=null)J.dh(o,l)}}i.U(0,o)
h=r.y=!1
if(i.a===1?i.p(0,r.a.d):h){r.y=!0
i.a7(0)}}catch(d){r.y=!0
i.a7(0)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.K(e)
j=A.bo(e)
A.d(k)
if(r.c!=null){r.Ns("Erro ao carregar lembrete: "+A.d(k),!0)
i=r.c
i.toString
A.ap(i,!1).aC(null)}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$MO,v)},
Eq(d){var w,v,u
try{w=new A.ff(d)
v=A.fS(w,0,null)
return v}catch(u){return""}},
uZ(){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$uZ=A.j(function(a5,a6){if(a5===1)return A.k(a6,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eD()||t.at){w=1
break}t.t(new C.blb(t))
s=t.e
r=t.Eq(s.a.a)
q=t.f
p=t.Eq(q.a.a)
o=t.Q
o=o!=null?"#"+B.d.ec(B.b.jz(o.gq(o)&16777215,16),6,"0").toUpperCase():null
n=x.z
m=A.A(["titulo",r,"lembrete",p,"cor",o],x.N,n)
if(t.ga13()){if(t.y)r=A.a([],x.t)
else{r=t.x
r=A.I(r,A.x(r).c)}m.n(0,"visivel_users",r)}r=t.a
p=r.c
w=3
return A.c(C.c9u(m,r.e,p),$async$uZ)
case 3:l=a6
if(t.c==null){w=1
break}t.t(new C.blc(t))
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
q=J.f(q,t.afU(p==null?null:p.h(0,"cor")))
i=A.a([],x.s)
if(k!==j)i.push("t\xedtulo")
if(s!==r)i.push("conte\xfado")
if(!q)i.push("cor")
s=t.z
if(s==null)h=null
else{s=s.h(0,"visivel_para")
s=s==null?null:J.bRv(J.de(s,new C.bld(),x.S))
h=s}if(h==null)h=A.b6(x.S)
g=t.ga13()?J.de(x.j.a(m.h(0,"visivel_users")),new C.ble(),x.S).dd(0):h
f=g.bF(h)
e=h.bF(g)
s=A.cO([t.a.d],n)
s.U(0,h)
s.U(0,g)
w=i.length!==0||f.gc0(f)||e.gc0(e)?7:8
break
case 7:d='Voc\xea editou o lembrete "'+k+'"'
if(i.length!==0){r=B.c.by(i,", ")
q=i.length>1?"s":""
d+=" ("+r+" alterado"+q+")"}if(f.gc0(f)){r=t.r
q=A.x(r).i("bE<2>")
p=q.i("h0<t.E,X<i,@>>")
d+="\n\n\u2705 Compartilhado com: "+new A.eX(new A.at(new A.h0(new A.bE(r,q),new C.blf(),p),new C.blg(f),p.i("at<t.E>")),new C.blh(),p.i("eX<t.E,i>")).by(0,", ")}if(e.gc0(e)){r=t.r
q=A.x(r).i("bE<2>")
p=q.i("h0<t.E,X<i,@>>")
d+="\n\n\u274c Acesso removido de: "+new A.eX(new A.at(new A.h0(new A.bE(r,q),new C.bli(),p),new C.blj(e),p.i("at<t.E>")),new C.blk(),p.i("eX<t.E,i>")).by(0,", ")}r=t.a
q=r.f
r=r.d
p=A.a([r],x.t)
w=9
return A.c(A.dz(t.a.c,"lembretes",d,"edicao",r,q,null,null,null,p),$async$uZ)
case 9:case 8:a0=s.bF(A.cO([t.a.d],x.R))
if(a0.gc0(a0))s=i.length!==0||f.gc0(f)||e.gc0(e)
else s=!1
w=s?10:11
break
case 10:s=i.length
if(s!==0){a1=s>1?""+s+" campos":B.c.ga9(i)
s=t.a.f
r=i.length>1?"s":""
d=s+' editou o lembrete "'+k+'" ('+a1+" alterado"+r+")"}else if(f.gc0(f))d=t.a.f+' compartilhou o lembrete "'+k+'" com voc\xea'
else if(e.gc0(e)){a2=a0.bF(e)
d=a2.gc0(a2)?t.a.f+' atualizou o compartilhamento do lembrete "'+k+'"':""}else d=""
w=d.length!==0?12:13
break
case 12:a3=a0.bF(e)
s=a3.ga4(a3),r=x.t
case 14:if(!s.v()){w=15
break}a4=s.gN(s)
q=t.a
p=q.f
q=q.d
o=A.a([a4],r)
w=16
return A.c(A.dz(t.a.c,"lembretes",d,"edicao",q,p,null,null,null,o),$async$uZ)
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
return A.c(A.dz(t.a.c,"lembretes",o+' compartilhou o lembrete "'+k+'" com voc\xea',"compartilhamento",p,o,null,null,null,q),$async$uZ)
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
return A.c(A.dz(t.a.c,"lembretes",p+' removeu seu acesso ao lembrete "'+k+'"',"acesso_removido",q,p,null,null,null,o),$async$uZ)
case 22:w=20
break
case 21:t.aM4("Lembrete atualizado com sucesso!")
s=t.c
if(s==null){w=1
break}A.ap(s,!1).aC(null)
w=5
break
case 6:t.Ns("Erro ao atualizar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$uZ,v)},
ade(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.v
p=w?B.D:B.a5
v=A.u(12)
u=A.aX(w?B.L:B.Q,B.r,1)
t=e!=null?A.a([e],x.E):q
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
r=A.bC(q,B.aa,q,B.bc,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q)
return A.B(q,A.cM(!0,!1,d,r,!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.P,B.a8,q,new C.bl_()),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.a0,q,q,q,q)},
aM1(d,e,f,g){return this.ade(d,e,f,g,1)},
aM2(d,e,f,g){return this.ade(d,null,e,f,g)},
aM0(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.D:B.a5
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=w.cy
r=x.p
s=A.M(A.a([A.C(D.HG,s,p,20),B.Z,A.p("Cor do cart\xe3o",p,p,p,p,p,A.S(p,p,s,p,p,p,p,p,p,p,p,14,p,p,B.ab,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],r),B.k,B.f,B.i,0,p)
q=x.b
q=A.I(new A.a5(D.IP,new C.bkZ(this),q),q.i("as.E"))
return A.B(p,A.a_(A.a([s,B.b9,A.j8(B.cy,q,8,12)],r),B.z,B.f,B.i,0,B.n),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,B.E,p,p,p)},
ga13(){var w=this.z
return w==null||A.d(w.h(0,"user_id"))===""+this.a.d},
aM3(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(!i.ga13())return B.b6
w=i.c
w.toString
v=A.w(w)
u=v.ax.a===B.v
w=u?B.D:B.a5
t=A.u(12)
s=A.aX(u?B.L:B.Q,B.r,1)
r=v.cy
q=x.p
r=A.M(A.a([A.C(B.jS,r,h,20),B.Z,A.p("Visibilidade",h,h,h,h,h,A.S(h,h,r,h,h,h,h,h,h,h,h,14,h,h,B.ab,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q),B.k,B.f,B.i,0,h)
p=i.y?A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.J
o=A.u(8)
n=i.y
m=B.e.R(25.5)
l=A.R(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.u(8)
j=x.y
o=A.B(h,C.aV7(B.l,n,new C.bl5(i),A.B(h,A.C(B.cT,B.l,h,20),B.j,h,h,new A.G(l,h,h,k,h,h,B.m),h,h,h,B.aL,h,h,h),D.a1J,D.a1y,!0,j),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,B.d5,h,h,h,h)
p=!i.y?A.R(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255):B.J
n=A.u(8)
l=i.y
m=A.R(m,B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
k=A.u(8)
n=A.a([r,B.b9,o,A.B(h,C.aV7(B.l,l,new C.bl6(i),A.B(h,A.C(D.HK,B.l,h,20),B.j,h,h,new A.G(m,h,h,k,h,h,B.m),h,h,h,B.aL,h,h,h),D.a1K,D.a1H,!1,j),B.j,h,h,new A.G(p,h,h,n,h,h,B.m),h,h,h,h,h,h,h)],q)
if(!i.y){r=A.a([B.S],q)
q=i.r
p=A.x(q).i("cB<1,2>")
B.c.U(r,A.ft(new A.cB(q,p),new C.bl7(i,u),p.i("t.E"),x.l))
B.c.U(n,r)}return A.B(h,A.a_(n,B.z,B.f,B.i,0,B.n),B.j,h,h,new A.G(w,h,s,t,h,h,B.m),h,h,B.a0,B.E,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.w(d),k=l.ax.a===B.v,j=k?B.aF:B.h
j=A.cD(m,j,m,m,0,m,m,A.bn(m,m,m,A.C(B.dD,k?B.h:B.l,m,m),m,m,new C.bll(d),m,m,m,m),D.aMs,m)
if(n.as)w=B.bg
else{w=A.p("Informa\xe7\xf5es do Lembrete",m,m,m,m,m,B.aA,m,m,m)
v=n.aM1(n.e,new N.ct(),L.Ac,"T\xedtulo")
u=n.aM2(n.f,M.jM,"Lembrete",8)
t=n.aM0()
s=n.aM3()
r=l.cy
q=A.R(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255)
q=A.af(A.B(m,A.GS(B.bv,new C.blm(d),A.tE(m,m,m,m,m,m,m,m,m,r,m,m,m,m,new A.am(A.u(12),B.o),new A.aR(q,1,B.r,-1),m,m,m,m)),B.j,m,m,m,m,50,A5.cZ,m,m,m,m),1)
r=n.at?m:n.gaM5()
p=A.cc(m,m,B.l,m,m,m,0,m,m,B.h,m,m,m,m,new A.am(A.u(12),B.o),m,m,m,m,m)
o=x.p
o=A.cX(A.ej(m,A.a_(A.a([new A.a4(H.bx,w,m),v,u,B.a3,t,B.a3,s,B.bD,A.M(A.a([q,A.af(A.B(m,A.dR(n.at?A4.a0X:U.D9,r,p),B.j,m,m,m,m,50,Q.jy,m,m,m,m),1)],o),B.k,B.f,B.i,0,m)],o),B.z,B.f,B.i,0,B.n),n.d),m,B.K,B.E,m,m,B.ag)
w=o}return A.cm(j,l.fx,w,m,m,m)}}
C.a_v.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.wi.prototype={
a2(){var w=null,v=x.X,u=A.e4(A.a([],v),x.D),t=x.S
return new C.WE(u,A.b6(t),new A.ad(B.p,$.ag()),A.a([],v),A.a([],v),A.b6(t),w,w,w,w)}}
C.WE.prototype={
ak(){var w=this
w.aH()
w.Ot()
w.r.ac(0,w.gago())
w.f=A.ph(B.jv,new C.bs7(w))
w.lD(A.cO(["lembretes"],x.N),w.gaEY())},
l(){var w=this,v=w.f
if(v!=null)v.aR(0)
v=w.r
v.O(0,w.gago())
v.C$=$.ag()
v.E$=0
w.aBR()},
aVx(){this.Z9()},
Ot(){var w=0,v=A.n(x.H),u,t=this
var $async$Ot=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=3
return A.c(t.MM(),$async$Ot)
case 3:if(t.c==null){w=1
break}t.t(new C.brC(t))
case 1:return A.l(u,v)}})
return A.m($async$Ot,v)},
EX(){var w=0,v=A.n(x.H),u,t=this,s
var $async$EX=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}w=3
return A.c(t.qG(),$async$EX)
case 3:s=e
if(t.c==null){w=1
break}t.t(new C.brt(t,s))
case 1:return A.l(u,v)}})
return A.m($async$EX,v)},
Z9(){var w,v,u=this
if(u.c==null)return
w=B.d.aL(u.r.a.a.toLowerCase())
v=u.w
if(w.length===0)u.x=A.by(v,!0,x.P)
else{v=J.ee(v,new C.brL(w))
v=A.I(v,v.$ti.i("t.E"))
u.x=v}if(u.c!=null)u.t(new C.brM())},
qG(){var w=0,v=A.n(x.D),u,t=this,s,r
var $async$qG=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(C.c9k(s.c,s.d),$async$qG)
case 3:r=e
J.nd(r,new C.brO(t))
t.w=r
t.Z9()
u=r
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$qG,v)},
MM(){var w=0,v=A.n(x.H),u=this,t
var $async$MM=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.h6(),$async$MM)
case 2:t=e.a7v("lembretes_fixados")
if(t==null)t=A.a([],x.s)
u.e=new A.a5(t,A.cq5(),A.a7(t).i("a5<1,z>")).dd(0)
return A.l(null,v)}})
return A.m($async$MM,v)},
H4(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$H4=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:w=2
return A.c(A.h6(),$async$H4)
case 2:t=e
s=u.e
r=A.x(s).i("fC<1,i>")
s=A.I(new A.fC(s,new C.brS(),r),r.i("t.E"))
w=3
return A.c(t.jk("StringList","lembretes_fixados",s),$async$H4)
case 3:return A.l(null,v)}})
return A.m($async$H4,v)},
NA(d){return this.aMH(d)},
aMH(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NA=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
s=A.du(new C.brJ(t,d),null,x.z)
w=3
return A.c(A.ap(r,!1).ei(s),$async$NA)
case 3:if(t.c==null){w=1
break}t.t(new C.brK(t))
case 1:return A.l(u,v)}})
return A.m($async$NA,v)},
xi(d){return this.aKO(d)},
aKO(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$xi=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.Q(d)
m=n.h(d,"id")
l=n.h(d,"titulo")
k=J.aw2(l==null?"Sem t\xedtulo":l,"'","\u2019")
j=J.f(n.h(d,"user_id"),t.a.d)
i=x.g.a(n.h(d,"visivel_para"))
if(i==null)i=[]
l=t.c
if(l==null){w=1
break}w=3
return A.c(A.dw(null,null,!0,null,new C.brF(k),l,null,!0,x.y),$async$xi)
case 3:if(f!==!0){w=1
break}w=4
return A.c(C.c9a(m,t.a.c),$async$xi)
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
return A.c(A.dz(t.a.c,"lembretes",l+" deletou o lembrete '"+r+"' compartilhado com ele","importante",q,p,null,null,null,n),$async$xi)
case 11:w=9
break
case 10:n=J.Q(i)
w=n.gc0(i)?12:13
break
case 12:n=n.f1(i,new C.brG(),x.S).zZ(0,new C.brH(t))
o=A.I(n,n.$ti.i("t.E"))
w=o.length!==0?14:15
break
case 14:n=t.a.e
l=A.d(k)
r=t.a
q=r.e
p=r.d
w=16
return A.c(A.dz(r.c,"lembretes",n+" deletou o lembrete '"+l+"' compartilhado com voc\xea","importante",p,q,null,null,null,o),$async$xi)
case 16:case 15:case 13:case 9:t.agn("Lembrete exclu\xeddo com sucesso")
if(t.c==null){w=1
break}t.t(new C.brI(t))
w=6
break
case 7:t.a_C("Erro ao excluir lembrete",!0)
case 6:case 1:return A.l(u,v)}})
return A.m($async$xi,v)},
a_C(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.ao,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
agn(d){return this.a_C(d,!1)},
aYz(d){var w,v
if(d==null||!B.d.cB(d,"#"))return B.bC
try{w=A.bI(A.cG("FF"+B.d.de(d,1),null,16))
return w}catch(v){return B.bC}},
aPj(d){var w,v,u=J.Q(d),t=x.g.a(u.h(d,"visivel_para"))
if(t==null)t=[]
w=J.f(u.h(d,"user_id"),this.a.d)
v=J.ee(t,new C.brN(this)).gu(0)
if(w){if(v===0)return"\ud83d\udd12 Privado"
u=v===1?"usu\xe1rio":"usu\xe1rios"
return"\ud83d\udc65 Compartilhado com "+v+" "+u}return"\ud83d\udce5 Compartilhado com voc\xea"},
aVw(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(12)
v=w.go
v=A.a([new A.aS(0,B.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aJ,10)],x.V)
u=this.r
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(B.bd,r,p,p)
return A.il(p,A.h7(p,B.aW,!1,p,!0,B.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,B.aa,p,R.dC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar lembretes...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(A7.d6,r,p,p),p,p,new C.brB(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bq,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.P,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.N,p,p,B.E,p)},
aaK(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=a1.c
a3.toString
w=A.w(a3)
a3=J.Q(a4)
v=a1.aYz(a3.h(a4,"cor"))
u=a3.h(a4,"titulo")
if(u==null)u="Sem t\xedtulo"
t=a3.h(a4,"lembrete")
if(t==null)t=""
s=J.f(a3.h(a4,"feito"),!0)
r=a1.e.p(0,a3.h(a4,"id"))
q=a1.aPj(a4)
p=a1.Q.p(0,a3.h(a4,"id"))
o=A.R(B.e.R(255*(w.ax.a===B.v?0.8:1)),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
n=A.u(16)
m=A.R(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255)
l=A.u(16)
k=B.e.R(25.5)
j=A.aX(A.R(k,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),B.r,1)
i=A.R(k,B.I.k()>>>16&255,B.I.k()>>>8&255,B.I.k()&255)
h=A.R(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
g=A.u(12)
f=x.p
g=A.a([A.B(a2,A.p(q,a2,a2,a2,a2,a2,P.op,a2,a2,a2),B.j,a2,a2,new A.G(h,a2,a2,g,a2,a2,B.m),a2,a2,a2,B.eD,a2,a2,a2)],f)
if(r)B.c.U(g,A.a([B.Z,D.afh],f))
h=A.a([A.af(A.M(g,B.k,B.f,B.i,0,a2),1)],f)
if(s)h.push(A.B(a2,D.aCc,B.j,a2,a2,new A.G(B.H,a2,a2,A.u(12),a2,a2,B.m),a2,a2,a2,B.eD,a2,a2,a2))
i=A.B(a2,A.M(h,B.k,B.f,B.i,0,a2),B.j,a2,a2,new A.G(i,a2,a2,B.ey,a2,a2,B.m),a2,a2,a2,D.abb,a2,a2,a2)
h=A.S(a2,a2,B.h,a2,a2,a2,a2,a2,a2,a2,a2,a5?16:18,a2,a2,B.R,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2)
h=A.a([A.p(u,a2,a5?2:3,B.au,a2,a2,h,a2,a2,a2)],f)
g=J.Q(t)
if(g.gc0(t)){e=A.a([B.a3,A.lI(new C.brv(t,a5,r,p))],f)
if(!a5&&J.c5P(g.gu(t),150)){g=p?"Ver menos":"Ver mais"
d=B.e.R(229.5)
g=A.p(g,a2,a2,a2,a2,a2,A.S(a2,a2,A.R(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,a2,a2,a2,a2,a2,a2,a2,12,a2,a2,B.ab,a2,a2,!0,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2)
a0=p?B.e3:B.e2
e.push(A.hJ(a2,new A.a4(Z.pB,A.M(A.a([g,A.C(a0,A.R(d,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a2,18)],f),B.k,B.f,B.U,0,a2),a2),B.K,!1,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.brw(a1,p,a4),a2,a2,a2,a2,a2,a2))}B.c.U(h,e)}h=A.a_(h,B.z,B.f,B.U,0,B.n)
k=A.R(k,B.I.k()>>>16&255,B.I.k()>>>8&255,B.I.k()&255)
g=r?D.Hk:D.aea
e=r?"Fixado":"Fixar"
e=a1.Os(B.aD,a5,g,e,new C.brx(a1,a4))
g=s?B.hz:A6.A0
d=s?"Feito":"Marcar"
a0=s?B.H:B.aD
d=A.a([e,a1.Os(a0,a5,g,d,new C.bry(a1,a4)),a1.Os(B.aD,a5,A8.f_,"Editar",new C.brz(a1,a4))],f)
if(A.d(a3.h(a4,"user_id"))===""+a1.a.d)d.push(a1.Os(B.aD,a5,A3.jF,"Excluir",new C.brA(a1,a4)))
return A.B(a2,A.cJ(!1,B.N,!0,n,A.B(a2,A.a_(A.a([i,new A.a4(B.E,h,a2),A.B(a2,A.M(d,B.k,B.iX,B.i,0,a2),B.j,a2,a2,new A.G(k,a2,a2,W.oN,a2,a2,B.m),a2,a2,a2,B.aL,a2,a2,a2)],f),B.z,B.f,B.U,0,B.n),B.j,a2,a2,new A.G(a2,a2,j,l,a2,a2,B.m),a2,a2,a2,a2,a2,a2,a2),B.j,o,2,a2,m,a2,a2,a2,B.aN),B.j,a2,a2,a2,a2,a2,B.a0,a2,a2,a2,a2)},
Os(d,e,f,g,h){var w=null,v=A.u(8),u=e?4:8,t=A.a([A.C(f,d,w,e?18:20)],x.p),s=!e
if(s)t.push(B.cW)
if(s)t.push(A.p(g,w,w,w,w,w,A.S(w,w,d,w,w,w,w,w,w,w,w,10,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.cJ(!1,B.N,!0,w,A.cS(!1,v,!0,new A.a4(new A.aB(u,6,u,6),A.a_(t,B.k,B.f,B.U,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),B.j,B.J,0,w,w,w,w,w,B.aN)},
Q5(d){return this.b36(d)},
b36(d){var w=0,v=A.n(x.H),u,t=this
var $async$Q5=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:if(t.c==null){w=1
break}t.t(new C.brT(t,d))
w=3
return A.c(t.H4(),$async$Q5)
case 3:if(t.c==null){w=1
break}t.t(new C.brU(t))
case 1:return A.l(u,v)}})
return A.m($async$Q5,v)},
GD(d){return this.aW3(d)},
aW3(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$GD=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:n=J.Q(d)
m=!J.f(n.h(d,"feito"),!0)
l=t.a.c
w=3
return A.c(C.c9e(m,n.h(d,"id"),l),$async$GD)
case 3:k=f
if(t.c==null){w=1
break}w=k?4:6
break
case 4:l=n.h(d,"titulo")
s=J.aw2(l==null?"Sem t\xedtulo":l,"'","\u2019")
r=x.g.a(n.h(d,"visivel_para"))
if(r==null)r=[]
n=J.de(r,new C.brP(),x.S).zZ(0,new C.brQ(t))
q=A.I(n,n.$ti.i("t.E"))
n=t.a
p=m?n.e+" marcou o lembrete '"+A.d(s)+"' como feito":n.e+" desmarcou o lembrete '"+A.d(s)+"' como feito"
w=q.length!==0?7:8
break
case 7:n=t.a
l=n.e
o=n.d
w=9
return A.c(A.dz(n.c,"lembretes",p,"atencao",o,l,null,null,null,q),$async$GD)
case 9:case 8:t.agn(m?"Lembrete marcado como feito":"Lembrete desmarcado")
if(t.c==null){w=1
break}t.t(new C.brR(t))
w=5
break
case 6:t.a_C("Erro ao marcar lembrete",!0)
case 5:case 1:return A.l(u,v)}})
return A.m($async$GD,v)},
I(d){var w,v,u=this,t=null,s=A.w(d),r=s.ax.a===B.v,q=r?B.aF:B.h,p=A.p("Lembretes",t,t,t,t,t,A.S(t,t,r?B.h:B.l,t,t,t,t,t,t,t,t,t,t,t,B.R,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
r=r?B.h:B.l
w=A.bn(t,t,t,A.C(u.y?B.cM:B.bd,t,t,t),t,t,new C.bs3(u),t,t,t,t)
v=x.p
p=A.cD(A.a([w,A.bn(t,t,t,A.C(u.z?D.adI:A1.zU,t,t,t),t,t,new C.bs4(u),t,t,t,t)],v),q,t,t,0,t,new A.ey(t,t,t,t,t,r,t,t,t),t,p,t)
v=A.a([],v)
if(u.y)v.push(u.aVw())
v.push(A.af(A.kS(new C.bs5(u,s),u.d,x.D),1))
return A.cm(p,s.fx,A.a_(v,B.k,B.f,B.i,0,B.n),t,t,X.oB(B.l,Y.e4,D.aMy,new C.bs6(u,d)))}}
C.a_M.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.a_N.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aBQ()}}
C.Fa.prototype={
a2(){return new C.V3(this.$ti.i("V3<1>"))}}
C.V3.prototype={
gahZ(){var w=this.a.as
return w},
gai_(){var w=this.a.ay
return w},
gaZO(){var w=this.a.ax
return w},
l(){var w=this.d
if(w!=null)w.l()
this.am()},
I(d){var w,v=this,u=v.a.c,t=v.gaZO()
v.a.toString
w=v.gahZ()
v.a.toString
return C.bWc(!1,new C.bgv(v),v.gai_(),w,t,new A.bl(new C.bgw(v),x.F),!1,u,v.$ti.c)}}
C.DA.prototype={
a2(){return new C.apu(new C.apw($.ag()))}}
C.apu.prototype={
l(){this.d.l()
this.am()},
gacv(){return new A.bl(new C.bwk(this),x.k)},
gaKC(){return new A.bl(new C.bwj(this),x.k)},
gaKy(){return new A.bl(new C.bwi(this),x.k)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c.gfR()
m.H(0,B.W)
w=n.a.c.gfR()
w.K(0,B.W)
v=n.a.c.gfR()
u=n.gacv().a.$1(m)
t=n.gacv().a.$1(w)
n.a.toString
s=A.aKG(u.bE(0.8))
r=new A.vW(s.a,s.b,0.835,0.69).UR()
q=n.gaKC().a.$1(v)
p=n.gaKy().a.$1(v)
s=n.d
o=n.a.c.j2$
o===$&&A.b()
s.sdS(0,o)
o=n.a.c.lw$
o===$&&A.b()
s.sK1(o)
s.sq3(r)
s.sIt(n.a.c.nR$)
s.sqa(n.a.y)
s.sHy(u)
s.sJ7(t)
s.sj6(q)
o=n.a.c
s.sq(0,o.gq(o))
n.a.toString
s.sb6G(!1)
s.stV(n.a.x)
s.sb6g(0,p)
s.sjT(A.pY(d).gjT())
return A.jK(null,null,null,s,B.a0O)}}
C.apw.prototype={
sq(d,e){if(this.dx==e)return
this.dx=e
this.an()},
sj6(d){if(d.m(0,this.dy))return
this.dy=d
this.an()},
sb6G(d){return},
sjT(d){if(this.fx==d)return
this.fx=d
this.an()},
sb6g(d,e){if(J.f(this.fy,e))return
this.fy=e
this.an()},
acZ(d,e,f){var w
$.ay()
w=A.aY()
w.r=(this.fx===B.bR?A.R(38,B.I.k()>>>16&255,B.I.k()>>>8&255,B.I.k()&255):A.R(38,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)).gq(0)
d.js(e,f,w)},
acX(d,e,f,g,h){var w=A.a([g,h],x.O),v=A.qG(e,f),u=$.ay(),t=A.aY()
t.swQ(new A.i8(B.kB,B.mG,B.ch,w,null,null).aoh(0,v))
u=A.cl(u.r)
u.aK(new A.ng(v))
d.eN(u,t)},
acY(d,e){var w,v
$.ay()
w=A.aY()
w.b=B.ce
v=this.fy
w.r=v.gq(v)
w.c=0.3
d.js(e,7,w)},
bg(d,e){var w,v,u,t,s,r,q=this,p=new A.a0(0,0,0+e.a,0+e.b).gcO(),o=q.dx
if(o===!0){$.ay()
w=A.aY()
o=q.e
o=o.gq(o)
w.r=o
if(q.fx===B.v){v=q.ax
v.toString
v=!v}else v=!1
if(v){o=A.bI(o)
v=q.ax
v.toString
o=A.R(B.e.R(255*(v?0.14:0.08)),o.k()>>>16&255,o.k()>>>8&255,o.k()&255)
u=A.bI(w.r)
v=q.ax
v.toString
q.acX(d,p,7,o,A.R(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.js(p,7,w)
if(q.Q!=null)q.acZ(d,p,7)
t=A.aY()
o=q.dy
t.r=o.gq(o)
d.js(p,2.975,t)
o=q.ax
o.toString
if(!o)q.acY(d,p)}else{$.ay()
s=A.aY()
o=q.ax
o.toString
if(o){o=q.f
o.toString}else o=$.bQV()
o=o.gq(o)
s.r=o
if(q.fx===B.v){o=A.bI(o)
v=q.ax
v.toString
o=A.R(B.e.R(255*(v?0.14:0.08)),o.k()>>>16&255,o.k()>>>8&255,o.k()&255)
u=A.bI(s.r)
v=q.ax
v.toString
q.acX(d,p,7,o,A.R(B.e.R(255*(v?0.29:0.14)),u.k()>>>16&255,u.k()>>>8&255,u.k()&255))}else d.js(p,7,s)
if(q.Q!=null)q.acZ(d,p,7)
q.acY(d,p)}o=q.as
o.toString
if(o){$.ay()
r=A.aY()
r.b=B.ce
o=q.y
r.r=o.gq(o)
r.c=3
d.js(p,8.5,r)}}}
C.bwo.prototype={
P(){return"_RadioType."+this.b}}
C.Hm.prototype={
a2(){return new C.Xq(this.$ti.i("Xq<1>"))}}
C.Xq.prototype={
gae_(){var w,v=null
this.a.toString
w=this.d
if(w==null){w=A.mu(!0,v,!0,!0,v,v,!1)
this.d=w}return w},
gahX(){var w=this.a.db
return w},
gadm(){var w=this.a.cx
return w},
l(){var w=this.d
if(w!=null)w.l()
this.am()},
I(d){var w,v,u,t,s,r,q=this
switch(q.a.cy.a){case 0:break
case 1:switch(A.w(d).w.a){case 0:case 1:case 3:case 5:break
case 2:case 4:w=q.a
v=w.c
u=w.d
t=w.f
w=w.w
s=q.gae_()
q.a.toString
return new C.Fa(v,u,null,t,!1,!1,w,null,s,!1,q.gadm(),q.gahX(),null,q.$ti.i("Fa<1>"))}break}r=C.bNr(d)
w=q.a.c
v=q.gae_()
q.a.toString
u=q.gadm()
return C.bWc(!1,new C.bwm(q),q.gahX(),v,u,new A.bl(new C.bwn(q,r),x.F),!1,w,q.$ti.c)}}
C.DB.prototype={
a2(){return new C.apv(new C.apx($.ag()))}}
C.apv.prototype={
l(){this.d.l()
this.am()},
gahY(){return new A.bl(new C.bwl(this),x.n)},
P7(d,e){if(x.m.b(d))return A.cx(d,e,x.A)
if(!e.p(0,B.W))return d
return null},
I(a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=C.bNr(a8)
A.w(a8)
w=new C.bwf(a8,a6,a6,a6,a6,a6,a6,a6,a6,a6)
v=a5.a.c.gfR()
v.H(0,B.W)
u=a5.a.c.gfR()
u.K(0,B.W)
a5.a.toString
t=a5.gahY().a.$1(v)
if(t==null){s=a7.b
t=s==null?a6:s.a6(v)}s=t==null
if(s){r=w.gj6().a.$1(v)
r.toString
q=r}else q=t
a5.a.toString
p=a5.gahY().a.$1(u)
if(p==null){r=a7.b
p=r==null?a6:r.a6(u)}r=p==null
if(r){o=w.gj6().a.$1(u)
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
k=o}j=a5.a.c.gfR()
j.H(0,B.a1)
a5.a.toString
o=a7.c
m=o==null?a6:o.a6(j)
i=m
if(i==null){m=w.gdM().a.$1(j)
m.toString
i=m}h=a5.a.c.gfR()
h.H(0,B.a4)
a5.a.toString
m=o==null?a6:o.a6(h)
g=m
if(g==null){m=w.gdM().a.$1(h)
m.toString
g=m}v.H(0,B.ad)
a5.a.toString
m=o==null?a6:o.a6(v)
if(m==null){s=s?a6:t.fO(31)
f=s}else f=m
if(f==null){s=w.gdM().a.$1(v)
s.toString
f=s}u.H(0,B.ad)
a5.a.toString
s=o==null?a6:o.a6(u)
if(s==null){s=r?a6:p.fO(31)
e=s}else e=s
if(e==null){s=w.gdM().a.$1(u)
s.toString
e=s}s=a5.a.c
if(s.nR$!=null){g=s.gfR().p(0,B.W)?f:e
i=a5.a.c.gfR().p(0,B.W)?f:e}d=a5.a.z
a0=w.gfG()
switch(d.a){case 0:s=B.CN
break
case 1:s=B.CM
break
default:s=a6}a1=s.ae(0,new A.y(a0.a,a0.b).aM(0,4))
s=a5.P7(a5.a.as,v)
a2=s==null?a5.P7(a7.w,v):s
if(a2==null)a2=new A.aR(q,2,B.r,0)
s=a5.P7(a5.a.as,u)
a3=s==null?a5.P7(a7.w,u):s
if(a3==null)a3=new A.aR(n,2,B.r,0)
a5.a.toString
s=a7.x
s=s==null?a6:s.a6(v)
a4=s
if(a4==null)a4=4.5
s=a5.d
r=a5.a.c.j2$
r===$&&A.b()
s.sdS(0,r)
r=a5.a.c.lw$
r===$&&A.b()
s.sK1(r)
r=a5.a.c.mS$
r===$&&A.b()
s.sa6_(r)
r=a5.a.c.mR$
r===$&&A.b()
s.sa60(r)
s.sa4I(e)
s.sa5Z(f)
s.stT(g)
s.sq3(i)
a5.a.toString
r=a7.d
s.sl4(r==null?20:r)
s.sIt(a5.a.c.nR$)
s.sqa(a5.a.c.gfR().p(0,B.a1))
s.sT6(a5.a.c.gfR().p(0,B.a4))
s.sHy(q)
s.sJ7(n)
s.sb5d(l)
s.sbcJ(k)
s.sa1W(a2)
s.sa4J(a3)
s.sbd0(a4)
return A.jK(a6,a6,a6,s,a1)}}
C.apx.prototype={
sbcJ(d){if(J.f(this.dx,d))return
this.dx=d
this.an()},
sb5d(d){if(J.f(this.dy,d))return
this.dy=d
this.an()},
sa4J(d){if(J.f(this.fr,d))return
this.fr=d
this.an()},
sa1W(d){if(J.f(this.fx,d))return
this.fx=d
this.an()},
sbd0(d){if(this.fy===d)return
this.fy=d
this.an()},
bg(d,e){var w,v,u,t,s,r,q,p=this
p.a5J(d,e.le(B.u))
w=new A.a0(0,0,0+e.a,0+e.b).gcO()
v=w.a
u=w.b
t=new A.a0(v,u,v+16,u+16).qk(0,-8,-8)
$.ay()
s=A.aY()
u=p.dx
u.toString
v=p.dy
v.toString
s.r=A.ae(u,v,p.a.gq(0)).gq(0)
s.b=B.dr
d.js(w,8,s)
v=p.fr
v.toString
u=p.fx
u.toString
new A.ho(0,A.ca(v,u,p.a.gq(0))).bg(d,t)
v=p.a
if(v.gbQ(0)!==B.aC){r=A.aY()
r.b=B.dr
u=p.f
u.toString
q=p.e
q.toString
r.r=A.ae(u,q,v.gq(0)).gq(0)
v=p.fy
v.toString
d.js(w,v*p.a.gq(0),r)}}}
C.bwf.prototype={
ga0k(){var w,v=this,u=v.z
if(u===$){w=A.w(v.y)
v.z!==$&&A.b7()
v.z=w
u=w}return u},
gl8(){var w,v=this,u=v.Q
if(u===$){w=v.ga0k()
v.Q!==$&&A.b7()
u=v.Q=w.ax}return u},
gj6(){return new A.bl(new C.bwg(this),x.k)},
gdM(){return new A.bl(new C.bwh(this),x.k)},
gn0(){return this.ga0k().f},
gfG(){return this.ga0k().Q},
gcJ(d){return new A.bK(B.J,x.U)}}
C.bwp.prototype={
P(){return"_RadioType."+this.b}}
C.Hn.prototype={
a2(){return new C.K6(null,this.$ti.i("K6<1>"))}}
C.K6.prototype={
gaZP(){var w=this.e
return w===$?this.e=new C.apy(this):w},
gS1(){var w=this.vY$
w=w==null?null:w.ga7C()
return w==null?this.a.d:w},
ga0l(){this.a.toString
return!0},
aRI(){var w=this,v=w.a.c,u=w.gS1()
if(v===u)return
w.IS(v===w.gS1()?null:v)},
IS(d){var w=this.vY$
if(w!=null)w.gn2().$1(d)
this.a.e.$1(d)},
cR(){var w,v=this
v.ej()
w=v.c
w.toString
v.sK6(C.cfE(w,v.$ti.c))},
l(){this.sK6(null)
var w=this.d
if(w!=null)w.l()
this.am()},
I(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a
n.toString
switch(0){case 0:w=p.gaZP()
v=w.a.gS1()
u=p.a.w
t=new A.Ab(!0,new C.Hm(n.c,v,o,!1,u,o,B.f8,o,o,o,!1,!1,w,D.aVf,p.ga0l(),o,o,o,o,p.$ti.i("Hm<1>")),o)
break}A.P7(d)
n=p.a
A:{n=new A.aU(t,n.ay)
break A}A.w(d)
C.bNr(d)
w=p.a
s=w.w
v=w.at
w=w.ax
u=p.ga0l()
r=p.ga0l()?p.gaRH():o
q=p.d
if(q==null){q=A.mu(!0,o,!0,!0,o,o,!1)
p.d=q}return new A.ty(A.kY(!1,o,o,o,u,q,o,o,!1,o,n.a,o,o,o,o,r,!1,s,o,o,o,w,o,v,o,n.b,o),o)}}
C.apy.prototype={
ga7C(){return this.a.gS1()},
gn2(){return this.a.gyx()},
bhe(d){},
bj_(d){}}
C.a04.prototype={}
C.ad5.prototype={}
C.QI.prototype={
sK6(d){var w=this,v=w.vY$
if(v!=d)if(v!=null)v.bj_(w)
w.vY$=d
if(d!=null)d.bhe(w)}}
C.C3.prototype={
a2(){var w=null
return new C.K7(w,$,$,$,$,$,$,$,$,B.cJ,$,w,!1,!1,w,w,this.$ti.i("K7<1>"))},
BS(d,e){return this.w.$2(d,e)}}
C.K7.prototype={
ak(){this.sK6(this.a.y)
this.aCb()},
aZT(d){var w,v
if(d===!1)return
w=this.vY$
if(d===!0){w.toString
v=this.a.c
w.gn2().$1(v)}else w.gn2().$1(null)},
bl(d){var w=this
w.bX(d)
w.sK6(w.a.y)
w.HE()},
l(){this.aCa()
this.sK6(null)},
gn2(){return this.vY$!=null?this.gaZS():null},
gKu(){this.a.toString
return!1},
gq(d){var w=this.a.c,v=this.vY$
return w===(v==null?null:v.ga7C())},
gnY(){return this.a.x},
I(d){var w,v,u,t,s=this,r=null,q=r,p=r
switch(A.bB().a){case 0:case 1:case 3:case 5:break
case 2:case 4:q=s.gq(0)
w=s.gq(0)
if(!w){w=A.cH(d,B.xe,x.a)
w.toString
p=w.gcA()}break}w=s.gq(0)
v=s.a
u=v.f
t=v.d
return A.bW(r,r,w,s.b6m(!1,v.BS(d,s),u,t),!1,r,r,r,!1,r,!1,r,r,r,p,r,r,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,B.a_,r)}}
C.KF.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.KG.prototype={
ak(){var w,v=this,u=null
v.aH()
w=A.cv(u,B.N,u,1,!v.gq(0)?0:1,v)
v.kM$=w
v.j2$=A.cL(B.e0,w,B.eT)
w=A.cv(u,v.yp$,u,1,u,v)
v.lv$=w
v.lw$=A.cL(B.b3,w,u)
w=A.cv(u,B.hu,u,1,v.mU$||v.mT$?1:0,v)
v.oR$=w
v.mR$=A.cL(B.b3,w,u)
w=A.cv(u,B.hu,u,1,v.mU$||v.mT$?1:0,v)
v.oS$=w
v.mS$=A.cL(B.b3,w,u)},
l(){var w=this,v=w.kM$
v===$&&A.b()
v.l()
v=w.j2$
v===$&&A.b()
v.l()
v=w.lv$
v===$&&A.b()
v.l()
v=w.lw$
v===$&&A.b()
v.l()
v=w.oR$
v===$&&A.b()
v.l()
v=w.mR$
v===$&&A.b()
v.l()
v=w.oS$
v===$&&A.b()
v.l()
v=w.mS$
v===$&&A.b()
v.l()
w.aC9()}}
C.a08.prototype={}
var z=a.updateTypes(["ah<~>()","kj(X<i,@>)","~()","A2(P)","z8(P)","DA(P,k2<W>)","DB(P,k2<W>)","~(H?)","~(L?)"])
C.aCZ.prototype={
$0(){return C.aCv(this.a,this.b)},
$S:17}
C.aCY.prototype={
$0(){return C.aCu(this.b,this.a,this.c)},
$S:334}
C.aCI.prototype={
$0(){return C.aCl(this.b,this.a)},
$S:44}
C.aDf.prototype={
$0(){return C.aCE(this.c,this.b,this.a)},
$S:44}
C.aCS.prototype={
$0(){return C.aCq(this.c,this.b,this.a)},
$S:44}
C.aCN.prototype={
$0(){return C.aCo(this.b,this.a)},
$S:44}
C.bak.prototype={
$1(d){var w=J.Q(d)
return B.c.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bal.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iM(v,w==null?"":w)},
$S:20}
C.bam.prototype={
$1(d){return this.a.VB(J.e(d,"filial_id"))},
$S:64}
C.ban.prototype={
$0(){var w=this.a
w.r=this.b
w.as=!1},
$S:0}
C.bao.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bat.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bau.prototype={
$0(){return A.A(["filial","N/A"],x.N,x.z)},
$S:18}
C.bap.prototype={
$1(d){return d},
$S:140}
C.baq.prototype={
$1(d){return this.a.x.p(0,J.e(d,"id"))},
$S:2}
C.bar.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:64}
C.bab.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.baa.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aK
r=A.aX(r,B.r,s?3:1)
w=s?A.a([new A.aS(2,B.X,d.bE(0.3),B.u,8)],x.V):u
v=s?D.HV:u
return A.hJ(u,A.B(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bf),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.ba9(t,d),u,u,u,u,u,u)},
$S:335}
C.ba9.prototype={
$0(){var w=this.a
return w.t(new C.ba8(w,this.b))},
$S:0}
C.ba8.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.bah.prototype={
$1(d){var w=this.a
w.t(new C.bag(w,d))},
$S:39}
C.bag.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a7(0)},
$S:0}
C.bai.prototype={
$1(d){var w=this.a
w.t(new C.baf(w,d))},
$S:39}
C.baf.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.baj.prototype={
$1(d){var w=null,v=A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.u(12)
u=A.B(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cd,w,w,w)
v=J.de(d.b,new C.bae(this.a,this.b),x.M)
v=A.I(v,v.$ti.i("as.E"))
return new A.a4(B.aI,A.a_(A.a([u,B.a3,A.j8(B.cy,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:336}
C.bae.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.Q(d),p=A.br(q.h(d,"id"))
q=q.h(d,"name")
w=J.U(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.L:B.Q
return G.kP(r,B.J,B.h,u,t,r,new C.bad(q,p),v,B.l,r,r,new A.aR(s,1,B.r,-1))},
$S:z+1}
C.bad.prototype={
$1(d){var w=this.a
w.t(new C.bac(w,d,this.b))},
$S:13}
C.bac.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.bas.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bln.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.blo.prototype={
$0(){return A.A(["filial","N/A"],x.N,x.z)},
$S:18}
C.bkW.prototype={
$0(){return this.a.as=!1},
$S:0}
C.bl8.prototype={
$1(d){var w=J.Q(d)
return B.c.p(this.b,w.h(d,"role"))&&!J.f(w.h(d,"id"),this.a.a.d)},
$S:2}
C.bl9.prototype={
$2(d,e){var w,v=J.e(d,"name")
if(v==null)v=""
w=J.e(e,"name")
return J.iM(v,w==null?"":w)},
$S:20}
C.bla.prototype={
$1(d){return this.a.VB(J.e(d,"filial_id"))},
$S:64}
C.blb.prototype={
$0(){return this.a.at=!0},
$S:0}
C.blc.prototype={
$0(){return this.a.at=!1},
$S:0}
C.bld.prototype={
$1(d){return x.f.b(d)?A.br(J.e(d,"id")):A.br(d)},
$S:86}
C.ble.prototype={
$1(d){return A.br(d)},
$S:86}
C.blf.prototype={
$1(d){return d},
$S:140}
C.blg.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.blh.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:64}
C.bli.prototype={
$1(d){return d},
$S:140}
C.blj.prototype={
$1(d){return this.a.p(0,J.e(d,"id"))},
$S:2}
C.blk.prototype={
$1(d){return A.c0(J.e(d,"name"))},
$S:64}
C.bl_.prototype={
$1(d){if(d==null||B.d.aL(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bkZ.prototype={
$1(d){var w,v,u=null,t=this.a,s=J.f(t.Q,d),r=s?B.l:B.aK
r=A.aX(r,B.r,s?3:1)
w=s?A.a([new A.aS(2,B.X,d.bE(0.3),B.u,8)],x.V):u
v=s?D.HV:u
return A.hJ(u,A.B(u,v,B.j,u,u,new A.G(d,u,r,u,w,u,B.bf),u,40,u,u,u,u,40),B.K,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.bkY(t,d),u,u,u,u,u,u)},
$S:335}
C.bkY.prototype={
$0(){var w=this.a
return w.t(new C.bkX(w,this.b))},
$S:0}
C.bkX.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.bl5.prototype={
$1(d){var w=this.a
w.t(new C.bl4(w,d))},
$S:39}
C.bl4.prototype={
$0(){var w=this.a,v=this.b
v.toString
w.y=v
if(v)w.x.a7(0)},
$S:0}
C.bl6.prototype={
$1(d){var w=this.a
w.t(new C.bl3(w,d))},
$S:39}
C.bl3.prototype={
$0(){var w=this.b
w.toString
this.a.y=w},
$S:0}
C.bl7.prototype={
$1(d){var w=null,v=A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.u(12)
u=A.B(w,A.p("Filial "+d.a,w,w,w,w,w,A.S(w,w,B.l,w,w,w,w,w,w,w,w,12,w,w,B.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,w,B.cd,w,w,w)
v=J.de(d.b,new C.bl2(this.a,this.b),x.M)
v=A.I(v,v.$ti.i("as.E"))
return new A.a4(B.aI,A.a_(A.a([u,B.a3,A.j8(B.cy,v,8,8)],x.p),B.z,B.f,B.i,0,B.n),w)},
$S:336}
C.bl2.prototype={
$1(d){var w,v,u,t,s,r=null,q=J.Q(d),p=B.e.G(A.iH(q.h(d,"id")))
q=q.h(d,"name")
w=J.U(q==null?"Sem nome":q)
q=this.a
v=q.x.p(0,p)
u=A.p(w,r,r,r,r,r,r,r,r,r)
t=A.S(r,r,v?B.h:r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,!0,r,r,r,r,r,r,r,r)
if(v)s=B.l
else s=this.b?B.L:B.Q
return G.kP(r,B.J,B.h,u,t,r,new C.bl1(q,p),v,B.l,r,r,new A.aR(s,1,B.r,-1))},
$S:z+1}
C.bl1.prototype={
$1(d){var w=this.a
w.t(new C.bl0(w,d,this.b))},
$S:13}
C.bl0.prototype={
$0(){var w=this.c,v=this.a.x
if(this.b)v.H(0,w)
else v.K(0,w)},
$S:0}
C.bll.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.blm.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bs7.prototype={
$1(d){this.a.EX()},
$S:55}
C.brC.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.brt.prototype={
$0(){var w=this.a
w.w=this.b
w.Z9()},
$S:0}
C.brL.prototype={
$1(d){var w,v=J.Q(d),u=v.h(d,"titulo")
u=J.U(u==null?"":u)
v=v.h(d,"lembrete")
v=J.U(v==null?"":v)
w=this.a
return B.d.p(u.toLowerCase(),w)||B.d.p(v.toLowerCase(),w)},
$S:2}
C.brM.prototype={
$0(){},
$S:0}
C.brO.prototype={
$2(d,e){var w,v,u=this.a,t=J.Q(d),s=u.e.p(0,t.h(d,"id")),r=J.Q(e),q=u.e.p(0,r.h(e,"id"))
if(s&&!q)return-1
if(!s&&q)return 1
w=J.f(t.h(d,"feito"),!0)
v=J.f(r.h(e,"feito"),!0)
if(w&&!v)return 1
if(!w&&v)return-1
u=t.h(d,"titulo")
u=J.U(u==null?"":u)
r=r.h(e,"titulo")
return B.d.bY(u.toLowerCase(),J.U(r==null?"":r).toLowerCase())},
$S:20}
C.brS.prototype={
$1(d){return B.b.j(d)},
$S:76}
C.brJ.prototype={
$1(d){var w=this.a.a,v=w.c,u=w.d
w=w.e
return new C.A2(v,u,J.e(this.b,"id"),w,null)},
$S:z+3}
C.brK.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.brF.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.M(A.a([A.C(Aa.d7,B.t,w,w),B.Z,O.dt],u),B.k,B.f,B.i,0,w),s=A.p('Deseja excluir o lembrete "'+A.d(this.a)+'"?',w,w,w,w,w,w,w,w,w)
return A.dF(A.a([A.cF(B.bv,new C.brD(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dR(O.cI,new C.brE(d),A.cc(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:12}
C.brD.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.brE.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.brG.prototype={
$1(d){return A.br(J.e(d,"id"))},
$S:86}
C.brH.prototype={
$1(d){return d!==this.a.a.d},
$S:53}
C.brI.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.brN.prototype={
$1(d){return!J.f(J.e(d,"id"),this.a.a.d)},
$S:25}
C.brB.prototype={
$0(){this.a.r.be(0,B.V)},
$S:0}
C.brv.prototype={
$2(d,e){var w,v=this,u=null,t=v.b,s=A.S(u,u,B.aD,u,u,u,u,u,u,u,u,t?13:14,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u)
if(t)t=v.c?2:3
else t=v.d?u:5
w=v.d?B.a1t:B.au
return A.p(v.a,u,t,w,u,u,s,u,u,u)},
$S:880}
C.brw.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bru(w,this.b,this.c))},
$S:0}
C.bru.prototype={
$0(){var w=this.c,v=J.Q(w),u=this.a.Q
if(this.b)u.K(0,v.h(w,"id"))
else u.H(0,v.h(w,"id"))},
$S:0}
C.brx.prototype={
$0(){return this.a.Q5(J.e(this.b,"id"))},
$S:0}
C.bry.prototype={
$0(){return this.a.GD(this.b)},
$S:0}
C.brz.prototype={
$0(){return this.a.NA(this.b)},
$S:0}
C.brA.prototype={
$0(){return this.a.xi(this.b)},
$S:0}
C.brT.prototype={
$0(){var w=this.a,v=this.b,u=w.e.p(0,v)
w=w.e
if(u)w.K(0,v)
else w.H(0,v)},
$S:0}
C.brU.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.brP.prototype={
$1(d){return A.br(J.e(d,"id"))},
$S:86}
C.brQ.prototype={
$1(d){return d!==this.a.a.d},
$S:53}
C.brR.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.bs3.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bs2(w))},
$S:0}
C.bs2.prototype={
$0(){var w=this.a,v=w.y
w.y=!v
if(v)w.r.be(0,B.V)},
$S:0}
C.bs4.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.bs1(w))},
$S:0}
C.bs1.prototype={
$0(){var w=this.a
w.z=!w.z},
$S:0}
C.bs5.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.a===B.eS&&J.fl(this.a.w))return B.bg
if(e.c!=null){w=this.b
v=w.cy
return A.bw(A.a_(A.a([A.C(B.ax,A.R(B.e.R(76.5),v.k()>>>16&255,v.k()>>>8&255,v.k()&255),o,60),B.S,A.p("Erro ao carregar lembretes",o,o,o,o,o,w.ok.w,o,o,o)],x.p),B.k,B.az,B.i,0,B.n),o,o)}w=this.a
if(w.x.length===0){v=w.c
v.toString
u=A.w(v)
w=w.r.a.a.length===0
t=!w
v=t?S.eZ:D.ae3
s=u.cy
v=A.C(v,A.R(B.e.R(76.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255),o,80)
r=t?"Nenhum lembrete encontrado":"Nenhum lembrete criado"
q=u.ok
p=q.r
v=A.a([v,B.S,A.p(r,o,o,o,o,o,p==null?o:p.aN(s),o,o,o),B.a3],x.p)
if(w){w=q.z
v.push(A.p("Comece criando seu primeiro lembrete",o,o,o,o,o,w==null?o:w.aN(A.R(B.e.R(178.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)),o,o,o))}return A.bw(A.a_(v,B.k,B.az,B.i,0,B.n),o,o)}return A.lI(new C.bs0(w))},
$S:106}
C.bs0.prototype={
$2(d,e){var w,v,u,t=e.b,s=this.a
if(s.z){if(t>=1400)w=4
else if(t>=1000)w=3
else w=t>=600?2:1
v=s.x
u=A.a7(v).i("a5<1,cT>")
s=A.I(new A.a5(v,new C.brX(s,(t-(w+1)*16)/w),u),u.i("as.E"))
return A.cX(A.j8(B.cy,s,16,16),null,B.K,B.E,null,null,B.ag)}else return A2.jU(new C.brY(s),s.x.length,B.E,!1)},
$S:881}
C.brX.prototype={
$1(d){var w=null,v=this.a
return A.d3(A.hJ(w,v.aaK(d,!0),B.K,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.brW(v),w,w,w,w,w,w),w,this.b)},
$S:882}
C.brW.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new C.brV(w))},
$S:0}
C.brV.prototype={
$0(){this.a.z=!1},
$S:0}
C.brY.prototype={
$2(d,e){var w=this.a
return w.aaK(w.x[e],!1)},
$S:58}
C.bs6.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
r=A.du(new C.brZ(s),null,x.z)
w=3
return A.c(A.ap(t.b,!1).ei(r),$async$$0)
case 3:if(s.c==null){w=1
break}s.t(new C.bs_(s))
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:7}
C.brZ.prototype={
$1(d){var w=this.a.a
return new C.z8(w.c,w.d,w.e,null)},
$S:z+4}
C.bs_.prototype={
$0(){var w=this.a
w.d=w.qG()},
$S:0}
C.bgw.prototype={
$1(d){var w=A.cx(this.a.a.f,d,x.Q)
if(w==null){w=d.p(0,B.T)
w=!w?B.mh:B.eN}return w},
$S:70}
C.bgv.prototype={
$2(d,e){var w=this.a,v=w.a
return new C.DA(e,v.x,null,null,v.Q,!1,w.gai_(),w.gahZ().gdz(),null)},
$S:z+5}
C.bwk.prototype={
$1(d){var w
if(d.p(0,B.T)){w=$.bQV()
this.a.c.toString
return w}if(d.p(0,B.W)){w=this.a.a.d
return w}this.a.a.toString
return B.h},
$S:6}
C.bwj.prototype={
$1(d){var w,v
if(d.p(0,B.T)&&d.p(0,B.W)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.FO.eo(w)
return w}if(d.p(0,B.W)){w=this.a
v=w.a.f
w=w.c
w.toString
w=B.FR.eo(w)
return w}return B.h},
$S:6}
C.bwi.prototype={
$1(d){var w
if((d.p(0,B.W)||d.p(0,B.a1))&&!d.p(0,B.T))return B.J
if(d.p(0,B.T)){w=this.a.c
w.toString
w=D.a9j.eo(w)
return w}w=this.a.c
w.toString
w=D.a9p.eo(w)
return w},
$S:6}
C.bwn.prototype={
$1(d){var w=A.cx(this.a.a.f,d,x.Q)
if(w==null)w=null
return w==null?A.cx(B.fk,d,x.Y):w},
$S:70}
C.bwm.prototype={
$2(d,e){var w=this.a.a
return new C.DB(e,w.w,w.x,w.as,null,w.at,w.ax,null,w.y,w.dx,w.dy,w.fr,null)},
$S:z+6}
C.bwl.prototype={
$1(d){if(d.p(0,B.T))return null
if(d.p(0,B.W))return this.a.a.d
return null},
$S:26}
C.bwg.prototype={
$1(d){var w,v,u=this
if(d.p(0,B.W)){if(d.p(0,B.T)){w=u.a.gl8().k3
return A.R(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl8().b
if(d.p(0,B.a4))return u.a.gl8().b
if(d.p(0,B.a1))return u.a.gl8().b
return u.a.gl8().b}if(d.p(0,B.T)){w=u.a.gl8().k3
return A.R(97,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.ad))return u.a.gl8().k3
if(d.p(0,B.a4))return u.a.gl8().k3
if(d.p(0,B.a1))return u.a.gl8().k3
w=u.a.gl8()
v=w.rx
return v==null?w.k3:v},
$S:6}
C.bwh.prototype={
$1(d){var w,v=this
if(d.p(0,B.W)){if(d.p(0,B.ad)){w=v.a.gl8().k3
return A.R(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a4))return v.a.gl8().b.bE(0.08)
if(d.p(0,B.a1))return v.a.gl8().b.bE(0.1)
return B.J}if(d.p(0,B.ad))return v.a.gl8().b.bE(0.1)
if(d.p(0,B.a4)){w=v.a.gl8().k3
return A.R(20,w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}if(d.p(0,B.a1)){w=v.a.gl8().k3
return A.R(B.e.R(25.5),w.k()>>>16&255,w.k()>>>8&255,w.k()&255)}return B.J},
$S:6}
C.bJP.prototype={
$1(d){var w=this
return d.vi("PATCH",w.a,w.b,w.c,w.d)},
$S:113};(function aliases(){var w=C.ZX.prototype
w.aAZ=w.l
w=C.a_v.prototype
w.aBx=w.l
w=C.a_M.prototype
w.aBQ=w.l
w=C.a_N.prototype
w.aBR=w.l
w=C.KF.prototype
w.aC9=w.l
w=C.KG.prototype
w.aCb=w.ak
w.aCa=w.l})();(function installTearOffs(){var w=a._instance_0u,v=a._instance_1u
w(C.Uv.prototype,"gaHb","x9",0)
w(C.VJ.prototype,"gaM5","uZ",0)
var u
w(u=C.WE.prototype,"gago","aVx",2)
w(u,"gaEY","EX",0)
w(u=C.K6.prototype,"gaRH","aRI",2)
v(u,"gyx","IS",7)
v(C.K7.prototype,"gaZS","aZT",8)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.d_,[C.aCZ,C.aCY,C.aCI,C.aDf,C.aCS,C.aCN,C.ban,C.bao,C.bau,C.ba9,C.ba8,C.bag,C.baf,C.bac,C.bas,C.blo,C.bkW,C.blb,C.blc,C.bkY,C.bkX,C.bl4,C.bl3,C.bl0,C.bll,C.blm,C.brC,C.brt,C.brM,C.brK,C.brD,C.brE,C.brI,C.brB,C.brw,C.bru,C.brx,C.bry,C.brz,C.brA,C.brT,C.brU,C.brR,C.bs3,C.bs2,C.bs4,C.bs1,C.brW,C.brV,C.bs6,C.bs_])
u(A.W,[C.z8,C.A2,C.wi,C.Fa,C.DA,C.Hm,C.DB,C.Hn,C.C3])
u(A.a9,[C.ZX,C.a_v,C.a_M,C.V3,C.apu,C.Xq,C.apv,C.a04,C.KF])
t(C.Uv,C.ZX)
u(A.d9,[C.bak,C.bam,C.bat,C.bap,C.baq,C.bar,C.bab,C.baa,C.bah,C.bai,C.baj,C.bae,C.bad,C.bln,C.bl8,C.bla,C.bld,C.ble,C.blf,C.blg,C.blh,C.bli,C.blj,C.blk,C.bl_,C.bkZ,C.bl5,C.bl6,C.bl7,C.bl2,C.bl1,C.bs7,C.brL,C.brS,C.brJ,C.brF,C.brG,C.brH,C.brN,C.brP,C.brQ,C.brX,C.brZ,C.bgw,C.bwk,C.bwj,C.bwi,C.bwn,C.bwl,C.bwg,C.bwh,C.bJP])
u(A.f3,[C.bal,C.bl9,C.brO,C.brv,C.bs5,C.bs0,C.brY,C.bgv,C.bwm])
t(C.VJ,C.a_v)
t(C.a_N,C.a_M)
t(C.WE,C.a_N)
u(A.xE,[C.apw,C.apx])
u(A.m2,[C.bwo,C.bwp])
t(C.bwf,A.Ho)
t(C.K6,C.a04)
u(A.H,[C.ad5,C.QI])
t(C.apy,C.ad5)
t(C.KG,C.KF)
t(C.a08,C.KG)
t(C.K7,C.a08)
w(C.ZX,A.co)
w(C.a_v,A.co)
w(C.a_M,A.co)
w(C.a_N,T.iX)
v(C.a04,C.QI)
w(C.KF,A.co)
w(C.KG,A.k2)
v(C.a08,C.QI)})()
A.dC(b.typeUniverse,JSON.parse('{"z8":{"W":[],"o":[]},"Uv":{"a9":["z8"]},"A2":{"W":[],"o":[]},"VJ":{"a9":["A2"]},"wi":{"W":[],"o":[]},"WE":{"a9":["wi"]},"Fa":{"W":[],"o":[]},"DA":{"W":[],"o":[]},"V3":{"a9":["Fa<1>"]},"apu":{"a9":["DA"]},"apw":{"bx":[],"aL":[]},"Hm":{"W":[],"o":[]},"DB":{"W":[],"o":[]},"Xq":{"a9":["Hm<1>"]},"apv":{"a9":["DB"]},"apx":{"bx":[],"aL":[]},"Hn":{"W":[],"o":[]},"K6":{"a9":["Hn<1>"]},"ckN":{"bS":[],"bF":[],"o":[]},"C3":{"W":[],"o":[]},"K7":{"k2":["C3<1>"],"a9":["C3<1>"]},"cfF":{"bS":[],"bF":[],"o":[]}}'))
A.bDU(b.typeUniverse,JSON.parse('{"apy":1,"a04":1,"ad5":1,"QI":1,"KF":1,"KG":1,"a08":1}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/lembrete/"}
var x=(function rtii(){var w=A.Y
return{M:w("kj"),V:w("v<aS>"),O:w("v<N>"),X:w("v<X<i,@>>"),s:w("v<i>"),E:w("v<d7>"),p:w("v<o>"),t:w("v<z>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),j:w("J<@>"),P:w("X<i,@>"),f:w("X<@,@>"),b:w("a5<N,Aw>"),Y:w("er"),T:w("cfF"),I:w("x4"),N:w("i"),l:w("o"),U:w("bK<N>"),m:w("cV<@>"),a:w("b4"),q:w("f0"),k:w("bl<N>"),F:w("bl<er>"),n:w("bl<N?>"),y:w("L"),z:w("@"),S:w("z"),A:w("aR?"),g:w("J<@>?"),h:w("X<i,@>?"),Q:w("er?"),R:w("H?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9j=new A.e8(B.d4,null,null,B.d4,B.d4,B.d4,B.d4,B.d4,B.d4,B.d4,B.d4)
D.a9p=new A.e8(B.fL,null,null,B.fL,B.d4,B.fL,B.d4,B.fL,B.d4,B.fL,B.d4)
D.abb=new A.aB(16,12,12,8)
D.Hk=new A.ac(58612,"MaterialIcons",!1)
D.adI=new A.ac(59061,"MaterialIcons",!0)
D.ae3=new A.ac(61999,"MaterialIcons",!0)
D.HG=new A.ac(62031,"MaterialIcons",!1)
D.aea=new A.ac(62167,"MaterialIcons",!1)
D.HK=new A.ac(62328,"MaterialIcons",!1)
D.HV=new A.bt(B.ih,20,B.h,null,null)
D.afh=new A.bt(D.Hk,16,B.aD,null,null)
D.a7m=new A.N(1,1,0.7568627450980392,0.027450980392156862,B.q)
D.a7k=new A.N(1,0,0.5882352941176471,0.5333333333333333,B.q)
D.a8w=new A.N(1,1,0.3411764705882353,0.13333333333333333,B.q)
D.IP=w([B.FC,D.a7m,D.a7k,A_.Fy,D.a8w,B.FB],x.O)
D.aOn=new A.aa("SALVAR LEMBRETE",null,V.hS,null,null,null,null,null,null,null,null)
D.am9=w([A0.Ae,B.Z,D.aOn],x.p)
D.af4=new A.bt(B.hz,14,B.h,null,null)
D.aOd=new A.aa("Feito",null,P.op,null,null,null,null,null,null,null,null)
D.amz=w([D.af4,B.aO,D.aOd],x.p)
D.aCc=new A.lQ(B.bn,B.f,B.U,B.k,null,B.n,null,0,D.amz,null)
D.a1y=new A.aa("S\xf3 para mim",null,null,null,null,null,null,null,null,null,null)
D.aLY=new A.aa("Novo Lembrete",null,B.b7,null,null,null,null,null,null,null,null)
D.aMs=new A.aa("Editar Lembrete",null,B.b7,null,null,null,null,null,null,null,null)
D.aMy=new A.aa("Novo lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1H=new A.aa("Compartilhar",null,null,null,null,null,null,null,null,null,null)
D.a1J=new A.aa("Apenas voc\xea poder\xe1 ver este lembrete",null,null,null,null,null,null,null,null,null,null)
D.a1K=new A.aa("Selecione os usu\xe1rios que podem ver",null,null,null,null,null,null,null,null,null,null)
D.aVf=new C.bwo(0,"material")
D.aWm=new C.bwp(0,"material")})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cAE","bQV",()=>B.h.bE(0.5))})()};
(a=>{a["Z4k4yjYHb4ROivE/Tl73r67UWsE="]=a.current})($__dart_deferred_initializers__);