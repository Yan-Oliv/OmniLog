((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,Z,A_,A0,A1,A2,A3,Q,A4,R,S,A5,T,F,I,E,K,A6,A7,A8,A9,Aa,L,Ab,Ac,M,Ad,N,O,P,U,C={
a5o(d){return C.ciN(d)},
ciN(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o
var $async$a5o=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(A.qA("consultas",new C.aFW(d),null,"consultas",new C.aFX(d)),$async$a5o)
case 7:q=f
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.L(o)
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
return A.m($async$a5o,v)},
aFq(d){return C.cij(d)},
cij(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFq=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=A.aH("https://api-omnilog.omnyatech.com.br/api/consultas/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aFq)
case 7:q=f
p=new A.aj(Date.now(),0,!1)
p.bl(r)
m=q
o=H.jz(A.b3(A.b2(m.e)).al(0,m.w))
m=q.b
if(m>=200&&m<300&&H.Fl(o)){m=A.bA(J.e(o,"data"),!0,x.P)
u=m
w=1
break}m=A.at(o!=null&&J.e(o,"message")!=null?J.e(o,"message"):"Erro desconhecido (Status: "+q.b+")")
throw A.i(m)
t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.L(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFq,v)},
aFV(d,e){return C.ciM(d,e)},
ciM(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFV=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.h+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aFV)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
m=q.b
if(m>=200&&m<300){m=q
o=H.jz(A.b3(A.b2(m.e)).al(0,m.w))
if(x.P.b(o))if(J.dG(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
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
n=A.L(j)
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
return A.m($async$aFV,v)},
a5m(d,e){return C.ciE(d,e)},
ciE(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a5m=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.h+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(Am.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$a5m)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bl(s)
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
p=A.L(l)
o=A.at("Erro ao deletar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$a5m,v)},
aFH(d,e){return C.ciy(d,e)},
ciy(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFH=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH("https://api-omnilog.omnyatech.com.br/api/consultas",0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
o=A.D(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.f4(m,B.O.fT(e,null),o),$async$aFH)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bl(s)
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
p=A.L(l)
o=A.at("Erro ao criar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFH,v)},
aGf(d,e,f){return C.ciX(d,e,f)},
ciX(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aGf=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aH(y.h+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
o=A.D(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.nB(m,B.O.fT(f,null),o),$async$aGf)
case 6:r=h
q=new A.aj(Date.now(),0,!1)
q.bl(s)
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
p=A.L(l)
o=A.at("Erro na atualiza\xe7\xe3o da consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aGf,v)},
Nu(d,e,f){return C.ciY(d,e,f)},
ciY(a2,a3,a4){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Nu=A.j(function(a5,a6){if(a5===1){t.push(a6)
w=u}for(;;)switch(w){case 0:a0=A.aH(y.h+a3,0,null)
u=3
m="Bearer "+a2
l=x.N
w=6
return A.c(A.dv(a0,A.D(["Authorization",m],l,l)),$async$Nu)
case 6:s=a6
k=s.b
if(!(k>=200&&k<300)){m=A.at("Erro ao buscar consulta: "+J.e0(s))
throw A.i(m)}k=s
r=H.jz(A.b3(A.b2(k.e)).al(0,k.w))
q=null
k=x.P
if(k.b(r))if(J.dG(r,"success")&&J.f(J.e(r,"success"),!0))q=k.a(J.e(r,"data"))
else if(J.dG(r,"id"))q=r
else{m=A.at("Estrutura de resposta inesperada: "+A.d(r))
throw A.i(m)}else{m=A.at("Resposta n\xe3o \xe9 um mapa: "+J.ay(r).j(0))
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
p=A.D(["motorista",k,"buony",j,"consulta",i,"destino",h,"cliente_id",g,"status",f,"observacao",e==null?"":e],l,x.z)
A.d(p)
m=A.D(["Content-Type","application/json","Authorization",m],l,l)
w=7
return A.c(A.nB(a0,B.O.fT(p,null),m),$async$Nu)
case 7:o=a6
o.toString
m=o.b
if(!(m>=200&&m<300)){m=A.at("Erro ao atualizar consulta: "+J.e0(o))
throw A.i(m)}u=1
w=5
break
case 3:u=2
a1=t.pop()
n=A.L(a1)
A.d(n)
m=A.at("Erro na atualiza\xe7\xe3o parcial da consulta: "+A.d(n))
throw A.i(m)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Nu,v)},
aFW:function aFW(d){this.a=d},
aFX:function aFX(d){this.a=d},
zV:function zV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
VY:function VY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.cC$=m
_.a6$=n
_.c=_.a=null},
bfn:function bfn(d,e){this.a=d
this.b=e},
bfo:function bfo(d,e){this.a=d
this.b=e},
bfp:function bfp(d){this.a=d},
bfq:function bfq(d,e,f){this.a=d
this.b=e
this.c=f},
bfr:function bfr(d){this.a=d},
bfs:function bfs(){},
bf5:function bf5(d){this.a=d},
bfa:function bfa(d){this.a=d},
bfb:function bfb(){},
bfc:function bfc(d){this.a=d},
bf9:function bf9(d,e){this.a=d
this.b=e},
bff:function bff(){},
bfg:function bfg(d,e){this.a=d
this.b=e},
bfh:function bfh(d){this.a=d},
bf8:function bf8(d,e){this.a=d
this.b=e},
bfi:function bfi(){},
bfj:function bfj(){},
bfk:function bfk(d){this.a=d},
bf7:function bf7(d,e){this.a=d
this.b=e},
bfl:function bfl(){},
bfm:function bfm(){},
bfd:function bfd(d){this.a=d},
bf6:function bf6(d,e){this.a=d
this.b=e},
bfe:function bfe(){},
a0I:function a0I(){},
cj2(d,e,f,g){return new C.wk(e,f,g,d,null)},
wk:function wk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Ws:function Ws(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.fD$=j
_.fE$=k
_.cC$=l
_.a6$=m
_.c=_.a=null},
blx:function blx(d){this.a=d},
bly:function bly(d,e){this.a=d
this.b=e},
bm0:function bm0(d){this.a=d},
bm1:function bm1(d){this.a=d},
bm_:function bm_(d){this.a=d},
blk:function blk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bli:function bli(d,e){this.a=d
this.b=e},
blj:function blj(d,e,f){this.a=d
this.b=e
this.c=f},
blh:function blh(){},
blv:function blv(d,e){this.a=d
this.b=e},
blw:function blw(d){this.a=d},
blt:function blt(){},
blr:function blr(d){this.a=d},
bls:function bls(d){this.a=d},
blu:function blu(d,e){this.a=d
this.b=e},
blH:function blH(d){this.a=d},
blG:function blG(d){this.a=d},
blF:function blF(d,e){this.a=d
this.b=e},
blI:function blI(d){this.a=d},
blJ:function blJ(){},
blK:function blK(d,e,f){this.a=d
this.b=e
this.c=f},
blL:function blL(d){this.a=d},
blB:function blB(d,e){this.a=d
this.b=e},
blA:function blA(d,e){this.a=d
this.b=e},
blz:function blz(d,e){this.a=d
this.b=e},
blC:function blC(d){this.a=d},
blD:function blD(){},
blE:function blE(d){this.a=d},
bln:function bln(d){this.a=d},
bll:function bll(d){this.a=d},
blm:function blm(d){this.a=d},
blo:function blo(d){this.a=d},
blp:function blp(){},
blq:function blq(d){this.a=d},
bld:function bld(d){this.a=d},
blg:function blg(d){this.a=d},
blf:function blf(d,e,f){this.a=d
this.b=e
this.c=f},
ble:function ble(){},
blW:function blW(d){this.a=d},
blV:function blV(d){this.a=d},
blX:function blX(d){this.a=d},
blY:function blY(d,e,f){this.a=d
this.b=e
this.c=f},
blU:function blU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blN:function blN(d,e){this.a=d
this.b=e},
blM:function blM(d,e,f){this.a=d
this.b=e
this.c=f},
blO:function blO(d,e){this.a=d
this.b=e},
blP:function blP(d,e){this.a=d
this.b=e},
blQ:function blQ(d,e){this.a=d
this.b=e},
blR:function blR(d,e){this.a=d
this.b=e},
blZ:function blZ(d,e){this.a=d
this.b=e},
blS:function blS(d){this.a=d},
blT:function blT(d){this.a=d},
a1_:function a1_(){},
a10:function a10(){},
AS:function AS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.x=i
_.a=j},
Xd:function Xd(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.cC$=m
_.a6$=n
_.c=_.a=null},
brb:function brb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
br9:function br9(d){this.a=d},
bra:function bra(){},
brc:function brc(d,e){this.a=d
this.b=e},
br_:function br_(d){this.a=d},
br0:function br0(){},
br1:function br1(d){this.a=d},
bqZ:function bqZ(d,e){this.a=d
this.b=e},
br2:function br2(d,e){this.a=d
this.b=e},
br3:function br3(d){this.a=d},
bqY:function bqY(d,e){this.a=d
this.b=e},
br4:function br4(){},
br5:function br5(d){this.a=d},
bqX:function bqX(d,e){this.a=d
this.b=e},
br6:function br6(){},
br7:function br7(d){this.a=d},
bqW:function bqW(d,e){this.a=d
this.b=e},
br8:function br8(d){this.a=d},
a1h:function a1h(){},
ch8(d){$.tk.a8X($.tk,new C.aBR(d,new A.aj(Date.now(),0,!1).tp(-15e6)))},
aBR:function aBR(d,e){this.a=d
this.b=e}},D,G,Ae,Af,Ag,V,W,Ah,Ai,Aj,Ak,Al,Am,X,Y
J=c[1]
A=c[0]
B=c[2]
H=c[71]
Z=c[75]
A_=c[74]
A0=c[131]
A1=c[95]
A2=c[122]
A3=c[61]
Q=c[55]
A4=c[78]
R=c[52]
S=c[115]
A5=c[126]
T=c[119]
F=c[110]
I=c[51]
E=c[114]
K=c[112]
A6=c[121]
A7=c[120]
A8=c[46]
A9=c[56]
Aa=c[73]
L=c[118]
Ab=c[127]
Ac=c[132]
M=c[39]
Ad=c[125]
N=c[133]
O=c[102]
P=c[113]
U=c[111]
C=a.updateHolder(c[17],C)
D=c[109]
G=c[76]
Ae=c[77]
Af=c[79]
Ag=c[97]
V=c[117]
W=c[128]
Ah=c[100]
Ai=c[116]
Aj=c[129]
Ak=c[91]
Al=c[130]
Am=c[80]
X=c[124]
Y=c[123]
C.zV.prototype={
a_(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=A.a([],x.t),q=x.s
return new C.VY(new A.aY(null,x.w),new A.ac(B.p,s),r,new A.ac(B.p,s),new A.ac(B.p,s),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.D(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.VY.prototype={
Pi(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cE
case"AGUARDANDO CADASTRO":return B.mj
case"AGUARDANDO CONSULTA":return D.CH
default:return B.bu}},
ai(){this.aG()
this.UM()},
k(){var w=this,v=w.z,u=v.B$=$.ag()
v.E$=0
v=w.Q
v.B$=u
v.E$=0
v=w.e
v.B$=u
v.E$=0
w.aER()},
UM(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o
var $async$UM=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(M.aA7(s.a.c),$async$UM)
case 6:r=e
s.t(new C.bfn(s,r))
u=1
w=5
break
case 3:u=2
o=t.pop()
q=A.L(o)
$.aC.ry$.push(new C.bfo(s,q))
s.t(new C.bfp(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$UM,v)},
NB(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aLm(d){return this.NB(d,!1)},
ou(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ou=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eE()){w=1
break}i=r.ch.h(0,r.w)
if(i==null||!B.d.p(i,r.y)){r.NB(y.c,!0)
w=1
break}q=B.c.a5(r.z.a.a)
p=B.c.a5(r.Q.a.a)
h=x.z
o=A.D(["cliente_id",r.r,"motorista",q,"buony",r.w,"consulta",r.x,"status",r.y,"destino",p,"observacao",r.e.a.a,"user_id",A.bp(r.a.d,null)],x.N,h)
t=4
w=7
return A.c(C.a5o(r.a.c),$async$ou)
case 7:n=a6
m=J.ayN(n,new C.bfq(r,q,p))
if(m){if(r.c==null){w=1
break}r.NB("Consulta j\xe1 cadastrada",!0)
w=1
break}w=8
return A.c(C.aFH(r.a.c,o),$async$ou)
case 8:if(r.c==null){w=1
break}l=J.e(J.oS(r.f,new C.bfr(r),new C.bfs()),"nome")
g=A.d(l)
f=A.d(q)
e=A.d(p)
d=r.a
a0=d.e
a1=d.f
d=A.bp(d.d,null)
if(d==null)d=0
a2=A.a([B.c.a5(r.a.r)],x.s)
A.dD(r.a.c,"consultas","Consulta adicionada: Cliente "+g+" - Motorista "+f+" - Destino: "+e+" por "+a0,"atualizacao",d,a0,a1,a2,null,null)
r.aLm("Consulta cadastrada com sucesso!")
w=9
return A.c(A.ey(B.dv,null,h),$async$ou)
case 9:h=r.c
if(h==null){w=1
break}A.an(h,!1).av(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
k=A.L(a4)
j=B.c.iJ(J.M(k),"Exception: ","")
r.NB("Erro: "+A.d(j),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ou,v)},
Zj(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r).ax.a===B.v
r=w?B.A:B.Y
v=A.v(12)
u=A.aP(w?B.H:B.L,B.q,1)
t=A.C(d,s,s,20)
t=A.bu(s,B.a8,s,B.bh,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dL(t,w?B.A:B.h,s,s,i,!0,e,s,g,s,s,h,s,j),B.j,s,s,new A.H(r,s,u,v,s,s,B.m),s,s,B.X,s,s,s,s)},
Zk(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
if(i)o=v?B.al:B.bJ
else o=v?B.A:B.Y
u=A.v(12)
if(i)t=v?B.H:B.L
else t=v?B.H:B.L
t=A.aP(t,B.q,1)
s=e!=null?A.a([e],x.E):p
r=A.S(p,p,i?w.cy:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
q=A.C(f,p,p,20)
return A.A(p,A.cy(!0,!1,d,A.bu(p,B.a8,p,B.b9,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,j?new A.a_(B.U,A.p("*",p,p,p,p,p,A.S(p,p,B.bW,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.S(p,p,w.cy,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,s,p,p,p,h,p,!1,p,p,p,p,p,i,p,r,B.Q,B.a5,p,new C.bf5(j)),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)},
adu(d,e,f,g){return this.Zk(d,e,f,g,1,!1,!0)},
aLl(d,e,f,g,h,i){return this.Zk(d,e,f,g,h,!1,i)},
aLk(d,e,f,g){return this.Zk(d,null,e,f,1,g,!0)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Respons\xe1vel",g=A.y(d),f=g.ax.a===B.v,e=f?B.aF:B.h
e=A.cB(i,e,i,i,0,i,i,A.bh(i,i,i,A.C(B.db,f?B.h:B.l,i,i),i,i,new C.bfa(d),i,i,i,i),D.aOC,i)
if(j.as)w=B.bf
else{w=A.p("Informa\xe7\xf5es da Empresa",i,i,i,i,i,B.az,i,i,i)
v=j.r
u=J.cU(j.f,new C.bfb(),x.c)
u=A.G(u,u.$ti.i("ar.E"))
v=j.Zj(B.c5,u,"Selecione a empresa",new C.bfc(j),new C.bff(),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",i,i,i,i,i,B.az,i,i,i)
t=j.adu(j.z,new G.ci(),D.IW,"Nome do motorista")
s=j.adu(j.Q,new G.ci(),O.cZ,"Destino")
r=A.p("Status da Consulta",i,i,i,i,i,B.az,i,i,i)
q=j.w
p=q!=null
o=A.C(F.k6,p?j.Pi(q):g.cy,i,i)
n=A.v(12)
m=p?j.Pi(q):B.bu
l=A.v(12)
p=p?j.Pi(q):B.l
o=A.bu(i,new A.ej(4,n,new A.aV(m,1,B.q,-1)),i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,new A.ej(4,l,new A.aV(p,2,B.q,-1)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,"Status do Seguro",!0,!0,!1,i,o,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.at
l=A.a9(p).i("a1<1,bN<h>>")
p=A.G(new A.a1(p,new C.bfg(j,g),l),l.i("ar.E"))
n=f?B.A:B.h
m=x.N
p=A.A(i,A.dL(o,n,i,B.qM,q,!0,p,i,new C.bfh(j),i,i,new C.bfi(),i,m),B.j,i,i,i,i,i,B.X,i,i,i,i)
q=j.x
n=j.ax
o=A.a9(n).i("a1<1,bN<h>>")
o=A.G(new A.a1(n,new C.bfj(),o),o.i("ar.E"))
q=j.Zj(U.qG,o,"Tipo de consulta",new C.bfk(j),new C.bfl(),q,m)
o=j.y
n=j.ay
l=A.a9(n).i("a1<1,bN<h>>")
n=A.G(new A.a1(n,new C.bfm(),l),l.i("ar.E"))
o=j.Zj(K.fD,n,"Status",new C.bfd(j),new C.bfe(),o,m)
n=A.p("Observa\xe7\xf5es",i,i,i,i,i,B.az,i,i,i)
m=j.aLl(j.e,new G.ci(),P.iD,"Observa\xe7\xf5es (opcional)",3,!1)
l=A.p(h,i,i,i,i,i,B.az,i,i,i)
k=j.a.e
w=A.cT(A.eh(i,A.W(A.a([new A.a_(E.bB,w,i),v,B.a2,new A.a_(E.bB,u,i),t,s,B.a2,new A.a_(E.bB,r,i),p,q,o,B.a2,new A.a_(E.bB,n,i),m,B.a2,new A.a_(E.bB,l,i),j.aLk(new A.ac(new A.cp(k,B.cn,B.aR),$.ag()),B.aO,h,!0),B.bx,A.A(i,A.dX(D.aOV,j.gXE(),A.c6(i,i,B.l,i,i,i,0,i,i,B.h,i,i,i,i,new A.am(A.v(12),B.o),i,i,i,i,i)),B.j,i,i,i,i,50,B.aI,i,i,i,1/0)],x.p),B.y,B.f,B.i,0,B.n),j.d),i,B.K,B.E,i,i,B.af)}return A.cm(e,g.fx,w,i,i,i)}}
C.a0I.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.wk.prototype={
a_(){var w=null,v=x.N
return new C.Ws(new A.ac(B.p,$.ag()),A.bb(x.S),A.B(v,v),A.B(v,v),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],x.s),[],w,w,w,w)}}
C.Ws.prototype={
bel(){var w,v,u,t=A.B(x.N,x.S)
for(w=this.ax,v=0;v<5;++v){u=w[v]
t.n(0,u,this.a_Y(this.ay,u).length)}return t},
a_Y(d,e){var w=this.w,v=J.ee(d,new C.blx(e)),u=v.$ti.i("au<r.E>")
u=A.oY(new A.au(v,new C.bly(this,w.toLowerCase()),u),u.i("r.E"),x.P)
w=A.G(u,A.x(u).i("r.E"))
return w},
ai(){var w=this
w.aG()
w.f=A3.U9(null,0,5,w)
w.xY()
w.d=A.q0(B.q6,new C.bm0(w))
w.lX(A.cS(["consultas","clientes","usuarios"],x.N),w.gaMw())
w.e.ac(0,new C.bm1(w))},
k(){var w=this,v=w.d
if(v!=null)v.aD(0)
v=w.e
v.B$=$.ag()
v.E$=0
v=w.f
v===$&&A.b()
v.k()
w.aF9()},
xY(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xY=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(M.aA7(r.a.c),$async$xY)
case 7:q=e
w=8
return A.c(I.Fk(r.a.c,!0),$async$xY)
case 8:p=e
o=A.bp(r.a.d,null)
if(o==null){r.a.toString
w=1
break}w=9
return A.c(A.mH(o,r.a.c),$async$xY)
case 9:n=e
k=J.e(n,"filial_id")
m=k==null?null:J.M(k)
if(r.c==null){w=1
break}r.t(new C.blk(r,m,q,p))
w=10
return A.c(r.nF(),$async$xY)
case 10:t=2
w=6
break
case 4:t=3
i=s.pop()
l=A.L(i)
A.d(l)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xY,v)},
nF(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$nF=A.j(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.a5o(r.a.c),$async$nF)
case 7:q=a7
w=8
return A.c(I.Fk(r.a.c,!0),$async$nF)
case 8:p=a7
a0=x.N
o=A.B(a0,a0)
for(a1=J.b7(p);a1.v();){n=a1.gN(a1)
m=J.M(J.e(n,"id"))
a2=J.e(n,"name")
l=a2==null?null:J.M(a2)
a2=J.e(n,"email")
k=a2==null?null:J.M(a2)
A.d(m)
A.d(l)
A.d(k)
A.d(J.e(n,"deleted_at"))
j=null
if(l!=null&&l.length!==0)j=l
else if(k!=null&&k.length!==0)j=B.d.gab(k.split("@"))
else j="Usu\xe1rio "+A.d(m)
J.b_(o,m,j)}i=A.B(a0,a0)
for(a0=J.b7(p);a0.v();){h=a0.gN(a0)
g=J.M(J.e(h,"id"))
a1=J.e(h,"filial_id")
f=a1==null?null:J.M(a1)
a1=f
if(a1==null)a1=""
J.b_(i,g,a1)}if(r.a.f==="ADM")a3=q
else{a0=J.ee(q,new C.bli(r,i))
a3=A.G(a0,a0.$ti.i("r.E"))}e=a3
if(r.c==null){w=1
break}o.toString
a0=o
new A.bP(a0,A.x(a0).i("bP<1>")).bi(0,", ")
r.t(new C.blj(r,o,e))
t=2
w=6
break
case 4:t=3
a5=s.pop()
d=A.L(a5)
A.d(d)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$nF,v)},
Os(d){switch(d.toUpperCase()){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cE
case"AGUARDANDO CADASTRO":return B.mj
case"AGUARDANDO CONSULTA":return D.CH
default:return B.bu}},
aRD(d){var w,v=this.c
v.toString
w=A.di(new C.blv(this,d),null,x.z)
A.an(v,!1).eb(w).bg(new C.blw(this),x.H)},
GX(d){return this.aS0(d)},
aS0(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n
var $async$GX=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:o=J.R(d)
n=t.as.h(0,J.M(o.h(d,"cliente_id")))
if(n==null)n=""
s=o.h(d,"motorista")
s=A.d(s==null?"":s)
r=o.h(d,"buony")
r=A.d(r==null?"":r)
q=o.h(d,"consulta")
q=A.d(q==null?"":q)
o=o.h(d,"destino")
p=A.iB(4,"https://wa.me/?text="+("*EMPRESA:* "+n+"\n*MOTORISTA:* "+s+"\n*STATUS GR:* "+r+"\n*DESCONTO:* "+q+"\n*DESTINO:* "+A.d(o==null?"":o)+"\n  "),B.aV,!1)
w=6
return A.c(A_.l5(A.aH(p,0,null)),$async$GX)
case 6:w=f?3:5
break
case 3:w=7
return A.c(Af.iC(A.aH(p,0,null),Ag.dM),$async$GX)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.a__("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$GX,v)},
a__(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aeA(d){return this.a__(d,!1)},
Gy(d,e){return this.aPm(d,e)},
aPm(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Gy=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=r.c
n.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.blt(),n,null,!0,x.y),$async$Gy)
case 3:if(g!==!0){w=1
break}n=J.e(e,"motorista")
q=J.M(n==null?"":n)
t=5
w=8
return A.c(C.a5m(r.a.c,d),$async$Gy)
case 8:if(r.c==null){w=1
break}$.aC.ry$.push(new C.blu(r,q))
r.aeA("Consulta exclu\xedda com sucesso")
r.nF()
t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.L(m)
A.d(p)
if(r.c==null){w=1
break}r.a__("Erro ao excluir consulta",!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Gy,v)},
HN(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$HN=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
A.y(m)
m=u.c
m.toString
t=x.N
w=2
return A.c(R.ayr(new C.blH(u),m,S.Dj,null,t),$async$HN)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],x.s)
m=u.Q,m=A.d6(m,m.r,A.x(m).c),q=x.z,p=m.$ti.c
case 5:if(!m.v()){w=6
break}o=m.d
if(o==null)o=p.a(o)
n=J.oS(u.ay,new C.blI(o),new C.blJ())
w=7
return A.c(C.Nu(u.a.c,o,A.D(["status",s],t,q)),$async$HN)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:$.aC.ry$.push(new C.blK(u,s,r))
u.t(new C.blL(u))
u.nF()
case 4:return A.l(null,v)}})
return A.m($async$HN,v)},
HM(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$HM=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:l=x.s
k=A.a(["PERFIL APROVADO","PERFIL DIVERGENTE","PERFIL COM INSUFICIENCIA DE DADOS","EM PESQUISA","AGUARDANDO CADASTRO","AGUARDANDO CONSULTA"],l)
j=u.c
j.toString
A.y(j)
j=u.c
j.toString
t=x.N
w=2
return A.c(R.ayr(new C.blB(u,k),j,S.Dj,null,t),$async$HM)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],l)
j=u.Q,j=A.d6(j,j.r,A.x(j).c),q=x.z,p=j.$ti.c
case 5:if(!j.v()){w=6
break}o=j.d
if(o==null)o=p.a(o)
n=J.oS(u.ay,new C.blC(o),new C.blD())
m=A.D(["buony",s],t,q)
if(D.WW.aE(0,s))m.n(0,"status",D.WW.h(0,s))
w=7
return A.c(C.Nu(u.a.c,o,m),$async$HM)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:j=B.d.bi(r,", ")
t=u.a
q=t.e
p=t.f
t=A.bp(t.d,null)
if(t==null)t=0
o=u.x
l=A.a([o==null?"":o],l)
A.dD(u.a.c,"consultas",'Status do seguro "'+s+'" aplicado \xe0s consultas dos motoristas: '+j+" por "+q+".","atualizacao",t,q,p,l,null,null)
u.t(new C.blE(u))
u.nF()
case 4:return A.l(null,v)}})
return A.m($async$HM,v)},
Gs(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$Gs=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
w=4
return A.c(A.dw(null,null,!0,null,new C.bln(u),m,null,!0,x.y),$async$Gs)
case 4:w=e===!0?2:3
break
case 2:m=x.s
t=A.a([],m)
s=u.Q,s=A.d6(s,s.r,A.x(s).c),r=s.$ti.c
case 5:if(!s.v()){w=6
break}q=s.d
if(q==null)q=r.a(q)
p=J.oS(u.ay,new C.blo(q),new C.blp())
w=7
return A.c(C.a5m(u.a.c,q),$async$Gs)
case 7:q=J.e(p,"motorista")
t.push(q==null?"N/A":q)
w=5
break
case 6:s=B.d.bi(t,", ")
r=u.a
q=r.e
o=r.f
r=A.bp(r.d,null)
if(r==null)r=0
n=u.x
m=A.a([n==null?"":n],m)
A.dD(u.a.c,"consultas","Consultas deletadas para os motoristas: "+s+" por "+q+".","atualizacao",r,q,o,m,null,null)
u.t(new C.blq(u))
u.nF()
case 3:return A.l(null,v)}})
return A.m($async$Gs,v)},
aNV(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(8)
v=w.go
v=A.a([new A.aS(0,B.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.fg,5)],x.V)
u=this.e
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(B.bg,r,p,18)
return A.iH(p,A.h7(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,B.hJ,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar motorista, destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(Ai.dc,r,p,18),p,p,new C.bld(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.z,!0,B.Q,p,B.a5,p,p,p,p),p,B.ah,new A.H(w.at,p,p,o,v,p,B.m),B.P,p,p,B.bh,p)},
Zb(d,e,f){var w=null
return new A.a_(B.jT,A.N(A.a([A.C(d,f.cy,w,14),B.W,A.ae(A.p(e,w,w,w,w,w,f.ok.z,w,w,w),1)],x.p),B.y,B.f,B.i,0,w),w)},
aKM(){var w,v,u=null,t=this.c
t.toString
w=A.y(t)
t=A.v(16)
v=x.p
return new A.a_(B.Hq,A.N(A.a([Ak.mJ,A.A(u,A.N(A.a([A.Ah(B.l,!1,u,u,u,!1,B.ff,u,new C.blg(this),u,u,u,u,u,!1,this.y),D.aP4,B.aM],v),B.k,B.f,B.S,0,u),B.j,u,u,new A.H(w.at,u,u,t,u,u,B.m),u,u,u,B.hL,u,u,u)],v),B.k,B.f,B.i,0,u),u)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.y(d),k=l.ax.a===B.v
if(!n.r)return A.cm(m,l.fx,B.bf,m,m,m)
w=n.bel()
v=k?B.aF:B.h
u=n.z?B.cM:B.bg
t=x.p
u=A.a([A.bh(m,m,m,A.C(u,k?B.h:B.l,m,22),m,m,new C.blW(n),m,m,m,m)],t)
s=A.a([],t)
if(n.z)s.push(n.aNV())
else s.push(n.aKM())
r=n.f
r===$&&A.b()
q=n.ax
p=A.a9(q)
o=p.i("a1<1,i6>")
o=A.G(new A.a1(q,new C.blX(w),o),o.i("ar.E"))
s.push(Q.aic(r,m,B.l,!0,B.l,D.aKo,m,o,l.cy,V.mM))
v=A.cB(u,v,new A8.Ik(A.W(s,B.k,B.f,B.S,0,B.n),F.a26,m),m,0,m,m,m,D.aP1,56)
u=n.f
p=p.i("a1<1,o>")
s=A.G(new A.a1(q,new C.blY(n,l,k),p),p.i("ar.E"))
u=A9.aie(s,u)
s=n.a.f==="TST"
if(s)r=m
else r=new Aa.Bd(L.eb,m,m,L.FX,new C.blZ(n,d),!1,L.aWJ,m,m)
if(n.Q.a!==0&&!s){s=k?B.al:B.h
q=l.go
q=A.a([new A.aS(0,B.Z,A.U(B.e.R(25.5),q.l()>>>16&255,q.l()>>>8&255,q.l()&255),D.aB9,5)],x.V)
q=A.A(m,A.N(A.a([n.Z6(B.l,K.fD,"Status",n.gb1d()),n.Z6(B.mj,F.k6,"Seguro",n.gb1c()),n.Z6(B.t,T.eq,"Excluir",n.gaNS())],t),B.k,B.je,B.i,0,m),B.j,m,m,new A.H(s,m,m,m,q,m,B.m),m,m,m,B.fz,m,m,m)
t=q}else t=m
return A.cm(v,l.fx,u,t,m,r)},
Np(d,e,f,g){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.y(q).ax.a===B.v
if(e)v=w?B.aG:B.aN
else v=w?B.h:B.I
if(e)q=w?A.U(B.e.R(127.5),B.A.l()>>>16&255,B.A.l()>>>8&255,B.A.l()&255):B.ds
else q=w?B.A:B.h
u=A.v(6)
t=A.aP(w?B.H:B.L,B.q,1)
s=e?r:g
return A.ae(A.A(r,A.cJ(!1,B.P,!0,r,A.cN(!1,A.v(6),!0,new A.a_(D.acV,A.W(A.a([A.C(d,v,r,16),B.cR,A.p(f,r,1,B.au,r,r,A.S(r,r,v,r,r,r,r,r,r,r,r,9,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.k,B.f,B.S,0,B.n),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s,r,r,r,r,r,r,r),B.j,B.M,0,r,r,r,r,r,B.aP),B.j,r,r,new A.H(q,r,t,u,r,r,B.m),r,r,A7.qc,r,r,r,r),1)},
Z6(d,e,f,g){var w=null,v=A.v(8),u=A.U(B.e.R(25.5),d.l()>>>16&255,d.l()>>>8&255,d.l()&255),t=A.v(8)
return A.cJ(!1,B.P,!0,w,A.cN(!1,v,!0,A.A(w,A.N(A.a([A.C(e,d,w,16),B.aM,A.p(f,w,w,w,w,w,A.S(w,w,d,w,w,w,w,w,w,w,w,12,w,w,B.ab,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.i,0,w),B.j,w,w,new A.H(u,w,w,t,w,w,B.m),w,w,w,B.ll,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.M,0,w,w,w,w,w,B.aP)}}
C.a1_.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a10.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aF8()}}
C.AS.prototype={
a_(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=x.t,q=x.s
return new C.Xd(new A.aY(null,x.w),new A.ac(B.p,s),new A.ac(B.p,s),A.a([],r),A.a([],r),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.D(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.Xd.prototype={
OR(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cE
case"AGUARDANDO CADASTRO":return B.mj
case"AGUARDANDO CONSULTA":return D.CH
default:return B.bu}},
ai(){this.aG()
this.E8()},
k(){var w=this.f,v=$.ag()
w.B$=v
w.E$=0
w=this.e
w.B$=v
w.E$=0
this.aFq()},
E8(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$E8=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.a
w=6
return A.c(C.aFV(n.c,n.d),$async$E8)
case 6:r=e
w=7
return A.c(M.aA7(s.a.c),$async$E8)
case 7:q=e
w=8
return A.c(I.Fk(s.a.c,!0),$async$E8)
case 8:p=e
if(r!=null)s.t(new C.brb(s,r,q,p))
else{n=A.at("Erro ao carregar dados da consulta")
throw A.i(n)}u=1
w=5
break
case 3:u=2
l=t.pop()
o=A.L(l)
$.aC.ry$.push(new C.brc(s,o))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$E8,v)},
a_D(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aQG(d){return this.a_D(d,!1)},
ou(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ou=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eE()){w=1
break}l=r.cx.h(0,r.y)
if(l==null||!B.d.p(l,r.Q)){r.a_D(y.c,!0)
w=1
break}k=r.f
j=x.z
q=A.D(["cliente_id",r.x,"motorista",r.as,"buony",r.y,"consulta",r.z,"status",r.Q,"destino",k.a.a,"observacao",r.e.a.a],x.N,j)
i=x.s
p=A.a([],i)
if(!J.f(J.e(r.a.x,"status"),r.Q))J.dp(p,"Status do motorista "+r.as+" alterado para "+A.d(r.Q)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"buony"),r.y))J.dp(p,"Status do seguro do motorista "+r.as+" alterado para "+A.d(r.y)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"destino"),k.a.a))J.dp(p,"Destino do motorista "+r.as+" alterado para "+k.a.a+" por "+r.a.f)
t=4
k=r.a
w=7
return A.c(C.aGf(k.c,k.d,q),$async$ou)
case 7:if(r.c==null){w=1
break}for(k=p,h=k.length,g=x.X,f=0;f<k.length;k.length===h||(0,A.P)(k),++f){o=k[f]
e=r.a
d=e.f
a0=e.r
e=A.bp(e.e,null)
if(e==null)e=0
a1=A.a(["ADM","L2_GSR"],i)
a2=A.bp(r.a.e,null)
a2=A.a([a2==null?0:a2],g)
A.dD(r.a.c,"consultas",o,"atualizacao",e,d,a0,null,a1,a2)}r.aQG("Consulta atualizada com sucesso!")
w=8
return A.c(A.ey(B.dv,null,j),$async$ou)
case 8:k=r.c
if(k==null){w=1
break}A.an(k,!1).av(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
n=A.L(a4)
m=B.c.iJ(J.M(n),"Exception: ","")
if(r.c==null){w=1
break}r.a_D("Erro: "+A.d(m),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ou,v)},
adi(d,e,f){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.al:B.bJ
u=A.v(12)
t=A.aP(v?B.H:B.L,B.q,1)
s=x.p
r=A.a([],s)
q=w.cy
B.d.S(r,A.a([A.C(d,q,p,20),B.N],s))
q=A.p(e,p,p,p,p,p,A.S(p,p,q,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r.push(A.ae(A.W(A.a([q,B.cR,A.p(f,p,p,p,p,p,A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,16,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.y,B.f,B.i,0,B.n),1))
return A.A(p,A.N(r,B.k,B.f,B.i,0,p),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,B.b9,p,p,p)},
a_C(d,e,f,g,h,i){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r).ax.a===B.v
r=w?B.A:B.Y
v=A.v(12)
u=A.aP(w?B.H:B.L,B.q,1)
t=A.C(d,s,s,20)
t=A.bu(s,B.a8,s,B.bh,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dL(t,w?B.A:B.h,s,s,h,!0,e,s,g,s,s,s,s,i),B.j,s,s,new A.H(r,s,u,v,s,s,B.m),s,s,B.X,s,s,s,s)},
afJ(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.y(p).ax.a===B.v
p=w?B.A:B.Y
v=A.v(12)
u=A.aP(w?B.H:B.L,B.q,1)
t=A.a([e],x.E)
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
return A.A(q,A.cy(!0,!1,d,A.bu(q,B.a8,q,B.b9,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q),!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a5,q,q),B.j,q,q,new A.H(p,q,u,v,q,q,B.m),q,q,B.X,q,q,q,q)},
aQF(d,e,f,g){return this.afJ(d,e,f,g,1)},
I(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="Observa\xe7\xf5es",d="Respons\xe1vel",a0=A.y(a3),a1=a0.ax.a===B.v,a2=a1?B.aF:B.h
a2=A.cB(f,a2,f,f,0,f,f,A.bh(f,f,f,A.C(B.db,a1?B.h:B.l,f,f),f,f,new C.br_(a3),f,f,f,f),D.aQv,f)
if(g.ax)w=B.bf
else{w=A.p("Informa\xe7\xf5es da Empresa",f,f,f,f,f,B.az,f,f,f)
v=g.x
u=x.c
u=A.G(J.cU(g.r,new C.br0(),u),u)
u.push(D.abu)
v=g.a_C(B.c5,u,"Selecione a empresa",new C.br1(g),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",f,f,f,f,f,B.az,f,f,f)
t=g.adi(D.IW,"Motorista",g.as)
s=g.aQF(g.f,new G.ci(),O.cZ,"Destino")
r=A.p("Status da Consulta",f,f,f,f,f,B.az,f,f,f)
q=g.y
p=q!=null
o=A.C(F.k6,p?g.OR(q):a0.cy,f,f)
n=A.v(12)
m=p?g.OR(q):B.bu
l=A.v(12)
p=p?g.OR(q):B.l
o=A.bu(f,new A.ej(4,n,new A.aV(m,1,B.q,-1)),f,B.bh,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,new A.ej(4,l,new A.aV(p,2,B.q,-1)),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Status do Seguro",!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f)
p=g.ay
l=A.a9(p).i("a1<1,bN<h>>")
p=A.G(new A.a1(p,new C.br2(g,a0),l),l.i("ar.E"))
n=a1?B.A:B.h
m=x.N
p=A.A(f,A.dL(o,n,f,B.qM,q,!0,p,f,new C.br3(g),f,f,f,f,m),B.j,f,f,f,f,f,B.X,f,f,f,f)
q=g.z
n=g.ch
o=A.a9(n).i("a1<1,bN<h>>")
o=A.G(new A.a1(n,new C.br4(),o),o.i("ar.E"))
q=g.a_C(U.qG,o,"Tipo de consulta",new C.br5(g),q,m)
o=g.Q
n=g.CW
l=A.a9(n).i("a1<1,bN<h>>")
n=A.G(new A.a1(n,new C.br6(),l),l.i("ar.E"))
o=g.a_C(K.fD,n,"Status",new C.br7(g),o,m)
n=A.p(e,f,f,f,f,f,B.az,f,f,f)
m=g.afJ(g.e,new G.ci(),P.iD,e,3)
l=A.p(d,f,f,f,f,f,B.az,f,f,f)
k=g.adi(B.aO,d,g.at)
j=a0.cy
i=A.U(B.e.R(76.5),j.l()>>>16&255,j.l()>>>8&255,j.l()&255)
h=x.p
h=A.cT(A.eh(f,A.W(A.a([new A.a_(E.bB,w,f),v,B.a2,new A.a_(E.bB,u,f),t,s,B.a2,new A.a_(E.bB,r,f),p,q,o,B.a2,new A.a_(E.bB,n,f),m,B.a2,new A.a_(E.bB,l,f),k,B.bx,A.N(A.a([A.ae(A.A(f,A.HZ(B.bo,new C.br8(a3),A.rc(f,f,f,f,f,f,f,f,f,j,f,f,f,f,new A.am(A.v(12),B.o),new A.aV(i,1,B.q,-1),f,f,f,f)),B.j,f,f,f,f,50,Ah.cX,f,f,f,f),1),A.ae(A.A(f,A.dX(A6.xR,g.gXE(),A.c6(f,f,B.l,f,f,f,0,f,f,B.h,f,f,f,f,new A.am(A.v(12),B.o),f,f,f,f,f)),B.j,f,f,f,f,50,A2.iw,f,f,f,f),1)],h),B.k,B.f,B.i,0,f)],h),B.y,B.f,B.i,0,B.n),g.d),f,B.K,B.E,f,f,B.af)
w=h}return A.cm(a2,a0.fx,w,f,f,f)}}
C.a1h.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
var z=a.updateTypes(["ah<~>()","~()","AS(O)","i6(h)","zV(O)"])
C.aFW.prototype={
$0(){return C.aFq(this.a)},
$S:17}
C.aFX.prototype={
$0(){return Z.t4("/consultas/s",this.a)},
$S:17}
C.bfn.prototype={
$0(){var w=this.a
w.f=J.eK(this.b,x.P)
w.as=!1},
$S:0}
C.bfo.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bp(t.d,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dD(u.a.c,"consultas","Erro ao carregar clientes: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.bfp.prototype={
$0(){this.a.as=!1},
$S:0}
C.bfq.prototype={
$1(d){var w=J.R(d)
return J.f(w.h(d,"cliente_id"),this.a.r)&&B.c.a5(A.c4(w.h(d,"motorista")))===this.b&&B.c.a5(A.c4(w.h(d,"destino")))===this.c},
$S:2}
C.bfr.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.r)},
$S:2}
C.bfs.prototype={
$0(){return A.D(["nome","Desconhecido"],x.N,x.z)},
$S:18}
C.bf5.prototype={
$1(d){var w
if(this.a)w=d==null||d.length===0
else w=!1
if(w)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bfa.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bfb.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"id")
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:41}
C.bfc.prototype={
$1(d){var w=this.a
w.t(new C.bf9(w,d))},
$S:38}
C.bf9.prototype={
$0(){this.a.r=this.b},
$S:0}
C.bff.prototype={
$1(d){return d==null?"Selecione uma empresa":null},
$S:88}
C.bfg.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.H(this.a.Pi(d),w,w,w,w,w,B.be),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cs(A.N(A.a([v,B.N,A.ae(A.p(d,w,w,w,w,w,A.S(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:23}
C.bfh.prototype={
$1(d){var w=this.a
w.t(new C.bf8(w,d))},
$S:9}
C.bf8.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.bfi.prototype={
$1(d){return d==null?"Selecione uma op\xe7\xe3o":null},
$S:3}
C.bfj.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bfk.prototype={
$1(d){var w=this.a
return w.t(new C.bf7(w,d))},
$S:9}
C.bf7.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.bfl.prototype={
$1(d){return d==null?"Selecione uma consulta":null},
$S:3}
C.bfm.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bfd.prototype={
$1(d){var w=this.a
return w.t(new C.bf6(w,d))},
$S:9}
C.bf6.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bfe.prototype={
$1(d){return d==null?"Selecione o status":null},
$S:3}
C.blx.prototype={
$1(d){return J.f(J.e(d,"status"),this.a)},
$S:22}
C.bly.prototype={
$1(d){var w,v,u=J.R(d),t=u.h(d,"motorista"),s=J.zu(t==null?"":t)
t=u.h(d,"destino")
w=J.zu(t==null?"":t)
u=u.h(d,"cliente_id")
v=u==null?null:J.M(u)
if(v==null)v=""
u=this.a.as.h(0,v)
if(u==null)u=""
t=this.b
return J.d3(s,t)||J.d3(w,t)||B.c.p(u.toLowerCase(),t)},
$S:22}
C.bm0.prototype={
$1(d){var w=this.a
if(w.c==null)return
C.ch8("consultas")
w.nF()},
$S:61}
C.bm1.prototype={
$0(){var w=this.a
w.t(new C.bm_(w))},
$S:0}
C.bm_.prototype={
$0(){var w=this.a
w.w=w.e.a.a},
$S:0}
C.blk.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n="Sem nome",m=o.a
m.x=o.b
s=x.N
w=A.B(s,s)
for(r=J.b7(o.c);r.v();){v=r.gN(r)
q=J.M(J.e(v,"id"))
p=J.e(v,"nome")
if(p==null)p=n
J.b_(w,q,p)}m.as=w
u=A.B(s,s)
for(w=J.b7(o.d);w.v();){t=w.gN(w)
s=J.M(J.e(t,"id"))
r=J.e(t,"name")
if(r==null)r=n
J.b_(u,s,r)}m.at=u
m.r=!0},
$S:0}
C.bli.prototype={
$1(d){var w,v=J.e(d,"user_id"),u=v==null?null:J.M(v)
if(u==null)return!1
w=this.b.h(0,u)
if(w==null||w.length===0)return!0
return w===this.a.x},
$S:2}
C.blj.prototype={
$0(){var w,v=this.a
v.at=this.b
w=this.c
J.nD(w,new C.blh())
v.ay=w},
$S:0}
C.blh.prototype={
$2(d,e){return J.j6(J.e(e,"id"),J.e(d,"id"))},
$S:21}
C.blv.prototype={
$1(d){var w,v=this.a.a,u=v.c,t=v.d
v=v.e
w=this.b
return new C.AS(u,J.e(w,"id"),t,v,"",w,null)},
$S:z+2}
C.blw.prototype={
$1(d){return this.a.nF()},
$S:96}
C.blt.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(Y.dd,B.t,w,w),B.W,X.dG],u),B.k,B.f,B.i,0,w),s=A.p("Deseja realmente excluir esta consulta?",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.blr(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(X.cS,new C.bls(d),A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.v(8),B.o),w,w,w,w,w))],u),w,s,w,new A.am(v,B.o),t)},
$S:12}
C.blr.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bls.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.blu.prototype={
$1(d){var w,v=this.a,u=v.a,t=u.e,s=u.f
u=A.bp(u.d,null)
if(u==null)u=0
w=v.x
w=A.a([w==null?"":w],x.s)
A.dD(v.a.c,"consultas","Consulta do motorista "+this.b+" foi exclu\xedda por "+t+"!","atualizacao",u,t,s,w,null,null)},
$S:4}
C.blH.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.H(B.L,w,w,A.v(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aQ5,B.T],x.p),u=this.a.ax
B.d.S(v,new A.a1(u,new C.blG(d),A.a9(u).i("a1<1,o>")))
return A.A(w,A.W(v,B.k,B.f,B.S,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:328}
C.blG.prototype={
$1(d){var w=null,v=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255),u=A.v(8)
return A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.C(Ad.Im,B.l,w,16),B.j,w,w,new A.H(v,w,w,u,w,w,B.m),w,32,w,w,w,w,32),w,w,w,w,new C.blF(this.a,d),!1,w,w,w,w,w,w,A.p(d,w,w,w,w,w,w,w,w,w),w,w,w)},
$S:329}
C.blF.prototype={
$0(){A.an(this.a,!1).av(this.b)
return null},
$S:0}
C.blI.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:22}
C.blJ.prototype={
$0(){return A.B(x.N,x.z)},
$S:18}
C.blK.prototype={
$1(d){var w,v=B.d.bi(this.c,", "),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bp(t.d,null)
if(t==null)t=0
w=u.x
w=A.a([w==null?"":w],x.s)
A.dD(u.a.c,"consultas",'Status "'+this.b+'" aplicado \xe0s consultas dos motoristas: '+v+" por "+s+".","atualizacao",t,s,r,w,null,null)},
$S:4}
C.blL.prototype={
$0(){return this.a.Q.a3(0)},
$S:0}
C.blB.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.H(B.L,w,w,A.v(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aNv,B.T],x.p),u=this.b
B.d.S(v,new A.a1(u,new C.blA(this.a,d),A.a9(u).i("a1<1,o>")))
return A.A(w,A.W(v,B.k,B.f,B.S,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:328}
C.blA.prototype={
$1(d){var w,v=null,u=this.a,t=u.Os(d)
t=A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255)
w=A.v(8)
return A.jF(!1,v,v,v,!0,v,v,v,!0,v,A.A(v,A.C(D.af5,u.Os(d),v,16),B.j,v,v,new A.H(t,v,v,w,v,v,B.m),v,32,v,v,v,v,32),v,v,v,v,new C.blz(this.b,d),!1,v,v,v,v,v,v,A.p(d,v,v,v,v,v,v,v,v,v),v,v,v)},
$S:329}
C.blz.prototype={
$0(){A.an(this.a,!1).av(this.b)
return null},
$S:0}
C.blC.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:22}
C.blD.prototype={
$0(){return A.B(x.N,x.z)},
$S:18}
C.blE.prototype={
$0(){return this.a.Q.a3(0)},
$S:0}
C.bln.prototype={
$1(d){var w=null,v=A.v(20),u=this.a,t=x.p,s=A.N(A.a([A.C(Y.dd,B.t,w,w),B.W,A.p("Excluir "+u.Q.a+" consultas?",w,w,w,w,w,w,w,w,w)],t),B.k,B.f,B.i,0,w),r=A.cF(A.p("Cancelar",w,w,w,w,w,w,w,w,w),new C.bll(u),w),q=A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,w,w,w,w,w,w)
return A.dH(A.a([r,A.dX(A.p("Excluir",w,w,w,w,w,w,w,w,w),new C.blm(u),q)],t),w,D.aQ7,w,new A.am(v,B.o),s)},
$S:12}
C.bll.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).av(!1)
return null},
$S:0}
C.blm.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).av(!0)
return null},
$S:0}
C.blo.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:22}
C.blp.prototype={
$0(){return A.B(x.N,x.z)},
$S:18}
C.blq.prototype={
$0(){return this.a.Q.a3(0)},
$S:0}
C.bld.prototype={
$0(){this.a.e.ba(0,B.a_)},
$S:0}
C.blg.prototype={
$1(d){var w,v=this.a,u=v.f
u===$&&A.b()
w=v.ax[u.d]
v.t(new C.blf(v,d,v.a_Y(v.ay,w)))},
$S:36}
C.blf.prototype={
$0(){var w,v=this.a
v.y=this.b===!0
w=v.Q
w.a3(0)
if(v.y){v=this.c
w.S(0,new A.a1(v,new C.ble(),A.a9(v).i("a1<1,z>")))}},
$S:0}
C.ble.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:95}
C.blW.prototype={
$0(){var w=this.a
w.t(new C.blV(w))},
$S:0}
C.blV.prototype={
$0(){var w=this.a,v=w.z
w.z=!v
if(v)w.e.ba(0,B.a_)},
$S:0}
C.blX.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.v(8)
B.d.S(v,A.a([B.aM,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A5.oU,t,t,t),B.j,t,t,new A.H(B.t,t,t,u,t,t,B.m),t,t,t,F.Hs,t,t,t)],w))}return Q.aib(A.N(v,B.k,B.f,B.S,0,t))},
$S:z+3}
C.blY.prototype={
$1(d){var w,v=this,u=null,t=v.a,s=t.a_Y(t.ay,d),r=s.length
if(r===0){t=v.b
r=t.cy
w=A.C(Ab.qy,A.U(B.e.R(76.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255),u,60)
t=t.ok.y
return A.bx(A.W(A.a([w,B.T,A.p("N\xe3o possui consultas",u,u,u,u,u,t==null?u:t.aO(r),u,u,u)],x.p),B.k,B.aD,B.i,0,B.n),u,u)}return Ae.kd(new C.blU(t,s,v.b,v.c),r,B.U,!1)},
$S:203}
C.blU.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="buony",h=null,g="Desconhecido",f="observacao",e=j.b[a3],d=j.a,a0=J.R(e),a1=d.Os(a0.h(e,i))
a1=A.U(255,a1.l()>>>16&255,a1.l()>>>8&255,a1.l()&255)
w=A.v(12)
v=A.v(12)
u=d.Os(a0.h(e,i))
u=A.aP(A.U(B.e.R(127.5),u.l()>>>16&255,u.l()>>>8&255,u.l()&255),B.q,1.5)
t=A.Ah(B.l,!1,h,h,h,!1,B.ff,h,new C.blN(d,e),h,h,h,h,h,!1,d.Q.p(0,a0.h(e,"id")))
s=d.as.h(0,J.M(a0.h(e,"cliente_id")))
if(s==null)s=g
r=j.c
q=r.ok
p=q.x
if(p==null)p=h
else p=p.wj(j.d?B.h:h,B.R)
p=A.p(s,h,h,h,h,h,p,h,h,h)
s=a0.h(e,"motorista")
s=d.Zb(B.aO,s==null?"":s,r)
o=a0.h(e,i)
o=d.Zb(F.k6,o==null?"":o,r)
n=a0.h(e,"destino")
m=x.p
n=A.a([p,B.cR,s,o,d.Zb(O.cZ,n==null?"":n,r)],m)
s=a0.h(e,f)
if(J.eu(s==null?"":s)){s=r.cy
p=A.U(B.e.R(25.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255)
o=A.v(6)
s=A.C(P.iD,s,h,12)
l=a0.h(e,f)
k=q.Q
n.push(new A.a_(W.Hm,A.A(h,A.N(A.a([s,B.aM,A.ae(A.p(l,h,h,h,h,h,k==null?h:k.arf(11,B.bO),h,h,h),1)],m),B.k,B.f,B.i,0,h),B.j,h,h,new A.H(p,h,h,o,h,h,B.m),h,h,h,B.fX,h,h,h),h))}n.push(B.bv)
s=r.cy
r=A.U(B.e.R(25.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255)
p=A.v(8)
o=A.C(B.hP,s,h,10)
l=d.at
a0=a0.h(e,"user_id")
a0=l.h(0,a0==null?h:J.M(a0))
if(a0==null)a0=g
q=q.Q
n.push(A.A(h,A.N(A.a([o,B.aM,A.p(a0,h,h,h,h,h,q==null?h:q.J9(s,10),h,h,h)],m),B.k,B.f,B.S,0,h),B.j,h,h,new A.H(r,h,h,p,h,h,B.m),h,h,h,Aj.hK,h,h,h))
a0=A.A(h,A.N(A.a([t,B.aM,A.ae(A.W(n,B.y,B.f,B.i,0,B.n),1)],m),B.y,B.f,B.i,0,h),B.j,h,h,h,h,h,h,B.U,h,h,h)
t=A.U(13,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
s=d.a.f==="TST"
s=d.Np(Al.f6,s,"Editar",!s?new C.blO(d,e):h)
r=d.Np(A0.k4,!1,"Copiar",new C.blP(d,e))
q=d.Np(A1.k5,!1,"WhatsApp",new C.blQ(d,e))
p=d.a.f==="TST"
return A.A(h,A.cJ(!1,B.P,!0,w,A.A(h,A.W(A.a([a0,A.A(h,A.N(A.a([s,r,q,d.Np(T.eq,p,"Excluir",!p?new C.blR(d,e):h)],m),B.k,B.je,B.i,0,h),B.j,h,h,new A.H(t,h,h,W.Fi,h,h,B.m),h,h,h,B.nF,h,h,h)],m),B.k,B.f,B.i,0,B.n),B.j,h,h,new A.H(h,h,u,v,h,h,B.m),h,h,h,h,h,h,h),B.j,a1,1,h,h,h,h,h,B.aP),B.j,h,h,h,h,h,B.da,h,h,h,h)},
$S:207}
C.blN.prototype={
$1(d){var w=this.a
w.t(new C.blM(w,d,this.b))},
$S:36}
C.blM.prototype={
$0(){var w=this.c,v=J.R(w),u=this.a.Q
if(this.b===!0)u.G(0,v.h(w,"id"))
else u.K(0,v.h(w,"id"))},
$S:0}
C.blO.prototype={
$0(){return this.a.aRD(this.b)},
$S:0}
C.blP.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.R(s),q=t.as.h(0,J.M(r.h(s,"cliente_id")))
if(q==null)q=""
w=r.h(s,"motorista")
w=A.d(w==null?"":w)
v=r.h(s,"buony")
v=A.d(v==null?"":v)
u=r.h(s,"consulta")
u=A.d(u==null?"":u)
s=r.h(s,"destino")
A.k_(new A.j9("*EMPRESA:* "+q+"\n*MOTORISTA:* "+w+"\n*STATUS GR:* "+v+"\n*DESCONTO:* "+u+"\n*DESTINO:* "+A.d(s==null?"":s)+"\n    "))
t.aeA("Consulta copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.blQ.prototype={
$0(){return this.a.GX(this.b)},
$S:0}
C.blR.prototype={
$0(){var w=this.b
return this.a.Gy(J.e(w,"id"),w)},
$S:0}
C.blZ.prototype={
$0(){var w=this.a,v=A.di(new C.blS(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.blT(w),x.H)},
$S:0}
C.blS.prototype={
$1(d){var w=this.a,v=w.a,u=v.c,t=v.d,s=v.e
w=w.x
w.toString
return new C.zV(u,t,s,v.f,w,null)},
$S:z+4}
C.blT.prototype={
$1(d){return this.a.nF()},
$S:96}
C.brb.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=J.R(s)
t.x=r.h(s,"cliente_id")
t.y=r.h(s,"buony")
t.z=r.h(s,"consulta")
t.Q=r.h(s,"status")
v=r.h(s,"destino")
if(v==null)v=""
t.f.sae(0,v)
v=r.h(s,"observacao")
if(v==null)v=""
t.e.sae(0,v)
v=r.h(s,"motorista")
t.as=v==null?"":v
w=r.h(s,"user_id")
s=x.P
t.r=J.eK(u.c,s)
s=t.w=J.eK(u.d,s)
t.at=J.M(J.e(s.iE(s,new C.br9(w),new C.bra()),"name"))
t.ax=!1},
$S:0}
C.br9.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bra.prototype={
$0(){return A.D(["name","Desconhecido"],x.N,x.z)},
$S:18}
C.brc.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.f,r=t.r
t=A.bp(t.e,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dD(u.a.c,"dashboard","Erro ao carregar dados: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.br_.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.br0.prototype={
$1(d){var w=null,v=J.R(d),u=v.h(d,"id")
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:41}
C.br1.prototype={
$1(d){var w=this.a
w.t(new C.bqZ(w,d))},
$S:38}
C.bqZ.prototype={
$0(){this.a.x=this.b},
$S:0}
C.br2.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.H(this.a.OR(d),w,w,w,w,w,B.be),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cs(A.N(A.a([v,B.N,A.ae(A.p(d,w,w,w,w,w,A.S(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:23}
C.br3.prototype={
$1(d){var w=this.a
w.t(new C.bqY(w,d))},
$S:9}
C.bqY.prototype={
$0(){this.a.y=this.b},
$S:0}
C.br4.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.br5.prototype={
$1(d){var w=this.a
w.t(new C.bqX(w,d))},
$S:9}
C.bqX.prototype={
$0(){this.a.z=this.b},
$S:0}
C.br6.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.br7.prototype={
$1(d){var w=this.a
w.t(new C.bqW(w,d))},
$S:9}
C.bqW.prototype={
$0(){this.a.Q=this.b},
$S:0}
C.br8.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.aBR.prototype={
$2(d,e){var w=e.a
return w===this.a?new A.nt(w,e.b,this.b,e.d):e},
$S:897};(function aliases(){var w=C.a0I.prototype
w.aER=w.k
w=C.a1_.prototype
w.aF8=w.k
w=C.a10.prototype
w.aF9=w.k
w=C.a1h.prototype
w.aFq=w.k})();(function installTearOffs(){var w=a._instance_0u
w(C.VY.prototype,"gXE","ou",0)
var v
w(v=C.Ws.prototype,"gaMw","nF",0)
w(v,"gb1d","HN",1)
w(v,"gb1c","HM",1)
w(v,"gaNS","Gs",1)
w(C.Xd.prototype,"gXE","ou",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d8,[C.aFW,C.aFX,C.bfn,C.bfp,C.bfs,C.bfa,C.bf9,C.bf8,C.bf7,C.bf6,C.bm1,C.bm_,C.blk,C.blj,C.blr,C.bls,C.blF,C.blJ,C.blL,C.blz,C.blD,C.blE,C.bll,C.blm,C.blp,C.blq,C.bld,C.blf,C.blW,C.blV,C.blM,C.blO,C.blP,C.blQ,C.blR,C.blZ,C.brb,C.bra,C.br_,C.bqZ,C.bqY,C.bqX,C.bqW,C.br8])
v(A.X,[C.zV,C.wk,C.AS])
v(A.aa,[C.a0I,C.a1_,C.a1h])
u(C.VY,C.a0I)
v(A.dg,[C.bfo,C.bfq,C.bfr,C.bf5,C.bfb,C.bfc,C.bff,C.bfg,C.bfh,C.bfi,C.bfj,C.bfk,C.bfl,C.bfm,C.bfd,C.bfe,C.blx,C.bly,C.bm0,C.bli,C.blv,C.blw,C.blt,C.blu,C.blH,C.blG,C.blI,C.blK,C.blB,C.blA,C.blC,C.bln,C.blo,C.blg,C.ble,C.blX,C.blY,C.blN,C.blS,C.blT,C.br9,C.brc,C.br0,C.br1,C.br2,C.br3,C.br4,C.br5,C.br6,C.br7])
u(C.a10,C.a1_)
u(C.Ws,C.a10)
v(A.fd,[C.blh,C.blU,C.aBR])
u(C.Xd,C.a1h)
w(C.a0I,A.cn)
w(C.a1_,A.cn)
w(C.a10,A4.jk)
w(C.a1h,A.cn)})()
A.dF(b.typeUniverse,JSON.parse('{"zV":{"X":[],"o":[]},"VY":{"aa":["zV"]},"wk":{"X":[],"o":[]},"Ws":{"aa":["wk"]},"AS":{"X":[],"o":[]},"Xd":{"aa":["AS"]}}'))
var y={c:"Status incompat\xedvel com o Status do Seguro selecionado",h:"https://api-omnilog.omnyatech.com.br/api/consultas/"}
var x=(function rtii(){var w=A.Y
return{c:w("bN<z>"),V:w("w<aS>"),t:w("w<V<h,@>>"),s:w("w<h>"),E:w("w<d0>"),p:w("w<o>"),X:w("w<z>"),w:w("aY<ft>"),D:w("K<V<h,@>>"),a:w("K<h>"),P:w("V<h,@>"),N:w("h"),q:w("fb"),y:w("J"),z:w("@"),S:w("z"),h:w("V<h,@>?"),H:w("~")}})();(function constants(){D.aOU=new A.a6("CADASTRO",null,null,null,null,null,null,null,null,null,null)
D.abu=new A.bN(-1,!0,D.aOU,B.cq,null,x.c)
D.acV=new A.aB(4,6,4,6)
D.af5=new A.ab(58774,"MaterialIcons",!1)
D.IW=new A.ab(62075,"MaterialIcons",!1)
D.aAN={"EM PESQUISA":0,"PERFIL APROVADO":1,"PERFIL DIVERGENTE":2}
D.WW=new A.al(D.aAN,["EM PROCESSO","N\xc3O ENVIADO","N\xc3O ENVIADO"],A.Y("al<h,h>"))
D.a9x=new A.Q(1,0.9098039215686274,0.9176470588235294,0.9647058823529412,B.r)
D.a9z=new A.Q(1,0.7725490196078432,0.792156862745098,0.9137254901960784,B.r)
D.a9Z=new A.Q(1,0.6235294117647059,0.6588235294117647,0.8549019607843137,B.r)
D.a9V=new A.Q(1,0.4745098039215686,0.5254901960784314,0.796078431372549,B.r)
D.a9H=new A.Q(1,0.3607843137254902,0.4196078431372549,0.7529411764705882,B.r)
D.a8w=new A.Q(1,0.2235294117647059,0.28627450980392155,0.6705882352941176,B.r)
D.aa6=new A.Q(1,0.18823529411764706,0.24705882352941178,0.6235294117647059,B.r)
D.a9m=new A.Q(1,0.1568627450980392,0.20784313725490197,0.5764705882352941,B.r)
D.a94=new A.Q(1,0.10196078431372549,0.13725490196078433,0.49411764705882355,B.r)
D.azN=new A.dM([50,D.a9x,100,D.a9z,200,D.a9Z,300,D.a9V,400,D.a9H,500,Ac.GG,600,D.a8w,700,D.aa6,800,D.a9m,900,D.a94],A.Y("dM<z,Q>"))
D.CH=new A.o4(D.azN,1,0.24705882352941178,0.3176470588235294,0.7098039215686275,B.r)
D.aB9=new A.u(0,-2)
D.aKo=new A.Z(!0,null,null,null,null,null,13,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNv=new A.a6("Selecionar Status do Seguro",null,N.jo,null,null,null,null,null,null,null,null)
D.aOC=new A.a6("Nova Consulta",null,B.b0,null,null,null,null,null,null,null,null)
D.aOV=new A.a6("CADASTRAR CONSULTA",null,B.d1,null,null,null,null,null,null,null,null)
D.aP1=new A.a6("Consultas",null,N.jo,null,null,null,null,null,null,null,null)
D.aP4=new A.a6("Todos",null,V.mM,null,null,null,null,null,null,null,null)
D.aQ5=new A.a6("Selecionar Status",null,N.jo,null,null,null,null,null,null,null,null)
D.aQ7=new A.a6("Essa a\xe7\xe3o n\xe3o poder\xe1 ser desfeita. Deseja continuar?",null,null,null,null,null,null,null,null,null,null)
D.aQv=new A.a6("Editar Consulta",null,B.b0,null,null,null,null,null,null,null,null)})()};
(a=>{a["7MQI7FsxArCBUIhFK1d6ieQrzz0="]=a.current})($__dart_deferred_initializers__);