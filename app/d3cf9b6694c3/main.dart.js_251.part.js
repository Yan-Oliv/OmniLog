((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Z,A_,A0,A1,A2,A3,P,A4,Q,R,S,F,I,E,K,A5,A6,A7,A8,A9,T,Aa,Ab,L,M,N,O,G,U,C={
a3x(d){return C.cbe(d)},
cbe(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o
var $async$a3x=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(A.pV("consultas",new C.aD7(d),null,"consultas",new C.aD8(d)),$async$a3x)
case 7:q=f
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.J(o)
A.d(r)
q=A.a([],x.t)
u=q
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$a3x,v)},
aCC(d){return C.caL(d)},
caL(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCC=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=A.aK("https://api-omnilog.omnyatech.com.br/api/consultas/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aCC)
case 7:q=f
p=new A.ai(Date.now(),0,!1)
p.bn(r)
m=q
o=H.jg(A.b5(A.b4(m.e)).al(0,m.w))
m=q.b
if(m>=200&&m<300&&H.Ej(o)){m=A.by(J.e(o,"data"),!0,x.P)
u=m
w=1
break}m=A.at(o!=null&&J.e(o,"message")!=null?J.e(o,"message"):"Erro desconhecido (Status: "+q.b+")")
throw A.i(m)
t=2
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
return A.m($async$aCC,v)},
aD6(d,e){return C.cbd(d,e)},
cbd(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aD6=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.h+e,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aD6)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bn(r)
m=q.b
if(m>=200&&m<300){m=q
o=H.jg(A.b5(A.b4(m.e)).al(0,m.w))
if(x.P.b(o))if(J.dA(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
u=m
w=1
break}else if(J.dA(o,"id")){u=o
w=1
break}A.d(o)
u=o
w=1
break}else{q.toString
m=q
A.b5(A.b4(m.e)).al(0,m.w)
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
return A.m($async$aD6,v)},
a3v(d,e){return C.cb5(d,e)},
cb5(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a3v=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.h+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Ak.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$a3v)
case 6:r=g
q=new A.ai(Date.now(),0,!1)
q.bn(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b5(A.b4(o.e)).al(0,o.w)
o=A.at("Erro "+r.b+": "+J.dU(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.J(l)
o=A.at("Erro ao deletar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$a3v,v)},
aCT(d,e){return C.cb_(d,e)},
cb_(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCT=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK("https://api-omnilog.omnyatech.com.br/api/consultas",0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
o=A.C(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.f2(m,B.N.fV(e,null),o),$async$aCT)
case 6:r=g
q=new A.ai(Date.now(),0,!1)
q.bn(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b5(A.b4(o.e)).al(0,o.w)
o=A.at("Erro "+r.b+": "+J.dU(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.J(l)
o=A.at("Erro ao criar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCT,v)},
aDr(d,e,f){return C.cbp(d,e,f)},
cbp(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aDr=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aK(y.h+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
o=A.C(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.nd(m,B.N.fV(f,null),o),$async$aDr)
case 6:r=h
q=new A.ai(Date.now(),0,!1)
q.bn(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b5(A.b4(o.e)).al(0,o.w)
o=A.at("Erro "+r.b+": "+J.dU(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.J(l)
o=A.at("Erro na atualiza\xe7\xe3o da consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aDr,v)},
Mu(d,e,f){return C.cbq(d,e,f)},
cbq(a2,a3,a4){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Mu=A.j(function(a5,a6){if(a5===1){t.push(a6)
w=u}for(;;)switch(w){case 0:a0=A.aK(y.h+a3,0,null)
u=3
m="Bearer "+a2
l=x.N
w=6
return A.c(A.dC(a0,A.C(["Authorization",m],l,l)),$async$Mu)
case 6:s=a6
k=s.b
if(!(k>=200&&k<300)){m=A.at("Erro ao buscar consulta: "+J.dU(s))
throw A.i(m)}k=s
r=H.jg(A.b5(A.b4(k.e)).al(0,k.w))
q=null
k=x.P
if(k.b(r))if(J.dA(r,"success")&&J.f(J.e(r,"success"),!0))q=k.a(J.e(r,"data"))
else if(J.dA(r,"id"))q=r
else{m=A.at("Estrutura de resposta inesperada: "+A.d(r))
throw A.i(m)}else{m=A.at("Resposta n\xe3o \xe9 um mapa: "+J.aw(r).j(0))
throw A.i(m)}A.d(q)
k=J.e(q,"motorista")
if(k==null)k=""
j=a4.h(0,"buony")
if(j==null)j=J.e(q,"buony")
i=J.e(q,"consulta")
if(i==null)i=""
h=J.e(q,"destino")
if(h==null)h=""
g=J.e(q,"cliente_id")
if(g==null)g=0
f=a4.h(0,"status")
if(f==null)f=J.e(q,"status")
e=J.e(q,"observacao")
p=A.C(["motorista",k,"buony",j,"consulta",i,"destino",h,"cliente_id",g,"status",f,"observacao",e==null?"":e],l,x.z)
A.d(p)
m=A.C(["Content-Type","application/json","Authorization",m],l,l)
w=7
return A.c(A.nd(a0,B.N.fV(p,null),m),$async$Mu)
case 7:o=a6
o.toString
m=o.b
if(!(m>=200&&m<300)){m=A.at("Erro ao atualizar consulta: "+J.dU(o))
throw A.i(m)}u=1
w=5
break
case 3:u=2
a1=t.pop()
n=A.J(a1)
A.d(n)
m=A.at("Erro na atualiza\xe7\xe3o parcial da consulta: "+A.d(n))
throw A.i(m)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Mu,v)},
aD7:function aD7(d){this.a=d},
aD8:function aD8(d){this.a=d},
z9:function z9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Ux:function Ux(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=g
_.Q=h
_.as=!0
_.at=i
_.ax=j
_.ay=k
_.ch=l
_.cM$=m
_.a9$=n
_.c=_.a=null},
b9P:function b9P(d,e){this.a=d
this.b=e},
b9Q:function b9Q(d,e){this.a=d
this.b=e},
b9R:function b9R(d){this.a=d},
b9S:function b9S(d,e,f){this.a=d
this.b=e
this.c=f},
b9T:function b9T(d){this.a=d},
b9U:function b9U(){},
b9x:function b9x(d){this.a=d},
b9C:function b9C(d){this.a=d},
b9D:function b9D(){},
b9E:function b9E(d){this.a=d},
b9B:function b9B(d,e){this.a=d
this.b=e},
b9H:function b9H(){},
b9I:function b9I(d,e){this.a=d
this.b=e},
b9J:function b9J(d){this.a=d},
b9A:function b9A(d,e){this.a=d
this.b=e},
b9K:function b9K(){},
b9L:function b9L(){},
b9M:function b9M(d){this.a=d},
b9z:function b9z(d,e){this.a=d
this.b=e},
b9N:function b9N(){},
b9O:function b9O(){},
b9F:function b9F(d){this.a=d},
b9y:function b9y(d,e){this.a=d
this.b=e},
b9G:function b9G(){},
a_3:function a_3(){},
cbv(d,e,f,g){return new C.vE(e,f,g,d,null)},
vE:function vE(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
V1:function V1(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=null
_.e=d
_.f=$
_.r=!1
_.w=""
_.x=null
_.z=_.y=!1
_.Q=e
_.as=f
_.at=g
_.ax=h
_.ay=i
_.fq$=j
_.fs$=k
_.cM$=l
_.a9$=m
_.c=_.a=null},
bfZ:function bfZ(d){this.a=d},
bg_:function bg_(d,e){this.a=d
this.b=e},
bgs:function bgs(d){this.a=d},
bgt:function bgt(d){this.a=d},
bgr:function bgr(d){this.a=d},
bfM:function bfM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfK:function bfK(d,e){this.a=d
this.b=e},
bfL:function bfL(d,e,f){this.a=d
this.b=e
this.c=f},
bfJ:function bfJ(){},
bfX:function bfX(d,e){this.a=d
this.b=e},
bfY:function bfY(d){this.a=d},
bfV:function bfV(){},
bfT:function bfT(d){this.a=d},
bfU:function bfU(d){this.a=d},
bfW:function bfW(d,e){this.a=d
this.b=e},
bg8:function bg8(d){this.a=d},
bg7:function bg7(d){this.a=d},
bg6:function bg6(d,e){this.a=d
this.b=e},
bg9:function bg9(d){this.a=d},
bga:function bga(){},
bgb:function bgb(d,e,f){this.a=d
this.b=e
this.c=f},
bgc:function bgc(d){this.a=d},
bg2:function bg2(d,e){this.a=d
this.b=e},
bg1:function bg1(d,e){this.a=d
this.b=e},
bg0:function bg0(d,e){this.a=d
this.b=e},
bg3:function bg3(d){this.a=d},
bg4:function bg4(){},
bg5:function bg5(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfN:function bfN(d){this.a=d},
bfO:function bfO(d){this.a=d},
bfQ:function bfQ(d){this.a=d},
bfR:function bfR(){},
bfS:function bfS(d){this.a=d},
bfF:function bfF(d){this.a=d},
bfI:function bfI(d){this.a=d},
bfH:function bfH(d,e,f){this.a=d
this.b=e
this.c=f},
bfG:function bfG(){},
bgn:function bgn(d){this.a=d},
bgm:function bgm(d){this.a=d},
bgo:function bgo(d){this.a=d},
bgp:function bgp(d,e,f){this.a=d
this.b=e
this.c=f},
bgl:function bgl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bge:function bge(d,e){this.a=d
this.b=e},
bgd:function bgd(d,e,f){this.a=d
this.b=e
this.c=f},
bgf:function bgf(d,e){this.a=d
this.b=e},
bgg:function bgg(d,e){this.a=d
this.b=e},
bgh:function bgh(d,e){this.a=d
this.b=e},
bgi:function bgi(d,e){this.a=d
this.b=e},
bgq:function bgq(d,e){this.a=d
this.b=e},
bgj:function bgj(d){this.a=d},
bgk:function bgk(d){this.a=d},
a_l:function a_l(){},
a_m:function a_m(){},
A4:function A4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.x=i
_.a=j},
VN:function VN(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.Q=_.z=_.y=_.x=null
_.at=_.as=""
_.ax=!0
_.ay=i
_.ch=j
_.CW=k
_.cx=l
_.cM$=m
_.a9$=n
_.c=_.a=null},
bls:function bls(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blq:function blq(d){this.a=d},
blr:function blr(){},
blt:function blt(d,e){this.a=d
this.b=e},
blg:function blg(d){this.a=d},
blh:function blh(){},
bli:function bli(d){this.a=d},
blf:function blf(d,e){this.a=d
this.b=e},
blj:function blj(d,e){this.a=d
this.b=e},
blk:function blk(d){this.a=d},
ble:function ble(d,e){this.a=d
this.b=e},
bll:function bll(){},
blm:function blm(d){this.a=d},
bld:function bld(d,e){this.a=d
this.b=e},
bln:function bln(){},
blo:function blo(d){this.a=d},
blc:function blc(d,e){this.a=d
this.b=e},
blp:function blp(d){this.a=d},
a_D:function a_D(){},
c9A(d){$.rE.a74($.rE,new C.azb(d,new A.ai(Date.now(),0,!1).t_(-15e6)))},
azb:function azb(d,e){this.a=d
this.b=e}},D,Ac,Ad,Ae,V,W,Af,Ag,Ah,Ai,Aj,Ak,X,Y,H,Al
J=c[1]
A=c[0]
B=c[2]
Z=c[72]
A_=c[127]
A0=c[92]
A1=c[119]
A2=c[60]
A3=c[122]
P=c[53]
A4=c[77]
Q=c[44]
R=c[112]
S=c[116]
F=c[107]
I=c[50]
E=c[111]
K=c[109]
A5=c[118]
A6=c[117]
A7=c[48]
A8=c[54]
A9=c[71]
T=c[115]
Aa=c[123]
Ab=c[128]
L=c[40]
M=c[99]
N=c[129]
O=c[110]
G=c[74]
U=c[108]
C=a.updateHolder(c[17],C)
D=c[106]
Ac=c[76]
Ad=c[75]
Ae=c[94]
V=c[114]
W=c[124]
Af=c[97]
Ag=c[113]
Ah=c[125]
Ai=c[88]
Aj=c[126]
Ak=c[78]
X=c[121]
Y=c[120]
H=c[69]
Al=c[73]
C.z9.prototype={
a1(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=A.a([],x.t),q=x.s
return new C.Ux(new A.aT(null,x.w),new A.ad(B.q,s),r,new A.ad(B.q,s),new A.ad(B.q,s),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.C(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.Ux.prototype={
Oc(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cx
case"AGUARDANDO CADASTRO":return B.m0
case"AGUARDANDO CONSULTA":return D.BT
default:return B.bB}},
am(){this.aH()
this.TC()},
l(){var w=this,v=w.z,u=v.B$=$.ag()
v.E$=0
v=w.Q
v.B$=u
v.E$=0
v=w.e
v.B$=u
v.E$=0
w.aBx()},
TC(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o
var $async$TC=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(L.axs(s.a.c),$async$TC)
case 6:r=e
s.t(new C.b9P(s,r))
u=1
w=5
break
case 3:u=2
o=t.pop()
q=A.J(o)
$.az.ry$.push(new C.b9Q(s,q))
s.t(new C.b9R(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$TC,v)},
MB(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aHK(d){return this.MB(d,!1)},
od(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$od=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gY().es()){w=1
break}i=r.ch.h(0,r.w)
if(i==null||!B.d.p(i,r.y)){r.MB(y.c,!0)
w=1
break}q=B.c.a8(r.z.a.a)
p=B.c.a8(r.Q.a.a)
h=x.z
o=A.C(["cliente_id",r.r,"motorista",q,"buony",r.w,"consulta",r.x,"status",r.y,"destino",p,"observacao",r.e.a.a,"user_id",A.bl(r.a.d,null)],x.N,h)
t=4
w=7
return A.c(C.a3x(r.a.c),$async$od)
case 7:n=a6
m=J.c7P(n,new C.b9S(r,q,p))
if(m){if(r.c==null){w=1
break}r.MB("Consulta j\xe1 cadastrada",!0)
w=1
break}w=8
return A.c(C.aCT(r.a.c,o),$async$od)
case 8:if(r.c==null){w=1
break}l=J.e(J.oj(r.f,new C.b9T(r),new C.b9U()),"nome")
g=A.d(l)
f=A.d(q)
e=A.d(p)
d=r.a
a0=d.e
a1=d.f
d=A.bl(d.d,null)
if(d==null)d=0
a2=A.a([B.c.a8(r.a.r)],x.s)
A.dx(r.a.c,"consultas","Consulta adicionada: Cliente "+g+" - Motorista "+f+" - Destino: "+e+" por "+a0,"atualizacao",d,a0,a1,a2,null,null)
r.aHK("Consulta cadastrada com sucesso!")
w=9
return A.c(A.ex(B.dF,null,h),$async$od)
case 9:h=r.c
if(h==null){w=1
break}A.an(h,!1).aB(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
k=A.J(a4)
j=B.c.jM(J.L(k),"Exception: ","")
r.MB("Erro: "+A.d(j),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$od,v)},
XY(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r).ax.a===B.u
r=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.O,B.p,1)
t=A.B(d,s,s,20)
t=A.bv(s,B.a7,s,B.bg,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dE(t,w?B.A:B.h,s,s,i,!0,e,s,g,s,s,h,s,j),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.W,s,s,s,s)},
XZ(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
if(i)o=v?B.al:B.bL
else o=v?B.A:B.X
u=A.t(12)
if(i)t=v?B.I:B.O
else t=v?B.I:B.O
t=A.aO(t,B.p,1)
s=e!=null?A.a([e],x.E):p
r=A.R(p,p,i?w.cy:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
q=A.B(f,p,p,20)
return A.A(p,A.cH(!0,!1,d,A.bv(p,B.a7,p,B.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,j?new A.a0(B.U,A.p("*",p,p,p,p,p,A.R(p,p,B.c7,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a0(B.U,A.p("opcional",p,p,p,p,p,A.R(p,p,w.cy,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,s,p,p,p,h,p,!1,p,p,p,p,p,i,p,r,B.Q,B.a8,p,new C.b9x(j)),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
abu(d,e,f,g){return this.XZ(d,e,f,g,1,!1,!0)},
aHJ(d,e,f,g,h,i){return this.XZ(d,e,f,g,h,!1,i)},
aHI(d,e,f,g){return this.XZ(d,null,e,f,1,g,!0)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Respons\xe1vel",g=A.w(d),f=g.ax.a===B.u,e=f?B.aF:B.h
e=A.cB(i,e,i,i,0,i,i,A.bk(i,i,i,A.B(B.d7,f?B.h:B.l,i,i),i,i,new C.b9C(d),i,i,i,i),D.aMI,i)
if(j.as)w=B.bd
else{w=A.p("Informa\xe7\xf5es da Empresa",i,i,i,i,i,B.ax,i,i,i)
v=j.r
u=J.cT(j.f,new C.b9D(),x.c)
u=A.H(u,u.$ti.i("ar.E"))
v=j.XY(B.c3,u,"Selecione a empresa",new C.b9E(j),new C.b9H(),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",i,i,i,i,i,B.ax,i,i,i)
t=j.abu(j.z,new G.cm(),D.HQ,"Nome do motorista")
s=j.abu(j.Q,new G.cm(),M.cW,"Destino")
r=A.p("Status da Consulta",i,i,i,i,i,B.ax,i,i,i)
q=j.w
p=q!=null
o=A.B(F.jW,p?j.Oc(q):g.cy,i,i)
n=A.t(12)
m=p?j.Oc(q):B.bB
l=A.t(12)
p=p?j.Oc(q):B.l
o=A.bv(i,new A.ee(4,n,new A.aS(m,1,B.p,-1)),i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,new A.ee(4,l,new A.aS(p,2,B.p,-1)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,"Status do Seguro",!0,!0,!1,i,o,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.at
l=A.a7(p).i("a3<1,bR<h>>")
p=A.H(new A.a3(p,new C.b9I(j,g),l),l.i("ar.E"))
n=f?B.A:B.h
m=x.N
p=A.A(i,A.dE(o,n,i,B.qf,q,!0,p,i,new C.b9J(j),i,i,new C.b9K(),i,m),B.j,i,i,i,i,i,B.W,i,i,i,i)
q=j.x
n=j.ax
o=A.a7(n).i("a3<1,bR<h>>")
o=A.H(new A.a3(n,new C.b9L(),o),o.i("ar.E"))
q=j.XY(U.q9,o,"Tipo de consulta",new C.b9M(j),new C.b9N(),q,m)
o=j.y
n=j.ay
l=A.a7(n).i("a3<1,bR<h>>")
n=A.H(new A.a3(n,new C.b9O(),l),l.i("ar.E"))
o=j.XY(K.fy,n,"Status",new C.b9F(j),new C.b9G(),o,m)
n=A.p("Observa\xe7\xf5es",i,i,i,i,i,B.ax,i,i,i)
m=j.aHJ(j.e,new G.cm(),O.it,"Observa\xe7\xf5es (opcional)",3,!1)
l=A.p(h,i,i,i,i,i,B.ax,i,i,i)
k=j.a.e
w=A.cR(A.eb(i,A.Y(A.a([new A.a0(E.bz,w,i),v,B.a4,new A.a0(E.bz,u,i),t,s,B.a4,new A.a0(E.bz,r,i),p,q,o,B.a4,new A.a0(E.bz,n,i),m,B.a4,new A.a0(E.bz,l,i),j.aHI(new A.ad(new A.ck(k,B.ck,B.aS),$.ag()),B.aN,h,!0),B.bu,A.A(i,A.dQ(D.aN_,j.gWo(),A.c4(i,i,B.l,i,i,i,0,i,i,B.h,i,i,i,i,new A.am(A.t(12),B.o),i,i,i,i,i)),B.j,i,i,i,i,50,B.aD,i,i,i,1/0)],x.p),B.z,B.f,B.i,0,B.n),j.d),i,B.K,B.E,i,i,B.ag)}return A.cj(e,g.fx,w,i,i,i)}}
C.a_3.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.vE.prototype={
a1(){var w=null,v=x.N
return new C.V1(new A.ad(B.q,$.ag()),A.b7(x.S),A.D(v,v),A.D(v,v),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],x.s),[],w,w,w,w)}}
C.V1.prototype={
b8y(){var w,v,u,t=A.D(x.N,x.S)
for(w=this.ax,v=0;v<5;++v){u=w[v]
t.m(0,u,this.ZA(this.ay,u).length)}return t},
ZA(d,e){var w=this.w,v=J.eg(d,new C.bfZ(e)),u=v.$ti.i("au<u.E>")
u=A.oq(new A.au(v,new C.bg_(this,w.toLowerCase()),u),u.i("u.E"),x.P)
w=A.H(u,A.x(u).i("u.E"))
return w},
am(){var w=this
w.aH()
w.f=A2.SJ(null,0,5,w)
w.xm()
w.d=A.pj(B.pC,new C.bgs(w))
w.lD(A.cQ(["consultas","clientes","usuarios"],x.N),w.gaIP())
w.e.ae(0,new C.bgt(w))},
l(){var w=this,v=w.d
if(v!=null)v.aR(0)
v=w.e
v.B$=$.ag()
v.E$=0
v=w.f
v===$&&A.b()
v.l()
w.aBQ()},
xm(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xm=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(L.axs(r.a.c),$async$xm)
case 7:q=e
w=8
return A.c(I.Ei(r.a.c,!0),$async$xm)
case 8:p=e
o=A.bl(r.a.d,null)
if(o==null){r.a.toString
w=1
break}w=9
return A.c(A.mn(o,r.a.c),$async$xm)
case 9:n=e
k=J.e(n,"filial_id")
m=k==null?null:J.L(k)
if(r.c==null){w=1
break}r.t(new C.bfM(r,m,q,p))
w=10
return A.c(r.nr(),$async$xm)
case 10:t=2
w=6
break
case 4:t=3
i=s.pop()
l=A.J(i)
A.d(l)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xm,v)},
nr(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$nr=A.j(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.a3x(r.a.c),$async$nr)
case 7:q=a7
w=8
return A.c(I.Ei(r.a.c,!0),$async$nr)
case 8:p=a7
a0=x.N
o=A.D(a0,a0)
for(a1=J.bd(p);a1.v();){n=a1.gN(a1)
m=J.L(J.e(n,"id"))
a2=J.e(n,"name")
l=a2==null?null:J.L(a2)
a2=J.e(n,"email")
k=a2==null?null:J.L(a2)
A.d(m)
A.d(l)
A.d(k)
A.d(J.e(n,"deleted_at"))
j=null
if(l!=null&&l.length!==0)j=l
else if(k!=null&&k.length!==0)j=B.d.gab(k.split("@"))
else j="Usu\xe1rio "+A.d(m)
J.aY(o,m,j)}i=A.D(a0,a0)
for(a0=J.bd(p);a0.v();){h=a0.gN(a0)
g=J.L(J.e(h,"id"))
a1=J.e(h,"filial_id")
f=a1==null?null:J.L(a1)
a1=f
if(a1==null)a1=""
J.aY(i,g,a1)}if(r.a.f==="ADM")a3=q
else{a0=J.eg(q,new C.bfK(r,i))
a3=A.H(a0,a0.$ti.i("u.E"))}e=a3
if(r.c==null){w=1
break}o.toString
a0=o
new A.bU(a0,A.x(a0).i("bU<1>")).bc(0,", ")
r.t(new C.bfL(r,o,e))
t=2
w=6
break
case 4:t=3
a5=s.pop()
d=A.J(a5)
A.d(d)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$nr,v)},
Nq(d){switch(d.toUpperCase()){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cx
case"AGUARDANDO CADASTRO":return B.m0
case"AGUARDANDO CONSULTA":return D.BT
default:return B.bB}},
aNK(d){var w,v=this.c
v.toString
w=A.dq(new C.bfX(this,d),null,x.z)
A.an(v,!1).eh(w).bG(new C.bfY(this),x.H)},
G8(d){return this.aO6(d)},
aO6(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n
var $async$G8=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:o=J.S(d)
n=t.as.h(0,J.L(o.h(d,"cliente_id")))
if(n==null)n=""
s=o.h(d,"motorista")
s=A.d(s==null?"":s)
r=o.h(d,"buony")
r=A.d(r==null?"":r)
q=o.h(d,"consulta")
q=A.d(q==null?"":q)
o=o.h(d,"destino")
p=A.iI(4,"https://wa.me/?text="+("*EMPRESA:* "+n+"\n*MOTORISTA:* "+s+"\n*STATUS GR:* "+r+"\n*DESCONTO:* "+q+"\n*DESTINO:* "+A.d(o==null?"":o)+"\n  "),B.aZ,!1)
w=6
return A.c(Z.kL(A.aK(p,0,null)),$async$G8)
case 6:w=f?3:5
break
case 3:w=7
return A.c(Ad.jB(A.aK(p,0,null),Ae.e7),$async$G8)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.YD("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$G8,v)},
YD(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
acA(d){return this.YD(d,!1)},
FL(d,e){return this.aLC(d,e)},
aLC(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$FL=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=r.c
n.toString
w=3
return A.c(A.dt(null,null,!0,null,new C.bfV(),n,null,!0,x.y),$async$FL)
case 3:if(g!==!0){w=1
break}n=J.e(e,"motorista")
q=J.L(n==null?"":n)
t=5
w=8
return A.c(C.a3v(r.a.c,d),$async$FL)
case 8:if(r.c==null){w=1
break}$.az.ry$.push(new C.bfW(r,q))
r.acA("Consulta exclu\xedda com sucesso")
r.nr()
t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.J(m)
A.d(p)
if(r.c==null){w=1
break}r.YD("Erro ao excluir consulta",!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$FL,v)},
GZ(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$GZ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
A.w(m)
m=u.c
m.toString
t=x.N
w=2
return A.c(Q.bM4(new C.bg8(u),m,R.Cn,t),$async$GZ)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],x.s)
m=u.Q,m=A.df(m,m.r,A.x(m).c),q=x.z,p=m.$ti.c
case 5:if(!m.v()){w=6
break}o=m.d
if(o==null)o=p.a(o)
n=J.oj(u.ay,new C.bg9(o),new C.bga())
w=7
return A.c(C.Mu(u.a.c,o,A.C(["status",s],t,q)),$async$GZ)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:$.az.ry$.push(new C.bgb(u,s,r))
u.t(new C.bgc(u))
u.nr()
case 4:return A.l(null,v)}})
return A.m($async$GZ,v)},
GY(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$GY=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:l=x.s
k=A.a(["PERFIL APROVADO","PERFIL DIVERGENTE","PERFIL COM INSUFICIENCIA DE DADOS","EM PESQUISA","AGUARDANDO CADASTRO","AGUARDANDO CONSULTA"],l)
j=u.c
j.toString
A.w(j)
j=u.c
j.toString
t=x.N
w=2
return A.c(Q.bM4(new C.bg2(u,k),j,R.Cn,t),$async$GY)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],l)
j=u.Q,j=A.df(j,j.r,A.x(j).c),q=x.z,p=j.$ti.c
case 5:if(!j.v()){w=6
break}o=j.d
if(o==null)o=p.a(o)
n=J.oj(u.ay,new C.bg3(o),new C.bg4())
m=A.C(["buony",s],t,q)
if(D.VH.aD(0,s))m.m(0,"status",D.VH.h(0,s))
w=7
return A.c(C.Mu(u.a.c,o,m),$async$GY)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:j=B.d.bc(r,", ")
t=u.a
q=t.e
p=t.f
t=A.bl(t.d,null)
if(t==null)t=0
o=u.x
l=A.a([o==null?"":o],l)
A.dx(u.a.c,"consultas",'Status do seguro "'+s+'" aplicado \xe0s consultas dos motoristas: '+j+" por "+q+".","atualizacao",t,q,p,l,null,null)
u.t(new C.bg5(u))
u.nr()
case 4:return A.l(null,v)}})
return A.m($async$GY,v)},
FF(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$FF=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
w=4
return A.c(A.dt(null,null,!0,null,new C.bfP(u),m,null,!0,x.y),$async$FF)
case 4:w=e===!0?2:3
break
case 2:m=x.s
t=A.a([],m)
s=u.Q,s=A.df(s,s.r,A.x(s).c),r=s.$ti.c
case 5:if(!s.v()){w=6
break}q=s.d
if(q==null)q=r.a(q)
p=J.oj(u.ay,new C.bfQ(q),new C.bfR())
w=7
return A.c(C.a3v(u.a.c,q),$async$FF)
case 7:q=J.e(p,"motorista")
t.push(q==null?"N/A":q)
w=5
break
case 6:s=B.d.bc(t,", ")
r=u.a
q=r.e
o=r.f
r=A.bl(r.d,null)
if(r==null)r=0
n=u.x
m=A.a([n==null?"":n],m)
A.dx(u.a.c,"consultas","Consultas deletadas para os motoristas: "+s+" por "+q+".","atualizacao",r,q,o,m,null,null)
u.t(new C.bfS(u))
u.nr()
case 3:return A.l(null,v)}})
return A.m($async$FF,v)},
aKb(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(8)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.fb,5)],x.V)
u=this.e
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,18)
return A.io(p,A.h7(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,B.a7,p,B.hC,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar motorista, destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bk(p,p,p,A.B(Ag.d8,r,p,18),p,p,new C.bfF(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.z,!0,B.Q,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.P,p,p,B.bg,p)},
XQ(d,e,f){var w=null
return new A.a0(B.l5,A.N(A.a([A.B(d,f.cy,w,14),B.Z,A.ae(A.p(e,w,w,w,w,w,f.ok.z,w,w,w),1)],x.p),B.z,B.f,B.i,0,w),w)},
aHd(){var w,v,u=null,t=this.c
t.toString
w=A.w(t)
t=A.t(16)
v=x.p
return new A.a0(B.Gq,A.N(A.a([Ai.mm,A.A(u,A.N(A.a([A.zw(B.l,!1,u,u,u,!1,B.fa,u,new C.bfI(this),u,u,u,u,u,!1,this.y),D.aN9,B.aP],v),B.k,B.f,B.V,0,u),B.j,u,u,new A.G(w.at,u,u,t,u,u,B.m),u,u,u,B.hD,u,u,u)],v),B.k,B.f,B.i,0,u),u)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.w(d),k=l.ax.a===B.u
if(!n.r)return A.cj(m,l.fx,B.bd,m,m,m)
w=n.b8y()
v=k?B.aF:B.h
u=n.z?B.cO:B.be
t=x.p
u=A.a([A.bk(m,m,m,A.B(u,k?B.h:B.l,m,22),m,m,new C.bgn(n),m,m,m,m)],t)
s=A.a([],t)
if(n.z)s.push(n.aKb())
else s.push(n.aHd())
r=n.f
r===$&&A.b()
q=n.ax
p=A.a7(q)
o=p.i("a3<1,hS>")
o=A.H(new A.a3(q,new C.bgo(w),o),o.i("ar.E"))
s.push(P.afW(r,m,B.l,!0,B.l,D.aIC,m,o,l.cy,V.op))
v=A.cB(u,v,new A7.Hi(A.Y(s,B.k,B.f,B.V,0,B.n),F.a10,m),m,0,m,m,m,D.aN6,56)
u=n.f
p=p.i("a3<1,o>")
s=A.H(new A.a3(q,new C.bgp(n,l,k),p),p.i("ar.E"))
u=A8.afY(s,u)
s=n.a.f==="TST"
if(s)r=m
else r=new A9.FE(T.e6,m,new C.bgq(n,d),!1,T.aUE,m,m)
if(n.Q.a!==0&&!s){s=k?B.al:B.h
q=l.go
q=A.a([new A.aQ(0,B.Y,A.T(B.e.R(25.5),q.k()>>>16&255,q.k()>>>8&255,q.k()&255),D.azx,5)],x.V)
q=A.A(m,A.N(A.a([n.XL(B.l,K.fy,"Status",n.gaXE()),n.XL(B.m0,F.jW,"Seguro",n.gaXD()),n.XL(B.t,S.el,"Excluir",n.gaK8())],t),B.k,B.j5,B.i,0,m),B.j,m,m,new A.G(s,m,m,m,q,m,B.m),m,m,m,B.fv,m,m,m)
t=q}else t=m
return A.cj(v,l.fx,u,t,m,r)},
Mq(d,e,f,g){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q).ax.a===B.u
if(e)v=w?B.aG:B.aL
else v=w?B.h:B.J
if(e)q=w?A.T(B.e.R(127.5),B.A.k()>>>16&255,B.A.k()>>>8&255,B.A.k()&255):B.dl
else q=w?B.A:B.h
u=A.t(6)
t=A.aO(w?B.I:B.O,B.p,1)
s=e?r:g
return A.ae(A.A(r,A.cL(!1,B.P,!0,r,A.cO(!1,A.t(6),!0,new A.a0(D.abD,A.Y(A.a([A.B(d,v,r,16),B.cY,A.p(f,r,1,B.aw,r,r,A.R(r,r,v,r,r,r,r,r,r,r,r,9,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.k,B.f,B.V,0,B.n),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s,r,r,r,r,r,r,r),B.j,B.L,0,r,r,r,r,r,B.aQ),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,A6.pH,r,r,r,r),1)},
XL(d,e,f,g){var w=null,v=A.t(8),u=A.T(B.e.R(25.5),d.k()>>>16&255,d.k()>>>8&255,d.k()&255),t=A.t(8)
return A.cL(!1,B.P,!0,w,A.cO(!1,v,!0,A.A(w,A.N(A.a([A.B(e,d,w,16),B.aP,A.p(f,w,w,w,w,w,A.R(w,w,d,w,w,w,w,w,w,w,w,12,w,w,B.ab,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.i,0,w),B.j,w,w,new A.G(u,w,w,t,w,w,B.m),w,w,w,B.l7,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.L,0,w,w,w,w,w,B.aQ)}}
C.a_l.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a_m.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aBP()}}
C.A4.prototype={
a1(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=x.t,q=x.s
return new C.VN(new A.aT(null,x.w),new A.ad(B.q,s),new A.ad(B.q,s),A.a([],r),A.a([],r),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.C(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.VN.prototype={
NM(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cx
case"AGUARDANDO CADASTRO":return B.m0
case"AGUARDANDO CONSULTA":return D.BT
default:return B.bB}},
am(){this.aH()
this.Dl()},
l(){var w=this.f,v=$.ag()
w.B$=v
w.E$=0
w=this.e
w.B$=v
w.E$=0
this.aC6()},
Dl(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Dl=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.a
w=6
return A.c(C.aD6(n.c,n.d),$async$Dl)
case 6:r=e
w=7
return A.c(L.axs(s.a.c),$async$Dl)
case 7:q=e
w=8
return A.c(I.Ei(s.a.c,!0),$async$Dl)
case 8:p=e
if(r!=null)s.t(new C.bls(s,r,q,p))
else{n=A.at("Erro ao carregar dados da consulta")
throw A.i(n)}u=1
w=5
break
case 3:u=2
l=t.pop()
o=A.J(l)
$.az.ry$.push(new C.blt(s,o))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Dl,v)},
Zf(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aMN(d){return this.Zf(d,!1)},
od(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$od=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gY().es()){w=1
break}l=r.cx.h(0,r.y)
if(l==null||!B.d.p(l,r.Q)){r.Zf(y.c,!0)
w=1
break}k=r.f
j=x.z
q=A.C(["cliente_id",r.x,"motorista",r.as,"buony",r.y,"consulta",r.z,"status",r.Q,"destino",k.a.a,"observacao",r.e.a.a],x.N,j)
i=x.s
p=A.a([],i)
if(!J.f(J.e(r.a.x,"status"),r.Q))J.dj(p,"Status do motorista "+r.as+" alterado para "+A.d(r.Q)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"buony"),r.y))J.dj(p,"Status do seguro do motorista "+r.as+" alterado para "+A.d(r.y)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"destino"),k.a.a))J.dj(p,"Destino do motorista "+r.as+" alterado para "+k.a.a+" por "+r.a.f)
t=4
k=r.a
w=7
return A.c(C.aDr(k.c,k.d,q),$async$od)
case 7:if(r.c==null){w=1
break}for(k=p,h=k.length,g=x.X,f=0;f<k.length;k.length===h||(0,A.P)(k),++f){o=k[f]
e=r.a
d=e.f
a0=e.r
e=A.bl(e.e,null)
if(e==null)e=0
a1=A.a(["ADM","L2_GSR"],i)
a2=A.bl(r.a.e,null)
a2=A.a([a2==null?0:a2],g)
A.dx(r.a.c,"consultas",o,"atualizacao",e,d,a0,null,a1,a2)}r.aMN("Consulta atualizada com sucesso!")
w=8
return A.c(A.ex(B.dF,null,j),$async$od)
case 8:k=r.c
if(k==null){w=1
break}A.an(k,!1).aB(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
n=A.J(a4)
m=B.c.jM(J.L(n),"Exception: ","")
if(r.c==null){w=1
break}r.Zf("Erro: "+A.d(m),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$od,v)},
abh(d,e,f){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.al:B.bL
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=x.p
r=A.a([],s)
q=w.cy
B.d.U(r,A.a([A.B(d,q,p,20),B.M],s))
q=A.p(e,p,p,p,p,p,A.R(p,p,q,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r.push(A.ae(A.Y(A.a([q,B.cY,A.p(f,p,p,p,p,p,A.R(p,p,v?B.h:p,p,p,p,p,p,p,p,p,16,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.z,B.f,B.i,0,B.n),1))
return A.A(p,A.N(r,B.k,B.f,B.i,0,p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,B.b6,p,p,p)},
Ze(d,e,f,g,h,i){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r).ax.a===B.u
r=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.O,B.p,1)
t=A.B(d,s,s,20)
t=A.bv(s,B.a7,s,B.bg,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dE(t,w?B.A:B.h,s,s,h,!0,e,s,g,s,s,s,s,i),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.W,s,s,s,s)},
adF(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.u
p=w?B.A:B.X
v=A.t(12)
u=A.aO(w?B.I:B.O,B.p,1)
t=A.a([e],x.E)
s=A.R(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
return A.A(q,A.cH(!0,!1,d,A.bv(q,B.a7,q,B.b6,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q),!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a8,q,q),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.W,q,q,q,q)},
aMM(d,e,f,g){return this.adF(d,e,f,g,1)},
I(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="Observa\xe7\xf5es",d="Respons\xe1vel",a0=A.w(a3),a1=a0.ax.a===B.u,a2=a1?B.aF:B.h
a2=A.cB(f,a2,f,f,0,f,f,A.bk(f,f,f,A.B(B.d7,a1?B.h:B.l,f,f),f,f,new C.blg(a3),f,f,f,f),D.aOv,f)
if(g.ax)w=B.bd
else{w=A.p("Informa\xe7\xf5es da Empresa",f,f,f,f,f,B.ax,f,f,f)
v=g.x
u=x.c
u=A.H(J.cT(g.r,new C.blh(),u),u)
u.push(D.aah)
v=g.Ze(B.c3,u,"Selecione a empresa",new C.bli(g),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",f,f,f,f,f,B.ax,f,f,f)
t=g.abh(D.HQ,"Motorista",g.as)
s=g.aMM(g.f,new G.cm(),M.cW,"Destino")
r=A.p("Status da Consulta",f,f,f,f,f,B.ax,f,f,f)
q=g.y
p=q!=null
o=A.B(F.jW,p?g.NM(q):a0.cy,f,f)
n=A.t(12)
m=p?g.NM(q):B.bB
l=A.t(12)
p=p?g.NM(q):B.l
o=A.bv(f,new A.ee(4,n,new A.aS(m,1,B.p,-1)),f,B.bg,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,new A.ee(4,l,new A.aS(p,2,B.p,-1)),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Status do Seguro",!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f)
p=g.ay
l=A.a7(p).i("a3<1,bR<h>>")
p=A.H(new A.a3(p,new C.blj(g,a0),l),l.i("ar.E"))
n=a1?B.A:B.h
m=x.N
p=A.A(f,A.dE(o,n,f,B.qf,q,!0,p,f,new C.blk(g),f,f,f,f,m),B.j,f,f,f,f,f,B.W,f,f,f,f)
q=g.z
n=g.ch
o=A.a7(n).i("a3<1,bR<h>>")
o=A.H(new A.a3(n,new C.bll(),o),o.i("ar.E"))
q=g.Ze(U.q9,o,"Tipo de consulta",new C.blm(g),q,m)
o=g.Q
n=g.CW
l=A.a7(n).i("a3<1,bR<h>>")
n=A.H(new A.a3(n,new C.bln(),l),l.i("ar.E"))
o=g.Ze(K.fy,n,"Status",new C.blo(g),o,m)
n=A.p(e,f,f,f,f,f,B.ax,f,f,f)
m=g.adF(g.e,new G.cm(),O.it,e,3)
l=A.p(d,f,f,f,f,f,B.ax,f,f,f)
k=g.abh(B.aN,d,g.at)
j=a0.cy
i=A.T(B.e.R(76.5),j.k()>>>16&255,j.k()>>>8&255,j.k()&255)
h=x.p
h=A.cR(A.eb(f,A.Y(A.a([new A.a0(E.bz,w,f),v,B.a4,new A.a0(E.bz,u,f),t,s,B.a4,new A.a0(E.bz,r,f),p,q,o,B.a4,new A.a0(E.bz,n,f),m,B.a4,new A.a0(E.bz,l,f),k,B.bu,A.N(A.a([A.ae(A.A(f,A.GX(B.bo,new C.blp(a3),A.qA(f,f,f,f,f,f,f,f,f,j,f,f,f,f,new A.am(A.t(12),B.o),new A.aS(i,1,B.p,-1),f,f,f,f)),B.j,f,f,f,f,50,Af.cU,f,f,f,f),1),A.ae(A.A(f,A.dQ(A5.xa,g.gWo(),A.c4(f,f,B.l,f,f,f,0,f,f,B.h,f,f,f,f,new A.am(A.t(12),B.o),f,f,f,f,f)),B.j,f,f,f,f,50,A1.il,f,f,f,f),1)],h),B.k,B.f,B.i,0,f)],h),B.z,B.f,B.i,0,B.n),g.d),f,B.K,B.E,f,f,B.ag)
w=h}return A.cj(a2,a0.fx,w,f,f,f)}}
C.a_D.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
var z=a.updateTypes(["ah<~>()","~()","A4(Q)","hS(h)","z9(Q)"])
C.aD7.prototype={
$0(){return C.aCC(this.a)},
$S:17}
C.aD8.prototype={
$0(){return Al.rq("/consultas/s",this.a)},
$S:17}
C.b9P.prototype={
$0(){var w=this.a
w.f=J.eC(this.b,x.P)
w.as=!1},
$S:0}
C.b9Q.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bl(t.d,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dx(u.a.c,"consultas","Erro ao carregar clientes: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.b9R.prototype={
$0(){this.a.as=!1},
$S:0}
C.b9S.prototype={
$1(d){var w=J.S(d)
return J.f(w.h(d,"cliente_id"),this.a.r)&&B.c.a8(A.c2(w.h(d,"motorista")))===this.b&&B.c.a8(A.c2(w.h(d,"destino")))===this.c},
$S:2}
C.b9T.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.r)},
$S:2}
C.b9U.prototype={
$0(){return A.C(["nome","Desconhecido"],x.N,x.z)},
$S:18}
C.b9x.prototype={
$1(d){var w
if(this.a)w=d==null||d.length===0
else w=!1
if(w)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.b9C.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.b9D.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:42}
C.b9E.prototype={
$1(d){var w=this.a
w.t(new C.b9B(w,d))},
$S:41}
C.b9B.prototype={
$0(){this.a.r=this.b},
$S:0}
C.b9H.prototype={
$1(d){return d==null?"Selecione uma empresa":null},
$S:87}
C.b9I.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.G(this.a.Oc(d),w,w,w,w,w,B.bi),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cw(A.N(A.a([v,B.M,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:21}
C.b9J.prototype={
$1(d){var w=this.a
w.t(new C.b9A(w,d))},
$S:11}
C.b9A.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.b9K.prototype={
$1(d){return d==null?"Selecione uma op\xe7\xe3o":null},
$S:3}
C.b9L.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.b9M.prototype={
$1(d){var w=this.a
return w.t(new C.b9z(w,d))},
$S:11}
C.b9z.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.b9N.prototype={
$1(d){return d==null?"Selecione uma consulta":null},
$S:3}
C.b9O.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.b9F.prototype={
$1(d){var w=this.a
return w.t(new C.b9y(w,d))},
$S:11}
C.b9y.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.b9G.prototype={
$1(d){return d==null?"Selecione o status":null},
$S:3}
C.bfZ.prototype={
$1(d){return J.f(J.e(d,"status"),this.a)},
$S:26}
C.bg_.prototype={
$1(d){var w,v,u=J.S(d),t=u.h(d,"motorista"),s=J.yK(t==null?"":t)
t=u.h(d,"destino")
w=J.yK(t==null?"":t)
u=u.h(d,"cliente_id")
v=u==null?null:J.L(u)
if(v==null)v=""
u=this.a.as.h(0,v)
if(u==null)u=""
t=this.b
return J.cZ(s,t)||J.cZ(w,t)||B.c.p(u.toLowerCase(),t)},
$S:26}
C.bgs.prototype={
$1(d){var w=this.a
if(w.c==null)return
C.c9A("consultas")
w.nr()},
$S:57}
C.bgt.prototype={
$0(){var w=this.a
w.t(new C.bgr(w))},
$S:0}
C.bgr.prototype={
$0(){var w=this.a
w.w=w.e.a.a},
$S:0}
C.bfM.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n="Sem nome",m=o.a
m.x=o.b
s=x.N
w=A.D(s,s)
for(r=J.bd(o.c);r.v();){v=r.gN(r)
q=J.L(J.e(v,"id"))
p=J.e(v,"nome")
if(p==null)p=n
J.aY(w,q,p)}m.as=w
u=A.D(s,s)
for(w=J.bd(o.d);w.v();){t=w.gN(w)
s=J.L(J.e(t,"id"))
r=J.e(t,"name")
if(r==null)r=n
J.aY(u,s,r)}m.at=u
m.r=!0},
$S:0}
C.bfK.prototype={
$1(d){var w,v=J.e(d,"user_id"),u=v==null?null:J.L(v)
if(u==null)return!1
w=this.b.h(0,u)
if(w==null||w.length===0)return!0
return w===this.a.x},
$S:2}
C.bfL.prototype={
$0(){var w,v=this.a
v.at=this.b
w=this.c
J.nf(w,new C.bfJ())
v.ay=w},
$S:0}
C.bfJ.prototype={
$2(d,e){return J.iP(J.e(e,"id"),J.e(d,"id"))},
$S:20}
C.bfX.prototype={
$1(d){var w,v=this.a.a,u=v.c,t=v.d
v=v.e
w=this.b
return new C.A4(u,J.e(w,"id"),t,v,"",w,null)},
$S:z+2}
C.bfY.prototype={
$1(d){return this.a.nr()},
$S:94}
C.bfV.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.N(A.a([A.B(Y.d9,B.t,w,w),B.Z,X.dy],u),B.k,B.f,B.i,0,w),s=A.p("Deseja realmente excluir esta consulta?",w,w,w,w,w,w,w,w,w)
return A.dD(A.a([A.cE(B.bo,new C.bfT(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(X.cK,new C.bfU(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.bfT.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bfU.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bfW.prototype={
$1(d){var w,v=this.a,u=v.a,t=u.e,s=u.f
u=A.bl(u.d,null)
if(u==null)u=0
w=v.x
w=A.a([w==null?"":w],x.s)
A.dx(v.a.c,"consultas","Consulta do motorista "+this.b+" foi exclu\xedda por "+t+"!","atualizacao",u,t,s,w,null,null)},
$S:4}
C.bg8.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.G(B.O,w,w,A.t(2),w,w,B.m),w,4,B.aD,w,w,w,40),D.aO8,B.S],x.p),u=this.a.ax
B.d.U(v,new A.a3(u,new C.bg7(d),A.a7(u).i("a3<1,o>")))
return A.A(w,A.Y(v,B.k,B.f,B.V,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:201}
C.bg7.prototype={
$1(d){var w=null,v=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.t(8)
return A.l2(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(D.adj,B.l,w,16),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,32,w,w,w,w,32),w,w,w,w,new C.bg6(this.a,d),!1,w,w,w,w,w,w,A.p(d,w,w,w,w,w,w,w,w,w),w,w,w)},
$S:310}
C.bg6.prototype={
$0(){A.an(this.a,!1).aB(this.b)
return null},
$S:0}
C.bg9.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:26}
C.bga.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.bgb.prototype={
$1(d){var w,v=B.d.bc(this.c,", "),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bl(t.d,null)
if(t==null)t=0
w=u.x
w=A.a([w==null?"":w],x.s)
A.dx(u.a.c,"consultas",'Status "'+this.b+'" aplicado \xe0s consultas dos motoristas: '+v+" por "+s+".","atualizacao",t,s,r,w,null,null)},
$S:4}
C.bgc.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.bg2.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.G(B.O,w,w,A.t(2),w,w,B.m),w,4,B.aD,w,w,w,40),D.aLG,B.S],x.p),u=this.b
B.d.U(v,new A.a3(u,new C.bg1(this.a,d),A.a7(u).i("a3<1,o>")))
return A.A(w,A.Y(v,B.k,B.f,B.V,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:201}
C.bg1.prototype={
$1(d){var w,v=null,u=this.a,t=u.Nq(d)
t=A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)
w=A.t(8)
return A.l2(!1,v,v,v,!0,v,v,v,!0,v,A.A(v,A.B(D.adL,u.Nq(d),v,16),B.j,v,v,new A.G(t,v,v,w,v,v,B.m),v,32,v,v,v,v,32),v,v,v,v,new C.bg0(this.b,d),!1,v,v,v,v,v,v,A.p(d,v,v,v,v,v,v,v,v,v),v,v,v)},
$S:310}
C.bg0.prototype={
$0(){A.an(this.a,!1).aB(this.b)
return null},
$S:0}
C.bg3.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:26}
C.bg4.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.bg5.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.bfP.prototype={
$1(d){var w=null,v=A.t(20),u=this.a,t=x.p,s=A.N(A.a([A.B(Y.d9,B.t,w,w),B.Z,A.p("Excluir "+u.Q.a+" consultas?",w,w,w,w,w,w,w,w,w)],t),B.k,B.f,B.i,0,w),r=A.cE(A.p("Cancelar",w,w,w,w,w,w,w,w,w),new C.bfN(u),w),q=A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,w,w,w,w,w,w)
return A.dD(A.a([r,A.dQ(A.p("Excluir",w,w,w,w,w,w,w,w,w),new C.bfO(u),q)],t),w,D.aOa,new A.am(v,B.o),s)},
$S:13}
C.bfN.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).aB(!1)
return null},
$S:0}
C.bfO.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).aB(!0)
return null},
$S:0}
C.bfQ.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:26}
C.bfR.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.bfS.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.bfF.prototype={
$0(){this.a.e.be(0,B.a_)},
$S:0}
C.bfI.prototype={
$1(d){var w,v=this.a,u=v.f
u===$&&A.b()
w=v.ax[u.d]
v.t(new C.bfH(v,d,v.ZA(v.ay,w)))},
$S:36}
C.bfH.prototype={
$0(){var w,v=this.a
v.y=this.b===!0
w=v.Q
w.a7(0)
if(v.y){v=this.c
w.U(0,new A.a3(v,new C.bfG(),A.a7(v).i("a3<1,z>")))}},
$S:0}
C.bfG.prototype={
$1(d){return A.bs(J.e(d,"id"))},
$S:101}
C.bgn.prototype={
$0(){var w=this.a
w.t(new C.bgm(w))},
$S:0}
C.bgm.prototype={
$0(){var w=this.a,v=w.z
w.z=!v
if(v)w.e.be(0,B.a_)},
$S:0}
C.bgo.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.t(8)
B.d.U(v,A.a([B.aP,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A3.os,t,t,t),B.j,t,t,new A.G(B.t,t,t,u,t,t,B.m),t,t,t,F.Gs,t,t,t)],w))}return P.afV(A.N(v,B.k,B.f,B.V,0,t))},
$S:z+3}
C.bgp.prototype={
$1(d){var w,v=this,u=null,t=v.a,s=t.ZA(t.ay,d),r=s.length
if(r===0){t=v.b
r=t.cy
w=A.B(Aa.q1,A.T(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255),u,60)
t=t.ok.y
return A.bx(A.Y(A.a([w,B.S,A.p("N\xe3o possui consultas",u,u,u,u,u,t==null?u:t.aN(r),u,u,u)],x.p),B.k,B.aB,B.i,0,B.n),u,u)}return Ac.jW(new C.bgl(t,s,v.b,v.c),r,B.U,!1)},
$S:180}
C.bgl.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="buony",h=null,g="Desconhecido",f="observacao",e=j.b[a3],d=j.a,a0=J.S(e),a1=d.Nq(a0.h(e,i))
a1=A.T(255,a1.k()>>>16&255,a1.k()>>>8&255,a1.k()&255)
w=A.t(12)
v=A.t(12)
u=d.Nq(a0.h(e,i))
u=A.aO(A.T(B.e.R(127.5),u.k()>>>16&255,u.k()>>>8&255,u.k()&255),B.p,1.5)
t=A.zw(B.l,!1,h,h,h,!1,B.fa,h,new C.bge(d,e),h,h,h,h,h,!1,d.Q.p(0,a0.h(e,"id")))
s=d.as.h(0,J.L(a0.h(e,"cliente_id")))
if(s==null)s=g
r=j.c
q=r.ok
p=q.x
if(p==null)p=h
else p=p.vN(j.d?B.h:h,B.R)
p=A.p(s,h,h,h,h,h,p,h,h,h)
s=a0.h(e,"motorista")
s=d.XQ(B.aN,s==null?"":s,r)
o=a0.h(e,i)
o=d.XQ(F.jW,o==null?"":o,r)
n=a0.h(e,"destino")
m=x.p
n=A.a([p,B.cY,s,o,d.XQ(M.cW,n==null?"":n,r)],m)
s=a0.h(e,f)
if(J.ep(s==null?"":s)){s=r.cy
p=A.T(B.e.R(25.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)
o=A.t(6)
s=A.B(O.it,s,h,12)
l=a0.h(e,f)
k=q.Q
n.push(new A.a0(W.Gl,A.A(h,A.N(A.a([s,B.aP,A.ae(A.p(l,h,h,h,h,h,k==null?h:k.aoF(11,B.bY),h,h,h),1)],m),B.k,B.f,B.i,0,h),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,h,B.ik,h,h,h),h))}n.push(B.bv)
s=r.cy
r=A.T(B.e.R(25.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)
p=A.t(8)
o=A.B(B.hG,s,h,10)
l=d.at
a0=a0.h(e,"user_id")
a0=l.h(0,a0==null?h:J.L(a0))
if(a0==null)a0=g
q=q.Q
n.push(A.A(h,A.N(A.a([o,B.aP,A.p(a0,h,h,h,h,h,q==null?h:q.Ij(s,10),h,h,h)],m),B.k,B.f,B.V,0,h),B.j,h,h,new A.G(r,h,h,p,h,h,B.m),h,h,h,Ah.jH,h,h,h))
a0=A.A(h,A.N(A.a([t,B.aP,A.ae(A.Y(n,B.z,B.f,B.i,0,B.n),1)],m),B.z,B.f,B.i,0,h),B.j,h,h,h,h,h,h,B.U,h,h,h)
t=A.T(13,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
s=d.a.f==="TST"
s=d.Mq(Aj.f1,s,"Editar",!s?new C.bgf(d,e):h)
r=d.Mq(A_.jU,!1,"Copiar",new C.bgg(d,e))
q=d.Mq(A0.jV,!1,"WhatsApp",new C.bgh(d,e))
p=d.a.f==="TST"
return A.A(h,A.cL(!1,B.P,!0,w,A.A(h,A.Y(A.a([a0,A.A(h,A.N(A.a([s,r,q,d.Mq(S.el,p,"Excluir",!p?new C.bgi(d,e):h)],m),B.k,B.j5,B.i,0,h),B.j,h,h,new A.G(t,h,h,W.El,h,h,B.m),h,h,h,B.n9,h,h,h)],m),B.k,B.f,B.i,0,B.n),B.j,h,h,new A.G(h,h,u,v,h,h,B.m),h,h,h,h,h,h,h),B.j,a1,1,h,h,h,h,h,B.aQ),B.j,h,h,h,h,h,B.d6,h,h,h,h)},
$S:186}
C.bge.prototype={
$1(d){var w=this.a
w.t(new C.bgd(w,d,this.b))},
$S:36}
C.bgd.prototype={
$0(){var w=this.c,v=J.S(w),u=this.a.Q
if(this.b===!0)u.H(0,v.h(w,"id"))
else u.K(0,v.h(w,"id"))},
$S:0}
C.bgf.prototype={
$0(){return this.a.aNK(this.b)},
$S:0}
C.bgg.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.S(s),q=t.as.h(0,J.L(r.h(s,"cliente_id")))
if(q==null)q=""
w=r.h(s,"motorista")
w=A.d(w==null?"":w)
v=r.h(s,"buony")
v=A.d(v==null?"":v)
u=r.h(s,"consulta")
u=A.d(u==null?"":u)
s=r.h(s,"destino")
A.kh(new A.jj("*EMPRESA:* "+q+"\n*MOTORISTA:* "+w+"\n*STATUS GR:* "+v+"\n*DESCONTO:* "+u+"\n*DESTINO:* "+A.d(s==null?"":s)+"\n    "))
t.acA("Consulta copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.bgh.prototype={
$0(){return this.a.G8(this.b)},
$S:0}
C.bgi.prototype={
$0(){var w=this.b
return this.a.FL(J.e(w,"id"),w)},
$S:0}
C.bgq.prototype={
$0(){var w=this.a,v=A.dq(new C.bgj(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.bgk(w),x.H)},
$S:0}
C.bgj.prototype={
$1(d){var w=this.a,v=w.a,u=v.c,t=v.d,s=v.e
w=w.x
w.toString
return new C.z9(u,t,s,v.f,w,null)},
$S:z+4}
C.bgk.prototype={
$1(d){return this.a.nr()},
$S:94}
C.bls.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=J.S(s)
t.x=r.h(s,"cliente_id")
t.y=r.h(s,"buony")
t.z=r.h(s,"consulta")
t.Q=r.h(s,"status")
v=r.h(s,"destino")
if(v==null)v=""
t.f.sag(0,v)
v=r.h(s,"observacao")
if(v==null)v=""
t.e.sag(0,v)
v=r.h(s,"motorista")
t.as=v==null?"":v
w=r.h(s,"user_id")
s=x.P
t.r=J.eC(u.c,s)
s=t.w=J.eC(u.d,s)
t.at=J.L(J.e(s.iw(s,new C.blq(w),new C.blr()),"name"))
t.ax=!1},
$S:0}
C.blq.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.blr.prototype={
$0(){return A.C(["name","Desconhecido"],x.N,x.z)},
$S:18}
C.blt.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.f,r=t.r
t=A.bl(t.e,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dx(u.a.c,"dashboard","Erro ao carregar dados: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.blg.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.blh.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
return A.cw(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:42}
C.bli.prototype={
$1(d){var w=this.a
w.t(new C.blf(w,d))},
$S:41}
C.blf.prototype={
$0(){this.a.x=this.b},
$S:0}
C.blj.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.G(this.a.NM(d),w,w,w,w,w,B.bi),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cw(A.N(A.a([v,B.M,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:21}
C.blk.prototype={
$1(d){var w=this.a
w.t(new C.ble(w,d))},
$S:11}
C.ble.prototype={
$0(){this.a.y=this.b},
$S:0}
C.bll.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.blm.prototype={
$1(d){var w=this.a
w.t(new C.bld(w,d))},
$S:11}
C.bld.prototype={
$0(){this.a.z=this.b},
$S:0}
C.bln.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.blo.prototype={
$1(d){var w=this.a
w.t(new C.blc(w,d))},
$S:11}
C.blc.prototype={
$0(){this.a.Q=this.b},
$S:0}
C.blp.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.azb.prototype={
$2(d,e){var w=e.a
return w===this.a?new A.n5(w,e.b,this.b,e.d):e},
$S:873};(function aliases(){var w=C.a_3.prototype
w.aBx=w.l
w=C.a_l.prototype
w.aBP=w.l
w=C.a_m.prototype
w.aBQ=w.l
w=C.a_D.prototype
w.aC6=w.l})();(function installTearOffs(){var w=a._instance_0u
w(C.Ux.prototype,"gWo","od",0)
var v
w(v=C.V1.prototype,"gaIP","nr",0)
w(v,"gaXE","GZ",1)
w(v,"gaXD","GY",1)
w(v,"gaK8","FF",1)
w(C.VN.prototype,"gWo","od",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d2,[C.aD7,C.aD8,C.b9P,C.b9R,C.b9U,C.b9C,C.b9B,C.b9A,C.b9z,C.b9y,C.bgt,C.bgr,C.bfM,C.bfL,C.bfT,C.bfU,C.bg6,C.bga,C.bgc,C.bg0,C.bg4,C.bg5,C.bfN,C.bfO,C.bfR,C.bfS,C.bfF,C.bfH,C.bgn,C.bgm,C.bgd,C.bgf,C.bgg,C.bgh,C.bgi,C.bgq,C.bls,C.blr,C.blg,C.blf,C.ble,C.bld,C.blc,C.blp])
v(A.X,[C.z9,C.vE,C.A4])
v(A.a9,[C.a_3,C.a_l,C.a_D])
u(C.Ux,C.a_3)
v(A.db,[C.b9Q,C.b9S,C.b9T,C.b9x,C.b9D,C.b9E,C.b9H,C.b9I,C.b9J,C.b9K,C.b9L,C.b9M,C.b9N,C.b9O,C.b9F,C.b9G,C.bfZ,C.bg_,C.bgs,C.bfK,C.bfX,C.bfY,C.bfV,C.bfW,C.bg8,C.bg7,C.bg9,C.bgb,C.bg2,C.bg1,C.bg3,C.bfP,C.bfQ,C.bfI,C.bfG,C.bgo,C.bgp,C.bge,C.bgj,C.bgk,C.blq,C.blt,C.blh,C.bli,C.blj,C.blk,C.bll,C.blm,C.bln,C.blo])
u(C.a_m,C.a_l)
u(C.V1,C.a_m)
v(A.f4,[C.bfJ,C.bgl,C.azb])
u(C.VN,C.a_D)
w(C.a_3,A.cl)
w(C.a_l,A.cl)
w(C.a_m,A4.j_)
w(C.a_D,A.cl)})()
A.dB(b.typeUniverse,JSON.parse('{"z9":{"X":[],"o":[]},"Ux":{"a9":["z9"]},"vE":{"X":[],"o":[]},"V1":{"a9":["vE"]},"A4":{"X":[],"o":[]},"VN":{"a9":["A4"]}}'))
var y={c:"Status incompat\xedvel com o Status do Seguro selecionado",h:"https://api-omnilog.omnyatech.com.br/api/consultas/"}
var x=(function rtii(){var w=A.W
return{c:w("bR<z>"),V:w("v<aQ>"),t:w("v<Z<h,@>>"),s:w("v<h>"),E:w("v<d6>"),p:w("v<o>"),X:w("v<z>"),w:w("aT<fj>"),D:w("K<Z<h,@>>"),a:w("K<h>"),P:w("Z<h,@>"),N:w("h"),q:w("f0"),y:w("M"),z:w("@"),S:w("z"),h:w("Z<h,@>?"),H:w("~")}})();(function constants(){D.aMZ=new A.a8("CADASTRO",null,null,null,null,null,null,null,null,null,null)
D.aah=new A.bR(-1,!0,D.aMZ,B.cC,null,x.c)
D.abD=new A.aC(4,6,4,6)
D.adj=new A.ab(57998,"MaterialIcons",!1)
D.adL=new A.ab(58774,"MaterialIcons",!1)
D.HQ=new A.ab(62075,"MaterialIcons",!1)
D.aza={"EM PESQUISA":0,"PERFIL APROVADO":1,"PERFIL DIVERGENTE":2}
D.VH=new A.al(D.aza,["EM PROCESSO","N\xc3O ENVIADO","N\xc3O ENVIADO"],A.W("al<h,h>"))
D.a8k=new A.O(1,0.9098039215686274,0.9176470588235294,0.9647058823529412,B.r)
D.a8m=new A.O(1,0.7725490196078432,0.792156862745098,0.9137254901960784,B.r)
D.a8M=new A.O(1,0.6235294117647059,0.6588235294117647,0.8549019607843137,B.r)
D.a8I=new A.O(1,0.4745098039215686,0.5254901960784314,0.796078431372549,B.r)
D.a8u=new A.O(1,0.3607843137254902,0.4196078431372549,0.7529411764705882,B.r)
D.a7j=new A.O(1,0.2235294117647059,0.28627450980392155,0.6705882352941176,B.r)
D.a8U=new A.O(1,0.18823529411764706,0.24705882352941178,0.6235294117647059,B.r)
D.a89=new A.O(1,0.1568627450980392,0.20784313725490197,0.5764705882352941,B.r)
D.a7R=new A.O(1,0.10196078431372549,0.13725490196078433,0.49411764705882355,B.r)
D.ay9=new A.dF([50,D.a8k,100,D.a8m,200,D.a8M,300,D.a8I,400,D.a8u,500,Ab.FF,600,D.a7j,700,D.a8U,800,D.a89,900,D.a7R],A.W("dF<z,O>"))
D.BT=new A.nB(D.ay9,1,0.24705882352941178,0.3176470588235294,0.7098039215686275,B.r)
D.azx=new A.y(0,-2)
D.aIC=new A.V(!0,null,null,null,null,null,13,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLG=new A.a8("Selecionar Status do Seguro",null,N.kv,null,null,null,null,null,null,null,null)
D.aMI=new A.a8("Nova Consulta",null,B.b1,null,null,null,null,null,null,null,null)
D.aN_=new A.a8("CADASTRAR CONSULTA",null,B.dg,null,null,null,null,null,null,null,null)
D.aN6=new A.a8("Consultas",null,N.kv,null,null,null,null,null,null,null,null)
D.aN9=new A.a8("Todos",null,V.op,null,null,null,null,null,null,null,null)
D.aO8=new A.a8("Selecionar Status",null,N.kv,null,null,null,null,null,null,null,null)
D.aOa=new A.a8("Essa a\xe7\xe3o n\xe3o poder\xe1 ser desfeita. Deseja continuar?",null,null,null,null,null,null,null,null,null,null)
D.aOv=new A.a8("Editar Consulta",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["kYCZTOpdmVHkAUWpXcUKSafAAsk="]=a.current})($__dart_deferred_initializers__);