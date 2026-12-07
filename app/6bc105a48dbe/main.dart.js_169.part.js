((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,T,H,U,M,V,W,X,Y,Z,A_,A0,N,A1,A2,A3,C={
cbV(d){return A.kk("rastreio",new C.aDv(d),null,new C.aDw(d),!0)},
aCR(d){return C.cbo(d)},
cbo(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCR=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/rastreio/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dC(f,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCR)
case 7:q=a2
p=new A.ai(Date.now(),0,!1)
p.bh(r)
j=q
o=I.jg(A.b4(A.b3(j.e)).ak(0,j.w))
j=q.b
if(j>=200&&j<300&&I.El(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bz(n,!0,x.a)
u=j
w=1
break}catch(a0){m=A.J(a0)
j=A.at("Erro ao converter dados de rastreios: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar rastreios: "+A.b4(A.b3(j.e)).ak(0,j.w)}l=g
j=A.at(l)
throw A.i(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.J(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCR,v)},
aDu(d,e){return C.cbU(d,e)},
cbU(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aDu=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.a+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aDu)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bh(r)
m=q.b
if(m>=200&&m<300){m=q
o=I.jg(A.b4(A.b3(m.e)).ak(0,m.w))
if(x.a.b(o))if(J.dD(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
u=m
w=1
break}else if(J.dD(o,"id")){u=o
w=1
break}A.d(o)
u=o
w=1
break}else{q.toString
m=q
A.b4(A.b3(m.e)).ak(0,m.w)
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
return A.m($async$aDu,v)},
aD5(d,e){return C.cbB(d,e)},
cbB(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aD5=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f3(l,B.O.hq(d),n),$async$aD5)
case 7:k=g
q=new A.ai(Date.now(),0,!1)
q.bh(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar rastreio: "+k.gnL(0))
throw A.i(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.J(j)
A.d(p)
if(k!=null){n=k
o=I.jg(A.b4(A.b3(n.e)).ak(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aD5,v)},
aDH(d,e,f){return C.cc1(d,e,f)},
cc1(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aDH=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Content-Type","application/json","Authorization","Bearer "+e],n,n)
w=7
return A.c(A.ne(l,B.O.fV(f,null),n),$async$aDH)
case 7:q=h
p=new A.ai(Date.now(),0,!1)
p.bh(r)
n=q.b
if(n>=200&&n<300){u=!0
w=1
break}else{q.toString
n=q
A.b4(A.b3(n.e)).ak(0,n.w)
u=!1
w=1
break}t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.J(k)
A.d(o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aDH,v)},
aDb(d,e){return C.cbH(d,e)},
cbH(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aDb=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.a+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Al.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aDb)
case 6:r=g
q=new A.ai(Date.now(),0,!1)
q.bh(s)
o=r.b
if(!(o>=200&&o<300)){r.toString
o=r
A.b4(A.b3(o.e)).ak(0,o.w)
o=A.at("Erro "+r.b+": "+J.dU(r))
throw A.i(o)}u=1
w=5
break
case 3:u=2
l=t.pop()
p=A.J(l)
o=A.at("Erro ao deletar rastreio: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aDb,v)},
aDv:function aDv(d){this.a=d},
aDw:function aDw(d){this.a=d},
zk:function zk(d,e,f){this.c=d
this.d=e
this.a=f},
UJ:function UJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=t
_.db=u
_.dx=v
_.dy=w
_.fr=a0
_.fx=a1
_.cM$=a2
_.a9$=a3
_.c=_.a=null},
bcd:function bcd(d,e){this.a=d
this.b=e},
bcc:function bcc(){},
bc9:function bc9(){},
bca:function bca(d,e){this.a=d
this.b=e},
bc8:function bc8(d,e){this.a=d
this.b=e},
bcb:function bcb(){},
bc7:function bc7(){},
bce:function bce(d){this.a=d},
a_a:function a_a(){},
Ad:function Ad(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
VX:function VX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
_.d=d
_.e=!0
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=p
_.CW=q
_.cx=r
_.cy=s
_.db=t
_.dx=u
_.dy=v
_.fr=w
_.fx=a0
_.cM$=a1
_.a9$=a2
_.c=_.a=null},
boB:function boB(d){this.a=d},
boC:function boC(d,e){this.a=d
this.b=e},
boD:function boD(d){this.a=d},
boA:function boA(){},
box:function box(){},
boy:function boy(d,e){this.a=d
this.b=e},
bow:function bow(d,e){this.a=d
this.b=e},
boz:function boz(){},
boE:function boE(d){this.a=d},
boF:function boF(d){this.a=d},
a_K:function a_K(){},
cid(d,e,f,g){return new C.x2(e,f,g,d,null)},
x2:function x2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apM:function apM(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=null
_.y=e
_.z=!0
_.Q=!1
_.as=f
_.fq$=g
_.fs$=h
_.cM$=i
_.a9$=j
_.c=_.a=null},
bzk:function bzk(d){this.a=d},
bzl:function bzl(d){this.a=d},
bzj:function bzj(d){this.a=d},
bz2:function bz2(d){this.a=d},
bz3:function bz3(d){this.a=d},
bz4:function bz4(d){this.a=d},
bz5:function bz5(d,e){this.a=d
this.b=e},
bz6:function bz6(){},
bz7:function bz7(d,e){this.a=d
this.b=e},
bz8:function bz8(d,e){this.a=d
this.b=e},
bz9:function bz9(d){this.a=d},
bz1:function bz1(d,e){this.a=d
this.b=e},
bz_:function bz_(d,e){this.a=d
this.b=e},
bz0:function bz0(d){this.a=d},
byZ:function byZ(d){this.a=d},
byX:function byX(d){this.a=d},
byY:function byY(d){this.a=d},
byW:function byW(d){this.a=d},
byS:function byS(d,e){this.a=d
this.b=e},
byT:function byT(d,e){this.a=d
this.b=e},
byU:function byU(d,e){this.a=d
this.b=e},
byV:function byV(d,e){this.a=d
this.b=e},
byR:function byR(d){this.a=d},
bzf:function bzf(d){this.a=d},
bze:function bze(d){this.a=d},
bzg:function bzg(d){this.a=d},
bzh:function bzh(d,e){this.a=d
this.b=e},
bzd:function bzd(d,e){this.a=d
this.b=e},
bza:function bza(d,e){this.a=d
this.b=e},
bzi:function bzi(d,e){this.a=d
this.b=e},
bzb:function bzb(d){this.a=d},
bzc:function bzc(d){this.a=d},
a0i:function a0i(){},
a0j:function a0j(){}},D,G,A4,A5,E,K,L,O,A6,A7,P,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,F,Ag,Ah,Ai,Q,Aj,Ak,Al,R,Am,An,S,Ao,I
J=c[1]
A=c[0]
B=c[2]
T=c[74]
H=c[102]
U=c[73]
M=c[157]
V=c[128]
W=c[93]
X=c[120]
Y=c[61]
Z=c[90]
A_=c[123]
A0=c[178]
N=c[54]
A1=c[170]
A2=c[78]
A3=c[117]
C=a.updateHolder(c[12],C)
D=c[203]
G=c[108]
A4=c[51]
A5=c[207]
E=c[112]
K=c[156]
L=c[204]
O=c[110]
A6=c[119]
A7=c[171]
P=c[168]
A8=c[205]
A9=c[118]
Aa=c[206]
Ab=c[48]
Ac=c[55]
Ad=c[71]
Ae=c[116]
Af=c[124]
F=c[75]
Ag=c[77]
Ah=c[76]
Ai=c[95]
Q=c[98]
Aj=c[114]
Ak=c[127]
Al=c[79]
R=c[122]
Am=c[121]
An=c[166]
S=c[96]
Ao=c[63]
I=c[70]
C.zk.prototype={
a1(){var w=null,v=$.ag(),u=x.s
return new C.UJ(new A.aU(w,x.w),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),new A.ab(B.p,v),A.jp(w,w,"###.###.###-##"),A.a(["SASCAR","ONIXSAT","OMNILINK"],u),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],u),A.a(["N\xc3O ESPELHADO","ESPELHADO"],u),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],u),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],u),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],u),w,w)}}
C.UJ.prototype={
am(){this.aH()
this.CW.sae(0,"CADASTRO")},
l(){var w=this,v=w.e,u=v.A$=$.ag()
v.E$=0
v=w.f
v.A$=u
v.E$=0
v=w.r
v.A$=u
v.E$=0
v=w.w
v.A$=u
v.E$=0
v=w.x
v.A$=u
v.E$=0
v=w.y
v.A$=u
v.E$=0
v=w.z
v.A$=u
v.E$=0
v=w.Q
v.A$=u
v.E$=0
v=w.as
v.A$=u
v.E$=0
v=w.at
v.A$=u
v.E$=0
v=w.ax
v.A$=u
v.E$=0
v=w.ay
v.A$=u
v.E$=0
v=w.ch
v.A$=u
v.E$=0
v=w.CW
v.A$=u
v.E$=0
w.aBH()},
MW(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
abI(d){return this.MW(d,!1)},
MX(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MX=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=x.N
w=3
return A.c(C.aD5(A.C(["dt_id",t.e.a.a,"motorista",t.f.a.a,"cpf",t.r.a.a,"placa_cavalo",t.w.a.a,"placa_reboque",t.x.a.a,"tipo_rastreador",t.y.a.a.toUpperCase(),"status_rastreador",t.z.a.a,"buonny",t.Q.a.a,"brk",t.as.a.a,"check_list",t.at.a.a,"id_rastreador",t.ax.a.a,"login_rast",t.ay.a.a,"pass_rast",t.ch.a.a,"status",t.CW.a.a,"user_id",t.a.d],s,s),t.a.c),$async$MX)
case 3:r=e
if(t.c==null){w=1
break}if(r){t.abI("Rastreio salvo com sucesso!")
s=t.c
s.toString
A.an(s,!1).aB(null)}else t.MW("Erro ao salvar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$MX,v)},
MV(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MV=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=B.c.a4(t.r.a.a)
if(r.length===0){t.MW("Informe o CPF do motorista",!0)
w=1
break}w=3
return A.c(Ao.tG(r,t.a.c),$async$MV)
case 3:s=e
if(s==null){if(t.c==null){w=1
break}t.MW($.fY().a===B.c1?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.t(new C.bcd(t,s))
t.abI("Dados do motorista carregados")
case 1:return A.l(u,v)}})
return A.m($async$MV,v)},
MU(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.B(e,r,p,20)
r=A.bs(p,B.a8,p,B.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a0(B.V,A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.S,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a0(B.V,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cx(!0,!1,d,r,!0,p,!1,p,p,f,p,B.at,p,1,p,!1,p,p,p,p,p,!1,p,s,B.N,B.a5,p,h?new C.bcc():p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
Y7(d,e,f,g){return this.MU(d,e,f,g,!1)},
abH(d,e,f){return this.MU(d,e,null,f,!1)},
Al(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=d.a.a
s=s.length!==0?s:o
r=A.B(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.S,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bs(o,B.a8,o,B.bg,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a0(B.V,q,o),o,o,o,o,o)
q=A.a8(f).i("a3<1,bP<h>>")
q=A.H(new A.a3(f,new C.bc9(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dF(r,p,o,o,s,!0,q,o,new C.bca(this,d),o,o,new C.bcb(),o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
aGr(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.a([p.cx],x.V)
r=A.S(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
r=A.ae(A.cx(!0,!1,p.r,A.bs(o,B.a8,o,B.b6,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"CPF do Motorista",!0,!0,!1,o,A.B(S.c2,w.cy,o,20),o,o,o,o,o,o,new A.a0(B.V,A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.S,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),o,o,o,o,o),!0,o,!1,o,o,s,o,o,o,1,o,!1,o,o,o,o,o,!1,o,r,B.N,B.a5,o,new C.bc7()),1)
s=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
q=A.t(8)
return A.A(o,A.M(A.a([r,A.A(o,A.bh(o,o,o,A.B(B.be,B.l,o,o),o,o,p.gaIp(),o,o,o,"Buscar motorista"),B.j,o,o,new A.G(s,o,o,q,o,o,B.m),o,o,Q.cU,o,o,o,o)],x.p),B.k,B.f,B.i,0,o),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
I(d){var w=this,v=null,u=A.w(d),t=u.ax.a===B.u,s=t?B.aE:B.h,r=x.V
return A.ck(A.cC(v,s,v,v,0,v,v,A.bh(v,v,v,A.B(B.d7,t?B.h:B.l,v,v),v,v,new C.bce(d),v,v,v,v),D.aLQ,v),u.fx,A.cS(A.ec(v,A.Y(A.a([new A.a0(E.bz,A.p("Informa\xe7\xf5es do Motorista",v,v,v,v,v,B.ax,v,v,v),v),w.aGr(),w.MU(w.f,B.aO,A.a([new F.cj()],r),"Motorista",!0),new A.a0(E.bz,A.p("Informa\xe7\xf5es do Ve\xedculo",v,v,v,v,v,B.ax,v,v,v),v),w.Y7(w.e,M.h_,A.a([new F.cj()],r),"DT ID"),w.Y7(w.w,H.hI,A.a([new F.cj(),new A.jo(7,v)],r),"Placa do Cavalo"),w.Y7(w.x,H.eJ,A.a([new F.cj(),new A.jo(7,v)],r),"Placa do Reboque"),new A.a0(E.bz,A.p("Informa\xe7\xf5es do Rastreador",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.y,D.qd,w.cy,"Tipo de Rastreador",!0),w.Al(w.z,D.HU,w.dx,"Status do Rastreador",!0),w.MU(w.ax,K.eK,A.a([new F.cj()],r),"ID do Rastreador",!0),w.abH(w.ay,B.aO,"Login do Rastreador"),w.abH(w.ch,B.cH,"Senha do Rastreador"),new A.a0(E.bz,A.p("Status das An\xe1lises",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.Q,G.jX,w.dy,"GR CIA",!0),w.Al(w.as,B.c3,w.db,"BRK",!0),w.Al(w.at,L.q8,w.fr,"Check-list",!0),new A.a0(E.bz,A.p("Status Geral",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.CW,O.fA,w.fx,"Status",!0),B.bu,A.A(v,A.dQ(D.aM3,w.gaIq(),A.c4(v,v,B.F,v,v,v,0,v,v,B.h,v,v,v,v,new A.am(A.t(12),B.o),v,v,v,v,v)),B.j,v,v,v,v,50,B.aI,v,v,v,1/0)],x.p),B.z,B.f,B.i,0,B.n),w.d),v,B.K,B.E,v,v,B.ag),v,v,v)}}
C.a_a.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.Ad.prototype={
a1(){var w=$.ag(),v=x.s
return new C.VX(new A.aU(null,x.w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),new A.ab(B.p,w),A.a(["SASCAR","ONIXSAT","OMNILINK"],v),A.a(["N\xc3O ESPELHADO","ESPELHADO"],v),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],v),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],v),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],v),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],v),null,null)}}
C.VX.prototype={
am(){this.aH()
this.NX()},
l(){var w=this,v=w.f,u=v.A$=$.ag()
v.E$=0
v=w.r
v.A$=u
v.E$=0
v=w.w
v.A$=u
v.E$=0
v=w.x
v.A$=u
v.E$=0
v=w.y
v.A$=u
v.E$=0
v=w.z
v.A$=u
v.E$=0
v=w.Q
v.A$=u
v.E$=0
v=w.as
v.A$=u
v.E$=0
v=w.at
v.A$=u
v.E$=0
v=w.ax
v.A$=u
v.E$=0
v=w.ay
v.A$=u
v.E$=0
v=w.ch
v.A$=u
v.E$=0
v=w.CW
v.A$=u
v.E$=0
v=w.cx
v.A$=u
v.E$=0
w.aCg()},
NY(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aNB(d){return this.NY(d,!1)},
NX(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NX=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(C.aDu(o.f,o.c),$async$NX)
case 7:q=e
if(q==null){if(r.c==null){w=1
break}r.NY("Erro: N\xe3o foi poss\xedvel carregar os dados.",!0)
A.ex(B.aP,new C.boB(r),x.P)
w=1
break}A.d(q)
r.t(new C.boC(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
A.d(p)
if(r.c==null){w=1
break}r.NY("Erro: "+A.d(p),!0)
r.t(new C.boD(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$NX,v)},
NZ(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$NZ=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=x.N
r=A.C(["dt_id",t.f.a.a,"motorista",t.r.a.a,"cpf",t.w.a.a,"placa_cavalo",t.x.a.a,"placa_reboque",t.y.a.a,"tipo_rastreador",t.z.a.a.toUpperCase(),"status_rastreador",t.Q.a.a,"buonny",t.as.a.a,"brk",t.at.a.a,"check_list",t.ax.a.a,"id_rastreador",t.ay.a.a,"login_rast",t.ch.a.a,"pass_rast",t.CW.a.a,"status",t.cx.a.a,"user_id",t.a.d],s,s)
s=t.a
w=3
return A.c(C.aDH(s.f,s.c,r),$async$NZ)
case 3:q=e
if(t.c==null){w=1
break}if(q){t.aNB("Rastreio atualizado com sucesso!")
s=t.c
s.toString
A.an(s,!1).aB(null)}else t.NY("Erro ao atualizar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$NZ,v)},
AN(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.B(e,r,p,20)
r=A.bs(p,B.a8,p,B.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a0(B.V,A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.S,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a0(B.V,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cx(!0,!1,d,r,!0,p,!1,p,p,f,p,B.at,p,1,p,!1,p,p,p,p,p,!1,p,s,B.N,B.a5,p,h?new C.boA():p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
adS(d,e,f,g){return this.AN(d,e,f,g,!1)},
adR(d,e,f){return this.AN(d,e,null,f,!1)},
AM(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.P,B.q,1)
s=d.a.a
s=s.length!==0?s:o
r=A.B(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.S,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bs(o,B.a8,o,B.bg,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a0(B.V,q,o),o,o,o,o,o)
q=A.a8(f).i("a3<1,bP<h>>")
q=A.H(new A.a3(f,new C.box(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dF(r,p,o,o,s,!0,q,o,new C.boy(this,d),o,o,new C.boz(),o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
I(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=A.w(a7),a5=a4.ax.a===B.u,a6=a5?B.aE:B.h
a6=A.cC(a3,a6,a3,a3,0,a3,a3,A.bh(a3,a3,a3,A.B(B.d7,a5?B.h:B.l,a3,a3),a3,a3,new C.boE(a7),a3,a3,a3,a3),D.aLW,a3)
if(a2.e)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Motorista",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
v=x.V
u=a2.AN(a2.r,B.aO,A.a([new F.cj()],v),"Motorista",!0)
t=a2.AN(a2.w,S.c2,A.a([$.ru()],v),"CPF",!0)
s=A.p("Informa\xe7\xf5es do Ve\xedculo",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
r=a2.adS(a2.f,M.h_,A.a([new F.cj()],v),"DT ID")
q=a2.AN(a2.x,H.hI,A.a([new F.cj(),new A.jo(7,a3)],v),"Placa do Cavalo",!0)
p=a2.adS(a2.y,H.eJ,A.a([new F.cj(),new A.jo(7,a3)],v),"Placa do Reboque")
o=A.p("Informa\xe7\xf5es do Rastreador",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
n=a2.AM(a2.z,D.qd,a2.cy,"Tipo de Rastreador",!0)
m=a2.AM(a2.Q,D.HU,a2.db,"Status do Rastreador",!0)
v=a2.AN(a2.ay,K.eK,A.a([new F.cj()],v),"ID do Rastreador",!0)
l=a2.adR(a2.ch,B.aO,"Login do Rastreador")
k=a2.adR(a2.CW,B.cH,"Senha do Rastreador")
j=A.p("Status das An\xe1lises",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
i=a2.AM(a2.as,G.jX,a2.dx,"GR CIA",!0)
h=a2.AM(a2.at,B.c3,a2.dy,"BRK",!0)
g=a2.AM(a2.ax,L.q8,a2.fr,"Check-list",!0)
f=A.p("Status Geral",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
e=a2.AM(a2.cx,O.fA,a2.fx,"Status",!0)
d=a4.cy
a0=A.T(B.e.R(76.5),d.k()>>>16&255,d.k()>>>8&255,d.k()&255)
a1=x.p
a1=A.cS(A.ec(a3,A.Y(A.a([new A.a0(E.bz,w,a3),u,t,new A.a0(E.bz,s,a3),r,q,p,new A.a0(E.bz,o,a3),n,m,v,l,k,new A.a0(E.bz,j,a3),i,h,g,new A.a0(E.bz,f,a3),e,B.bu,A.M(A.a([A.ae(A.A(a3,A.GY(B.bo,new C.boF(a7),A.qB(a3,a3,a3,a3,a3,a3,a3,a3,a3,d,a3,a3,a3,a3,new A.am(A.t(12),B.o),new A.aT(a0,1,B.q,-1),a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,Q.cU,a3,a3,a3,a3),1),A.ae(A.A(a3,A.dQ(A6.xc,a2.gaNC(),A.c4(a3,a3,B.F,a3,a3,a3,0,a3,a3,B.h,a3,a3,a3,a3,new A.am(A.t(12),B.o),a3,a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,X.il,a3,a3,a3,a3),1)],a1),B.k,B.f,B.i,0,a3)],a1),B.z,B.f,B.i,0,B.n),a2.d),a3,B.K,B.E,a3,a3,B.ag)
w=a1}return A.ck(a6,a4.fx,w,a3,a3,a3)}}
C.a_K.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.x2.prototype={
a1(){var w=null,v=x.N
return new C.apM(new A.ab(B.p,$.ag()),A.D(v,v),A.a([],x.t),w,w,w,w)}}
C.apM.prototype={
b8O(){var w,v,u,t=A.D(x.N,x.S)
for(w=D.m_.gkh(D.m_),w=w.ga5(w);w.v();){v=w.gN(w)
u=this.aen(v.b)
t.m(0,v.a,u.length)}return t},
am(){var w=this
w.aH()
w.d=Y.SN(null,0,4,w)
w.e=w.OZ()
w.lD(A.cR(["rastreio","usuarios"],x.N),new C.bzk(w))
w.f.ag(0,new C.bzl(w))},
l(){var w,v=this
v.Q=!0
w=v.d
w===$&&A.b()
w.l()
w=v.f
w.A$=$.ag()
w.E$=0
v.aCP()},
PS(d){if(!this.Q&&this.c!=null)this.t(d)},
PA(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aiJ(d){return this.PA(d,!1)},
xy(d){return this.aX9(d)},
OZ(){return this.xy(!1)},
aX9(a2){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$xy=A.j(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:if(r.c==null){w=1
break}if(!a2)r.PS(new C.bz2(r))
t=4
w=7
return A.c(A4.Ek(r.a.c,!0),$async$xy)
case 7:q=a4
p=A.bl(r.a.d,null)
h=r.y
h.a8(0)
for(g=J.bb(q);g.v();){o=g.gN(g)
f=J.L(J.e(o,"id"))
e=J.e(o,"name")
h.m(0,f,e==null?"Desconhecido":e)}if(p==null){if(r.c!=null)$.az.ry$.push(new C.bz3(r))
r.PS(new C.bz4(r))
w=1
break}w=8
return A.c(A.mn(p,r.a.c),$async$xy)
case 8:n=a4
if(r.c==null){w=1
break}h=J.e(n,"filial_id")
r.x=h==null?null:J.L(h)
w=9
return A.c(C.cbV(r.a.c),$async$xy)
case 9:m=a4
if(r.c==null){w=1
break}h=x.N
l=A.D(h,h)
for(h=J.bb(q);h.v();){k=h.gN(h)
g=J.L(J.e(k,"id"))
f=J.e(k,"filial_id")
f=f==null?null:J.L(f)
if(f==null)f=""
J.b_(l,g,f)}h=J.eg(m,new C.bz5(r,l))
d=A.H(h,h.$ti.i("u.E"))
j=d
J.ng(j,new C.bz6())
r.PS(new C.bz7(r,j))
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.J(a1)
if(r.c!=null)$.az.ry$.push(new C.bz8(r,i))
r.PS(new C.bz9(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xy,v)},
aen(d){var w=this.r,v=this.as,u=A.a8(v).i("au<1>")
w=A.H(new A.au(v,new C.bz1(d,w.toLowerCase()),u),u.i("u.E"))
return w},
aeO(d){var w,v,u,t,s,r=J.R(d),q=r.h(d,"placa_reboque"),p=B.c.a4(J.L(q==null?"":q))
q=r.h(d,"dt_id")
q=A.d(q==null?"":q)
w=r.h(d,"motorista")
w=A.d(w==null?"":w)
v=this.aiI(r.h(d,"cpf"))
u=r.h(d,"placa_cavalo")
q="*DT:* "+q+"\n"+("*MOTORISTA:* "+w+"\n")+("*CPF:* "+v+"\n")+("*PLACA CAVALO:* "+A.d(u==null?"":u)+"\n")
if(p.length!==0)q+="*PLACA CARRETA:* "+p+"\n"
w=r.h(d,"tipo_rastreador")
w=A.d(w==null?"":w)
v=r.h(d,"status_rastreador")
v=A.d(v==null?"":v)
u=r.h(d,"buonny")
u=A.d(u==null?"":u)
t=r.h(d,"brk")
t=A.d(t==null?"":t)
s=r.h(d,"check_list")
s=A.d(s==null?"":s)
r=r.h(d,"id_rastreador")
r=q+("*RASTREADOR:* "+w+" ("+v+")\n")+("*GR CIA:* "+u+"\n")+("*BRK:* "+t+"\n")+("*CHECK-LIST:* "+s+"\n")+("*ID RASTREADOR:* "+A.d(r==null?"":r))
return r.charCodeAt(0)==0?r:r},
aiI(d){var w,v
if(d==null||d.length===0)return""
w=A.aB("\\D",!0,!1)
v=A.aY(d,w,"")
if(v.length===11)return B.c.af(v,0,3)+"."+B.c.af(v,3,6)+"."+B.c.af(v,6,9)+"-"+B.c.d3(v,9)
return d},
G7(d){return this.aOe(d)},
aOe(d){var w=0,v=A.n(x.H),u=this,t
var $async$G7=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=A.iJ(4,"https://wa.me/?text="+u.aeO(d),B.aZ,!1)
w=5
return A.c(U.kL(A.aK(t,0,null)),$async$G7)
case 5:w=f?2:4
break
case 2:w=6
return A.c(Ah.jB(A.aK(t,0,null),Ai.e8),$async$G7)
case 6:w=3
break
case 4:u.PA("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 3:return A.l(null,v)}})
return A.m($async$G7,v)},
aO0(d){var w,v,u=this
if(u.a.f==="TST"){u.PA("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para editar rastreios",!0)
return}w=u.c
w.toString
v=A.dr(new C.bz_(u,d),null,x.z)
A.an(w,!1).eh(v).bG(new C.bz0(u),x.P)},
AB(d,e){return this.aLU(d,e)},
aLU(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$AB=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(t.a.f==="TST"){t.PA("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para excluir rastreios",!0)
w=1
break}s=t.c
s.toString
w=5
return A.c(A.du(null,null,!0,null,new C.byZ(e),s,null,!0,x.y),$async$AB)
case 5:w=g===!0&&t.c!=null&&!t.Q?3:4
break
case 3:w=6
return A.c(C.aDb(t.a.c,d),$async$AB)
case 6:t.aiJ("Rastreio exclu\xeddo com sucesso")
w=!t.Q&&t.c!=null?7:8
break
case 7:w=9
return A.c(t.OZ(),$async$AB)
case 9:case 8:case 4:case 1:return A.l(u,v)}})
return A.m($async$AB,v)},
b0b(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aK,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,p)
return A.io(p,A.h8(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bs(p,B.a8,p,Z.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista, placa ou rastreador...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.B(Aj.d8,r,p,p),p,p,new C.byW(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.N,p,B.a5,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.Q,p,p,B.E,p)},
aHf(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=a4.c
a6.toString
w=A.w(a6)
a6=J.R(a7)
v=a6.h(a7,"status")
if(v==null)v=""
u=D.axT.h(0,v)
if(u==null)u=B.bB
t=D.axU.h(0,v)
if(t==null)t=D.adm
s=a6.h(a7,"motorista")
if(s==null)s="Sem nome"
r=a6.h(a7,"dt_id")
if(r==null)r=""
q=a6.h(a7,"placa_cavalo")
if(q==null)q=""
p=a6.h(a7,"tipo_rastreador")
if(p==null)p=""
o=a6.h(a7,"status_rastreador")
if(o==null)o=""
n=a6.h(a7,"user_id")
n=n==null?a5:J.L(n)
m=a4.y.h(0,n)
if(m==null)m="Desconhecido"
n=A.t(16)
l=A.t(16)
k=A.aO(A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),B.q,1)
j=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
i=A.t(12)
i=A.A(a5,A.B(t,B.h,a5,28),B.j,a5,a5,new A.G(j,a5,a5,i,a5,a5,B.m),a5,50,a5,a5,a5,a5,50)
j=w.ok.w
j=A.ae(A.p(s,a5,a5,a5,a5,a5,j==null?a5:j.vN(B.h,B.am),a5,a5,a5),1)
h=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
g=A.t(12)
f=x.p
g=A.A(a5,A.M(A.a([i,B.bI,A.ae(A.Y(A.a([A.M(A.a([j,A.A(a5,A.p(v,a5,a5,a5,a5,a5,An.ow,a5,a5,a5),B.j,a5,a5,new A.G(h,a5,a5,g,a5,a5,B.m),a5,a5,a5,B.cb,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.bv,A.p("DT: "+A.d(r),a5,a5,a5,a5,a5,D.Dh,a5,a5,a5),A.p(q,a5,a5,a5,a5,a5,D.Dh,a5,a5,a5)],f),B.z,B.f,B.i,0,B.n),1)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,a5,a5,a5,a5,B.E,a5,a5,a5)
h=B.e.R(25.5)
j=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
i=a4.xC(B.aO,"CPF",a4.aiI(a6.h(a7,"cpf")))
e=a4.xC(D.qd,"Rastreador",A.d(p)+" ("+A.d(o)+")")
d=a6.h(a7,"buonny")
d=a4.xC(G.jX,"GR CIA",d==null?"":d)
a0=a6.h(a7,"brk")
a0=a4.xC(B.c3,"BRK",a0==null?"":a0)
a1=a6.h(a7,"check_list")
a1=a4.xC(L.q8,"Check-list",a1==null?"":a1)
a2=a6.h(a7,"id_rastreador")
a2=a4.aiH(K.eK,!0,"ID Rastreador",a2==null?"":a2)
a3=a6.h(a7,"login_rast")
a3=a4.xC(B.aO,"Login",a3==null?"":a3)
a6=a6.h(a7,"pass_rast")
a6=A.A(a5,A.Y(A.a([i,e,d,a0,a1,D.aae,a2,a3,a4.xC(B.cH,"Senha",a6==null?"":a6)],f),B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.G(j,a5,a5,a5,a5,a5,B.m),a5,a5,a5,B.E,a5,a5,a5)
j=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j=A.a([g,a6,A.A(a5,A.M(A.a([D.afL,B.Z,A.p("Respons\xe1vel: "+m,a5,a5,a5,a5,a5,D.aJ1,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,new A.G(j,a5,D.a4n,a5,a5,a5,B.m),a5,a5,a5,B.bg,a5,a5,a5)],f)
if(a4.a.f!=="TST"){a6=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j.push(A.A(a5,A.M(A.a([a4.Pz(B.h,V.jV,"Copiar",new C.byS(a4,a7)),a4.Pz(B.h,W.jW,"WhatsApp",new C.byT(a4,a7)),a4.Pz(B.h,Ak.f2,"Editar",new C.byU(a4,a7)),a4.Pz(B.h,A3.em,"Excluir",new C.byV(a4,a7))],f),B.k,B.j5,B.i,0,a5),B.j,a5,a5,new A.G(a6,a5,a5,P.oU,a5,a5,B.m),a5,a5,a5,B.aJ,a5,a5,a5))}else{a6=A.T(13,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j.push(A.A(a5,A.by(A.p("Modo somente leitura",a5,a5,a5,a5,a5,A.S(a5,a5,A.T(B.e.R(127.5),B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a5,a5,a5,a5,a5,a5,a5,a5,10,B.bY,a5,a5,a5,a5,!0,a5,a5,a5,a5,a5,a5,a5,a5),a5,a5,a5),a5,a5),B.j,a5,a5,new A.G(a6,a5,a5,P.oU,a5,a5,B.m),a5,a5,a5,B.aJ,a5,a5,a5))}return A.A(a5,A.cL(!1,B.Q,!0,n,A.A(a5,A.Y(j,B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.G(a5,a5,k,l,a5,a5,B.m),a5,a5,a5,a5,a5,a5,a5),B.j,u,2,a5,a5,a5,a5,a5,B.aR),B.j,a5,a5,a5,a5,a5,B.W,a5,a5,a5,a5)},
aiH(d,e,f,g){var w,v,u=null
if(g.length===0)return B.b9
w=A.B(d,B.aG,u,14)
v=A.et(u,u,u,u,u,u,u,u,u,A8.a1F,f+": ")
return new A.a0(B.l5,A.M(A.a([w,B.Z,A.ae(A.RC(u,u,u,B.dY,u,u,!0,u,A.et(A.a([v,A.et(u,u,u,u,u,u,u,u,u,A.S(u,u,B.h,u,u,u,u,u,u,u,u,u,u,u,e?B.S:B.aa,u,u,!0,u,u,u,u,u,u,u,u),g)],x.R),u,u,u,u,u,u,u,u,D.Dh,u),B.N,u,u,B.aT,B.bx),1)],x.p),B.z,B.f,B.i,0,u),u)},
xC(d,e,f){return this.aiH(d,!1,e,f)},
Pz(d,e,f,g){var w=null,v=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),u=A.t(8)
return A.ae(A.A(w,A.cL(!1,B.Q,!0,w,A.cO(!1,A.t(8),!0,new A.a0(A0.pL,A.Y(A.a([A.B(e,B.h,w,16),B.cY,A.p(f,w,1,B.av,w,w,D.aIT,w,w,w)],x.p),B.k,B.f,B.T,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.L,0,w,w,w,w,w,B.aR),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,A9.pJ,w,w,w,w),1)},
b0a(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=this.r.length===0
v=!o
u=v?A1.f1:D.qd
t=w.cy
u=A.B(u,A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),p,80)
s=v?"Nenhum rastreio encontrado":"Nenhum rastreio cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.R,A.p(s,p,p,p,p,p,q==null?p:q.aN(t),p,p,p),B.a4],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando o primeiro rastreio",p,p,p,p,p,o==null?p:o.aN(A.T(B.e.R(178.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)),p,p,p))}if(v)u.push(A.fF(B.dH,Aa.oy,new C.byR(this),p))
return A.by(A.Y(u,B.k,B.aB,B.i,0,B.n),p,p)},
I(d){var w,v,u=this,t=null,s=A.w(d),r=s.ax.a===B.u,q=u.b8O(),p=r?B.aE:B.h,o=u.w?B.cG:B.be,n=x.p
o=A.a([A.bh(t,t,t,A.B(o,r?B.h:B.l,t,t),t,t,new C.bzf(u),t,t,t,t)],n)
n=A.a([],n)
if(u.w)n.push(u.b0b())
w=u.d
w===$&&A.b()
v=D.m_.gdE(D.m_)
v=A.ft(v,new C.bzg(q),A.x(v).i("u.E"),x.Y)
v=A.H(v,A.x(v).i("u.E"))
n.push(N.afZ(w,t,B.l,!0,B.l,t,t,v,s.cy,t))
p=A.cC(o,p,new Ab.Hj(A.Y(n,B.k,B.f,B.T,0,B.n),G.a12,t),t,0,t,t,t,D.aNX,t)
o=u.e
o===$&&A.b()
o=A.kX(new C.bzh(u,s),o,x.H)
n=u.a.f==="TST"?t:Ad.oD(B.l,Ae.e7,D.aMD,new C.bzi(u,d))
return A.ck(p,s.fx,o,t,t,n)}}
C.a0i.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a0j.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCO()}}
var z=a.updateTypes(["ah<~>()","Ad(Q)","hS(h)","zk(Q)"])
C.aDv.prototype={
$0(){return C.aCR(this.a)},
$S:17}
C.aDw.prototype={
$0(){return T.rq("/rastreio/s",this.a)},
$S:17}
C.bcd.prototype={
$0(){var w=this.a,v=this.b,u=J.R(v),t=u.h(v,"nome")
if(t==null)t=""
w.f.sae(0,t)
t=u.h(v,"cpf")
if(t==null)t=""
w.r.sae(0,t)
t=u.h(v,"placa_cavalo")
if(t==null)t=""
w.w.sae(0,t)
t=u.h(v,"placa_reboque")
if(t==null)t=""
w.x.sae(0,t)
v=u.h(v,"rastreador")
if(v==null)v=""
w.y.sae(0,v)},
$S:0}
C.bcc.prototype={
$1(d){if(d==null||B.c.a4(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bc9.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:22}
C.bca.prototype={
$1(d){this.a.t(new C.bc8(this.b,d))},
$S:9}
C.bc8.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.sae(0,w)},
$S:0}
C.bcb.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bc7.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bce.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.boB.prototype={
$0(){var w=this.a.c
if(w!=null)A.an(w,!1).aB(null)},
$S:14}
C.boC.prototype={
$0(){var w=null,v=this.a,u=this.b,t=J.R(u),s=t.h(u,"dt_id")
s=s==null?w:J.L(s)
if(s==null)s=""
v.f.sae(0,s)
s=t.h(u,"motorista")
s=s==null?w:J.L(s)
if(s==null)s=""
v.r.sae(0,s)
s=t.h(u,"cpf")
s=s==null?w:J.L(s)
if(s==null)s=""
v.w.sae(0,s)
s=t.h(u,"placa_cavalo")
s=s==null?w:J.L(s)
if(s==null)s=""
v.x.sae(0,s)
s=t.h(u,"placa_reboque")
s=s==null?w:J.L(s)
if(s==null)s=""
v.y.sae(0,s)
s=t.h(u,"tipo_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.z.sae(0,s)
s=t.h(u,"status_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.Q.sae(0,s)
s=t.h(u,"buonny")
s=s==null?w:J.L(s)
if(s==null)s=""
v.as.sae(0,s)
s=t.h(u,"brk")
s=s==null?w:J.L(s)
if(s==null)s=""
v.at.sae(0,s)
s=t.h(u,"check_list")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ax.sae(0,s)
s=t.h(u,"id_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ay.sae(0,s)
s=t.h(u,"login_rast")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ch.sae(0,s)
s=t.h(u,"pass_rast")
s=s==null?w:J.L(s)
if(s==null)s=""
v.CW.sae(0,s)
u=t.h(u,"status")
u=u==null?w:J.L(u)
if(u==null)u=""
v.cx.sae(0,u)
v.e=!1},
$S:0}
C.boD.prototype={
$0(){this.a.e=!1},
$S:0}
C.boA.prototype={
$1(d){if(d==null||B.c.a4(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.box.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:22}
C.boy.prototype={
$1(d){this.a.t(new C.bow(this.b,d))},
$S:9}
C.bow.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.sae(0,w)},
$S:0}
C.boz.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.boE.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.boF.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bzk.prototype={
$0(){return this.a.xy(!0)},
$S:8}
C.bzl.prototype={
$0(){var w=this.a
w.t(new C.bzj(w))},
$S:0}
C.bzj.prototype={
$0(){var w=this.a
w.r=w.f.a.a},
$S:0}
C.bz2.prototype={
$0(){this.a.z=!0},
$S:0}
C.bz3.prototype={
$1(d){var w,v,u,t,s=this.a
if(!s.Q&&s.c!=null){w=s.a
v=w.e
u=w.f
w=A.bl(w.d,null)
if(w==null)w=0
t=A.a(["ADM"],x.s)
A.dy(s.a.c,"rastreios","ID de usu\xe1rio inv\xe1lido","logs",w,v,u,null,t,null)}},
$S:4}
C.bz4.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bz5.prototype={
$1(d){var w=this.b.h(0,J.L(J.e(d,"user_id")))
return J.f(w,this.a.x)},
$S:2}
C.bz6.prototype={
$2(d,e){var w,v="motorista",u=J.e(d,v),t=J.L(u==null?"":u).toLowerCase()
u=J.e(e,v)
w=J.L(u==null?"":u).toLowerCase()
return J.iQ(t,w)},
$S:20}
C.bz7.prototype={
$0(){var w=this.a
w.as=this.b
w.z=!1},
$S:0}
C.bz8.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(!r.Q&&r.c!=null){w=A.d(this.b)
v=r.a
u=v.e
t=v.f
v=A.bl(v.d,null)
if(v==null)v=0
s=A.a(["ADM"],x.s)
A.dy(r.a.c,"rastreios","Erro ao carregar dados: "+w,"logs",v,u,t,null,s,null)}},
$S:4}
C.bz9.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bz1.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"status")
if(r==null)r=""
w=J.d_(this.a,r)
v=s.h(d,"motorista")
u=this.b
t=!0
if(!J.d_(J.yM(v==null?"":v),u)){v=s.h(d,"cpf")
if(!J.d_(J.yM(v==null?"":v),u)){v=s.h(d,"placa_cavalo")
if(!J.d_(J.yM(v==null?"":v),u)){s=s.h(d,"tipo_rastreador")
s=J.d_(J.yM(s==null?"":s),u)}else s=t
t=s}}return w&&t},
$S:2}
C.bz_.prototype={
$1(d){var w=this.a.a
return new C.Ad(w.c,w.d,J.e(this.b,"id"),null)},
$S:z+1}
C.bz0.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.OZ()},
$S:23}
C.byZ.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.M(A.a([A.B(Am.d9,B.t,w,w),B.Z,R.dy],u),B.k,B.f,B.i,0,w),s=A.p('Excluir o rastreio de "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dE(A.a([A.cF(B.bo,new C.byX(d),A.dJ(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(R.cL,new C.byY(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.byX.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.byY.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.byW.prototype={
$0(){this.a.f.be(0,B.a_)},
$S:0}
C.byS.prototype={
$0(){var w=this.a
A.kh(new A.jj(w.aeO(this.b)))
w.aiJ("Mensagem copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.byT.prototype={
$0(){return this.a.G7(this.b)},
$S:0}
C.byU.prototype={
$0(){return this.a.aO0(this.b)},
$S:0}
C.byV.prototype={
$0(){var w=this.b,v=J.R(w)
return this.a.AB(v.h(w,"id"),v.h(w,"motorista"))},
$S:0}
C.byR.prototype={
$0(){this.a.f.be(0,B.a_)},
$S:0}
C.bzf.prototype={
$0(){var w=this.a
w.t(new C.bze(w))},
$S:0}
C.bze.prototype={
$0(){var w=this.a,v=w.w
w.w=!v
if(v)w.f.be(0,B.a_)},
$S:0}
C.bzg.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.t(8)
B.d.U(v,A.a([B.aL,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A_.ov,t,t,t),B.j,t,t,new A.G(B.t,t,t,u,t,t,B.m),t,t,t,G.Gv,t,t,t)],w))}return N.afY(A.M(v,B.k,B.f,B.T,0,t))},
$S:z+2}
C.bzh.prototype={
$2(d,e){var w,v,u
if(e.a!==B.kY||this.a.z)return B.bd
w=this.a
if(w.as.length===0)return w.b0a()
v=w.d
v===$&&A.b()
u=D.m_.gkh(D.m_)
return Ac.ag0(u.f2(u,new C.bzd(w,this.b),x.l).eH(0),v)},
$S:189}
C.bzd.prototype={
$1(d){var w,v=null,u=this.a,t=u.aen(d.b),s=t.length
if(s===0){u=this.b
s=u.cy
w=A.B(Af.q4,A.T(B.e.R(76.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255),v,60)
u=u.ok.y
u=u==null?v:u.aN(s)
return A.by(A.Y(A.a([w,B.R,A.p("Nenhum rastreio para "+d.a,v,v,v,v,v,u,v,v,v)],x.p),B.k,B.aB,B.i,0,B.n),v,v)}return Ag.jW(new C.bza(u,t),s,B.E,!1)},
$S:881}
C.bza.prototype={
$2(d,e){return this.a.aHf(this.b[e])},
$S:58}
C.bzi.prototype={
$0(){var w=this.a,v=A.dr(new C.bzb(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.bzc(w),x.P)},
$S:0}
C.bzb.prototype={
$1(d){var w=this.a.a
return new C.zk(w.c,w.d,null)},
$S:z+3}
C.bzc.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.OZ()},
$S:23};(function aliases(){var w=C.a_a.prototype
w.aBH=w.l
w=C.a_K.prototype
w.aCg=w.l
w=C.a0i.prototype
w.aCO=w.l
w=C.a0j.prototype
w.aCP=w.l})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.UJ.prototype,"gaIq","MX",0)
w(v,"gaIp","MV",0)
w(C.VX.prototype,"gaNC","NZ",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d3,[C.aDv,C.aDw,C.bcd,C.bc8,C.bce,C.boB,C.boC,C.boD,C.bow,C.boE,C.boF,C.bzk,C.bzl,C.bzj,C.bz2,C.bz4,C.bz7,C.bz9,C.byX,C.byY,C.byW,C.byS,C.byT,C.byU,C.byV,C.byR,C.bzf,C.bze,C.bzi])
v(A.Z,[C.zk,C.Ad,C.x2])
v(A.a9,[C.a_a,C.a_K,C.a0i])
u(C.UJ,C.a_a)
v(A.db,[C.bcc,C.bc9,C.bca,C.bcb,C.bc7,C.boA,C.box,C.boy,C.boz,C.bz3,C.bz5,C.bz8,C.bz1,C.bz_,C.bz0,C.byZ,C.bzg,C.bzd,C.bzb,C.bzc])
u(C.VX,C.a_K)
u(C.a0j,C.a0i)
u(C.apM,C.a0j)
v(A.f6,[C.bz6,C.bzh,C.bza])
w(C.a_a,A.cm)
w(C.a_K,A.cm)
w(C.a0i,A.cm)
w(C.a0j,A2.j0)})()
A.dA(b.typeUniverse,JSON.parse('{"zk":{"Z":[],"o":[]},"UJ":{"a9":["zk"]},"Ad":{"Z":[],"o":[]},"VX":{"a9":["Ad"]},"x2":{"Z":[],"o":[]},"apM":{"a9":["x2"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/rastreio/"}
var x=(function rtii(){var w=A.X
return{E:w("v<aQ>"),R:w("v<hv>"),t:w("v<V<h,@>>"),s:w("v<h>"),V:w("v<cX>"),p:w("v<o>"),w:w("aU<fk>"),D:w("K<V<h,@>>"),a:w("V<h,@>"),P:w("bH"),N:w("h"),Y:w("hS"),l:w("o"),q:w("f1"),y:w("N"),z:w("@"),S:w("z"),h:w("V<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Es=new A.aT(B.FC,1,B.q,-1)
D.a4n=new A.eV(D.Es,B.o,D.Es,B.o)
D.aae=new A.ow(16,null,null,null,null,A5.a8G,null)
D.adm=new A.ac(58123,"MaterialIcons",!0)
D.HU=new A.ac(62149,"MaterialIcons",!1)
D.qd=new A.ac(62298,"MaterialIcons",!1)
D.afL=new A.bv(B.hG,14,B.aG,null,null)
D.C4={CADASTRO:0,"EM PROCESSO":1,"AGUARDANDO O.C":2,FINALIZADO:3}
D.alf=w(["CADASTRO"],x.s)
D.atn=w(["EM PROCESSO"],x.s)
D.aof=w(["AGUARDANDO O.C"],x.s)
D.alH=w(["FINALIZADO"],x.s)
D.m_=new A.al(D.C4,[D.alf,D.atn,D.aof,D.alH],A.X("al<h,K<h>>"))
D.a7H=new A.O(1,1,0.6274509803921569,0,B.r)
D.axT=new A.al(D.C4,[B.fR,B.ie,D.a7H,B.Fs],A.X("al<h,O>"))
D.adW=new A.ac(61053,"MaterialIcons",!1)
D.adX=new A.ac(61105,"MaterialIcons",!1)
D.ae7=new A.ac(61713,"MaterialIcons",!1)
D.axU=new A.al(D.C4,[D.adW,D.adX,D.ae7,B.b2],A.X("al<h,ac>"))
D.Dh=new A.W(!0,B.aG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aIT=new A.W(!0,B.h,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aJ1=new A.W(!0,B.h,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLQ=new A.a7("Novo Rastreio",null,B.b1,null,null,null,null,null,null,null,null)
D.aLW=new A.a7("Editar Rastreio",null,B.b1,null,null,null,null,null,null,null,null)
D.aM3=new A.a7("CADASTRAR RASTREIO",null,A7.i_,null,null,null,null,null,null,null,null)
D.aMD=new A.a7("Novo rastreio",null,null,null,null,null,null,null,null,null,null)
D.aNX=new A.a7("Rastreio",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["HrLDmAIhfI2hleXfnng/0OC7S9E="]=a.current})($__dart_deferred_initializers__);