((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,Z,A_,A0,A1,A2,A3,Q,A4,R,S,A5,T,F,I,E,K,A6,A7,A8,A9,Aa,L,Ab,Ac,M,Ad,N,O,P,U,C={
a5r(d){return C.cjg(d)},
cjg(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o
var $async$a5r=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(A.qC("consultas",new C.aG3(d),null,"consultas",new C.aG4(d)),$async$a5r)
case 7:q=f
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.M(o)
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
return A.m($async$a5r,v)},
aFy(d){return C.ciN(d)},
ciN(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFy=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=A.aH("https://api-omnilog.omnyatech.com.br/api/consultas/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aFy)
case 7:q=f
p=new A.aj(Date.now(),0,!1)
p.bk(r)
m=q
o=H.jz(A.b3(A.b2(m.e)).al(0,m.w))
m=q.b
if(m>=200&&m<300&&H.Fn(o)){m=A.bA(J.e(o,"data"),!0,x.P)
u=m
w=1
break}m=A.au(o!=null&&J.e(o,"message")!=null?J.e(o,"message"):"Erro desconhecido (Status: "+q.b+")")
throw A.i(m)
t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.M(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFy,v)},
aG2(d,e){return C.cjf(d,e)},
cjf(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aG2=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.h+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aG2)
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
return A.m($async$aG2,v)},
a5p(d,e){return C.cj7(d,e)},
cj7(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a5p=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.h+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(Am.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$a5p)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bk(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b3(A.b2(o.e)).al(0,o.w)
o=A.au("Erro "+r.b+": "+J.e_(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.M(l)
o=A.au("Erro ao deletar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$a5p,v)},
aFP(d,e){return C.cj1(d,e)},
cj1(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFP=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH("https://api-omnilog.omnyatech.com.br/api/consultas",0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
o=A.D(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.f5(m,B.O.fT(e,null),o),$async$aFP)
case 6:r=g
q=new A.aj(Date.now(),0,!1)
q.bk(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b3(A.b2(o.e)).al(0,o.w)
o=A.au("Erro "+r.b+": "+J.e_(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.M(l)
o=A.au("Erro ao criar consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFP,v)},
aGn(d,e,f){return C.cjq(d,e,f)},
cjq(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aGn=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aH(y.h+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
o=A.D(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.nC(m,B.O.fT(f,null),o),$async$aGn)
case 6:r=h
q=new A.aj(Date.now(),0,!1)
q.bk(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b3(A.b2(o.e)).al(0,o.w)
o=A.au("Erro "+r.b+": "+J.e_(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.M(l)
o=A.au("Erro na atualiza\xe7\xe3o da consulta: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aGn,v)},
Nx(d,e,f){return C.cjr(d,e,f)},
cjr(a2,a3,a4){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Nx=A.j(function(a5,a6){if(a5===1){t.push(a6)
w=u}for(;;)switch(w){case 0:a0=A.aH(y.h+a3,0,null)
u=3
m="Bearer "+a2
l=x.N
w=6
return A.c(A.dv(a0,A.D(["Authorization",m],l,l)),$async$Nx)
case 6:s=a6
k=s.b
if(!(k>=200&&k<300)){m=A.au("Erro ao buscar consulta: "+J.e_(s))
throw A.i(m)}k=s
r=H.jz(A.b3(A.b2(k.e)).al(0,k.w))
q=null
k=x.P
if(k.b(r))if(J.dG(r,"success")&&J.h(J.e(r,"success"),!0))q=k.a(J.e(r,"data"))
else if(J.dG(r,"id"))q=r
else{m=A.au("Estrutura de resposta inesperada: "+A.d(r))
throw A.i(m)}else{m=A.au("Resposta n\xe3o \xe9 um mapa: "+J.az(r).j(0))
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
return A.c(A.nC(a0,B.O.fT(p,null),m),$async$Nx)
case 7:o=a6
o.toString
m=o.b
if(!(m>=200&&m<300)){m=A.au("Erro ao atualizar consulta: "+J.e_(o))
throw A.i(m)}u=1
w=5
break
case 3:u=2
a1=t.pop()
n=A.M(a1)
A.d(n)
m=A.au("Erro na atualiza\xe7\xe3o parcial da consulta: "+A.d(n))
throw A.i(m)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Nx,v)},
aG3:function aG3(d){this.a=d},
aG4:function aG4(d){this.a=d},
zX:function zX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W0:function W0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bfv:function bfv(d,e){this.a=d
this.b=e},
bfw:function bfw(d,e){this.a=d
this.b=e},
bfx:function bfx(d){this.a=d},
bfy:function bfy(d,e,f){this.a=d
this.b=e
this.c=f},
bfz:function bfz(d){this.a=d},
bfA:function bfA(){},
bfd:function bfd(d){this.a=d},
bfi:function bfi(d){this.a=d},
bfj:function bfj(){},
bfk:function bfk(d){this.a=d},
bfh:function bfh(d,e){this.a=d
this.b=e},
bfn:function bfn(){},
bfo:function bfo(d,e){this.a=d
this.b=e},
bfp:function bfp(d){this.a=d},
bfg:function bfg(d,e){this.a=d
this.b=e},
bfq:function bfq(){},
bfr:function bfr(){},
bfs:function bfs(d){this.a=d},
bff:function bff(d,e){this.a=d
this.b=e},
bft:function bft(){},
bfu:function bfu(){},
bfl:function bfl(d){this.a=d},
bfe:function bfe(d,e){this.a=d
this.b=e},
bfm:function bfm(){},
a0L:function a0L(){},
cjw(d,e,f,g){return new C.wm(e,f,g,d,null)},
wm:function wm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Wv:function Wv(d,e,f,g,h,i,j,k,l,m){var _=this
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
blK:function blK(d){this.a=d},
blL:function blL(d,e){this.a=d
this.b=e},
bmd:function bmd(d){this.a=d},
bme:function bme(d){this.a=d},
bmc:function bmc(d){this.a=d},
blx:function blx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blv:function blv(d,e){this.a=d
this.b=e},
blw:function blw(d,e,f){this.a=d
this.b=e
this.c=f},
blu:function blu(){},
blI:function blI(d,e){this.a=d
this.b=e},
blJ:function blJ(d){this.a=d},
blG:function blG(){},
blE:function blE(d){this.a=d},
blF:function blF(d){this.a=d},
blH:function blH(d,e){this.a=d
this.b=e},
blU:function blU(d){this.a=d},
blT:function blT(d){this.a=d},
blS:function blS(d,e){this.a=d
this.b=e},
blV:function blV(d){this.a=d},
blW:function blW(){},
blX:function blX(d,e,f){this.a=d
this.b=e
this.c=f},
blY:function blY(d){this.a=d},
blO:function blO(d,e){this.a=d
this.b=e},
blN:function blN(d,e){this.a=d
this.b=e},
blM:function blM(d,e){this.a=d
this.b=e},
blP:function blP(d){this.a=d},
blQ:function blQ(){},
blR:function blR(d){this.a=d},
blA:function blA(d){this.a=d},
bly:function bly(d){this.a=d},
blz:function blz(d){this.a=d},
blB:function blB(d){this.a=d},
blC:function blC(){},
blD:function blD(d){this.a=d},
blq:function blq(d){this.a=d},
blt:function blt(d){this.a=d},
bls:function bls(d,e,f){this.a=d
this.b=e
this.c=f},
blr:function blr(){},
bm8:function bm8(d){this.a=d},
bm7:function bm7(d){this.a=d},
bm9:function bm9(d){this.a=d},
bma:function bma(d,e,f){this.a=d
this.b=e
this.c=f},
bm6:function bm6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm_:function bm_(d,e){this.a=d
this.b=e},
blZ:function blZ(d,e,f){this.a=d
this.b=e
this.c=f},
bm0:function bm0(d,e){this.a=d
this.b=e},
bm1:function bm1(d,e){this.a=d
this.b=e},
bm2:function bm2(d,e){this.a=d
this.b=e},
bm3:function bm3(d,e){this.a=d
this.b=e},
bmb:function bmb(d,e){this.a=d
this.b=e},
bm4:function bm4(d){this.a=d},
bm5:function bm5(d){this.a=d},
a12:function a12(){},
a13:function a13(){},
AU:function AU(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.x=i
_.a=j},
Xg:function Xg(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
brr:function brr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brp:function brp(d){this.a=d},
brq:function brq(){},
brs:function brs(d,e){this.a=d
this.b=e},
brf:function brf(d){this.a=d},
brg:function brg(){},
brh:function brh(d){this.a=d},
bre:function bre(d,e){this.a=d
this.b=e},
bri:function bri(d,e){this.a=d
this.b=e},
brj:function brj(d){this.a=d},
brd:function brd(d,e){this.a=d
this.b=e},
brk:function brk(){},
brl:function brl(d){this.a=d},
brc:function brc(d,e){this.a=d
this.b=e},
brm:function brm(){},
brn:function brn(d){this.a=d},
brb:function brb(d,e){this.a=d
this.b=e},
bro:function bro(d){this.a=d},
a1k:function a1k(){},
chC(d){$.tl.a8X($.tl,new C.aBZ(d,new A.aj(Date.now(),0,!1).tp(-15e6)))},
aBZ:function aBZ(d,e){this.a=d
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
A3=c[60]
Q=c[54]
A4=c[78]
R=c[51]
S=c[115]
A5=c[126]
T=c[119]
F=c[110]
I=c[50]
E=c[114]
K=c[112]
A6=c[121]
A7=c[120]
A8=c[46]
A9=c[55]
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
C.zX.prototype={
a0(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=A.a([],x.t),q=x.s
return new C.W0(new A.aY(null,x.w),new A.ac(B.q,s),r,new A.ac(B.q,s),new A.ac(B.q,s),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.D(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.W0.prototype={
Ph(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cF
case"AGUARDANDO CADASTRO":return B.ml
case"AGUARDANDO CONSULTA":return D.CJ
default:return B.bv}},
ai(){this.aG()
this.UL()},
k(){var w=this,v=w.z,u=v.B$=$.ag()
v.E$=0
v=w.Q
v.B$=u
v.E$=0
v=w.e
v.B$=u
v.E$=0
w.aER()},
UL(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o
var $async$UL=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(M.aAf(s.a.c),$async$UL)
case 6:r=e
s.q(new C.bfv(s,r))
u=1
w=5
break
case 3:u=2
o=t.pop()
q=A.M(o)
$.aC.ry$.push(new C.bfw(s,q))
s.q(new C.bfx(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$UL,v)},
NA(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?B.aw:B.b6,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aLm(d){return this.NA(d,!1)},
ou(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ou=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eE()){w=1
break}i=r.ch.h(0,r.w)
if(i==null||!B.d.p(i,r.y)){r.NA(y.c,!0)
w=1
break}q=B.c.a_(r.z.a.a)
p=B.c.a_(r.Q.a.a)
h=x.z
o=A.D(["cliente_id",r.r,"motorista",q,"buony",r.w,"consulta",r.x,"status",r.y,"destino",p,"observacao",r.e.a.a,"user_id",A.bp(r.a.d,null)],x.N,h)
t=4
w=7
return A.c(C.a5r(r.a.c),$async$ou)
case 7:n=a6
m=J.ayV(n,new C.bfy(r,q,p))
if(m){if(r.c==null){w=1
break}r.NA("Consulta j\xe1 cadastrada",!0)
w=1
break}w=8
return A.c(C.aFP(r.a.c,o),$async$ou)
case 8:if(r.c==null){w=1
break}l=J.e(J.oT(r.f,new C.bfz(r),new C.bfA()),"nome")
g=A.d(l)
f=A.d(q)
e=A.d(p)
d=r.a
a0=d.e
a1=d.f
d=A.bp(d.d,null)
if(d==null)d=0
a2=A.a([B.c.a_(r.a.r)],x.s)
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
k=A.M(a4)
j=B.c.iL(J.J(k),"Exception: ","")
r.NA("Erro: "+A.d(j),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ou,v)},
Zi(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r).ax.a===B.v
r=w?B.A:B.Z
v=A.u(12)
u=A.aO(w?B.H:B.L,B.p,1)
t=A.B(d,s,s,20)
t=A.bu(s,B.a8,s,B.bh,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dL(t,w?B.A:B.h,s,s,i,!0,e,s,g,s,s,h,s,j),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.X,s,s,s,s)},
Zj(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
if(i)o=v?B.am:B.bN
else o=v?B.A:B.Z
u=A.u(12)
if(i)t=v?B.H:B.L
else t=v?B.H:B.L
t=A.aO(t,B.p,1)
s=e!=null?A.a([e],x.E):p
r=A.R(p,p,i?w.cy:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
q=A.B(f,p,p,20)
return A.A(p,A.cy(!0,!1,d,A.bu(p,B.a8,p,B.b9,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,j?new A.a_(B.U,A.p("*",p,p,p,p,p,A.R(p,p,B.bW,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.R(p,p,w.cy,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,s,p,p,p,h,p,!1,p,p,p,p,p,i,p,r,B.Q,B.a5,p,new C.bfd(j)),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)},
adu(d,e,f,g){return this.Zj(d,e,f,g,1,!1,!0)},
aLl(d,e,f,g,h,i){return this.Zj(d,e,f,g,h,!1,i)},
aLk(d,e,f,g){return this.Zj(d,null,e,f,1,g,!0)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Respons\xe1vel",g=A.y(d),f=g.ax.a===B.v,e=f?B.aG:B.h
e=A.cB(i,e,i,i,0,i,i,A.bj(i,i,i,A.B(B.da,f?B.h:B.l,i,i),i,i,new C.bfi(d),i,i,i,i),D.aP4,i)
if(j.as)w=B.be
else{w=A.p("Informa\xe7\xf5es da Empresa",i,i,i,i,i,B.az,i,i,i)
v=j.r
u=J.cV(j.f,new C.bfj(),x.c)
u=A.H(u,u.$ti.i("ar.E"))
v=j.Zi(B.c0,u,"Selecione a empresa",new C.bfk(j),new C.bfn(),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",i,i,i,i,i,B.az,i,i,i)
t=j.adu(j.z,new G.ci(),D.J4,"Nome do motorista")
s=j.adu(j.Q,new G.ci(),O.cZ,"Destino")
r=A.p("Status da Consulta",i,i,i,i,i,B.az,i,i,i)
q=j.w
p=q!=null
o=A.B(F.k5,p?j.Ph(q):g.cy,i,i)
n=A.u(12)
m=p?j.Ph(q):B.bv
l=A.u(12)
p=p?j.Ph(q):B.l
o=A.bu(i,new A.ej(4,n,new A.aT(m,1,B.p,-1)),i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,new A.ej(4,l,new A.aT(p,2,B.p,-1)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,"Status do Seguro",!0,!0,!1,i,o,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.at
l=A.a9(p).i("a0<1,bN<f>>")
p=A.H(new A.a0(p,new C.bfo(j,g),l),l.i("ar.E"))
n=f?B.A:B.h
m=x.N
p=A.A(i,A.dL(o,n,i,B.qQ,q,!0,p,i,new C.bfp(j),i,i,new C.bfq(),i,m),B.j,i,i,i,i,i,B.X,i,i,i,i)
q=j.x
n=j.ax
o=A.a9(n).i("a0<1,bN<f>>")
o=A.H(new A.a0(n,new C.bfr(),o),o.i("ar.E"))
q=j.Zi(U.qK,o,"Tipo de consulta",new C.bfs(j),new C.bft(),q,m)
o=j.y
n=j.ay
l=A.a9(n).i("a0<1,bN<f>>")
n=A.H(new A.a0(n,new C.bfu(),l),l.i("ar.E"))
o=j.Zi(K.f8,n,"Status",new C.bfl(j),new C.bfm(),o,m)
n=A.p("Observa\xe7\xf5es",i,i,i,i,i,B.az,i,i,i)
m=j.aLl(j.e,new G.ci(),P.iE,"Observa\xe7\xf5es (opcional)",3,!1)
l=A.p(h,i,i,i,i,i,B.az,i,i,i)
k=j.a.e
w=A.cU(A.eh(i,A.W(A.a([new A.a_(E.bB,w,i),v,B.a2,new A.a_(E.bB,u,i),t,s,B.a2,new A.a_(E.bB,r,i),p,q,o,B.a2,new A.a_(E.bB,n,i),m,B.a2,new A.a_(E.bB,l,i),j.aLk(new A.ac(new A.cp(k,B.co,B.aR),$.ag()),B.aO,h,!0),B.bx,A.A(i,A.dX(D.aPm,j.gXD(),A.c6(i,i,B.l,i,i,i,0,i,i,B.h,i,i,i,i,new A.am(A.u(12),B.o),i,i,i,i,i)),B.j,i,i,i,i,50,B.aI,i,i,i,1/0)],x.p),B.z,B.f,B.i,0,B.n),j.d),i,B.K,B.E,i,i,B.af)}return A.cm(e,g.fx,w,i,i,i)}}
C.a0L.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.wm.prototype={
a0(){var w=null,v=x.N
return new C.Wv(new A.ac(B.q,$.ag()),A.bb(x.S),A.C(v,v),A.C(v,v),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],x.s),[],w,w,w,w)}}
C.Wv.prototype={
ber(){var w,v,u,t=A.C(x.N,x.S)
for(w=this.ax,v=0;v<5;++v){u=w[v]
t.n(0,u,this.a_X(this.ay,u).length)}return t},
a_X(d,e){var w=this.w,v=J.ee(d,new C.blK(e)),u=v.$ti.i("at<r.E>")
u=A.oZ(new A.at(v,new C.blL(this,w.toLowerCase()),u),u.i("r.E"),x.P)
w=A.H(u,A.x(u).i("r.E"))
return w},
ai(){var w=this
w.aG()
w.f=A3.Uc(null,0,5,w)
w.xX()
w.d=A.q2(B.qa,new C.bmd(w))
w.lX(A.cT(["consultas","clientes","usuarios"],x.N),w.gaMw())
w.e.ac(0,new C.bme(w))},
k(){var w=this,v=w.d
if(v!=null)v.aD(0)
v=w.e
v.B$=$.ag()
v.E$=0
v=w.f
v===$&&A.b()
v.k()
w.aF9()},
xX(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xX=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(M.aAf(r.a.c),$async$xX)
case 7:q=e
w=8
return A.c(I.Fm(r.a.c,!0),$async$xX)
case 8:p=e
o=A.bp(r.a.d,null)
if(o==null){r.a.toString
w=1
break}w=9
return A.c(A.mJ(o,r.a.c),$async$xX)
case 9:n=e
k=J.e(n,"filial_id")
m=k==null?null:J.J(k)
if(r.c==null){w=1
break}r.q(new C.blx(r,m,q,p))
w=10
return A.c(r.nF(),$async$xX)
case 10:t=2
w=6
break
case 4:t=3
i=s.pop()
l=A.M(i)
A.d(l)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xX,v)},
nF(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$nF=A.j(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.a5r(r.a.c),$async$nF)
case 7:q=a7
w=8
return A.c(I.Fm(r.a.c,!0),$async$nF)
case 8:p=a7
a0=x.N
o=A.C(a0,a0)
for(a1=J.b7(p);a1.v();){n=a1.gN(a1)
m=J.J(J.e(n,"id"))
a2=J.e(n,"name")
l=a2==null?null:J.J(a2)
a2=J.e(n,"email")
k=a2==null?null:J.J(a2)
A.d(m)
A.d(l)
A.d(k)
A.d(J.e(n,"deleted_at"))
j=null
if(l!=null&&l.length!==0)j=l
else if(k!=null&&k.length!==0)j=B.d.gab(k.split("@"))
else j="Usu\xe1rio "+A.d(m)
J.b_(o,m,j)}i=A.C(a0,a0)
for(a0=J.b7(p);a0.v();){h=a0.gN(a0)
g=J.J(J.e(h,"id"))
a1=J.e(h,"filial_id")
f=a1==null?null:J.J(a1)
a1=f
if(a1==null)a1=""
J.b_(i,g,a1)}if(r.a.f==="ADM")a3=q
else{a0=J.ee(q,new C.blv(r,i))
a3=A.H(a0,a0.$ti.i("r.E"))}e=a3
if(r.c==null){w=1
break}o.toString
a0=o
new A.bP(a0,A.x(a0).i("bP<1>")).bi(0,", ")
r.q(new C.blw(r,o,e))
t=2
w=6
break
case 4:t=3
a5=s.pop()
d=A.M(a5)
A.d(d)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$nF,v)},
Or(d){switch(d.toUpperCase()){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cF
case"AGUARDANDO CADASTRO":return B.ml
case"AGUARDANDO CONSULTA":return D.CJ
default:return B.bv}},
aRG(d){var w,v=this.c
v.toString
w=A.di(new C.blI(this,d),null,x.z)
A.an(v,!1).eb(w).bg(new C.blJ(this),x.H)},
GV(d){return this.aS3(d)},
aS3(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n
var $async$GV=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:o=J.S(d)
n=t.as.h(0,J.J(o.h(d,"cliente_id")))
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
return A.c(A_.l7(A.aH(p,0,null)),$async$GV)
case 6:w=f?3:5
break
case 3:w=7
return A.c(Af.iC(A.aH(p,0,null),Ag.dM),$async$GV)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.ZZ("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$GV,v)},
ZZ(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?B.aw:B.b6,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aeA(d){return this.ZZ(d,!1)},
Gw(d,e){return this.aPn(d,e)},
aPn(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Gw=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=r.c
n.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.blG(),n,null,!0,x.y),$async$Gw)
case 3:if(g!==!0){w=1
break}n=J.e(e,"motorista")
q=J.J(n==null?"":n)
t=5
w=8
return A.c(C.a5p(r.a.c,d),$async$Gw)
case 8:if(r.c==null){w=1
break}$.aC.ry$.push(new C.blH(r,q))
r.aeA("Consulta exclu\xedda com sucesso")
r.nF()
t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.M(m)
A.d(p)
if(r.c==null){w=1
break}r.ZZ("Erro ao excluir consulta",!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Gw,v)},
HL(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$HL=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
A.y(m)
m=u.c
m.toString
t=x.N
w=2
return A.c(R.ayz(new C.blU(u),m,S.Dl,null,t),$async$HL)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],x.s)
m=u.Q,m=A.d7(m,m.r,A.x(m).c),q=x.z,p=m.$ti.c
case 5:if(!m.v()){w=6
break}o=m.d
if(o==null)o=p.a(o)
n=J.oT(u.ay,new C.blV(o),new C.blW())
w=7
return A.c(C.Nx(u.a.c,o,A.D(["status",s],t,q)),$async$HL)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:$.aC.ry$.push(new C.blX(u,s,r))
u.q(new C.blY(u))
u.nF()
case 4:return A.l(null,v)}})
return A.m($async$HL,v)},
HK(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$HK=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:l=x.s
k=A.a(["PERFIL APROVADO","PERFIL DIVERGENTE","PERFIL COM INSUFICIENCIA DE DADOS","EM PESQUISA","AGUARDANDO CADASTRO","AGUARDANDO CONSULTA"],l)
j=u.c
j.toString
A.y(j)
j=u.c
j.toString
t=x.N
w=2
return A.c(R.ayz(new C.blO(u,k),j,S.Dl,null,t),$async$HK)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],l)
j=u.Q,j=A.d7(j,j.r,A.x(j).c),q=x.z,p=j.$ti.c
case 5:if(!j.v()){w=6
break}o=j.d
if(o==null)o=p.a(o)
n=J.oT(u.ay,new C.blP(o),new C.blQ())
m=A.D(["buony",s],t,q)
if(D.X5.aE(0,s))m.n(0,"status",D.X5.h(0,s))
w=7
return A.c(C.Nx(u.a.c,o,m),$async$HK)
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
u.q(new C.blR(u))
u.nF()
case 4:return A.l(null,v)}})
return A.m($async$HK,v)},
Gq(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$Gq=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
w=4
return A.c(A.dw(null,null,!0,null,new C.blA(u),m,null,!0,x.y),$async$Gq)
case 4:w=e===!0?2:3
break
case 2:m=x.s
t=A.a([],m)
s=u.Q,s=A.d7(s,s.r,A.x(s).c),r=s.$ti.c
case 5:if(!s.v()){w=6
break}q=s.d
if(q==null)q=r.a(q)
p=J.oT(u.ay,new C.blB(q),new C.blC())
w=7
return A.c(C.a5p(u.a.c,q),$async$Gq)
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
u.q(new C.blD(u))
u.nF()
case 3:return A.l(null,v)}})
return A.m($async$Gq,v)},
aNV(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.u(8)
v=w.go
v=A.a([new A.aR(0,B.Y,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.eR,5)],x.V)
u=this.e
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.B(B.bg,r,p,18)
return A.iH(p,A.h8(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,B.hK,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar motorista, destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(Ai.db,r,p,18),p,p,new C.blq(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.z,!0,B.Q,p,B.a5,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.P,p,p,B.bh,p)},
Za(d,e,f){var w=null
return new A.a_(B.jS,A.N(A.a([A.B(d,f.cy,w,14),B.W,A.ae(A.p(e,w,w,w,w,w,f.ok.z,w,w,w),1)],x.p),B.z,B.f,B.i,0,w),w)},
aKM(){var w,v,u=null,t=this.c
t.toString
w=A.y(t)
t=A.u(16)
v=x.p
return new A.a_(B.Hw,A.N(A.a([Ak.mK,A.A(u,A.N(A.a([A.Aj(B.l,!1,u,u,u,!1,B.fh,u,new C.blt(this),u,u,u,u,u,!1,this.y),D.aPw,B.aM],v),B.k,B.f,B.S,0,u),B.j,u,u,new A.G(w.at,u,u,t,u,u,B.m),u,u,u,B.hM,u,u,u)],v),B.k,B.f,B.i,0,u),u)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.y(d),k=l.ax.a===B.v
if(!n.r)return A.cm(m,l.fx,B.be,m,m,m)
w=n.ber()
v=k?B.aG:B.h
u=n.z?B.cM:B.bg
t=x.p
u=A.a([A.bj(m,m,m,A.B(u,k?B.h:B.l,m,22),m,m,new C.bm8(n),m,m,m,m)],t)
s=A.a([],t)
if(n.z)s.push(n.aNV())
else s.push(n.aKM())
r=n.f
r===$&&A.b()
q=n.ax
p=A.a9(q)
o=p.i("a0<1,i5>")
o=A.H(new A.a0(q,new C.bm9(w),o),o.i("ar.E"))
s.push(Q.aig(r,m,B.l,!0,B.l,D.aKP,m,o,l.cy,V.oW))
v=A.cB(u,v,new A8.Im(A.W(s,B.k,B.f,B.S,0,B.n),F.a2h,m),m,0,m,m,m,D.aPt,56)
u=n.f
p=p.i("a0<1,o>")
s=A.H(new A.a0(q,new C.bma(n,l,k),p),p.i("ar.E"))
u=A9.aii(s,u)
s=n.a.f==="TST"
if(s)r=m
else r=new Aa.Bf(L.eb,m,m,m,L.FY,new C.bmb(n,d),!1,L.aX9,m,m)
if(n.Q.a!==0&&!s){s=k?B.am:B.h
q=l.go
q=A.a([new A.aR(0,B.Y,A.U(B.e.R(25.5),q.l()>>>16&255,q.l()>>>8&255,q.l()&255),D.aBw,5)],x.V)
q=A.A(m,A.N(A.a([n.Z5(B.l,K.f8,"Status",n.gb1e()),n.Z5(B.ml,F.k5,"Seguro",n.gb1d()),n.Z5(B.t,T.eq,"Excluir",n.gaNS())],t),B.k,B.jf,B.i,0,m),B.j,m,m,new A.G(s,m,m,m,q,m,B.m),m,m,m,B.fA,m,m,m)
t=q}else t=m
return A.cm(v,l.fx,u,t,m,r)},
No(d,e,f,g){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.y(q).ax.a===B.v
if(e)v=w?B.aF:B.aN
else v=w?B.h:B.I
if(e)q=w?A.U(B.e.R(127.5),B.A.l()>>>16&255,B.A.l()>>>8&255,B.A.l()&255):B.ds
else q=w?B.A:B.h
u=A.u(6)
t=A.aO(w?B.H:B.L,B.p,1)
s=e?r:g
return A.ae(A.A(r,A.cK(!1,B.P,!0,r,A.cO(!1,A.u(6),!0,new A.a_(D.add,A.W(A.a([A.B(d,v,r,16),B.cR,A.p(f,r,1,B.aq,r,r,A.R(r,r,v,r,r,r,r,r,r,r,r,9,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.k,B.f,B.S,0,B.n),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s,r,r,r,r,r,r,r),B.j,B.N,0,r,r,r,r,r,B.aP),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,A7.qg,r,r,r,r),1)},
Z5(d,e,f,g){var w=null,v=A.u(8),u=A.U(B.e.R(25.5),d.l()>>>16&255,d.l()>>>8&255,d.l()&255),t=A.u(8)
return A.cK(!1,B.P,!0,w,A.cO(!1,v,!0,A.A(w,A.N(A.a([A.B(e,d,w,16),B.aM,A.p(f,w,w,w,w,w,A.R(w,w,d,w,w,w,w,w,w,w,w,12,w,w,B.ab,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.i,0,w),B.j,w,w,new A.G(u,w,w,t,w,w,B.m),w,w,w,B.lm,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.N,0,w,w,w,w,w,B.aP)}}
C.a12.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a13.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aF8()}}
C.AU.prototype={
a0(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=x.t,q=x.s
return new C.Xg(new A.aY(null,x.w),new A.ac(B.q,s),new A.ac(B.q,s),A.a([],r),A.a([],r),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.D(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.Xg.prototype={
OQ(d){switch(d){case"PERFIL APROVADO":return B.F
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a7
case"EM PESQUISA":return B.cF
case"AGUARDANDO CADASTRO":return B.ml
case"AGUARDANDO CONSULTA":return D.CJ
default:return B.bv}},
ai(){this.aG()
this.E6()},
k(){var w=this.f,v=$.ag()
w.B$=v
w.E$=0
w=this.e
w.B$=v
w.E$=0
this.aFq()},
E6(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$E6=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.a
w=6
return A.c(C.aG2(n.c,n.d),$async$E6)
case 6:r=e
w=7
return A.c(M.aAf(s.a.c),$async$E6)
case 7:q=e
w=8
return A.c(I.Fm(s.a.c,!0),$async$E6)
case 8:p=e
if(r!=null)s.q(new C.brr(s,r,q,p))
else{n=A.au("Erro ao carregar dados da consulta")
throw A.i(n)}u=1
w=5
break
case 3:u=2
l=t.pop()
o=A.M(l)
$.aC.ry$.push(new C.brs(s,o))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$E6,v)},
a_C(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?B.aw:B.b6,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aQJ(d){return this.a_C(d,!1)},
ou(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ou=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eE()){w=1
break}l=r.cx.h(0,r.y)
if(l==null||!B.d.p(l,r.Q)){r.a_C(y.c,!0)
w=1
break}k=r.f
j=x.z
q=A.D(["cliente_id",r.x,"motorista",r.as,"buony",r.y,"consulta",r.z,"status",r.Q,"destino",k.a.a,"observacao",r.e.a.a],x.N,j)
i=x.s
p=A.a([],i)
if(!J.h(J.e(r.a.x,"status"),r.Q))J.dp(p,"Status do motorista "+r.as+" alterado para "+A.d(r.Q)+" por "+r.a.f)
if(!J.h(J.e(r.a.x,"buony"),r.y))J.dp(p,"Status do seguro do motorista "+r.as+" alterado para "+A.d(r.y)+" por "+r.a.f)
if(!J.h(J.e(r.a.x,"destino"),k.a.a))J.dp(p,"Destino do motorista "+r.as+" alterado para "+k.a.a+" por "+r.a.f)
t=4
k=r.a
w=7
return A.c(C.aGn(k.c,k.d,q),$async$ou)
case 7:if(r.c==null){w=1
break}for(k=p,h=k.length,g=x.X,f=0;f<k.length;k.length===h||(0,A.Q)(k),++f){o=k[f]
e=r.a
d=e.f
a0=e.r
e=A.bp(e.e,null)
if(e==null)e=0
a1=A.a(["ADM","L2_GSR"],i)
a2=A.bp(r.a.e,null)
a2=A.a([a2==null?0:a2],g)
A.dD(r.a.c,"consultas",o,"atualizacao",e,d,a0,null,a1,a2)}r.aQJ("Consulta atualizada com sucesso!")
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
n=A.M(a4)
m=B.c.iL(J.J(n),"Exception: ","")
if(r.c==null){w=1
break}r.a_C("Erro: "+A.d(m),!0)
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
o=v?B.am:B.bN
u=A.u(12)
t=A.aO(v?B.H:B.L,B.p,1)
s=x.p
r=A.a([],s)
q=w.cy
B.d.S(r,A.a([A.B(d,q,p,20),B.M],s))
q=A.p(e,p,p,p,p,p,A.R(p,p,q,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r.push(A.ae(A.W(A.a([q,B.cR,A.p(f,p,p,p,p,p,A.R(p,p,v?B.h:p,p,p,p,p,p,p,p,p,16,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.z,B.f,B.i,0,B.n),1))
return A.A(p,A.N(r,B.k,B.f,B.i,0,p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.X,B.b9,p,p,p)},
a_B(d,e,f,g,h,i){var w,v,u,t,s=null,r=this.c
r.toString
w=A.y(r).ax.a===B.v
r=w?B.A:B.Z
v=A.u(12)
u=A.aO(w?B.H:B.L,B.p,1)
t=A.B(d,s,s,20)
t=A.bu(s,B.a8,s,B.bh,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.A(s,A.dL(t,w?B.A:B.h,s,s,h,!0,e,s,g,s,s,s,s,i),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.X,s,s,s,s)},
afJ(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.y(p).ax.a===B.v
p=w?B.A:B.Z
v=A.u(12)
u=A.aO(w?B.H:B.L,B.p,1)
t=A.a([e],x.E)
s=A.R(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.B(f,q,q,20)
return A.A(q,A.cy(!0,!1,d,A.bu(q,B.a8,q,B.b9,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q),!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.Q,B.a5,q,q),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.X,q,q,q,q)},
aQI(d,e,f,g){return this.afJ(d,e,f,g,1)},
I(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="Observa\xe7\xf5es",d="Respons\xe1vel",a0=A.y(a3),a1=a0.ax.a===B.v,a2=a1?B.aG:B.h
a2=A.cB(f,a2,f,f,0,f,f,A.bj(f,f,f,A.B(B.da,a1?B.h:B.l,f,f),f,f,new C.brf(a3),f,f,f,f),D.aQW,f)
if(g.ax)w=B.be
else{w=A.p("Informa\xe7\xf5es da Empresa",f,f,f,f,f,B.az,f,f,f)
v=g.x
u=x.c
u=A.H(J.cV(g.r,new C.brg(),u),u)
u.push(D.abL)
v=g.a_B(B.c0,u,"Selecione a empresa",new C.brh(g),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",f,f,f,f,f,B.az,f,f,f)
t=g.adi(D.J4,"Motorista",g.as)
s=g.aQI(g.f,new G.ci(),O.cZ,"Destino")
r=A.p("Status da Consulta",f,f,f,f,f,B.az,f,f,f)
q=g.y
p=q!=null
o=A.B(F.k5,p?g.OQ(q):a0.cy,f,f)
n=A.u(12)
m=p?g.OQ(q):B.bv
l=A.u(12)
p=p?g.OQ(q):B.l
o=A.bu(f,new A.ej(4,n,new A.aT(m,1,B.p,-1)),f,B.bh,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,new A.ej(4,l,new A.aT(p,2,B.p,-1)),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Status do Seguro",!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f)
p=g.ay
l=A.a9(p).i("a0<1,bN<f>>")
p=A.H(new A.a0(p,new C.bri(g,a0),l),l.i("ar.E"))
n=a1?B.A:B.h
m=x.N
p=A.A(f,A.dL(o,n,f,B.qQ,q,!0,p,f,new C.brj(g),f,f,f,f,m),B.j,f,f,f,f,f,B.X,f,f,f,f)
q=g.z
n=g.ch
o=A.a9(n).i("a0<1,bN<f>>")
o=A.H(new A.a0(n,new C.brk(),o),o.i("ar.E"))
q=g.a_B(U.qK,o,"Tipo de consulta",new C.brl(g),q,m)
o=g.Q
n=g.CW
l=A.a9(n).i("a0<1,bN<f>>")
n=A.H(new A.a0(n,new C.brm(),l),l.i("ar.E"))
o=g.a_B(K.f8,n,"Status",new C.brn(g),o,m)
n=A.p(e,f,f,f,f,f,B.az,f,f,f)
m=g.afJ(g.e,new G.ci(),P.iE,e,3)
l=A.p(d,f,f,f,f,f,B.az,f,f,f)
k=g.adi(B.aO,d,g.at)
j=a0.cy
i=A.U(B.e.R(76.5),j.l()>>>16&255,j.l()>>>8&255,j.l()&255)
h=x.p
h=A.cU(A.eh(f,A.W(A.a([new A.a_(E.bB,w,f),v,B.a2,new A.a_(E.bB,u,f),t,s,B.a2,new A.a_(E.bB,r,f),p,q,o,B.a2,new A.a_(E.bB,n,f),m,B.a2,new A.a_(E.bB,l,f),k,B.bx,A.N(A.a([A.ae(A.A(f,A.I0(B.bo,new C.bro(a3),A.py(f,f,f,f,f,f,f,f,f,j,f,f,f,f,new A.am(A.u(12),B.o),new A.aT(i,1,B.p,-1),f,f,f,f)),B.j,f,f,f,f,50,Ah.cX,f,f,f,f),1),A.ae(A.A(f,A.dX(A6.xU,g.gXD(),A.c6(f,f,B.l,f,f,f,0,f,f,B.h,f,f,f,f,new A.am(A.u(12),B.o),f,f,f,f,f)),B.j,f,f,f,f,50,A2.ix,f,f,f,f),1)],h),B.k,B.f,B.i,0,f)],h),B.z,B.f,B.i,0,B.n),g.d),f,B.K,B.E,f,f,B.af)
w=h}return A.cm(a2,a0.fx,w,f,f,f)}}
C.a1k.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
var z=a.updateTypes(["ah<~>()","~()","AU(P)","i5(f)","zX(P)"])
C.aG3.prototype={
$0(){return C.aFy(this.a)},
$S:17}
C.aG4.prototype={
$0(){return Z.t5("/consultas/s",this.a)},
$S:17}
C.bfv.prototype={
$0(){var w=this.a
w.f=J.eK(this.b,x.P)
w.as=!1},
$S:0}
C.bfw.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bp(t.d,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dD(u.a.c,"consultas","Erro ao carregar clientes: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.bfx.prototype={
$0(){this.a.as=!1},
$S:0}
C.bfy.prototype={
$1(d){var w=J.S(d)
return J.h(w.h(d,"cliente_id"),this.a.r)&&B.c.a_(A.c4(w.h(d,"motorista")))===this.b&&B.c.a_(A.c4(w.h(d,"destino")))===this.c},
$S:2}
C.bfz.prototype={
$1(d){return J.h(J.e(d,"id"),this.a.r)},
$S:2}
C.bfA.prototype={
$0(){return A.D(["nome","Desconhecido"],x.N,x.z)},
$S:18}
C.bfd.prototype={
$1(d){var w
if(this.a)w=d==null||d.length===0
else w=!1
if(w)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bfi.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bfj.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:40}
C.bfk.prototype={
$1(d){var w=this.a
w.q(new C.bfh(w,d))},
$S:42}
C.bfh.prototype={
$0(){this.a.r=this.b},
$S:0}
C.bfn.prototype={
$1(d){return d==null?"Selecione uma empresa":null},
$S:88}
C.bfo.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.G(this.a.Ph(d),w,w,w,w,w,B.bd),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cs(A.N(A.a([v,B.M,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:23}
C.bfp.prototype={
$1(d){var w=this.a
w.q(new C.bfg(w,d))},
$S:9}
C.bfg.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.bfq.prototype={
$1(d){return d==null?"Selecione uma op\xe7\xe3o":null},
$S:3}
C.bfr.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bfs.prototype={
$1(d){var w=this.a
return w.q(new C.bff(w,d))},
$S:9}
C.bff.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.bft.prototype={
$1(d){return d==null?"Selecione uma consulta":null},
$S:3}
C.bfu.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bfl.prototype={
$1(d){var w=this.a
return w.q(new C.bfe(w,d))},
$S:9}
C.bfe.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.bfm.prototype={
$1(d){return d==null?"Selecione o status":null},
$S:3}
C.blK.prototype={
$1(d){return J.h(J.e(d,"status"),this.a)},
$S:22}
C.blL.prototype={
$1(d){var w,v,u=J.S(d),t=u.h(d,"motorista"),s=J.zw(t==null?"":t)
t=u.h(d,"destino")
w=J.zw(t==null?"":t)
u=u.h(d,"cliente_id")
v=u==null?null:J.J(u)
if(v==null)v=""
u=this.a.as.h(0,v)
if(u==null)u=""
t=this.b
return J.d5(s,t)||J.d5(w,t)||B.c.p(u.toLowerCase(),t)},
$S:22}
C.bmd.prototype={
$1(d){var w=this.a
if(w.c==null)return
C.chC("consultas")
w.nF()},
$S:61}
C.bme.prototype={
$0(){var w=this.a
w.q(new C.bmc(w))},
$S:0}
C.bmc.prototype={
$0(){var w=this.a
w.w=w.e.a.a},
$S:0}
C.blx.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n="Sem nome",m=o.a
m.x=o.b
s=x.N
w=A.C(s,s)
for(r=J.b7(o.c);r.v();){v=r.gN(r)
q=J.J(J.e(v,"id"))
p=J.e(v,"nome")
if(p==null)p=n
J.b_(w,q,p)}m.as=w
u=A.C(s,s)
for(w=J.b7(o.d);w.v();){t=w.gN(w)
s=J.J(J.e(t,"id"))
r=J.e(t,"name")
if(r==null)r=n
J.b_(u,s,r)}m.at=u
m.r=!0},
$S:0}
C.blv.prototype={
$1(d){var w,v=J.e(d,"user_id"),u=v==null?null:J.J(v)
if(u==null)return!1
w=this.b.h(0,u)
if(w==null||w.length===0)return!0
return w===this.a.x},
$S:2}
C.blw.prototype={
$0(){var w,v=this.a
v.at=this.b
w=this.c
J.nE(w,new C.blu())
v.ay=w},
$S:0}
C.blu.prototype={
$2(d,e){return J.j6(J.e(e,"id"),J.e(d,"id"))},
$S:20}
C.blI.prototype={
$1(d){var w,v=this.a.a,u=v.c,t=v.d
v=v.e
w=this.b
return new C.AU(u,J.e(w,"id"),t,v,"",w,null)},
$S:z+2}
C.blJ.prototype={
$1(d){return this.a.nF()},
$S:96}
C.blG.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.N(A.a([A.B(Y.dc,B.t,w,w),B.W,X.dG],u),B.k,B.f,B.i,0,w),s=A.p("Deseja realmente excluir esta consulta?",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.blE(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(X.cS,new C.blF(d),A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],u),w,s,w,new A.am(v,B.o),t)},
$S:12}
C.blE.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.blF.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.blH.prototype={
$1(d){var w,v=this.a,u=v.a,t=u.e,s=u.f
u=A.bp(u.d,null)
if(u==null)u=0
w=v.x
w=A.a([w==null?"":w],x.s)
A.dD(v.a.c,"consultas","Consulta do motorista "+this.b+" foi exclu\xedda por "+t+"!","atualizacao",u,t,s,w,null,null)},
$S:4}
C.blU.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.G(B.L,w,w,A.u(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aQw,B.T],x.p),u=this.a.ax
B.d.S(v,new A.a0(u,new C.blT(d),A.a9(u).i("a0<1,o>")))
return A.A(w,A.W(v,B.k,B.f,B.S,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:328}
C.blT.prototype={
$1(d){var w=null,v=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255),u=A.u(8)
return A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(Ad.Iu,B.l,w,16),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,32,w,w,w,w,32),w,w,w,w,new C.blS(this.a,d),!1,w,w,w,w,w,w,A.p(d,w,w,w,w,w,w,w,w,w),w,w,w)},
$S:329}
C.blS.prototype={
$0(){A.an(this.a,!1).av(this.b)
return null},
$S:0}
C.blV.prototype={
$1(d){return J.h(J.e(d,"id"),this.a)},
$S:22}
C.blW.prototype={
$0(){return A.C(x.N,x.z)},
$S:18}
C.blX.prototype={
$1(d){var w,v=B.d.bi(this.c,", "),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bp(t.d,null)
if(t==null)t=0
w=u.x
w=A.a([w==null?"":w],x.s)
A.dD(u.a.c,"consultas",'Status "'+this.b+'" aplicado \xe0s consultas dos motoristas: '+v+" por "+s+".","atualizacao",t,s,r,w,null,null)},
$S:4}
C.blY.prototype={
$0(){return this.a.Q.a4(0)},
$S:0}
C.blO.prototype={
$1(d){var w=null,v=A.a([A.A(w,w,B.j,w,w,new A.G(B.L,w,w,A.u(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aNY,B.T],x.p),u=this.b
B.d.S(v,new A.a0(u,new C.blN(this.a,d),A.a9(u).i("a0<1,o>")))
return A.A(w,A.W(v,B.k,B.f,B.S,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:328}
C.blN.prototype={
$1(d){var w,v=null,u=this.a,t=u.Or(d)
t=A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255)
w=A.u(8)
return A.jF(!1,v,v,v,!0,v,v,v,!0,v,A.A(v,A.B(D.afo,u.Or(d),v,16),B.j,v,v,new A.G(t,v,v,w,v,v,B.m),v,32,v,v,v,v,32),v,v,v,v,new C.blM(this.b,d),!1,v,v,v,v,v,v,A.p(d,v,v,v,v,v,v,v,v,v),v,v,v)},
$S:329}
C.blM.prototype={
$0(){A.an(this.a,!1).av(this.b)
return null},
$S:0}
C.blP.prototype={
$1(d){return J.h(J.e(d,"id"),this.a)},
$S:22}
C.blQ.prototype={
$0(){return A.C(x.N,x.z)},
$S:18}
C.blR.prototype={
$0(){return this.a.Q.a4(0)},
$S:0}
C.blA.prototype={
$1(d){var w=null,v=A.u(20),u=this.a,t=x.p,s=A.N(A.a([A.B(Y.dc,B.t,w,w),B.W,A.p("Excluir "+u.Q.a+" consultas?",w,w,w,w,w,w,w,w,w)],t),B.k,B.f,B.i,0,w),r=A.cF(A.p("Cancelar",w,w,w,w,w,w,w,w,w),new C.bly(u),w),q=A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,w,w,w,w,w,w)
return A.dH(A.a([r,A.dX(A.p("Excluir",w,w,w,w,w,w,w,w,w),new C.blz(u),q)],t),w,D.aQy,w,new A.am(v,B.o),s)},
$S:12}
C.bly.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).av(!1)
return null},
$S:0}
C.blz.prototype={
$0(){var w=this.a.c
w.toString
A.an(w,!1).av(!0)
return null},
$S:0}
C.blB.prototype={
$1(d){return J.h(J.e(d,"id"),this.a)},
$S:22}
C.blC.prototype={
$0(){return A.C(x.N,x.z)},
$S:18}
C.blD.prototype={
$0(){return this.a.Q.a4(0)},
$S:0}
C.blq.prototype={
$0(){this.a.e.ba(0,B.a_)},
$S:0}
C.blt.prototype={
$1(d){var w,v=this.a,u=v.f
u===$&&A.b()
w=v.ax[u.d]
v.q(new C.bls(v,d,v.a_X(v.ay,w)))},
$S:36}
C.bls.prototype={
$0(){var w,v=this.a
v.y=this.b===!0
w=v.Q
w.a4(0)
if(v.y){v=this.c
w.S(0,new A.a0(v,new C.blr(),A.a9(v).i("a0<1,z>")))}},
$S:0}
C.blr.prototype={
$1(d){return A.bt(J.e(d,"id"))},
$S:95}
C.bm8.prototype={
$0(){var w=this.a
w.q(new C.bm7(w))},
$S:0}
C.bm7.prototype={
$0(){var w=this.a,v=w.z
w.z=!v
if(v)w.e.ba(0,B.a_)},
$S:0}
C.bm9.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.u(8)
B.d.S(v,A.a([B.aM,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A5.oY,t,t,t),B.j,t,t,new A.G(B.t,t,t,u,t,t,B.m),t,t,t,F.Hy,t,t,t)],w))}return Q.aif(A.N(v,B.k,B.f,B.S,0,t))},
$S:z+3}
C.bma.prototype={
$1(d){var w,v=this,u=null,t=v.a,s=t.a_X(t.ay,d),r=s.length
if(r===0){t=v.b
r=t.cy
w=A.B(Ab.qC,A.U(B.e.R(76.5),r.l()>>>16&255,r.l()>>>8&255,r.l()&255),u,60)
t=t.ok.y
return A.bx(A.W(A.a([w,B.T,A.p("N\xe3o possui consultas",u,u,u,u,u,t==null?u:t.aO(r),u,u,u)],x.p),B.k,B.aD,B.i,0,B.n),u,u)}return Ae.kd(new C.bm6(t,s,v.b,v.c),r,B.U,!1)},
$S:203}
C.bm6.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="buony",h=null,g="Desconhecido",f="observacao",e=j.b[a3],d=j.a,a0=J.S(e),a1=d.Or(a0.h(e,i))
a1=A.U(255,a1.l()>>>16&255,a1.l()>>>8&255,a1.l()&255)
w=A.u(12)
v=A.u(12)
u=d.Or(a0.h(e,i))
u=A.aO(A.U(B.e.R(127.5),u.l()>>>16&255,u.l()>>>8&255,u.l()&255),B.p,1.5)
t=A.Aj(B.l,!1,h,h,h,!1,B.fh,h,new C.bm_(d,e),h,h,h,h,h,!1,d.Q.p(0,a0.h(e,"id")))
s=d.as.h(0,J.J(a0.h(e,"cliente_id")))
if(s==null)s=g
r=j.c
q=r.ok
p=q.x
if(p==null)p=h
else p=p.wj(j.d?B.h:h,B.R)
p=A.p(s,h,h,h,h,h,p,h,h,h)
s=a0.h(e,"motorista")
s=d.Za(B.aO,s==null?"":s,r)
o=a0.h(e,i)
o=d.Za(F.k5,o==null?"":o,r)
n=a0.h(e,"destino")
m=x.p
n=A.a([p,B.cR,s,o,d.Za(O.cZ,n==null?"":n,r)],m)
s=a0.h(e,f)
if(J.eu(s==null?"":s)){s=r.cy
p=A.U(B.e.R(25.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255)
o=A.u(6)
s=A.B(P.iE,s,h,12)
l=a0.h(e,f)
k=q.Q
n.push(new A.a_(W.Hr,A.A(h,A.N(A.a([s,B.aM,A.ae(A.p(l,h,h,h,h,h,k==null?h:k.arg(11,B.bO),h,h,h),1)],m),B.k,B.f,B.i,0,h),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,h,B.fX,h,h,h),h))}n.push(B.bs)
s=r.cy
r=A.U(B.e.R(25.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255)
p=A.u(8)
o=A.B(B.hQ,s,h,10)
l=d.at
a0=a0.h(e,"user_id")
a0=l.h(0,a0==null?h:J.J(a0))
if(a0==null)a0=g
q=q.Q
n.push(A.A(h,A.N(A.a([o,B.aM,A.p(a0,h,h,h,h,h,q==null?h:q.J7(s,10),h,h,h)],m),B.k,B.f,B.S,0,h),B.j,h,h,new A.G(r,h,h,p,h,h,B.m),h,h,h,Aj.hL,h,h,h))
a0=A.A(h,A.N(A.a([t,B.aM,A.ae(A.W(n,B.z,B.f,B.i,0,B.n),1)],m),B.z,B.f,B.i,0,h),B.j,h,h,h,h,h,h,B.U,h,h,h)
t=A.U(13,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
s=d.a.f==="TST"
s=d.No(Al.f7,s,"Editar",!s?new C.bm0(d,e):h)
r=d.No(A0.k3,!1,"Copiar",new C.bm1(d,e))
q=d.No(A1.k4,!1,"WhatsApp",new C.bm2(d,e))
p=d.a.f==="TST"
return A.A(h,A.cK(!1,B.P,!0,w,A.A(h,A.W(A.a([a0,A.A(h,A.N(A.a([s,r,q,d.No(T.eq,p,"Excluir",!p?new C.bm3(d,e):h)],m),B.k,B.jf,B.i,0,h),B.j,h,h,new A.G(t,h,h,W.Fk,h,h,B.m),h,h,h,B.nF,h,h,h)],m),B.k,B.f,B.i,0,B.n),B.j,h,h,new A.G(h,h,u,v,h,h,B.m),h,h,h,h,h,h,h),B.j,a1,1,h,h,h,h,h,B.aP),B.j,h,h,h,h,h,B.d9,h,h,h,h)},
$S:207}
C.bm_.prototype={
$1(d){var w=this.a
w.q(new C.blZ(w,d,this.b))},
$S:36}
C.blZ.prototype={
$0(){var w=this.c,v=J.S(w),u=this.a.Q
if(this.b===!0)u.G(0,v.h(w,"id"))
else u.K(0,v.h(w,"id"))},
$S:0}
C.bm0.prototype={
$0(){return this.a.aRG(this.b)},
$S:0}
C.bm1.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.S(s),q=t.as.h(0,J.J(r.h(s,"cliente_id")))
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
C.bm2.prototype={
$0(){return this.a.GV(this.b)},
$S:0}
C.bm3.prototype={
$0(){var w=this.b
return this.a.Gw(J.e(w,"id"),w)},
$S:0}
C.bmb.prototype={
$0(){var w=this.a,v=A.di(new C.bm4(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.bm5(w),x.H)},
$S:0}
C.bm4.prototype={
$1(d){var w=this.a,v=w.a,u=v.c,t=v.d,s=v.e
w=w.x
w.toString
return new C.zX(u,t,s,v.f,w,null)},
$S:z+4}
C.bm5.prototype={
$1(d){return this.a.nF()},
$S:96}
C.brr.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=J.S(s)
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
t.at=J.J(J.e(s.iG(s,new C.brp(w),new C.brq()),"name"))
t.ax=!1},
$S:0}
C.brp.prototype={
$1(d){return J.h(J.e(d,"id"),this.a)},
$S:2}
C.brq.prototype={
$0(){return A.D(["name","Desconhecido"],x.N,x.z)},
$S:18}
C.brs.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.f,r=t.r
t=A.bp(t.e,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dD(u.a.c,"dashboard","Erro ao carregar dados: "+v,"logs",t,s,r,null,w,null)},
$S:4}
C.brf.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.brg.prototype={
$1(d){var w=null,v=J.S(d),u=v.h(d,"id")
return A.cs(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:40}
C.brh.prototype={
$1(d){var w=this.a
w.q(new C.bre(w,d))},
$S:42}
C.bre.prototype={
$0(){this.a.x=this.b},
$S:0}
C.bri.prototype={
$1(d){var w=null,v=A.A(w,w,B.j,w,w,new A.G(this.a.OQ(d),w,w,w,w,w,B.bd),w,12,w,w,w,w,12),u=this.b.ok.y
return A.cs(A.N(A.a([v,B.M,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:23}
C.brj.prototype={
$1(d){var w=this.a
w.q(new C.brd(w,d))},
$S:9}
C.brd.prototype={
$0(){this.a.y=this.b},
$S:0}
C.brk.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.brl.prototype={
$1(d){var w=this.a
w.q(new C.brc(w,d))},
$S:9}
C.brc.prototype={
$0(){this.a.z=this.b},
$S:0}
C.brm.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.brn.prototype={
$1(d){var w=this.a
w.q(new C.brb(w,d))},
$S:9}
C.brb.prototype={
$0(){this.a.Q=this.b},
$S:0}
C.bro.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.aBZ.prototype={
$2(d,e){var w=e.a
return w===this.a?new A.nu(w,e.b,this.b,e.d):e},
$S:897};(function aliases(){var w=C.a0L.prototype
w.aER=w.k
w=C.a12.prototype
w.aF8=w.k
w=C.a13.prototype
w.aF9=w.k
w=C.a1k.prototype
w.aFq=w.k})();(function installTearOffs(){var w=a._instance_0u
w(C.W0.prototype,"gXD","ou",0)
var v
w(v=C.Wv.prototype,"gaMw","nF",0)
w(v,"gb1e","HL",1)
w(v,"gb1d","HK",1)
w(v,"gaNS","Gq",1)
w(C.Xg.prototype,"gXD","ou",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[C.aG3,C.aG4,C.bfv,C.bfx,C.bfA,C.bfi,C.bfh,C.bfg,C.bff,C.bfe,C.bme,C.bmc,C.blx,C.blw,C.blE,C.blF,C.blS,C.blW,C.blY,C.blM,C.blQ,C.blR,C.bly,C.blz,C.blC,C.blD,C.blq,C.bls,C.bm8,C.bm7,C.blZ,C.bm0,C.bm1,C.bm2,C.bm3,C.bmb,C.brr,C.brq,C.brf,C.bre,C.brd,C.brc,C.brb,C.bro])
v(A.Z,[C.zX,C.wm,C.AU])
v(A.ab,[C.a0L,C.a12,C.a1k])
u(C.W0,C.a0L)
v(A.dg,[C.bfw,C.bfy,C.bfz,C.bfd,C.bfj,C.bfk,C.bfn,C.bfo,C.bfp,C.bfq,C.bfr,C.bfs,C.bft,C.bfu,C.bfl,C.bfm,C.blK,C.blL,C.bmd,C.blv,C.blI,C.blJ,C.blG,C.blH,C.blU,C.blT,C.blV,C.blX,C.blO,C.blN,C.blP,C.blA,C.blB,C.blt,C.blr,C.bm9,C.bma,C.bm_,C.bm4,C.bm5,C.brp,C.brs,C.brg,C.brh,C.bri,C.brj,C.brk,C.brl,C.brm,C.brn])
u(C.a13,C.a12)
u(C.Wv,C.a13)
v(A.fd,[C.blu,C.bm6,C.aBZ])
u(C.Xg,C.a1k)
w(C.a0L,A.cn)
w(C.a12,A.cn)
w(C.a13,A4.jk)
w(C.a1k,A.cn)})()
A.dF(b.typeUniverse,JSON.parse('{"zX":{"Z":[],"o":[]},"W0":{"ab":["zX"]},"wm":{"Z":[],"o":[]},"Wv":{"ab":["wm"]},"AU":{"Z":[],"o":[]},"Xg":{"ab":["AU"]}}'))
var y={c:"Status incompat\xedvel com o Status do Seguro selecionado",h:"https://api-omnilog.omnyatech.com.br/api/consultas/"}
var x=(function rtii(){var w=A.Y
return{c:w("bN<z>"),V:w("w<aR>"),t:w("w<V<f,@>>"),s:w("w<f>"),E:w("w<d2>"),p:w("w<o>"),X:w("w<z>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),a:w("L<f>"),P:w("V<f,@>"),N:w("f"),q:w("fb"),y:w("K"),z:w("@"),S:w("z"),h:w("V<f,@>?"),H:w("~")}})();(function constants(){D.aPl=new A.a6("CADASTRO",null,null,null,null,null,null,null,null,null,null)
D.abL=new A.bN(-1,!0,D.aPl,B.cs,null,x.c)
D.add=new A.ax(4,6,4,6)
D.afo=new A.aa(58774,"MaterialIcons",!1)
D.J4=new A.aa(62075,"MaterialIcons",!1)
D.aB9={"EM PESQUISA":0,"PERFIL APROVADO":1,"PERFIL DIVERGENTE":2}
D.X5=new A.al(D.aB9,["EM PROCESSO","N\xc3O ENVIADO","N\xc3O ENVIADO"],A.Y("al<f,f>"))
D.a9O=new A.O(1,0.9098039215686274,0.9176470588235294,0.9647058823529412,B.r)
D.a9Q=new A.O(1,0.7725490196078432,0.792156862745098,0.9137254901960784,B.r)
D.aag=new A.O(1,0.6235294117647059,0.6588235294117647,0.8549019607843137,B.r)
D.aac=new A.O(1,0.4745098039215686,0.5254901960784314,0.796078431372549,B.r)
D.a9Z=new A.O(1,0.3607843137254902,0.4196078431372549,0.7529411764705882,B.r)
D.a8K=new A.O(1,0.2235294117647059,0.28627450980392155,0.6705882352941176,B.r)
D.aao=new A.O(1,0.18823529411764706,0.24705882352941178,0.6235294117647059,B.r)
D.a9D=new A.O(1,0.1568627450980392,0.20784313725490197,0.5764705882352941,B.r)
D.a9m=new A.O(1,0.10196078431372549,0.13725490196078433,0.49411764705882355,B.r)
D.aA9=new A.dM([50,D.a9O,100,D.a9Q,200,D.aag,300,D.aac,400,D.a9Z,500,Ac.GK,600,D.a8K,700,D.aao,800,D.a9D,900,D.a9m],A.Y("dM<z,O>"))
D.CJ=new A.o5(D.aA9,1,0.24705882352941178,0.3176470588235294,0.7098039215686275,B.r)
D.aBw=new A.v(0,-2)
D.aKP=new A.X(!0,null,null,null,null,null,13,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNY=new A.a6("Selecionar Status do Seguro",null,N.jo,null,null,null,null,null,null,null,null)
D.aP4=new A.a6("Nova Consulta",null,B.b4,null,null,null,null,null,null,null,null)
D.aPm=new A.a6("CADASTRAR CONSULTA",null,B.dk,null,null,null,null,null,null,null,null)
D.aPt=new A.a6("Consultas",null,N.jo,null,null,null,null,null,null,null,null)
D.aPw=new A.a6("Todos",null,V.oW,null,null,null,null,null,null,null,null)
D.aQw=new A.a6("Selecionar Status",null,N.jo,null,null,null,null,null,null,null,null)
D.aQy=new A.a6("Essa a\xe7\xe3o n\xe3o poder\xe1 ser desfeita. Deseja continuar?",null,null,null,null,null,null,null,null,null,null)
D.aQW=new A.a6("Editar Consulta",null,B.b4,null,null,null,null,null,null,null,null)})()};
(a=>{a["w+LRydVmh64Z2XVta31nCEy/fwY="]=a.current})($__dart_deferred_initializers__);