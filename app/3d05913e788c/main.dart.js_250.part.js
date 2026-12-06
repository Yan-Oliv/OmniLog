((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Z,A_,A0,A1,A2,A3,P,A4,Q,R,S,F,I,A5,E,K,A6,A7,A8,A9,T,Aa,Ab,L,M,N,O,G,U,C={
a3p(d){return C.c9i(d)},
c9i(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o
var $async$a3p=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(A.pS("consultas",new C.aCW(d),null,"consultas",new C.aCX(d)),$async$a3p)
case 7:q=f
u=q
w=1
break
t=2
w=6
break
case 4:t=3
o=s.pop()
r=A.K(o)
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
return A.m($async$a3p,v)},
aCt(d){return C.c8Q(d)},
c8Q(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCt=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=A.aK("https://api-omnilog.omnyatech.com.br/api/consultas/s",0,null)
t=4
r=new A.ak(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dD(k,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aCt)
case 7:q=f
p=new A.ak(Date.now(),0,!1)
p.bF(r)
m=q
o=H.jD(A.be(A.bd(m.e)).ao(0,m.w))
m=q.b
if(m>=200&&m<300&&H.Ef(o)){m=A.by(J.e(o,"data"),!0,x.P)
u=m
w=1
break}m=A.au(o!=null&&J.e(o,"message")!=null?J.e(o,"message"):"Erro desconhecido (Status: "+q.b+")")
throw A.h(m)
t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.K(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCt,v)},
aCV(d,e){return C.c9h(d,e)},
c9h(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCV=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.h+e,0,null)
t=4
r=new A.ak(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dD(k,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$aCV)
case 7:q=g
p=new A.ak(Date.now(),0,!1)
p.bF(r)
m=q.b
if(m>=200&&m<300){m=q
o=H.jD(A.be(A.bd(m.e)).ao(0,m.w))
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
return A.m($async$aCV,v)},
a3n(d,e){return C.c99(d,e)},
c99(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a3n=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.h+e,0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
w=6
return A.c(Ak.jc(m,A.A(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$a3n)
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
o=A.au("Erro ao deletar consulta: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$a3n,v)},
aCH(d,e){return C.c93(d,e)},
c93(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aCH=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK("https://api-omnilog.omnyatech.com.br/api/consultas",0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
o=A.A(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.fd(m,B.O.hb(e,null),o),$async$aCH)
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
o=A.au("Erro ao criar consulta: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aCH,v)},
aDe(d,e,f){return C.c9s(d,e,f)},
c9s(d,e,f){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aDe=A.j(function(g,h){if(g===1){t.push(h)
w=u}for(;;)switch(w){case 0:m=A.aK(y.h+e,0,null)
u=3
s=new A.ak(Date.now(),0,!1)
o=x.N
o=A.A(["Content-Type","application/json","Authorization","Bearer "+d],o,o)
w=6
return A.c(A.og(m,B.O.hb(f,null),o),$async$aDe)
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
o=A.au("Erro na atualiza\xe7\xe3o da consulta: "+A.d(p))
throw A.h(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aDe,v)},
Mo(d,e,f){return C.c9t(d,e,f)},
c9t(a2,a3,a4){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Mo=A.j(function(a5,a6){if(a5===1){t.push(a6)
w=u}for(;;)switch(w){case 0:a0=A.aK(y.h+a3,0,null)
u=3
m="Bearer "+a2
l=x.N
w=6
return A.c(A.dD(a0,A.A(["Authorization",m],l,l)),$async$Mo)
case 6:s=a6
k=s.b
if(!(k>=200&&k<300)){m=A.au("Erro ao buscar consulta: "+J.dQ(s))
throw A.h(m)}k=s
r=H.jD(A.be(A.bd(k.e)).ao(0,k.w))
q=null
k=x.P
if(k.b(r))if(J.ed(r,"success")&&J.f(J.e(r,"success"),!0))q=k.a(J.e(r,"data"))
else if(J.ed(r,"id"))q=r
else{m=A.au("Estrutura de resposta inesperada: "+A.d(r))
throw A.h(m)}else{m=A.au("Resposta n\xe3o \xe9 um mapa: "+J.aw(r).j(0))
throw A.h(m)}A.d(q)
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
p=A.A(["motorista",k,"buony",j,"consulta",i,"destino",h,"cliente_id",g,"status",f,"observacao",e==null?"":e],l,x.z)
A.d(p)
m=A.A(["Content-Type","application/json","Authorization",m],l,l)
w=7
return A.c(A.og(a0,B.O.hb(p,null),m),$async$Mo)
case 7:o=a6
o.toString
m=o.b
if(!(m>=200&&m<300)){m=A.au("Erro ao atualizar consulta: "+J.dQ(o))
throw A.h(m)}u=1
w=5
break
case 3:u=2
a1=t.pop()
n=A.K(a1)
A.d(n)
m=A.au("Erro na atualiza\xe7\xe3o parcial da consulta: "+A.d(n))
throw A.h(m)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Mo,v)},
aCW:function aCW(d){this.a=d},
aCX:function aCX(d){this.a=d},
z4:function z4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Ur:function Ur(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.cP$=m
_.aa$=n
_.c=_.a=null},
b9y:function b9y(d,e){this.a=d
this.b=e},
b9z:function b9z(d,e){this.a=d
this.b=e},
b9A:function b9A(d){this.a=d},
b9B:function b9B(d,e,f){this.a=d
this.b=e
this.c=f},
b9C:function b9C(d){this.a=d},
b9D:function b9D(){},
b9g:function b9g(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9m:function b9m(){},
b9n:function b9n(d){this.a=d},
b9k:function b9k(d,e){this.a=d
this.b=e},
b9q:function b9q(){},
b9r:function b9r(d,e){this.a=d
this.b=e},
b9s:function b9s(d){this.a=d},
b9j:function b9j(d,e){this.a=d
this.b=e},
b9t:function b9t(){},
b9u:function b9u(){},
b9v:function b9v(d){this.a=d},
b9i:function b9i(d,e){this.a=d
this.b=e},
b9w:function b9w(){},
b9x:function b9x(){},
b9o:function b9o(d){this.a=d},
b9h:function b9h(d,e){this.a=d
this.b=e},
b9p:function b9p(){},
ZW:function ZW(){},
c9x(d,e,f,g){return new C.vw(e,f,g,d,null)},
vw:function vw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
UV:function UV(d,e,f,g,h,i,j,k,l,m){var _=this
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
_.fp$=j
_.fq$=k
_.cP$=l
_.aa$=m
_.c=_.a=null},
bf0:function bf0(d){this.a=d},
bf1:function bf1(d,e){this.a=d
this.b=e},
bfu:function bfu(d){this.a=d},
bfv:function bfv(d){this.a=d},
bft:function bft(d){this.a=d},
beO:function beO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
beM:function beM(d,e){this.a=d
this.b=e},
beN:function beN(d,e,f){this.a=d
this.b=e
this.c=f},
beL:function beL(){},
beZ:function beZ(d,e){this.a=d
this.b=e},
bf_:function bf_(d){this.a=d},
beX:function beX(){},
beV:function beV(d){this.a=d},
beW:function beW(d){this.a=d},
beY:function beY(d,e){this.a=d
this.b=e},
bfa:function bfa(d){this.a=d},
bf9:function bf9(d){this.a=d},
bf8:function bf8(d,e){this.a=d
this.b=e},
bfb:function bfb(d){this.a=d},
bfc:function bfc(){},
bfd:function bfd(d,e,f){this.a=d
this.b=e
this.c=f},
bfe:function bfe(d){this.a=d},
bf4:function bf4(d,e){this.a=d
this.b=e},
bf3:function bf3(d,e){this.a=d
this.b=e},
bf2:function bf2(d,e){this.a=d
this.b=e},
bf5:function bf5(d){this.a=d},
bf6:function bf6(){},
bf7:function bf7(d){this.a=d},
beR:function beR(d){this.a=d},
beP:function beP(d){this.a=d},
beQ:function beQ(d){this.a=d},
beS:function beS(d){this.a=d},
beT:function beT(){},
beU:function beU(d){this.a=d},
beH:function beH(d){this.a=d},
beK:function beK(d){this.a=d},
beJ:function beJ(d,e,f){this.a=d
this.b=e
this.c=f},
beI:function beI(){},
bfp:function bfp(d){this.a=d},
bfo:function bfo(d){this.a=d},
bfq:function bfq(d){this.a=d},
bfr:function bfr(d,e,f){this.a=d
this.b=e
this.c=f},
bfn:function bfn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfg:function bfg(d,e){this.a=d
this.b=e},
bff:function bff(d,e,f){this.a=d
this.b=e
this.c=f},
bfh:function bfh(d,e){this.a=d
this.b=e},
bfi:function bfi(d,e){this.a=d
this.b=e},
bfj:function bfj(d,e){this.a=d
this.b=e},
bfk:function bfk(d,e){this.a=d
this.b=e},
bfs:function bfs(d,e){this.a=d
this.b=e},
bfl:function bfl(d){this.a=d},
bfm:function bfm(d){this.a=d},
a_c:function a_c(){},
a_d:function a_d(){},
A_:function A_(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.x=i
_.a=j},
VG:function VG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.cP$=m
_.aa$=n
_.c=_.a=null},
bku:function bku(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bks:function bks(d){this.a=d},
bkt:function bkt(){},
bkv:function bkv(d,e){this.a=d
this.b=e},
bki:function bki(d){this.a=d},
bkj:function bkj(){},
bkk:function bkk(d){this.a=d},
bkh:function bkh(d,e){this.a=d
this.b=e},
bkl:function bkl(d,e){this.a=d
this.b=e},
bkm:function bkm(d){this.a=d},
bkg:function bkg(d,e){this.a=d
this.b=e},
bkn:function bkn(){},
bko:function bko(d){this.a=d},
bkf:function bkf(d,e){this.a=d
this.b=e},
bkp:function bkp(){},
bkq:function bkq(d){this.a=d},
bke:function bke(d,e){this.a=d
this.b=e},
bkr:function bkr(d){this.a=d},
a_u:function a_u(){},
c7F(d){$.rx.a6D($.rx,new C.az2(d,new A.ak(Date.now(),0,!1).rW(-15e6)))},
az2:function az2(d,e){this.a=d
this.b=e}},D,Ac,Ad,Ae,V,W,Af,Ag,Ah,Ai,Aj,Ak,X,Y,H,Al
J=c[1]
A=c[0]
B=c[2]
Z=c[70]
A_=c[125]
A0=c[90]
A1=c[117]
A2=c[58]
A3=c[120]
P=c[52]
A4=c[75]
Q=c[42]
R=c[110]
S=c[114]
F=c[105]
I=c[48]
A5=c[115]
E=c[109]
K=c[107]
A6=c[116]
A7=c[46]
A8=c[53]
A9=c[69]
T=c[113]
Aa=c[121]
Ab=c[126]
L=c[38]
M=c[127]
N=c[97]
O=c[108]
G=c[72]
U=c[106]
C=a.updateHolder(c[17],C)
D=c[104]
Ac=c[74]
Ad=c[73]
Ae=c[92]
V=c[112]
W=c[122]
Af=c[95]
Ag=c[111]
Ah=c[123]
Ai=c[86]
Aj=c[124]
Ak=c[76]
X=c[119]
Y=c[118]
H=c[67]
Al=c[71]
C.z4.prototype={
a2(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=A.a([],x.t),q=x.s
return new C.Ur(new A.b_(null,x.w),new A.ad(B.p,s),r,new A.ad(B.p,s),new A.ad(B.p,s),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.A(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.Ur.prototype={
NP(d){switch(d){case"PERFIL APROVADO":return B.H
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cu
case"AGUARDANDO CADASTRO":return B.lV
case"AGUARDANDO CONSULTA":return D.BL
default:return B.bC}},
ak(){this.aH()
this.Td()},
l(){var w=this,v=w.z,u=v.C$=$.ag()
v.E$=0
v=w.Q
v.C$=u
v.E$=0
v=w.e
v.C$=u
v.E$=0
w.aAY()},
Td(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o
var $async$Td=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.c(L.axj(s.a.c),$async$Td)
case 6:r=e
s.t(new C.b9y(s,r))
u=1
w=5
break
case 3:u=2
o=t.pop()
q=A.K(o)
$.aD.ry$.push(new C.b9z(s,q))
s.t(new C.b9A(s))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Td,v)},
Mk(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aH3(d){return this.Mk(d,!1)},
ob(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ob=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eD()){w=1
break}i=r.ch.h(0,r.w)
if(i==null||!B.c.p(i,r.y)){r.Mk(y.c,!0)
w=1
break}q=B.d.aL(r.z.a.a)
p=B.d.aL(r.Q.a.a)
h=x.z
o=A.A(["cliente_id",r.r,"motorista",q,"buony",r.w,"consulta",r.x,"status",r.y,"destino",p,"observacao",r.e.a.a,"user_id",A.bu(r.a.d,null)],x.N,h)
t=4
w=7
return A.c(C.a3p(r.a.c),$async$ob)
case 7:n=a6
m=J.c5U(n,new C.b9B(r,q,p))
if(m){if(r.c==null){w=1
break}r.Mk("Consulta j\xe1 cadastrada",!0)
w=1
break}w=8
return A.c(C.aCH(r.a.c,o),$async$ob)
case 8:if(r.c==null){w=1
break}l=J.e(J.oi(r.f,new C.b9C(r),new C.b9D()),"nome")
g=A.d(l)
f=A.d(q)
e=A.d(p)
d=r.a
a0=d.e
a1=d.f
d=A.bu(d.d,null)
if(d==null)d=0
a2=A.a([B.d.aL(r.a.r)],x.s)
A.dz(r.a.c,"consultas","Consulta adicionada: Cliente "+g+" - Motorista "+f+" - Destino: "+e+" por "+a0,"atualizacao",d,a0,a1,a2,null,null)
r.aH3("Consulta cadastrada com sucesso!")
w=9
return A.c(A.ew(B.dB,null,h),$async$ob)
case 9:h=r.c
if(h==null){w=1
break}A.ap(h,!1).aC(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
k=A.K(a4)
j=B.d.jM(J.U(k),"Exception: ","")
r.Mk("Erro: "+A.d(j),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ob,v)},
Xz(d,e,f,g,h,i,j){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r).ax.a===B.v
r=w?B.D:B.a5
v=A.u(12)
u=A.aX(w?B.L:B.Q,B.r,1)
t=A.C(d,s,s,20)
t=A.bC(s,B.aa,s,B.bp,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.B(s,A.dW(t,w?B.D:B.h,s,s,i,!0,e,s,g,s,h,s,j),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.a0,s,s,s,s)},
XA(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
if(i)o=v?B.an:B.bK
else o=v?B.D:B.a5
u=A.u(12)
if(i)t=v?B.L:B.Q
else t=v?B.L:B.Q
t=A.aX(t,B.r,1)
s=e!=null?A.a([e],x.E):p
r=A.S(p,p,i?w.cy:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
q=A.C(f,p,p,20)
return A.B(p,A.cM(!0,!1,d,A.bC(p,B.aa,p,B.bc,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,j?new A.a4(B.a2,A.p("*",p,p,p,p,p,A.S(p,p,B.c4,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a4(B.a2,A.p("opcional",p,p,p,p,p,A.S(p,p,w.cy,p,p,p,p,p,p,p,p,12,B.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p),!0,p,!1,p,p,s,p,p,p,h,p,!1,p,p,p,p,p,i,p,r,B.P,B.a8,p,new C.b9g(j)),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,p,p,p,p)},
ab0(d,e,f,g){return this.XA(d,e,f,g,1,!1,!0)},
aH2(d,e,f,g,h,i){return this.XA(d,e,f,g,h,!1,i)},
aH1(d,e,f,g){return this.XA(d,null,e,f,1,g,!0)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Respons\xe1vel",g=A.w(d),f=g.ax.a===B.v,e=f?B.aF:B.h
e=A.cD(i,e,i,i,0,i,i,A.bn(i,i,i,A.C(B.dD,f?B.h:B.l,i,i),i,i,new C.b9l(d),i,i,i,i),D.aMA,i)
if(j.as)w=B.bg
else{w=A.p("Informa\xe7\xf5es da Empresa",i,i,i,i,i,B.aA,i,i,i)
v=j.r
u=J.de(j.f,new C.b9m(),x.c)
u=A.I(u,u.$ti.i("as.E"))
v=j.Xz(B.c0,u,"Selecione a empresa",new C.b9n(j),new C.b9q(),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",i,i,i,i,i,B.aA,i,i,i)
t=j.ab0(j.z,new G.ct(),D.HH,"Nome do motorista")
s=j.ab0(j.Q,new G.ct(),N.cU,"Destino")
r=A.p("Status da Consulta",i,i,i,i,i,B.aA,i,i,i)
q=j.w
p=q!=null
o=A.C(F.jR,p?j.NP(q):g.cy,i,i)
n=A.u(12)
m=p?j.NP(q):B.bC
l=A.u(12)
p=p?j.NP(q):B.l
o=A.bC(i,new A.eb(4,n,new A.aR(m,1,B.r,-1)),i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,new A.eb(4,l,new A.aR(p,2,B.r,-1)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,"Status do Seguro",!0,!0,!1,i,o,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.at
l=A.a7(p).i("a5<1,c3<i>>")
p=A.I(new A.a5(p,new C.b9r(j,g),l),l.i("as.E"))
n=f?B.D:B.h
m=x.N
p=A.B(i,A.dW(o,n,i,B.qa,q,!0,p,i,new C.b9s(j),i,new C.b9t(),i,m),B.j,i,i,i,i,i,B.a0,i,i,i,i)
q=j.x
n=j.ax
o=A.a7(n).i("a5<1,c3<i>>")
o=A.I(new A.a5(n,new C.b9u(),o),o.i("as.E"))
q=j.Xz(U.q5,o,"Tipo de consulta",new C.b9v(j),new C.b9w(),q,m)
o=j.y
n=j.ay
l=A.a7(n).i("a5<1,c3<i>>")
n=A.I(new A.a5(n,new C.b9x(),l),l.i("as.E"))
o=j.Xz(K.hB,n,"Status",new C.b9o(j),new C.b9p(),o,m)
n=A.p("Observa\xe7\xf5es",i,i,i,i,i,B.aA,i,i,i)
m=j.aH2(j.e,new G.ct(),O.ln,"Observa\xe7\xf5es (opcional)",3,!1)
l=A.p(h,i,i,i,i,i,B.aA,i,i,i)
k=j.a.e
w=A.cX(A.ej(i,A.a_(A.a([new A.a4(E.bx,w,i),v,B.a3,new A.a4(E.bx,u,i),t,s,B.a3,new A.a4(E.bx,r,i),p,q,o,B.a3,new A.a4(E.bx,n,i),m,B.a3,new A.a4(E.bx,l,i),j.aH1(new A.ad(new A.cj(k,B.cg,B.aQ),$.ag()),B.b0,h,!0),B.bD,A.B(i,A.dR(D.aMS,j.gW_(),A.cc(i,i,B.l,i,i,i,0,i,i,B.h,i,i,i,i,new A.am(A.u(12),B.o),i,i,i,i,i)),B.j,i,i,i,i,50,B.aI,i,i,i,1/0)],x.p),B.z,B.f,B.i,0,B.n),j.d),i,B.K,B.E,i,i,B.ag)}return A.cm(e,g.fx,w,i,i,i)}}
C.ZW.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.vw.prototype={
a2(){var w=null,v=x.N
return new C.UV(new A.ad(B.p,$.ag()),A.b6(x.S),A.D(v,v),A.D(v,v),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],x.s),[],w,w,w,w)}}
C.UV.prototype={
b7o(){var w,v,u,t=A.D(x.N,x.S)
for(w=this.ax,v=0;v<5;++v){u=w[v]
t.n(0,u,this.Z8(this.ay,u).length)}return t},
Z8(d,e){var w=this.w,v=J.ee(d,new C.bf0(e)),u=v.$ti.i("at<t.E>")
u=A.op(new A.at(v,new C.bf1(this,w.toLowerCase()),u),u.i("t.E"),x.P)
w=A.I(u,A.x(u).i("t.E"))
return w},
ak(){var w=this
w.aH()
w.f=A2.SD(null,0,5,w)
w.xg()
w.d=A.ph(B.py,new C.bfu(w))
w.lD(A.cO(["consultas","clientes","usuarios"],x.N),w.gaI0())
w.e.ac(0,new C.bfv(w))},
l(){var w=this,v=w.d
if(v!=null)v.aR(0)
v=w.e
v.C$=$.ag()
v.E$=0
v=w.f
v===$&&A.b()
v.l()
w.aBf()},
xg(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xg=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(L.axj(r.a.c),$async$xg)
case 7:q=e
w=8
return A.c(I.Ee(r.a.c,!0),$async$xg)
case 8:p=e
o=A.bu(r.a.d,null)
if(o==null){r.a.toString
w=1
break}w=9
return A.c(A.mk(o,r.a.c),$async$xg)
case 9:n=e
k=J.e(n,"filial_id")
m=k==null?null:J.U(k)
if(r.c==null){w=1
break}r.t(new C.beO(r,m,q,p))
w=10
return A.c(r.np(),$async$xg)
case 10:t=2
w=6
break
case 4:t=3
i=s.pop()
l=A.K(i)
A.d(l)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xg,v)},
np(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$np=A.j(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(C.a3p(r.a.c),$async$np)
case 7:q=a7
w=8
return A.c(I.Ee(r.a.c,!0),$async$np)
case 8:p=a7
a0=x.N
o=A.D(a0,a0)
for(a1=J.ba(p);a1.v();){n=a1.gN(a1)
m=J.U(J.e(n,"id"))
a2=J.e(n,"name")
l=a2==null?null:J.U(a2)
a2=J.e(n,"email")
k=a2==null?null:J.U(a2)
A.d(m)
A.d(l)
A.d(k)
A.d(J.e(n,"deleted_at"))
j=null
if(l!=null&&l.length!==0)j=l
else if(k!=null&&k.length!==0)j=B.c.ga9(k.split("@"))
else j="Usu\xe1rio "+A.d(m)
J.aW(o,m,j)}i=A.D(a0,a0)
for(a0=J.ba(p);a0.v();){h=a0.gN(a0)
g=J.U(J.e(h,"id"))
a1=J.e(h,"filial_id")
f=a1==null?null:J.U(a1)
a1=f
if(a1==null)a1=""
J.aW(i,g,a1)}if(r.a.f==="ADM")a3=q
else{a0=J.ee(q,new C.beM(r,i))
a3=A.I(a0,a0.$ti.i("t.E"))}e=a3
if(r.c==null){w=1
break}o.toString
a0=o
new A.bT(a0,A.x(a0).i("bT<1>")).by(0,", ")
r.t(new C.beN(r,o,e))
t=2
w=6
break
case 4:t=3
a5=s.pop()
d=A.K(a5)
A.d(d)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$np,v)},
N3(d){switch(d.toUpperCase()){case"PERFIL APROVADO":return B.H
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cu
case"AGUARDANDO CADASTRO":return B.lV
case"AGUARDANDO CONSULTA":return D.BL
default:return B.bC}},
aMF(d){var w,v=this.c
v.toString
w=A.du(new C.beZ(this,d),null,x.z)
A.ap(v,!1).ei(w).bG(new C.bf_(this),x.H)},
FT(d){return this.aN1(d)},
aN1(d){var w=0,v=A.n(x.H),u,t=this,s,r,q,p,o,n
var $async$FT=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:o=J.Q(d)
n=t.as.h(0,J.U(o.h(d,"cliente_id")))
if(n==null)n=""
s=o.h(d,"motorista")
s=A.d(s==null?"":s)
r=o.h(d,"buony")
r=A.d(r==null?"":r)
q=o.h(d,"consulta")
q=A.d(q==null?"":q)
o=o.h(d,"destino")
p=A.iG(4,"https://wa.me/?text="+("*EMPRESA:* "+n+"\n*MOTORISTA:* "+s+"\n*STATUS GR:* "+r+"\n*DESCONTO:* "+q+"\n*DESTINO:* "+A.d(o==null?"":o)+"\n  "),B.aY,!1)
w=6
return A.c(Z.kH(A.aK(p,0,null)),$async$FT)
case 6:w=f?3:5
break
case 3:w=7
return A.c(Ad.jy(A.aK(p,0,null),Ae.e5),$async$FT)
case 7:w=4
break
case 5:if(t.c==null){w=1
break}t.Ye("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$FT,v)},
Ye(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
ac5(d){return this.Ye(d,!1)},
Fy(d,e){return this.aKM(d,e)},
aKM(d,e){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Fy=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=r.c
n.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.beX(),n,null,!0,x.y),$async$Fy)
case 3:if(g!==!0){w=1
break}n=J.e(e,"motorista")
q=J.U(n==null?"":n)
t=5
w=8
return A.c(C.a3n(r.a.c,d),$async$Fy)
case 8:if(r.c==null){w=1
break}$.aD.ry$.push(new C.beY(r,q))
r.ac5("Consulta exclu\xedda com sucesso")
r.np()
t=2
w=7
break
case 5:t=4
m=s.pop()
p=A.K(m)
A.d(p)
if(r.c==null){w=1
break}r.Ye("Erro ao excluir consulta",!0)
w=7
break
case 4:w=2
break
case 7:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Fy,v)},
GJ(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$GJ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
A.w(m)
m=u.c
m.toString
t=x.N
w=2
return A.c(Q.bK8(new C.bfa(u),m,R.Cf,t),$async$GJ)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],x.s)
m=u.Q,m=A.dk(m,m.r,A.x(m).c),q=x.z,p=m.$ti.c
case 5:if(!m.v()){w=6
break}o=m.d
if(o==null)o=p.a(o)
n=J.oi(u.ay,new C.bfb(o),new C.bfc())
w=7
return A.c(C.Mo(u.a.c,o,A.A(["status",s],t,q)),$async$GJ)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:$.aD.ry$.push(new C.bfd(u,s,r))
u.t(new C.bfe(u))
u.np()
case 4:return A.l(null,v)}})
return A.m($async$GJ,v)},
GI(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$GI=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:l=x.s
k=A.a(["PERFIL APROVADO","PERFIL DIVERGENTE","PERFIL COM INSUFICIENCIA DE DADOS","EM PESQUISA","AGUARDANDO CADASTRO","AGUARDANDO CONSULTA"],l)
j=u.c
j.toString
A.w(j)
j=u.c
j.toString
t=x.N
w=2
return A.c(Q.bK8(new C.bf4(u,k),j,R.Cf,t),$async$GI)
case 2:s=e
w=s!=null?3:4
break
case 3:r=A.a([],l)
j=u.Q,j=A.dk(j,j.r,A.x(j).c),q=x.z,p=j.$ti.c
case 5:if(!j.v()){w=6
break}o=j.d
if(o==null)o=p.a(o)
n=J.oi(u.ay,new C.bf5(o),new C.bf6())
m=A.A(["buony",s],t,q)
if(D.Vy.aF(0,s))m.n(0,"status",D.Vy.h(0,s))
w=7
return A.c(C.Mo(u.a.c,o,m),$async$GI)
case 7:o=J.e(n,"motorista")
r.push(o==null?"N/A":o)
w=5
break
case 6:j=B.c.by(r,", ")
t=u.a
q=t.e
p=t.f
t=A.bu(t.d,null)
if(t==null)t=0
o=u.x
l=A.a([o==null?"":o],l)
A.dz(u.a.c,"consultas",'Status do seguro "'+s+'" aplicado \xe0s consultas dos motoristas: '+j+" por "+q+".","atualizacao",t,q,p,l,null,null)
u.t(new C.bf7(u))
u.np()
case 4:return A.l(null,v)}})
return A.m($async$GI,v)},
Fs(){var w=0,v=A.n(x.H),u=this,t,s,r,q,p,o,n,m
var $async$Fs=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:m=u.c
m.toString
w=4
return A.c(A.dw(null,null,!0,null,new C.beR(u),m,null,!0,x.y),$async$Fs)
case 4:w=e===!0?2:3
break
case 2:m=x.s
t=A.a([],m)
s=u.Q,s=A.dk(s,s.r,A.x(s).c),r=s.$ti.c
case 5:if(!s.v()){w=6
break}q=s.d
if(q==null)q=r.a(q)
p=J.oi(u.ay,new C.beS(q),new C.beT())
w=7
return A.c(C.a3n(u.a.c,q),$async$Fs)
case 7:q=J.e(p,"motorista")
t.push(q==null?"N/A":q)
w=5
break
case 6:s=B.c.by(t,", ")
r=u.a
q=r.e
o=r.f
r=A.bu(r.d,null)
if(r==null)r=0
n=u.x
m=A.a([n==null?"":n],m)
A.dz(u.a.c,"consultas","Consultas deletadas para os motoristas: "+s+" por "+q+".","atualizacao",r,q,o,m,null,null)
u.t(new C.beU(u))
u.np()
case 3:return A.l(null,v)}})
return A.m($async$Fs,v)},
aJl(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.u(8)
v=w.go
v=A.a([new A.aS(0,B.X,A.R(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.f9,5)],x.V)
u=this.e
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.C(B.bd,r,p,18)
return A.il(p,A.h7(p,B.aW,!1,p,!0,B.x,p,A.hm(),u,p,p,p,p,p,2,A.bC(p,B.aa,p,B.hv,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar motorista, destino...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bn(p,p,p,A.C(Ag.d6,r,p,18),p,p,new C.beH(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bJ,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bq,p,p,p,p,p,p,p,p,p,p,p,t.z,!0,B.P,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.N,p,p,B.bp,p)},
Xr(d,e,f){var w=null
return new A.a4(B.l_,A.M(A.a([A.C(d,f.cy,w,14),B.Z,A.af(A.p(e,w,w,w,w,w,f.ok.z,w,w,w),1)],x.p),B.z,B.f,B.i,0,w),w)},
aGx(){var w,v,u=null,t=this.c
t.toString
w=A.w(t)
t=A.u(16)
v=x.p
return new A.a4(B.Gj,A.M(A.a([Ai.mg,A.B(u,A.M(A.a([A.zq(B.l,!1,u,u,u,!1,B.f8,u,new C.beK(this),u,u,u,u,u,!1,this.y),D.aN0,B.aO],v),B.k,B.f,B.U,0,u),B.j,u,u,new A.G(w.at,u,u,t,u,u,B.m),u,u,u,B.hw,u,u,u)],v),B.k,B.f,B.i,0,u),u)},
I(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.w(d),k=l.ax.a===B.v
if(!n.r)return A.cm(m,l.fx,B.bg,m,m,m)
w=n.b7o()
v=k?B.aF:B.h
u=n.z?B.cM:B.bd
t=x.p
u=A.a([A.bn(m,m,m,A.C(u,k?B.h:B.l,m,22),m,m,new C.bfp(n),m,m,m,m)],t)
s=A.a([],t)
if(n.z)s.push(n.aJl())
else s.push(n.aGx())
r=n.f
r===$&&A.b()
q=n.ax
p=A.a7(q)
o=p.i("a5<1,hP>")
o=A.I(new A.a5(q,new C.bfq(w),o),o.i("as.E"))
s.push(P.afO(r,m,B.l,!0,B.l,D.aIu,m,o,l.cy,V.ol))
v=A.cD(u,v,new A7.Hd(A.a_(s,B.k,B.f,B.U,0,B.n),F.a0S,m),m,0,m,m,m,D.aMY,56)
u=n.f
p=p.i("a5<1,o>")
s=A.I(new A.a5(q,new C.bfr(n,l,k),p),p.i("as.E"))
u=A8.afQ(s,u)
s=n.a.f==="TST"
if(s)r=m
else r=new A9.Fz(T.e4,m,new C.bfs(n,d),!1,T.aUs,m,m)
if(n.Q.a!==0&&!s){s=k?B.an:B.h
q=l.go
q=A.a([new A.aS(0,B.X,A.R(B.e.R(25.5),q.k()>>>16&255,q.k()>>>8&255,q.k()&255),D.azp,5)],x.V)
q=A.B(m,A.M(A.a([n.Xm(B.l,K.hB,"Status",n.gaWy()),n.Xm(B.lV,F.jR,"Seguro",n.gaWx()),n.Xm(B.t,S.ej,"Excluir",n.gaJi())],t),B.k,B.iX,B.i,0,m),B.j,m,m,new A.G(s,m,m,m,q,m,B.m),m,m,m,B.ft,m,m,m)
t=q}else t=m
return A.cm(v,l.fx,u,t,m,r)},
M9(d,e,f,g){var w,v,u,t,s,r=null,q=this.c
q.toString
w=A.w(q).ax.a===B.v
if(e)v=w?B.aG:B.aK
else v=w?B.h:B.I
if(e)q=w?A.R(B.e.R(127.5),B.D.k()>>>16&255,B.D.k()>>>8&255,B.D.k()&255):B.dx
else q=w?B.D:B.h
u=A.u(6)
t=A.aX(w?B.L:B.Q,B.r,1)
s=e?r:g
return A.af(A.B(r,A.cJ(!1,B.N,!0,r,A.cS(!1,A.u(6),!0,new A.a4(D.abv,A.a_(A.a([A.C(d,v,r,16),B.cW,A.p(f,r,1,B.au,r,r,A.S(r,r,v,r,r,r,r,r,r,r,r,9,r,r,r,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],x.p),B.k,B.f,B.U,0,B.n),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,s,r,r,r,r,r,r,r),B.j,B.J,0,r,r,r,r,r,B.aN),B.j,r,r,new A.G(q,r,t,u,r,r,B.m),r,r,A5.pD,r,r,r,r),1)},
Xm(d,e,f,g){var w=null,v=A.u(8),u=A.R(B.e.R(25.5),d.k()>>>16&255,d.k()>>>8&255,d.k()&255),t=A.u(8)
return A.cJ(!1,B.N,!0,w,A.cS(!1,v,!0,A.B(w,A.M(A.a([A.C(e,d,w,16),B.aO,A.p(f,w,w,w,w,w,A.S(w,w,d,w,w,w,w,w,w,w,w,12,w,w,B.ab,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.i,0,w),B.j,w,w,new A.G(u,w,w,t,w,w,B.m),w,w,w,B.l0,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.J,0,w,w,w,w,w,B.aN)}}
C.a_c.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.a_d.prototype={
l(){var w=this.fq$
if(w!=null)w.aR(0)
w=this.fp$
if(w!=null)w.aR(0)
this.aBe()}}
C.A_.prototype={
a2(){var w="PERFIL DIVERGENTE",v="PERFIL COM INSUFICIENCIA DE DADOS",u="AGUARDANDO CADASTRO",t="AGUARDANDO CONSULTA",s=$.ag(),r=x.t,q=x.s
return new C.VG(new A.b_(null,x.w),new A.ad(B.p,s),new A.ad(B.p,s),A.a([],r),A.a([],r),A.a(["PERFIL APROVADO",w,v,"EM PESQUISA",u,t],q),A.a(["COBRAR CONSULTA (R$15,00)","COBRAR INTEGRAL (R$40,00)","COBRAR CADASTRO (R$87,00)"],q),A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),A.A(["PERFIL APROVADO",A.a(["N\xc3O ENVIADO","ENVIADO"],q),w,A.a(["N\xc3O ENVIADO","ENVIADO"],q),v,A.a(["AGENDADO","EM ESPERA","EM PROCESSO","N\xc3O ENVIADO","ENVIADO"],q),"EM PESQUISA",A.a(["EM PROCESSO"],q),u,A.a(["AGENDADO","EM ESPERA"],q),t,A.a(["AGENDADO","EM ESPERA"],q)],x.N,x.a),null,null)}}
C.VG.prototype={
Np(d){switch(d){case"PERFIL APROVADO":return B.H
case"PERFIL DIVERGENTE":return B.t
case"PERFIL COM INSUFICIENCIA DE DADOS":return B.a6
case"EM PESQUISA":return B.cu
case"AGUARDANDO CADASTRO":return B.lV
case"AGUARDANDO CONSULTA":return D.BL
default:return B.bC}},
ak(){this.aH()
this.Dc()},
l(){var w=this.f,v=$.ag()
w.C$=v
w.E$=0
w=this.e
w.C$=v
w.E$=0
this.aBw()},
Dc(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Dc=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.a
w=6
return A.c(C.aCV(n.c,n.d),$async$Dc)
case 6:r=e
w=7
return A.c(L.axj(s.a.c),$async$Dc)
case 7:q=e
w=8
return A.c(I.Ee(s.a.c,!0),$async$Dc)
case 8:p=e
if(r!=null)s.t(new C.bku(s,r,q,p))
else{n=A.au("Erro ao carregar dados da consulta")
throw A.h(n)}u=1
w=5
break
case 3:u=2
l=t.pop()
o=A.K(l)
$.aD.ry$.push(new C.bkv(s,o))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Dc,v)},
YR(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aLX(d){return this.YR(d,!1)},
ob(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ob=A.j(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:if(!r.d.gZ().eD()){w=1
break}l=r.cx.h(0,r.y)
if(l==null||!B.c.p(l,r.Q)){r.YR(y.c,!0)
w=1
break}k=r.f
j=x.z
q=A.A(["cliente_id",r.x,"motorista",r.as,"buony",r.y,"consulta",r.z,"status",r.Q,"destino",k.a.a,"observacao",r.e.a.a],x.N,j)
i=x.s
p=A.a([],i)
if(!J.f(J.e(r.a.x,"status"),r.Q))J.dh(p,"Status do motorista "+r.as+" alterado para "+A.d(r.Q)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"buony"),r.y))J.dh(p,"Status do seguro do motorista "+r.as+" alterado para "+A.d(r.y)+" por "+r.a.f)
if(!J.f(J.e(r.a.x,"destino"),k.a.a))J.dh(p,"Destino do motorista "+r.as+" alterado para "+k.a.a+" por "+r.a.f)
t=4
k=r.a
w=7
return A.c(C.aDe(k.c,k.d,q),$async$ob)
case 7:if(r.c==null){w=1
break}for(k=p,h=k.length,g=x.X,f=0;f<k.length;k.length===h||(0,A.O)(k),++f){o=k[f]
e=r.a
d=e.f
a0=e.r
e=A.bu(e.e,null)
if(e==null)e=0
a1=A.a(["ADM","L2_GSR"],i)
a2=A.bu(r.a.e,null)
a2=A.a([a2==null?0:a2],g)
A.dz(r.a.c,"consultas",o,"atualizacao",e,d,a0,null,a1,a2)}r.aLX("Consulta atualizada com sucesso!")
w=8
return A.c(A.ew(B.dB,null,j),$async$ob)
case 8:k=r.c
if(k==null){w=1
break}A.ap(k,!1).aC(null)
t=2
w=6
break
case 4:t=3
a4=s.pop()
n=A.K(a4)
m=B.d.jM(J.U(n),"Exception: ","")
if(r.c==null){w=1
break}r.YR("Erro: "+A.d(m),!0)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ob,v)},
aaO(d,e,f){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.v
o=v?B.an:B.bK
u=A.u(12)
t=A.aX(v?B.L:B.Q,B.r,1)
s=x.p
r=A.a([],s)
q=w.cy
B.c.U(r,A.a([A.C(d,q,p,20),B.M],s))
q=A.p(e,p,p,p,p,p,A.S(p,p,q,p,p,p,p,p,p,p,p,12,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
r.push(A.af(A.a_(A.a([q,B.cW,A.p(f,p,p,p,p,p,A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,16,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s),B.z,B.f,B.i,0,B.n),1))
return A.B(p,A.M(r,B.k,B.f,B.i,0,p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.a0,B.bc,p,p,p)},
YQ(d,e,f,g,h,i){var w,v,u,t,s=null,r=this.c
r.toString
w=A.w(r).ax.a===B.v
r=w?B.D:B.a5
v=A.u(12)
u=A.aX(w?B.L:B.Q,B.r,1)
t=A.C(d,s,s,20)
t=A.bC(s,B.aa,s,B.bp,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,f,!0,!0,!1,s,t,s,s,s,s,s,s,s,s,s,s,s,s)
return A.B(s,A.dW(t,w?B.D:B.h,s,s,h,!0,e,s,g,s,s,s,i),B.j,s,s,new A.G(r,s,u,v,s,s,B.m),s,s,B.a0,s,s,s,s)},
ad9(d,e,f,g,h){var w,v,u,t,s,r,q=null,p=this.c
p.toString
w=A.w(p).ax.a===B.v
p=w?B.D:B.a5
v=A.u(12)
u=A.aX(w?B.L:B.Q,B.r,1)
t=A.a([e],x.E)
s=A.S(q,q,w?B.h:q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q)
r=A.C(f,q,q,20)
return A.B(q,A.cM(!0,!1,d,A.bC(q,B.aa,q,B.bc,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,g,!0,!0,!1,q,r,q,q,q,q,q,q,q,q,q,q,q,q),!0,q,!1,q,q,t,q,q,q,h,q,!1,q,q,q,q,q,!1,q,s,B.P,B.a8,q,q),B.j,q,q,new A.G(p,q,u,v,q,q,B.m),q,q,B.a0,q,q,q,q)},
aLW(d,e,f,g){return this.ad9(d,e,f,g,1)},
I(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="Observa\xe7\xf5es",d="Respons\xe1vel",a0=A.w(a3),a1=a0.ax.a===B.v,a2=a1?B.aF:B.h
a2=A.cD(f,a2,f,f,0,f,f,A.bn(f,f,f,A.C(B.dD,a1?B.h:B.l,f,f),f,f,new C.bki(a3),f,f,f,f),D.aOk,f)
if(g.ax)w=B.bg
else{w=A.p("Informa\xe7\xf5es da Empresa",f,f,f,f,f,B.aA,f,f,f)
v=g.x
u=x.c
u=A.I(J.de(g.r,new C.bkj(),u),u)
u.push(D.aa9)
v=g.YQ(B.c0,u,"Selecione a empresa",new C.bkk(g),v,x.S)
u=A.p("Informa\xe7\xf5es do Motorista",f,f,f,f,f,B.aA,f,f,f)
t=g.aaO(D.HH,"Motorista",g.as)
s=g.aLW(g.f,new G.ct(),N.cU,"Destino")
r=A.p("Status da Consulta",f,f,f,f,f,B.aA,f,f,f)
q=g.y
p=q!=null
o=A.C(F.jR,p?g.Np(q):a0.cy,f,f)
n=A.u(12)
m=p?g.Np(q):B.bC
l=A.u(12)
p=p?g.Np(q):B.l
o=A.bC(f,new A.eb(4,n,new A.aR(m,1,B.r,-1)),f,B.bp,f,f,f,f,!0,f,f,f,f,f,f,f,f,f,f,f,f,new A.eb(4,l,new A.aR(p,2,B.r,-1)),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Status do Seguro",!0,!0,!1,f,o,f,f,f,f,f,f,f,f,f,f,f,f)
p=g.ay
l=A.a7(p).i("a5<1,c3<i>>")
p=A.I(new A.a5(p,new C.bkl(g,a0),l),l.i("as.E"))
n=a1?B.D:B.h
m=x.N
p=A.B(f,A.dW(o,n,f,B.qa,q,!0,p,f,new C.bkm(g),f,f,f,m),B.j,f,f,f,f,f,B.a0,f,f,f,f)
q=g.z
n=g.ch
o=A.a7(n).i("a5<1,c3<i>>")
o=A.I(new A.a5(n,new C.bkn(),o),o.i("as.E"))
q=g.YQ(U.q5,o,"Tipo de consulta",new C.bko(g),q,m)
o=g.Q
n=g.CW
l=A.a7(n).i("a5<1,c3<i>>")
n=A.I(new A.a5(n,new C.bkp(),l),l.i("as.E"))
o=g.YQ(K.hB,n,"Status",new C.bkq(g),o,m)
n=A.p(e,f,f,f,f,f,B.aA,f,f,f)
m=g.ad9(g.e,new G.ct(),O.ln,e,3)
l=A.p(d,f,f,f,f,f,B.aA,f,f,f)
k=g.aaO(B.b0,d,g.at)
j=a0.cy
i=A.R(B.e.R(76.5),j.k()>>>16&255,j.k()>>>8&255,j.k()&255)
h=x.p
h=A.cX(A.ej(f,A.a_(A.a([new A.a4(E.bx,w,f),v,B.a3,new A.a4(E.bx,u,f),t,s,B.a3,new A.a4(E.bx,r,f),p,q,o,B.a3,new A.a4(E.bx,n,f),m,B.a3,new A.a4(E.bx,l,f),k,B.bD,A.M(A.a([A.af(A.B(f,A.GS(B.bv,new C.bkr(a3),A.tE(f,f,f,f,f,f,f,f,f,j,f,f,f,f,new A.am(A.u(12),B.o),new A.aR(i,1,B.r,-1),f,f,f,f)),B.j,f,f,f,f,50,Af.cZ,f,f,f,f),1),A.af(A.B(f,A.dR(A6.D9,g.gW_(),A.cc(f,f,B.l,f,f,f,0,f,f,B.h,f,f,f,f,new A.am(A.u(12),B.o),f,f,f,f,f)),B.j,f,f,f,f,50,A1.jy,f,f,f,f),1)],h),B.k,B.f,B.i,0,f)],h),B.z,B.f,B.i,0,B.n),g.d),f,B.K,B.E,f,f,B.ag)
w=h}return A.cm(a2,a0.fx,w,f,f,f)}}
C.a_u.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
var z=a.updateTypes(["ah<~>()","~()","A_(P)","hP(i)","z4(P)"])
C.aCW.prototype={
$0(){return C.aCt(this.a)},
$S:17}
C.aCX.prototype={
$0(){return Al.rk("/consultas/s",this.a)},
$S:17}
C.b9y.prototype={
$0(){var w=this.a
w.f=J.eB(this.b,x.P)
w.as=!1},
$S:0}
C.b9z.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bu(t.d,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dz(u.a.c,"consultas","Erro ao carregar clientes: "+v,"logs",t,s,r,null,w,null)},
$S:5}
C.b9A.prototype={
$0(){this.a.as=!1},
$S:0}
C.b9B.prototype={
$1(d){var w=J.Q(d)
return J.f(w.h(d,"cliente_id"),this.a.r)&&B.d.aL(A.c0(w.h(d,"motorista")))===this.b&&B.d.aL(A.c0(w.h(d,"destino")))===this.c},
$S:2}
C.b9C.prototype={
$1(d){return J.f(J.e(d,"id"),this.a.r)},
$S:2}
C.b9D.prototype={
$0(){return A.A(["nome","Desconhecido"],x.N,x.z)},
$S:18}
C.b9g.prototype={
$1(d){var w
if(this.a)w=d==null||d.length===0
else w=!1
if(w)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.b9l.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.b9m.prototype={
$1(d){var w=null,v=J.Q(d),u=v.h(d,"id")
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:59}
C.b9n.prototype={
$1(d){var w=this.a
w.t(new C.b9k(w,d))},
$S:51}
C.b9k.prototype={
$0(){this.a.r=this.b},
$S:0}
C.b9q.prototype={
$1(d){return d==null?"Selecione uma empresa":null},
$S:115}
C.b9r.prototype={
$1(d){var w=null,v=A.B(w,w,B.j,w,w,new A.G(this.a.NP(d),w,w,w,w,w,B.bf),w,12,w,w,w,w,12),u=this.b.ok.y
return A.d0(A.M(A.a([v,B.M,A.af(A.p(d,w,w,w,w,w,A.S(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:34}
C.b9s.prototype={
$1(d){var w=this.a
w.t(new C.b9j(w,d))},
$S:11}
C.b9j.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.b9t.prototype={
$1(d){return d==null?"Selecione uma op\xe7\xe3o":null},
$S:3}
C.b9u.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.b9v.prototype={
$1(d){var w=this.a
return w.t(new C.b9i(w,d))},
$S:11}
C.b9i.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.b9w.prototype={
$1(d){return d==null?"Selecione uma consulta":null},
$S:3}
C.b9x.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.b9o.prototype={
$1(d){var w=this.a
return w.t(new C.b9h(w,d))},
$S:11}
C.b9h.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.b9p.prototype={
$1(d){return d==null?"Selecione o status":null},
$S:3}
C.bf0.prototype={
$1(d){return J.f(J.e(d,"status"),this.a)},
$S:25}
C.bf1.prototype={
$1(d){var w,v,u=J.Q(d),t=u.h(d,"motorista"),s=J.yF(t==null?"":t)
t=u.h(d,"destino")
w=J.yF(t==null?"":t)
u=u.h(d,"cliente_id")
v=u==null?null:J.U(u)
if(v==null)v=""
u=this.a.as.h(0,v)
if(u==null)u=""
t=this.b
return J.dl(s,t)||J.dl(w,t)||B.d.p(u.toLowerCase(),t)},
$S:25}
C.bfu.prototype={
$1(d){var w=this.a
if(w.c==null)return
C.c7F("consultas")
w.np()},
$S:55}
C.bfv.prototype={
$0(){var w=this.a
w.t(new C.bft(w))},
$S:0}
C.bft.prototype={
$0(){var w=this.a
w.w=w.e.a.a},
$S:0}
C.beO.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this,n="Sem nome",m=o.a
m.x=o.b
s=x.N
w=A.D(s,s)
for(r=J.ba(o.c);r.v();){v=r.gN(r)
q=J.U(J.e(v,"id"))
p=J.e(v,"nome")
if(p==null)p=n
J.aW(w,q,p)}m.as=w
u=A.D(s,s)
for(w=J.ba(o.d);w.v();){t=w.gN(w)
s=J.U(J.e(t,"id"))
r=J.e(t,"name")
if(r==null)r=n
J.aW(u,s,r)}m.at=u
m.r=!0},
$S:0}
C.beM.prototype={
$1(d){var w,v=J.e(d,"user_id"),u=v==null?null:J.U(v)
if(u==null)return!1
w=this.b.h(0,u)
if(w==null||w.length===0)return!0
return w===this.a.x},
$S:2}
C.beN.prototype={
$0(){var w,v=this.a
v.at=this.b
w=this.c
J.nd(w,new C.beL())
v.ay=w},
$S:0}
C.beL.prototype={
$2(d,e){return J.iM(J.e(e,"id"),J.e(d,"id"))},
$S:20}
C.beZ.prototype={
$1(d){var w,v=this.a.a,u=v.c,t=v.d
v=v.e
w=this.b
return new C.A_(u,J.e(w,"id"),t,v,"",w,null)},
$S:z+2}
C.bf_.prototype={
$1(d){return this.a.np()},
$S:108}
C.beX.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.M(A.a([A.C(Y.d7,B.t,w,w),B.Z,X.dt],u),B.k,B.f,B.i,0,w),s=A.p("Deseja realmente excluir esta consulta?",w,w,w,w,w,w,w,w,w)
return A.dF(A.a([A.cF(B.bv,new C.beV(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dR(X.cI,new C.beW(d),A.cc(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.u(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:12}
C.beV.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.beW.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.beY.prototype={
$1(d){var w,v=this.a,u=v.a,t=u.e,s=u.f
u=A.bu(u.d,null)
if(u==null)u=0
w=v.x
w=A.a([w==null?"":w],x.s)
A.dz(v.a.c,"consultas","Consulta do motorista "+this.b+" foi exclu\xedda por "+t+"!","atualizacao",u,t,s,w,null,null)},
$S:5}
C.bfa.prototype={
$1(d){var w=null,v=A.a([A.B(w,w,B.j,w,w,new A.G(B.Q,w,w,A.u(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aNY,B.S],x.p),u=this.a.ax
B.c.U(v,new A.a5(u,new C.bf9(d),A.a7(u).i("a5<1,o>")))
return A.B(w,A.a_(v,B.k,B.f,B.U,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:332}
C.bf9.prototype={
$1(d){var w=null,v=A.R(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255),u=A.u(8)
return A.kY(!1,w,w,w,!0,w,w,w,!0,w,A.B(w,A.C(D.ada,B.l,w,16),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,32,w,w,w,w,32),w,w,w,w,new C.bf8(this.a,d),!1,w,w,w,w,w,w,A.p(d,w,w,w,w,w,w,w,w,w),w,w,w)},
$S:333}
C.bf8.prototype={
$0(){A.ap(this.a,!1).aC(this.b)
return null},
$S:0}
C.bfb.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:25}
C.bfc.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.bfd.prototype={
$1(d){var w,v=B.c.by(this.c,", "),u=this.a,t=u.a,s=t.e,r=t.f
t=A.bu(t.d,null)
if(t==null)t=0
w=u.x
w=A.a([w==null?"":w],x.s)
A.dz(u.a.c,"consultas",'Status "'+this.b+'" aplicado \xe0s consultas dos motoristas: '+v+" por "+s+".","atualizacao",t,s,r,w,null,null)},
$S:5}
C.bfe.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.bf4.prototype={
$1(d){var w=null,v=A.a([A.B(w,w,B.j,w,w,new A.G(B.Q,w,w,A.u(2),w,w,B.m),w,4,B.aI,w,w,w,40),D.aLz,B.S],x.p),u=this.b
B.c.U(v,new A.a5(u,new C.bf3(this.a,d),A.a7(u).i("a5<1,o>")))
return A.B(w,A.a_(v,B.k,B.f,B.U,0,B.n),B.j,w,w,w,w,w,w,B.E,w,w,w)},
$S:332}
C.bf3.prototype={
$1(d){var w,v=null,u=this.a,t=u.N3(d)
t=A.R(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)
w=A.u(8)
return A.kY(!1,v,v,v,!0,v,v,v,!0,v,A.B(v,A.C(D.adB,u.N3(d),v,16),B.j,v,v,new A.G(t,v,v,w,v,v,B.m),v,32,v,v,v,v,32),v,v,v,v,new C.bf2(this.b,d),!1,v,v,v,v,v,v,A.p(d,v,v,v,v,v,v,v,v,v),v,v,v)},
$S:333}
C.bf2.prototype={
$0(){A.ap(this.a,!1).aC(this.b)
return null},
$S:0}
C.bf5.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:25}
C.bf6.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.bf7.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.beR.prototype={
$1(d){var w=null,v=A.u(20),u=this.a,t=x.p,s=A.M(A.a([A.C(Y.d7,B.t,w,w),B.Z,A.p("Excluir "+u.Q.a+" consultas?",w,w,w,w,w,w,w,w,w)],t),B.k,B.f,B.i,0,w),r=A.cF(A.p("Cancelar",w,w,w,w,w,w,w,w,w),new C.beP(u),w),q=A.cc(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,w,w,w,w,w,w)
return A.dF(A.a([r,A.dR(A.p("Excluir",w,w,w,w,w,w,w,w,w),new C.beQ(u),q)],t),w,D.aO_,new A.am(v,B.o),s)},
$S:12}
C.beP.prototype={
$0(){var w=this.a.c
w.toString
A.ap(w,!1).aC(!1)
return null},
$S:0}
C.beQ.prototype={
$0(){var w=this.a.c
w.toString
A.ap(w,!1).aC(!0)
return null},
$S:0}
C.beS.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:25}
C.beT.prototype={
$0(){return A.D(x.N,x.z)},
$S:18}
C.beU.prototype={
$0(){return this.a.Q.a7(0)},
$S:0}
C.beH.prototype={
$0(){this.a.e.be(0,B.V)},
$S:0}
C.beK.prototype={
$1(d){var w,v=this.a,u=v.f
u===$&&A.b()
w=v.ax[u.d]
v.t(new C.beJ(v,d,v.Z8(v.ay,w)))},
$S:39}
C.beJ.prototype={
$0(){var w,v=this.a
v.y=this.b===!0
w=v.Q
w.a7(0)
if(v.y){v=this.c
w.U(0,new A.a5(v,new C.beI(),A.a7(v).i("a5<1,z>")))}},
$S:0}
C.beI.prototype={
$1(d){return A.br(J.e(d,"id"))},
$S:96}
C.bfp.prototype={
$0(){var w=this.a
w.t(new C.bfo(w))},
$S:0}
C.bfo.prototype={
$0(){var w=this.a,v=w.z
w.z=!v
if(v)w.e.be(0,B.V)},
$S:0}
C.bfq.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.u(8)
B.c.U(v,A.a([B.aO,A.B(t,A.p(B.b.j(s),t,t,t,t,t,A3.oo,t,t,t),B.j,t,t,new A.G(B.t,t,t,u,t,t,B.m),t,t,t,F.Gl,t,t,t)],w))}return P.afN(A.M(v,B.k,B.f,B.U,0,t))},
$S:z+3}
C.bfr.prototype={
$1(d){var w,v=this,u=null,t=v.a,s=t.Z8(t.ay,d),r=s.length
if(r===0){t=v.b
r=t.cy
w=A.C(Aa.pY,A.R(B.e.R(76.5),r.k()>>>16&255,r.k()>>>8&255,r.k()&255),u,60)
t=t.ok.y
return A.bw(A.a_(A.a([w,B.S,A.p("N\xe3o possui consultas",u,u,u,u,u,t==null?u:t.aN(r),u,u,u)],x.p),B.k,B.az,B.i,0,B.n),u,u)}return Ac.jU(new C.bfn(t,s,v.b,v.c),r,B.a2,!1)},
$S:179}
C.bfn.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="buony",h=null,g="Desconhecido",f="observacao",e=j.b[a3],d=j.a,a0=J.Q(e),a1=d.N3(a0.h(e,i))
a1=A.R(255,a1.k()>>>16&255,a1.k()>>>8&255,a1.k()&255)
w=A.u(12)
v=A.u(12)
u=d.N3(a0.h(e,i))
u=A.aX(A.R(B.e.R(127.5),u.k()>>>16&255,u.k()>>>8&255,u.k()&255),B.r,1.5)
t=A.zq(B.l,!1,h,h,h,!1,B.f8,h,new C.bfg(d,e),h,h,h,h,h,!1,d.Q.p(0,a0.h(e,"id")))
s=d.as.h(0,J.U(a0.h(e,"cliente_id")))
if(s==null)s=g
r=j.c
q=r.ok
p=q.x
if(p==null)p=h
else p=p.vH(j.d?B.h:h,B.R)
p=A.p(s,h,h,h,h,h,p,h,h,h)
s=a0.h(e,"motorista")
s=d.Xr(B.b0,s==null?"":s,r)
o=a0.h(e,i)
o=d.Xr(F.jR,o==null?"":o,r)
n=a0.h(e,"destino")
m=x.p
n=A.a([p,B.cW,s,o,d.Xr(N.cU,n==null?"":n,r)],m)
s=a0.h(e,f)
if(J.eC(s==null?"":s)){s=r.cy
p=A.R(B.e.R(25.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)
o=A.u(6)
s=A.C(O.ln,s,h,12)
l=a0.h(e,f)
k=q.Q
n.push(new A.a4(W.Ge,A.B(h,A.M(A.a([s,B.aO,A.af(A.p(l,h,h,h,h,h,k==null?h:k.ao4(11,B.cr),h,h,h),1)],m),B.k,B.f,B.i,0,h),B.j,h,h,new A.G(p,h,h,o,h,h,B.m),h,h,h,B.ib,h,h,h),h))}n.push(B.bs)
s=r.cy
r=A.R(B.e.R(25.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255)
p=A.u(8)
o=A.C(B.hA,s,h,10)
l=d.at
a0=a0.h(e,"user_id")
a0=l.h(0,a0==null?h:J.U(a0))
if(a0==null)a0=g
q=q.Q
n.push(A.B(h,A.M(A.a([o,B.aO,A.p(a0,h,h,h,h,h,q==null?h:q.I2(s,10),h,h,h)],m),B.k,B.f,B.U,0,h),B.j,h,h,new A.G(r,h,h,p,h,h,B.m),h,h,h,Ah.jx,h,h,h))
a0=A.B(h,A.M(A.a([t,B.aO,A.af(A.a_(n,B.z,B.f,B.i,0,B.n),1)],m),B.z,B.f,B.i,0,h),B.j,h,h,h,h,h,h,B.a2,h,h,h)
t=A.R(13,B.I.k()>>>16&255,B.I.k()>>>8&255,B.I.k()&255)
s=d.a.f==="TST"
s=d.M9(Aj.f_,s,"Editar",!s?new C.bfh(d,e):h)
r=d.M9(A_.jL,!1,"Copiar",new C.bfi(d,e))
q=d.M9(A0.jQ,!1,"WhatsApp",new C.bfj(d,e))
p=d.a.f==="TST"
return A.B(h,A.cJ(!1,B.N,!0,w,A.B(h,A.a_(A.a([a0,A.B(h,A.M(A.a([s,r,q,d.M9(S.ej,p,"Excluir",!p?new C.bfk(d,e):h)],m),B.k,B.iX,B.i,0,h),B.j,h,h,new A.G(t,h,h,W.Ee,h,h,B.m),h,h,h,B.n5,h,h,h)],m),B.k,B.f,B.i,0,B.n),B.j,h,h,new A.G(h,h,u,v,h,h,B.m),h,h,h,h,h,h,h),B.j,a1,1,h,h,h,h,h,B.aN),B.j,h,h,h,h,h,B.d5,h,h,h,h)},
$S:185}
C.bfg.prototype={
$1(d){var w=this.a
w.t(new C.bff(w,d,this.b))},
$S:39}
C.bff.prototype={
$0(){var w=this.c,v=J.Q(w),u=this.a.Q
if(this.b===!0)u.H(0,v.h(w,"id"))
else u.K(0,v.h(w,"id"))},
$S:0}
C.bfh.prototype={
$0(){return this.a.aMF(this.b)},
$S:0}
C.bfi.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.Q(s),q=t.as.h(0,J.U(r.h(s,"cliente_id")))
if(q==null)q=""
w=r.h(s,"motorista")
w=A.d(w==null?"":w)
v=r.h(s,"buony")
v=A.d(v==null?"":v)
u=r.h(s,"consulta")
u=A.d(u==null?"":u)
s=r.h(s,"destino")
A.kf(new A.jh("*EMPRESA:* "+q+"\n*MOTORISTA:* "+w+"\n*STATUS GR:* "+v+"\n*DESCONTO:* "+u+"\n*DESTINO:* "+A.d(s==null?"":s)+"\n    "))
t.ac5("Consulta copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.bfj.prototype={
$0(){return this.a.FT(this.b)},
$S:0}
C.bfk.prototype={
$0(){var w=this.b
return this.a.Fy(J.e(w,"id"),w)},
$S:0}
C.bfs.prototype={
$0(){var w=this.a,v=A.du(new C.bfl(w),null,x.z)
A.ap(this.b,!1).ei(v).bG(new C.bfm(w),x.H)},
$S:0}
C.bfl.prototype={
$1(d){var w=this.a,v=w.a,u=v.c,t=v.d,s=v.e
w=w.x
w.toString
return new C.z4(u,t,s,v.f,w,null)},
$S:z+4}
C.bfm.prototype={
$1(d){return this.a.np()},
$S:108}
C.bku.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b,r=J.Q(s)
t.x=r.h(s,"cliente_id")
t.y=r.h(s,"buony")
t.z=r.h(s,"consulta")
t.Q=r.h(s,"status")
v=r.h(s,"destino")
if(v==null)v=""
t.f.sah(0,v)
v=r.h(s,"observacao")
if(v==null)v=""
t.e.sah(0,v)
v=r.h(s,"motorista")
t.as=v==null?"":v
w=r.h(s,"user_id")
s=x.P
t.r=J.eB(u.c,s)
s=t.w=J.eB(u.d,s)
t.at=J.U(J.e(s.iw(s,new C.bks(w),new C.bkt()),"name"))
t.ax=!1},
$S:0}
C.bks.prototype={
$1(d){return J.f(J.e(d,"id"),this.a)},
$S:2}
C.bkt.prototype={
$0(){return A.A(["name","Desconhecido"],x.N,x.z)},
$S:18}
C.bkv.prototype={
$1(d){var w,v=A.d(this.b),u=this.a,t=u.a,s=t.f,r=t.r
t=A.bu(t.e,null)
if(t==null)t=0
w=A.a(["ADM"],x.s)
A.dz(u.a.c,"dashboard","Erro ao carregar dados: "+v,"logs",t,s,r,null,w,null)},
$S:5}
C.bki.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bkj.prototype={
$1(d){var w=null,v=J.Q(d),u=v.h(d,"id")
return A.d0(A.p(v.h(d,"nome"),w,w,w,w,w,w,w,w,w),!0,u,x.S)},
$S:59}
C.bkk.prototype={
$1(d){var w=this.a
w.t(new C.bkh(w,d))},
$S:51}
C.bkh.prototype={
$0(){this.a.x=this.b},
$S:0}
C.bkl.prototype={
$1(d){var w=null,v=A.B(w,w,B.j,w,w,new A.G(this.a.Np(d),w,w,w,w,w,B.bf),w,12,w,w,w,w,12),u=this.b.ok.y
return A.d0(A.M(A.a([v,B.M,A.af(A.p(d,w,w,w,w,w,A.S(w,w,u==null?w:u.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),!0,d,x.N)},
$S:34}
C.bkm.prototype={
$1(d){var w=this.a
w.t(new C.bkg(w,d))},
$S:11}
C.bkg.prototype={
$0(){this.a.y=this.b},
$S:0}
C.bkn.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.bko.prototype={
$1(d){var w=this.a
w.t(new C.bkf(w,d))},
$S:11}
C.bkf.prototype={
$0(){this.a.z=this.b},
$S:0}
C.bkp.prototype={
$1(d){var w=null
return A.d0(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:34}
C.bkq.prototype={
$1(d){var w=this.a
w.t(new C.bke(w,d))},
$S:11}
C.bke.prototype={
$0(){this.a.Q=this.b},
$S:0}
C.bkr.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.az2.prototype={
$2(d,e){var w=e.a
return w===this.a?new A.n3(w,e.b,this.b,e.d):e},
$S:869};(function aliases(){var w=C.ZW.prototype
w.aAY=w.l
w=C.a_c.prototype
w.aBe=w.l
w=C.a_d.prototype
w.aBf=w.l
w=C.a_u.prototype
w.aBw=w.l})();(function installTearOffs(){var w=a._instance_0u
w(C.Ur.prototype,"gW_","ob",0)
var v
w(v=C.UV.prototype,"gaI0","np",0)
w(v,"gaWy","GJ",1)
w(v,"gaWx","GI",1)
w(v,"gaJi","Fs",1)
w(C.VG.prototype,"gW_","ob",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d_,[C.aCW,C.aCX,C.b9y,C.b9A,C.b9D,C.b9l,C.b9k,C.b9j,C.b9i,C.b9h,C.bfv,C.bft,C.beO,C.beN,C.beV,C.beW,C.bf8,C.bfc,C.bfe,C.bf2,C.bf6,C.bf7,C.beP,C.beQ,C.beT,C.beU,C.beH,C.beJ,C.bfp,C.bfo,C.bff,C.bfh,C.bfi,C.bfj,C.bfk,C.bfs,C.bku,C.bkt,C.bki,C.bkh,C.bkg,C.bkf,C.bke,C.bkr])
v(A.W,[C.z4,C.vw,C.A_])
v(A.a9,[C.ZW,C.a_c,C.a_u])
u(C.Ur,C.ZW)
v(A.d9,[C.b9z,C.b9B,C.b9C,C.b9g,C.b9m,C.b9n,C.b9q,C.b9r,C.b9s,C.b9t,C.b9u,C.b9v,C.b9w,C.b9x,C.b9o,C.b9p,C.bf0,C.bf1,C.bfu,C.beM,C.beZ,C.bf_,C.beX,C.beY,C.bfa,C.bf9,C.bfb,C.bfd,C.bf4,C.bf3,C.bf5,C.beR,C.beS,C.beK,C.beI,C.bfq,C.bfr,C.bfg,C.bfl,C.bfm,C.bks,C.bkv,C.bkj,C.bkk,C.bkl,C.bkm,C.bkn,C.bko,C.bkp,C.bkq])
u(C.a_d,C.a_c)
u(C.UV,C.a_d)
v(A.f3,[C.beL,C.bfn,C.az2])
u(C.VG,C.a_u)
w(C.ZW,A.co)
w(C.a_c,A.co)
w(C.a_d,A4.iX)
w(C.a_u,A.co)})()
A.dC(b.typeUniverse,JSON.parse('{"z4":{"W":[],"o":[]},"Ur":{"a9":["z4"]},"vw":{"W":[],"o":[]},"UV":{"a9":["vw"]},"A_":{"W":[],"o":[]},"VG":{"a9":["A_"]}}'))
var y={c:"Status incompat\xedvel com o Status do Seguro selecionado",h:"https://api-omnilog.omnyatech.com.br/api/consultas/"}
var x=(function rtii(){var w=A.Y
return{c:w("c3<z>"),V:w("v<aS>"),t:w("v<X<i,@>>"),s:w("v<i>"),E:w("v<d7>"),p:w("v<o>"),X:w("v<z>"),w:w("b_<fp>"),D:w("J<X<i,@>>"),a:w("J<i>"),P:w("X<i,@>"),N:w("i"),q:w("f0"),y:w("L"),z:w("@"),S:w("z"),h:w("X<i,@>?"),H:w("~")}})();(function constants(){D.aMR=new A.aa("CADASTRO",null,null,null,null,null,null,null,null,null,null)
D.aa9=new A.c3(-1,!0,D.aMR,B.cz,null,x.c)
D.abv=new A.aB(4,6,4,6)
D.ada=new A.ac(57998,"MaterialIcons",!1)
D.adB=new A.ac(58774,"MaterialIcons",!1)
D.HH=new A.ac(62075,"MaterialIcons",!1)
D.az2={"EM PESQUISA":0,"PERFIL APROVADO":1,"PERFIL DIVERGENTE":2}
D.Vy=new A.al(D.az2,["EM PROCESSO","N\xc3O ENVIADO","N\xc3O ENVIADO"],A.Y("al<i,i>"))
D.a8c=new A.N(1,0.9098039215686274,0.9176470588235294,0.9647058823529412,B.q)
D.a8e=new A.N(1,0.7725490196078432,0.792156862745098,0.9137254901960784,B.q)
D.a8E=new A.N(1,0.6235294117647059,0.6588235294117647,0.8549019607843137,B.q)
D.a8A=new A.N(1,0.4745098039215686,0.5254901960784314,0.796078431372549,B.q)
D.a8m=new A.N(1,0.3607843137254902,0.4196078431372549,0.7529411764705882,B.q)
D.a7b=new A.N(1,0.2235294117647059,0.28627450980392155,0.6705882352941176,B.q)
D.a8M=new A.N(1,0.18823529411764706,0.24705882352941178,0.6235294117647059,B.q)
D.a81=new A.N(1,0.1568627450980392,0.20784313725490197,0.5764705882352941,B.q)
D.a7J=new A.N(1,0.10196078431372549,0.13725490196078433,0.49411764705882355,B.q)
D.ay1=new A.dx([50,D.a8c,100,D.a8e,200,D.a8E,300,D.a8A,400,D.a8m,500,Ab.Fy,600,D.a7b,700,D.a8M,800,D.a81,900,D.a7J],A.Y("dx<z,N>"))
D.BL=new A.nz(D.ay1,1,0.24705882352941178,0.3176470588235294,0.7098039215686275,B.q)
D.azp=new A.y(0,-2)
D.aIu=new A.V(!0,null,null,null,null,null,13,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLz=new A.aa("Selecionar Status do Seguro",null,M.ml,null,null,null,null,null,null,null,null)
D.aMA=new A.aa("Nova Consulta",null,B.b7,null,null,null,null,null,null,null,null)
D.aMS=new A.aa("CADASTRAR CONSULTA",null,B.ds,null,null,null,null,null,null,null,null)
D.aMY=new A.aa("Consultas",null,M.ml,null,null,null,null,null,null,null,null)
D.aN0=new A.aa("Todos",null,V.ol,null,null,null,null,null,null,null,null)
D.aNY=new A.aa("Selecionar Status",null,M.ml,null,null,null,null,null,null,null,null)
D.aO_=new A.aa("Essa a\xe7\xe3o n\xe3o poder\xe1 ser desfeita. Deseja continuar?",null,null,null,null,null,null,null,null,null,null)
D.aOk=new A.aa("Editar Consulta",null,B.b7,null,null,null,null,null,null,null,null)})()};
(a=>{a["Buqri6Qso5DlDG7Py+Oqpohs+LI="]=a.current})($__dart_deferred_initializers__);