((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,H,T,M,U,V,W,X,Y,Z,A_,N,A0,A1,A2,C={
cbn(d){return A.kk("rastreio",new C.aDm(d),null,new C.aDn(d),!0)},
aCI(d){return C.caR(d)},
caR(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aCI=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aK("https://api-omnilog.omnyatech.com.br/api/rastreio/s",0,null)
t=4
r=new A.ai(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dC(f,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aCI)
case 7:q=a2
p=new A.ai(Date.now(),0,!1)
p.bn(r)
j=q
o=I.jg(A.b5(A.b4(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&I.Ej(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.by(n,!0,x.a)
u=j
w=1
break}catch(a0){m=A.J(a0)
j=A.at("Erro ao converter dados de rastreios: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar rastreios: "+A.b5(A.b4(j.e)).al(0,j.w)}l=g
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
return A.m($async$aCI,v)},
aDl(d,e){return C.cbm(d,e)},
cbm(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aDl=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aK(y.a+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dC(k,A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aDl)
case 7:q=g
p=new A.ai(Date.now(),0,!1)
p.bn(r)
m=q.b
if(m>=200&&m<300){m=q
o=I.jg(A.b5(A.b4(m.e)).al(0,m.w))
if(x.a.b(o))if(J.dA(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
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
return A.m($async$aDl,v)},
aCX(d,e){return C.cb3(d,e)},
cb3(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aCX=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a,0,null)
k=null
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f2(l,B.N.hq(d),n),$async$aCX)
case 7:k=g
q=new A.ai(Date.now(),0,!1)
q.bn(r)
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
o=I.jg(A.b5(A.b4(n.e)).al(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aCX,v)},
aDy(d,e,f){return C.cbu(d,e,f)},
cbu(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aDy=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aK(y.a+d,0,null)
t=4
r=new A.ai(Date.now(),0,!1)
n=x.N
n=A.C(["Content-Type","application/json","Authorization","Bearer "+e],n,n)
w=7
return A.c(A.nd(l,B.N.fV(f,null),n),$async$aDy)
case 7:q=h
p=new A.ai(Date.now(),0,!1)
p.bn(r)
n=q.b
if(n>=200&&n<300){u=!0
w=1
break}else{q.toString
n=q
A.b5(A.b4(n.e)).al(0,n.w)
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
return A.m($async$aDy,v)},
aD2(d,e){return C.cb9(d,e)},
cb9(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aD2=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aK(y.a+e,0,null)
u=3
s=new A.ai(Date.now(),0,!1)
o=x.N
w=6
return A.c(Ak.je(m,A.C(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aD2)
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
o=A.at("Erro ao deletar rastreio: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aD2,v)},
aDm:function aDm(d){this.a=d},
aDn:function aDn(d){this.a=d},
zi:function zi(d,e,f){this.c=d
this.d=e
this.a=f},
UG:function UG(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3){var _=this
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
bbP:function bbP(d,e){this.a=d
this.b=e},
bbO:function bbO(){},
bbL:function bbL(){},
bbM:function bbM(d,e){this.a=d
this.b=e},
bbK:function bbK(d,e){this.a=d
this.b=e},
bbN:function bbN(){},
bbJ:function bbJ(){},
bbQ:function bbQ(d){this.a=d},
a_7:function a_7(){},
Ab:function Ab(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
VU:function VU(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
bo7:function bo7(d){this.a=d},
bo8:function bo8(d,e){this.a=d
this.b=e},
bo9:function bo9(d){this.a=d},
bo6:function bo6(){},
bo3:function bo3(){},
bo4:function bo4(d,e){this.a=d
this.b=e},
bo2:function bo2(d,e){this.a=d
this.b=e},
bo5:function bo5(){},
boa:function boa(d){this.a=d},
bob:function bob(d){this.a=d},
a_H:function a_H(){},
chG(d,e,f,g){return new C.x0(e,f,g,d,null)},
x0:function x0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apI:function apI(d,e,f,g,h,i,j){var _=this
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
byR:function byR(d){this.a=d},
byS:function byS(d){this.a=d},
byQ:function byQ(d){this.a=d},
byz:function byz(d){this.a=d},
byA:function byA(d){this.a=d},
byB:function byB(d){this.a=d},
byC:function byC(d,e){this.a=d
this.b=e},
byD:function byD(){},
byE:function byE(d,e){this.a=d
this.b=e},
byF:function byF(d,e){this.a=d
this.b=e},
byG:function byG(d){this.a=d},
byy:function byy(d,e){this.a=d
this.b=e},
byw:function byw(d,e){this.a=d
this.b=e},
byx:function byx(d){this.a=d},
byv:function byv(d){this.a=d},
byt:function byt(d){this.a=d},
byu:function byu(d){this.a=d},
bys:function bys(d){this.a=d},
byo:function byo(d,e){this.a=d
this.b=e},
byp:function byp(d,e){this.a=d
this.b=e},
byq:function byq(d,e){this.a=d
this.b=e},
byr:function byr(d,e){this.a=d
this.b=e},
byn:function byn(d){this.a=d},
byM:function byM(d){this.a=d},
byL:function byL(d){this.a=d},
byN:function byN(d){this.a=d},
byO:function byO(d,e){this.a=d
this.b=e},
byK:function byK(d,e){this.a=d
this.b=e},
byH:function byH(d,e){this.a=d
this.b=e},
byP:function byP(d,e){this.a=d
this.b=e},
byI:function byI(d){this.a=d},
byJ:function byJ(d){this.a=d},
a0f:function a0f(){},
a0g:function a0g(){}},D,G,A3,A4,E,K,L,O,A5,A6,P,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,F,Af,Ag,Ah,Q,Ai,Aj,Ak,R,Al,Am,S,An,I,Ao
J=c[1]
A=c[0]
B=c[2]
H=c[101]
T=c[72]
M=c[156]
U=c[127]
V=c[92]
W=c[119]
X=c[60]
Y=c[89]
Z=c[177]
A_=c[122]
N=c[53]
A0=c[169]
A1=c[77]
A2=c[116]
C=a.updateHolder(c[12],C)
D=c[203]
G=c[107]
A3=c[50]
A4=c[207]
E=c[111]
K=c[155]
L=c[204]
O=c[109]
A5=c[118]
A6=c[170]
P=c[167]
A7=c[205]
A8=c[117]
A9=c[206]
Aa=c[48]
Ab=c[54]
Ac=c[70]
Ad=c[115]
Ae=c[123]
F=c[74]
Af=c[76]
Ag=c[75]
Ah=c[94]
Q=c[97]
Ai=c[113]
Aj=c[126]
Ak=c[78]
R=c[121]
Al=c[120]
Am=c[165]
S=c[95]
An=c[62]
I=c[69]
Ao=c[73]
C.zi.prototype={
a1(){var w=null,v=$.ag(),u=x.s
return new C.UG(new A.aT(w,x.w),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),new A.ad(B.q,v),A.jp(w,w,"###.###.###-##"),A.a(["SASCAR","ONIXSAT","OMNILINK"],u),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],u),A.a(["N\xc3O ESPELHADO","ESPELHADO"],u),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],u),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],u),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],u),w,w)}}
C.UG.prototype={
am(){this.aH()
this.CW.sag(0,"CADASTRO")},
l(){var w=this,v=w.e,u=v.B$=$.ag()
v.E$=0
v=w.f
v.B$=u
v.E$=0
v=w.r
v.B$=u
v.E$=0
v=w.w
v.B$=u
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
v=w.z
v.B$=u
v.E$=0
v=w.Q
v.B$=u
v.E$=0
v=w.as
v.B$=u
v.E$=0
v=w.at
v.B$=u
v.E$=0
v=w.ax
v.B$=u
v.E$=0
v=w.ay
v.B$=u
v.E$=0
v=w.ch
v.B$=u
v.E$=0
v=w.CW
v.B$=u
v.E$=0
w.aBB()},
MT(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
abE(d){return this.MT(d,!1)},
MU(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MU=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=x.N
w=3
return A.c(C.aCX(A.C(["dt_id",t.e.a.a,"motorista",t.f.a.a,"cpf",t.r.a.a,"placa_cavalo",t.w.a.a,"placa_reboque",t.x.a.a,"tipo_rastreador",t.y.a.a.toUpperCase(),"status_rastreador",t.z.a.a,"buonny",t.Q.a.a,"brk",t.as.a.a,"check_list",t.at.a.a,"id_rastreador",t.ax.a.a,"login_rast",t.ay.a.a,"pass_rast",t.ch.a.a,"status",t.CW.a.a,"user_id",t.a.d],s,s),t.a.c),$async$MU)
case 3:r=e
if(t.c==null){w=1
break}if(r){t.abE("Rastreio salvo com sucesso!")
s=t.c
s.toString
A.an(s,!1).aB(null)}else t.MT("Erro ao salvar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$MU,v)},
MS(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$MS=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=B.c.a8(t.r.a.a)
if(r.length===0){t.MT("Informe o CPF do motorista",!0)
w=1
break}w=3
return A.c(An.tG(r,t.a.c),$async$MS)
case 3:s=e
if(s==null){if(t.c==null){w=1
break}t.MT($.fY().a===B.c1?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.t(new C.bbP(t,s))
t.abE("Dados do motorista carregados")
case 1:return A.l(u,v)}})
return A.m($async$MS,v)},
MR(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=A.R(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.B(e,r,p,20)
r=A.bv(p,B.a7,p,B.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a0(B.U,A.p("*",p,p,p,p,p,A.R(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a0(B.U,A.p("opcional",p,p,p,p,p,A.R(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cH(!0,!1,d,r,!0,p,!1,p,p,f,p,B.at,p,1,p,!1,p,p,p,p,p,!1,p,s,B.Q,B.a8,p,h?new C.bbO():p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
Y3(d,e,f,g){return this.MR(d,e,f,g,!1)},
abD(d,e,f){return this.MR(d,e,null,f,!1)},
Al(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=d.a.a
s=s.length!==0?s:o
r=A.B(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.R(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bv(o,B.a7,o,B.bg,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a0(B.U,q,o),o,o,o,o,o)
q=A.a7(f).i("a3<1,bR<h>>")
q=A.H(new A.a3(f,new C.bbL(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dE(r,p,o,o,s,!0,q,o,new C.bbM(this,d),o,o,new C.bbN(),o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
aGh(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=A.a([p.cx],x.V)
r=A.R(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
r=A.ae(A.cH(!0,!1,p.r,A.bv(o,B.a7,o,B.b6,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"CPF do Motorista",!0,!0,!1,o,A.B(S.c2,w.cy,o,20),o,o,o,o,o,o,new A.a0(B.U,A.p("*",o,o,o,o,o,A.R(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),o,o,o,o,o),!0,o,!1,o,o,s,o,o,o,1,o,!1,o,o,o,o,o,!1,o,r,B.Q,B.a8,o,new C.bbJ()),1)
s=A.T(B.e.R(25.5),B.l.k()>>>16&255,B.l.k()>>>8&255,B.l.k()&255)
q=A.t(8)
return A.A(o,A.N(A.a([r,A.A(o,A.bk(o,o,o,A.B(B.be,B.l,o,o),o,o,p.gaId(),o,o,o,"Buscar motorista"),B.j,o,o,new A.G(s,o,o,q,o,o,B.m),o,o,Q.cU,o,o,o,o)],x.p),B.k,B.f,B.i,0,o),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
I(d){var w=this,v=null,u=A.w(d),t=u.ax.a===B.u,s=t?B.aF:B.h,r=x.V
return A.cj(A.cB(v,s,v,v,0,v,v,A.bk(v,v,v,A.B(B.d7,t?B.h:B.l,v,v),v,v,new C.bbQ(d),v,v,v,v),D.aLM,v),u.fx,A.cR(A.eb(v,A.Y(A.a([new A.a0(E.bz,A.p("Informa\xe7\xf5es do Motorista",v,v,v,v,v,B.ax,v,v,v),v),w.aGh(),w.MR(w.f,B.aN,A.a([new F.cm()],r),"Motorista",!0),new A.a0(E.bz,A.p("Informa\xe7\xf5es do Ve\xedculo",v,v,v,v,v,B.ax,v,v,v),v),w.Y3(w.e,M.h_,A.a([new F.cm()],r),"DT ID"),w.Y3(w.w,H.hI,A.a([new F.cm(),new A.jo(7,v)],r),"Placa do Cavalo"),w.Y3(w.x,H.eI,A.a([new F.cm(),new A.jo(7,v)],r),"Placa do Reboque"),new A.a0(E.bz,A.p("Informa\xe7\xf5es do Rastreador",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.y,D.qa,w.cy,"Tipo de Rastreador",!0),w.Al(w.z,D.HR,w.dx,"Status do Rastreador",!0),w.MR(w.ax,K.eJ,A.a([new F.cm()],r),"ID do Rastreador",!0),w.abD(w.ay,B.aN,"Login do Rastreador"),w.abD(w.ch,B.cG,"Senha do Rastreador"),new A.a0(E.bz,A.p("Status das An\xe1lises",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.Q,G.jW,w.dy,"GR CIA",!0),w.Al(w.as,B.c3,w.db,"BRK",!0),w.Al(w.at,L.q5,w.fr,"Check-list",!0),new A.a0(E.bz,A.p("Status Geral",v,v,v,v,v,B.ax,v,v,v),v),w.Al(w.CW,O.fy,w.fx,"Status",!0),B.bu,A.A(v,A.dQ(D.aLZ,w.gaIe(),A.c4(v,v,B.F,v,v,v,0,v,v,B.h,v,v,v,v,new A.am(A.t(12),B.o),v,v,v,v,v)),B.j,v,v,v,v,50,B.aD,v,v,v,1/0)],x.p),B.z,B.f,B.i,0,B.n),w.d),v,B.K,B.E,v,v,B.ag),v,v,v)}}
C.a_7.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.Ab.prototype={
a1(){var w=$.ag(),v=x.s
return new C.VU(new A.aT(null,x.w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),new A.ad(B.q,w),A.a(["SASCAR","ONIXSAT","OMNILINK"],v),A.a(["N\xc3O ESPELHADO","ESPELHADO"],v),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],v),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],v),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],v),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],v),null,null)}}
C.VU.prototype={
am(){this.aH()
this.NU()},
l(){var w=this,v=w.f,u=v.B$=$.ag()
v.E$=0
v=w.r
v.B$=u
v.E$=0
v=w.w
v.B$=u
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
v=w.z
v.B$=u
v.E$=0
v=w.Q
v.B$=u
v.E$=0
v=w.as
v.B$=u
v.E$=0
v=w.at
v.B$=u
v.E$=0
v=w.ax
v.B$=u
v.E$=0
v=w.ay
v.B$=u
v.E$=0
v=w.ch
v.B$=u
v.E$=0
v=w.CW
v.B$=u
v.E$=0
v=w.cx
v.B$=u
v.E$=0
w.aCa()},
NV(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aNo(d){return this.NV(d,!1)},
NU(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NU=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(C.aDl(o.f,o.c),$async$NU)
case 7:q=e
if(q==null){if(r.c==null){w=1
break}r.NV("Erro: N\xe3o foi poss\xedvel carregar os dados.",!0)
A.ex(B.aO,new C.bo7(r),x.P)
w=1
break}A.d(q)
r.t(new C.bo8(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.J(m)
A.d(p)
if(r.c==null){w=1
break}r.NV("Erro: "+A.d(p),!0)
r.t(new C.bo9(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$NU,v)},
NW(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$NW=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gY().es()){w=1
break}s=x.N
r=A.C(["dt_id",t.f.a.a,"motorista",t.r.a.a,"cpf",t.w.a.a,"placa_cavalo",t.x.a.a,"placa_reboque",t.y.a.a,"tipo_rastreador",t.z.a.a.toUpperCase(),"status_rastreador",t.Q.a.a,"buonny",t.as.a.a,"brk",t.at.a.a,"check_list",t.ax.a.a,"id_rastreador",t.ay.a.a,"login_rast",t.ch.a.a,"pass_rast",t.CW.a.a,"status",t.cx.a.a,"user_id",t.a.d],s,s)
s=t.a
w=3
return A.c(C.aDy(s.f,s.c,r),$async$NW)
case 3:q=e
if(t.c==null){w=1
break}if(q){t.aNo("Rastreio atualizado com sucesso!")
s=t.c
s.toString
A.an(s,!1).aB(null)}else t.NV("Erro ao atualizar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$NW,v)},
AM(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
v=w.ax.a===B.u
o=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=A.R(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.B(e,r,p,20)
r=A.bv(p,B.a7,p,B.b6,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a0(B.U,A.p("*",p,p,p,p,p,A.R(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a0(B.U,A.p("opcional",p,p,p,p,p,A.R(p,p,r,p,p,p,p,p,p,p,p,12,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cH(!0,!1,d,r,!0,p,!1,p,p,f,p,B.at,p,1,p,!1,p,p,p,p,p,!1,p,s,B.Q,B.a8,p,h?new C.bo6():p),B.j,p,p,new A.G(o,p,t,u,p,p,B.m),p,p,B.W,p,p,p,p)},
adO(d,e,f,g){return this.AM(d,e,f,g,!1)},
adN(d,e,f){return this.AM(d,e,null,f,!1)},
AL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.w(n)
v=w.ax.a===B.u
n=v?B.A:B.X
u=A.t(12)
t=A.aO(v?B.I:B.O,B.p,1)
s=d.a.a
s=s.length!==0?s:o
r=A.B(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.R(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bv(o,B.a7,o,B.bg,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a0(B.U,q,o),o,o,o,o,o)
q=A.a7(f).i("a3<1,bR<h>>")
q=A.H(new A.a3(f,new C.bo3(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dE(r,p,o,o,s,!0,q,o,new C.bo4(this,d),o,o,new C.bo5(),o,x.N),B.j,o,o,new A.G(n,o,t,u,o,o,B.m),o,o,B.W,o,o,o,o)},
I(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=A.w(a7),a5=a4.ax.a===B.u,a6=a5?B.aF:B.h
a6=A.cB(a3,a6,a3,a3,0,a3,a3,A.bk(a3,a3,a3,A.B(B.d7,a5?B.h:B.l,a3,a3),a3,a3,new C.boa(a7),a3,a3,a3,a3),D.aLS,a3)
if(a2.e)w=B.bd
else{w=A.p("Informa\xe7\xf5es do Motorista",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
v=x.V
u=a2.AM(a2.r,B.aN,A.a([new F.cm()],v),"Motorista",!0)
t=a2.AM(a2.w,S.c2,A.a([$.ru()],v),"CPF",!0)
s=A.p("Informa\xe7\xf5es do Ve\xedculo",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
r=a2.adO(a2.f,M.h_,A.a([new F.cm()],v),"DT ID")
q=a2.AM(a2.x,H.hI,A.a([new F.cm(),new A.jo(7,a3)],v),"Placa do Cavalo",!0)
p=a2.adO(a2.y,H.eI,A.a([new F.cm(),new A.jo(7,a3)],v),"Placa do Reboque")
o=A.p("Informa\xe7\xf5es do Rastreador",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
n=a2.AL(a2.z,D.qa,a2.cy,"Tipo de Rastreador",!0)
m=a2.AL(a2.Q,D.HR,a2.db,"Status do Rastreador",!0)
v=a2.AM(a2.ay,K.eJ,A.a([new F.cm()],v),"ID do Rastreador",!0)
l=a2.adN(a2.ch,B.aN,"Login do Rastreador")
k=a2.adN(a2.CW,B.cG,"Senha do Rastreador")
j=A.p("Status das An\xe1lises",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
i=a2.AL(a2.as,G.jW,a2.dx,"GR CIA",!0)
h=a2.AL(a2.at,B.c3,a2.dy,"BRK",!0)
g=a2.AL(a2.ax,L.q5,a2.fr,"Check-list",!0)
f=A.p("Status Geral",a3,a3,a3,a3,a3,B.ax,a3,a3,a3)
e=a2.AL(a2.cx,O.fy,a2.fx,"Status",!0)
d=a4.cy
a0=A.T(B.e.R(76.5),d.k()>>>16&255,d.k()>>>8&255,d.k()&255)
a1=x.p
a1=A.cR(A.eb(a3,A.Y(A.a([new A.a0(E.bz,w,a3),u,t,new A.a0(E.bz,s,a3),r,q,p,new A.a0(E.bz,o,a3),n,m,v,l,k,new A.a0(E.bz,j,a3),i,h,g,new A.a0(E.bz,f,a3),e,B.bu,A.N(A.a([A.ae(A.A(a3,A.GX(B.bo,new C.bob(a7),A.qA(a3,a3,a3,a3,a3,a3,a3,a3,a3,d,a3,a3,a3,a3,new A.am(A.t(12),B.o),new A.aS(a0,1,B.p,-1),a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,Q.cU,a3,a3,a3,a3),1),A.ae(A.A(a3,A.dQ(A5.xa,a2.gaNp(),A.c4(a3,a3,B.F,a3,a3,a3,0,a3,a3,B.h,a3,a3,a3,a3,new A.am(A.t(12),B.o),a3,a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,W.il,a3,a3,a3,a3),1)],a1),B.k,B.f,B.i,0,a3)],a1),B.z,B.f,B.i,0,B.n),a2.d),a3,B.K,B.E,a3,a3,B.ag)
w=a1}return A.cj(a6,a4.fx,w,a3,a3,a3)}}
C.a_H.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.x0.prototype={
a1(){var w=null,v=x.N
return new C.apI(new A.ad(B.q,$.ag()),A.D(v,v),A.a([],x.t),w,w,w,w)}}
C.apI.prototype={
b8z(){var w,v,u,t=A.D(x.N,x.S)
for(w=D.m_.gkh(D.m_),w=w.ga4(w);w.v();){v=w.gN(w)
u=this.aej(v.b)
t.m(0,v.a,u.length)}return t},
am(){var w=this
w.aH()
w.d=X.SJ(null,0,4,w)
w.e=w.OW()
w.lD(A.cQ(["rastreio","usuarios"],x.N),new C.byR(w))
w.f.ae(0,new C.byS(w))},
l(){var w,v=this
v.Q=!0
w=v.d
w===$&&A.b()
w.l()
w=v.f
w.B$=$.ag()
w.E$=0
v.aCJ()},
PP(d){if(!this.Q&&this.c!=null)this.t(d)},
Px(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.N(A.a([A.B(e?B.av:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c1(u,u,u,v,B.an,B.x,u,w,u,B.aO,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aiE(d){return this.Px(d,!1)},
xx(d){return this.aWX(d)},
OW(){return this.xx(!1)},
aWX(a2){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$xx=A.j(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:if(r.c==null){w=1
break}if(!a2)r.PP(new C.byz(r))
t=4
w=7
return A.c(A3.Ei(r.a.c,!0),$async$xx)
case 7:q=a4
p=A.bl(r.a.d,null)
h=r.y
h.a7(0)
for(g=J.bd(q);g.v();){o=g.gN(g)
f=J.L(J.e(o,"id"))
e=J.e(o,"name")
h.m(0,f,e==null?"Desconhecido":e)}if(p==null){if(r.c!=null)$.az.ry$.push(new C.byA(r))
r.PP(new C.byB(r))
w=1
break}w=8
return A.c(A.mn(p,r.a.c),$async$xx)
case 8:n=a4
if(r.c==null){w=1
break}h=J.e(n,"filial_id")
r.x=h==null?null:J.L(h)
w=9
return A.c(C.cbn(r.a.c),$async$xx)
case 9:m=a4
if(r.c==null){w=1
break}h=x.N
l=A.D(h,h)
for(h=J.bd(q);h.v();){k=h.gN(h)
g=J.L(J.e(k,"id"))
f=J.e(k,"filial_id")
f=f==null?null:J.L(f)
if(f==null)f=""
J.aY(l,g,f)}h=J.eg(m,new C.byC(r,l))
d=A.H(h,h.$ti.i("u.E"))
j=d
J.nf(j,new C.byD())
r.PP(new C.byE(r,j))
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.J(a1)
if(r.c!=null)$.az.ry$.push(new C.byF(r,i))
r.PP(new C.byG(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xx,v)},
aej(d){var w=this.r,v=this.as,u=A.a7(v).i("au<1>")
w=A.H(new A.au(v,new C.byy(d,w.toLowerCase()),u),u.i("u.E"))
return w},
aeK(d){var w,v,u,t,s,r=J.S(d),q=r.h(d,"placa_reboque"),p=B.c.a8(J.L(q==null?"":q))
q=r.h(d,"dt_id")
q=A.d(q==null?"":q)
w=r.h(d,"motorista")
w=A.d(w==null?"":w)
v=this.aiD(r.h(d,"cpf"))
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
aiD(d){var w,v
if(d==null||d.length===0)return""
w=A.aF("\\D",!0,!1)
v=A.ba(d,w,"")
if(v.length===11)return B.c.af(v,0,3)+"."+B.c.af(v,3,6)+"."+B.c.af(v,6,9)+"-"+B.c.d9(v,9)
return d},
G5(d){return this.aO1(d)},
aO1(d){var w=0,v=A.n(x.H),u=this,t
var $async$G5=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=A.iI(4,"https://wa.me/?text="+u.aeK(d),B.aZ,!1)
w=5
return A.c(T.kL(A.aK(t,0,null)),$async$G5)
case 5:w=f?2:4
break
case 2:w=6
return A.c(Ag.jB(A.aK(t,0,null),Ah.e7),$async$G5)
case 6:w=3
break
case 4:u.Px("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 3:return A.l(null,v)}})
return A.m($async$G5,v)},
aNO(d){var w,v,u=this
if(u.a.f==="TST"){u.Px("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para editar rastreios",!0)
return}w=u.c
w.toString
v=A.dq(new C.byw(u,d),null,x.z)
A.an(w,!1).eh(v).bG(new C.byx(u),x.P)},
AB(d,e){return this.aLI(d,e)},
aLI(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$AB=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(t.a.f==="TST"){t.Px("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para excluir rastreios",!0)
w=1
break}s=t.c
s.toString
w=5
return A.c(A.dt(null,null,!0,null,new C.byv(e),s,null,!0,x.y),$async$AB)
case 5:w=g===!0&&t.c!=null&&!t.Q?3:4
break
case 3:w=6
return A.c(C.aD2(t.a.c,d),$async$AB)
case 6:t.aiE("Rastreio exclu\xeddo com sucesso")
w=!t.Q&&t.c!=null?7:8
break
case 7:w=9
return A.c(t.OW(),$async$AB)
case 9:case 8:case 4:case 1:return A.l(u,v)}})
return A.m($async$AB,v)},
b_Y(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=A.t(12)
v=w.go
v=A.a([new A.aQ(0,B.Y,A.T(13,v.k()>>>16&255,v.k()>>>8&255,v.k()&255),B.aJ,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aN(w.cy)
r=w.k2.f
q=A.B(B.be,r,p,p)
return A.io(p,A.h7(p,B.aX,!1,p,!0,B.x,p,A.hn(),u,p,p,p,p,p,2,A.bv(p,B.a7,p,Y.dG,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista, placa ou rastreador...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bk(p,p,p,A.B(Ai.d8,r,p,p),p,p,new C.bys(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bK,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bs,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a8,p,p,p,p),p,B.ah,new A.G(w.at,p,p,o,v,p,B.m),B.P,p,p,B.E,p)},
aH5(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=a4.c
a6.toString
w=A.w(a6)
a6=J.S(a7)
v=a6.h(a7,"status")
if(v==null)v=""
u=D.axS.h(0,v)
if(u==null)u=B.bB
t=D.axT.h(0,v)
if(t==null)t=D.adk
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
k=A.aO(A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),B.p,1)
j=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
i=A.t(12)
i=A.A(a5,A.B(t,B.h,a5,28),B.j,a5,a5,new A.G(j,a5,a5,i,a5,a5,B.m),a5,50,a5,a5,a5,a5,50)
j=w.ok.w
j=A.ae(A.p(s,a5,a5,a5,a5,a5,j==null?a5:j.vN(B.h,B.am),a5,a5,a5),1)
h=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255)
g=A.t(12)
f=x.p
g=A.A(a5,A.N(A.a([i,B.bI,A.ae(A.Y(A.a([A.N(A.a([j,A.A(a5,A.p(v,a5,a5,a5,a5,a5,Am.ot,a5,a5,a5),B.j,a5,a5,new A.G(h,a5,a5,g,a5,a5,B.m),a5,a5,a5,B.cb,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.bv,A.p("DT: "+A.d(r),a5,a5,a5,a5,a5,D.Df,a5,a5,a5),A.p(q,a5,a5,a5,a5,a5,D.Df,a5,a5,a5)],f),B.z,B.f,B.i,0,B.n),1)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,a5,a5,a5,a5,B.E,a5,a5,a5)
h=B.e.R(25.5)
j=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
i=a4.xB(B.aN,"CPF",a4.aiD(a6.h(a7,"cpf")))
e=a4.xB(D.qa,"Rastreador",A.d(p)+" ("+A.d(o)+")")
d=a6.h(a7,"buonny")
d=a4.xB(G.jW,"GR CIA",d==null?"":d)
a0=a6.h(a7,"brk")
a0=a4.xB(B.c3,"BRK",a0==null?"":a0)
a1=a6.h(a7,"check_list")
a1=a4.xB(L.q5,"Check-list",a1==null?"":a1)
a2=a6.h(a7,"id_rastreador")
a2=a4.aiC(K.eJ,!0,"ID Rastreador",a2==null?"":a2)
a3=a6.h(a7,"login_rast")
a3=a4.xB(B.aN,"Login",a3==null?"":a3)
a6=a6.h(a7,"pass_rast")
a6=A.A(a5,A.Y(A.a([i,e,d,a0,a1,D.aad,a2,a3,a4.xB(B.cG,"Senha",a6==null?"":a6)],f),B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.G(j,a5,a5,a5,a5,a5,B.m),a5,a5,a5,B.E,a5,a5,a5)
j=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j=A.a([g,a6,A.A(a5,A.N(A.a([D.afJ,B.Z,A.p("Respons\xe1vel: "+m,a5,a5,a5,a5,a5,D.aIZ,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,new A.G(j,a5,D.a4l,a5,a5,a5,B.m),a5,a5,a5,B.bg,a5,a5,a5)],f)
if(a4.a.f!=="TST"){a6=A.T(h,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j.push(A.A(a5,A.N(A.a([a4.Pw(B.h,U.jU,"Copiar",new C.byo(a4,a7)),a4.Pw(B.h,V.jV,"WhatsApp",new C.byp(a4,a7)),a4.Pw(B.h,Aj.f1,"Editar",new C.byq(a4,a7)),a4.Pw(B.h,A2.el,"Excluir",new C.byr(a4,a7))],f),B.k,B.j5,B.i,0,a5),B.j,a5,a5,new A.G(a6,a5,a5,P.oR,a5,a5,B.m),a5,a5,a5,B.aI,a5,a5,a5))}else{a6=A.T(13,B.J.k()>>>16&255,B.J.k()>>>8&255,B.J.k()&255)
j.push(A.A(a5,A.bx(A.p("Modo somente leitura",a5,a5,a5,a5,a5,A.R(a5,a5,A.T(B.e.R(127.5),B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),a5,a5,a5,a5,a5,a5,a5,a5,10,B.bY,a5,a5,a5,a5,!0,a5,a5,a5,a5,a5,a5,a5,a5),a5,a5,a5),a5,a5),B.j,a5,a5,new A.G(a6,a5,a5,P.oR,a5,a5,B.m),a5,a5,a5,B.aI,a5,a5,a5))}return A.A(a5,A.cL(!1,B.P,!0,n,A.A(a5,A.Y(j,B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.G(a5,a5,k,l,a5,a5,B.m),a5,a5,a5,a5,a5,a5,a5),B.j,u,2,a5,a5,a5,a5,a5,B.aQ),B.j,a5,a5,a5,a5,a5,B.W,a5,a5,a5,a5)},
aiC(d,e,f,g){var w,v,u=null
if(g.length===0)return B.b9
w=A.B(d,B.aH,u,14)
v=A.et(u,u,u,u,u,u,u,u,u,A7.a1D,f+": ")
return new A.a0(B.l5,A.N(A.a([w,B.Z,A.ae(A.Ry(u,u,u,B.dX,u,u,!0,u,A.et(A.a([v,A.et(u,u,u,u,u,u,u,u,u,A.R(u,u,B.h,u,u,u,u,u,u,u,u,u,u,u,e?B.R:B.aa,u,u,!0,u,u,u,u,u,u,u,u),g)],x.R),u,u,u,u,u,u,u,u,D.Df,u),B.Q,u,u,B.aT,B.bx),1)],x.p),B.z,B.f,B.i,0,u),u)},
xB(d,e,f){return this.aiC(d,!1,e,f)},
Pw(d,e,f,g){var w=null,v=A.T(51,B.h.k()>>>16&255,B.h.k()>>>8&255,B.h.k()&255),u=A.t(8)
return A.ae(A.A(w,A.cL(!1,B.P,!0,w,A.cO(!1,A.t(8),!0,new A.a0(Z.pJ,A.Y(A.a([A.B(e,B.h,w,16),B.cY,A.p(f,w,1,B.aw,w,w,D.aIQ,w,w,w)],x.p),B.k,B.f,B.V,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.L,0,w,w,w,w,w,B.aQ),B.j,w,w,new A.G(v,w,w,u,w,w,B.m),w,w,A8.pH,w,w,w,w),1)},
b_X(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.w(o)
o=this.r.length===0
v=!o
u=v?A0.f0:D.qa
t=w.cy
u=A.B(u,A.T(B.e.R(76.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255),p,80)
s=v?"Nenhum rastreio encontrado":"Nenhum rastreio cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.S,A.p(s,p,p,p,p,p,q==null?p:q.aN(t),p,p,p),B.a4],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando o primeiro rastreio",p,p,p,p,p,o==null?p:o.aN(A.T(B.e.R(178.5),t.k()>>>16&255,t.k()>>>8&255,t.k()&255)),p,p,p))}if(v)u.push(A.fF(B.dH,A9.ov,new C.byn(this),p))
return A.bx(A.Y(u,B.k,B.aB,B.i,0,B.n),p,p)},
I(d){var w,v,u=this,t=null,s=A.w(d),r=s.ax.a===B.u,q=u.b8z(),p=r?B.aF:B.h,o=u.w?B.cO:B.be,n=x.p
o=A.a([A.bk(t,t,t,A.B(o,r?B.h:B.l,t,t),t,t,new C.byM(u),t,t,t,t)],n)
n=A.a([],n)
if(u.w)n.push(u.b_Y())
w=u.d
w===$&&A.b()
v=D.m_.gdE(D.m_)
v=A.ft(v,new C.byN(q),A.x(v).i("u.E"),x.Y)
v=A.H(v,A.x(v).i("u.E"))
n.push(N.afW(w,t,B.l,!0,B.l,t,t,v,s.cy,t))
p=A.cB(o,p,new Aa.Hi(A.Y(n,B.k,B.f,B.V,0,B.n),G.a10,t),t,0,t,t,t,D.aNR,t)
o=u.e
o===$&&A.b()
o=A.kX(new C.byO(u,s),o,x.H)
n=u.a.f==="TST"?t:Ac.oC(B.l,Ad.e6,D.aMy,new C.byP(u,d))
return A.cj(p,s.fx,o,t,t,n)}}
C.a0f.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.a0g.prototype={
l(){var w=this.fs$
if(w!=null)w.aR(0)
w=this.fq$
if(w!=null)w.aR(0)
this.aCI()}}
var z=a.updateTypes(["ah<~>()","Ab(Q)","hS(h)","zi(Q)"])
C.aDm.prototype={
$0(){return C.aCI(this.a)},
$S:17}
C.aDn.prototype={
$0(){return Ao.rq("/rastreio/s",this.a)},
$S:17}
C.bbP.prototype={
$0(){var w=this.a,v=this.b,u=J.S(v),t=u.h(v,"nome")
if(t==null)t=""
w.f.sag(0,t)
t=u.h(v,"cpf")
if(t==null)t=""
w.r.sag(0,t)
t=u.h(v,"placa_cavalo")
if(t==null)t=""
w.w.sag(0,t)
t=u.h(v,"placa_reboque")
if(t==null)t=""
w.x.sag(0,t)
v=u.h(v,"rastreador")
if(v==null)v=""
w.y.sag(0,v)},
$S:0}
C.bbO.prototype={
$1(d){if(d==null||B.c.a8(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bbL.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.bbM.prototype={
$1(d){this.a.t(new C.bbK(this.b,d))},
$S:11}
C.bbK.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.sag(0,w)},
$S:0}
C.bbN.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bbJ.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bbQ.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bo7.prototype={
$0(){var w=this.a.c
if(w!=null)A.an(w,!1).aB(null)},
$S:14}
C.bo8.prototype={
$0(){var w=null,v=this.a,u=this.b,t=J.S(u),s=t.h(u,"dt_id")
s=s==null?w:J.L(s)
if(s==null)s=""
v.f.sag(0,s)
s=t.h(u,"motorista")
s=s==null?w:J.L(s)
if(s==null)s=""
v.r.sag(0,s)
s=t.h(u,"cpf")
s=s==null?w:J.L(s)
if(s==null)s=""
v.w.sag(0,s)
s=t.h(u,"placa_cavalo")
s=s==null?w:J.L(s)
if(s==null)s=""
v.x.sag(0,s)
s=t.h(u,"placa_reboque")
s=s==null?w:J.L(s)
if(s==null)s=""
v.y.sag(0,s)
s=t.h(u,"tipo_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.z.sag(0,s)
s=t.h(u,"status_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.Q.sag(0,s)
s=t.h(u,"buonny")
s=s==null?w:J.L(s)
if(s==null)s=""
v.as.sag(0,s)
s=t.h(u,"brk")
s=s==null?w:J.L(s)
if(s==null)s=""
v.at.sag(0,s)
s=t.h(u,"check_list")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ax.sag(0,s)
s=t.h(u,"id_rastreador")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ay.sag(0,s)
s=t.h(u,"login_rast")
s=s==null?w:J.L(s)
if(s==null)s=""
v.ch.sag(0,s)
s=t.h(u,"pass_rast")
s=s==null?w:J.L(s)
if(s==null)s=""
v.CW.sag(0,s)
u=t.h(u,"status")
u=u==null?w:J.L(u)
if(u==null)u=""
v.cx.sag(0,u)
v.e=!1},
$S:0}
C.bo9.prototype={
$0(){this.a.e=!1},
$S:0}
C.bo6.prototype={
$1(d){if(d==null||B.c.a8(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bo3.prototype={
$1(d){var w=null
return A.cw(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:21}
C.bo4.prototype={
$1(d){this.a.t(new C.bo2(this.b,d))},
$S:11}
C.bo2.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.sag(0,w)},
$S:0}
C.bo5.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.boa.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bob.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.byR.prototype={
$0(){return this.a.xx(!0)},
$S:8}
C.byS.prototype={
$0(){var w=this.a
w.t(new C.byQ(w))},
$S:0}
C.byQ.prototype={
$0(){var w=this.a
w.r=w.f.a.a},
$S:0}
C.byz.prototype={
$0(){this.a.z=!0},
$S:0}
C.byA.prototype={
$1(d){var w,v,u,t,s=this.a
if(!s.Q&&s.c!=null){w=s.a
v=w.e
u=w.f
w=A.bl(w.d,null)
if(w==null)w=0
t=A.a(["ADM"],x.s)
A.dx(s.a.c,"rastreios","ID de usu\xe1rio inv\xe1lido","logs",w,v,u,null,t,null)}},
$S:4}
C.byB.prototype={
$0(){return this.a.z=!1},
$S:0}
C.byC.prototype={
$1(d){var w=this.b.h(0,J.L(J.e(d,"user_id")))
return J.f(w,this.a.x)},
$S:2}
C.byD.prototype={
$2(d,e){var w,v="motorista",u=J.e(d,v),t=J.L(u==null?"":u).toLowerCase()
u=J.e(e,v)
w=J.L(u==null?"":u).toLowerCase()
return J.iP(t,w)},
$S:20}
C.byE.prototype={
$0(){var w=this.a
w.as=this.b
w.z=!1},
$S:0}
C.byF.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(!r.Q&&r.c!=null){w=A.d(this.b)
v=r.a
u=v.e
t=v.f
v=A.bl(v.d,null)
if(v==null)v=0
s=A.a(["ADM"],x.s)
A.dx(r.a.c,"rastreios","Erro ao carregar dados: "+w,"logs",v,u,t,null,s,null)}},
$S:4}
C.byG.prototype={
$0(){return this.a.z=!1},
$S:0}
C.byy.prototype={
$1(d){var w,v,u,t,s=J.S(d),r=s.h(d,"status")
if(r==null)r=""
w=J.cZ(this.a,r)
v=s.h(d,"motorista")
u=this.b
t=!0
if(!J.cZ(J.yK(v==null?"":v),u)){v=s.h(d,"cpf")
if(!J.cZ(J.yK(v==null?"":v),u)){v=s.h(d,"placa_cavalo")
if(!J.cZ(J.yK(v==null?"":v),u)){s=s.h(d,"tipo_rastreador")
s=J.cZ(J.yK(s==null?"":s),u)}else s=t
t=s}}return w&&t},
$S:2}
C.byw.prototype={
$1(d){var w=this.a.a
return new C.Ab(w.c,w.d,J.e(this.b,"id"),null)},
$S:z+1}
C.byx.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.OW()},
$S:22}
C.byv.prototype={
$1(d){var w=null,v=A.t(20),u=x.p,t=A.N(A.a([A.B(Al.d9,B.t,w,w),B.Z,R.dy],u),B.k,B.f,B.i,0,w),s=A.p('Excluir o rastreio de "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dD(A.a([A.cE(B.bo,new C.byt(d),A.dI(w,w,w,w,w,w,w,w,w,A.w(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dQ(R.cK,new C.byu(d),A.c4(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.t(8),B.o),w,w,w,w,w))],u),w,s,new A.am(v,B.o),t)},
$S:13}
C.byt.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.byu.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bys.prototype={
$0(){this.a.f.be(0,B.a_)},
$S:0}
C.byo.prototype={
$0(){var w=this.a
A.kh(new A.jj(w.aeK(this.b)))
w.aiE("Mensagem copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.byp.prototype={
$0(){return this.a.G5(this.b)},
$S:0}
C.byq.prototype={
$0(){return this.a.aNO(this.b)},
$S:0}
C.byr.prototype={
$0(){var w=this.b,v=J.S(w)
return this.a.AB(v.h(w,"id"),v.h(w,"motorista"))},
$S:0}
C.byn.prototype={
$0(){this.a.f.be(0,B.a_)},
$S:0}
C.byM.prototype={
$0(){var w=this.a
w.t(new C.byL(w))},
$S:0}
C.byL.prototype={
$0(){var w=this.a,v=w.w
w.w=!v
if(v)w.f.be(0,B.a_)},
$S:0}
C.byN.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.t(8)
B.d.U(v,A.a([B.aP,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A_.os,t,t,t),B.j,t,t,new A.G(B.t,t,t,u,t,t,B.m),t,t,t,G.Gs,t,t,t)],w))}return N.afV(A.N(v,B.k,B.f,B.V,0,t))},
$S:z+2}
C.byO.prototype={
$2(d,e){var w,v,u
if(e.a!==B.kY||this.a.z)return B.bd
w=this.a
if(w.as.length===0)return w.b_X()
v=w.d
v===$&&A.b()
u=D.m_.gkh(D.m_)
return Ab.afY(u.f2(u,new C.byK(w,this.b),x.l).eH(0),v)},
$S:193}
C.byK.prototype={
$1(d){var w,v=null,u=this.a,t=u.aej(d.b),s=t.length
if(s===0){u=this.b
s=u.cy
w=A.B(Ae.q1,A.T(B.e.R(76.5),s.k()>>>16&255,s.k()>>>8&255,s.k()&255),v,60)
u=u.ok.y
u=u==null?v:u.aN(s)
return A.bx(A.Y(A.a([w,B.S,A.p("Nenhum rastreio para "+d.a,v,v,v,v,v,u,v,v,v)],x.p),B.k,B.aB,B.i,0,B.n),v,v)}return Af.jW(new C.byH(u,t),s,B.E,!1)},
$S:881}
C.byH.prototype={
$2(d,e){return this.a.aH5(this.b[e])},
$S:58}
C.byP.prototype={
$0(){var w=this.a,v=A.dq(new C.byI(w),null,x.z)
A.an(this.b,!1).eh(v).bG(new C.byJ(w),x.P)},
$S:0}
C.byI.prototype={
$1(d){var w=this.a.a
return new C.zi(w.c,w.d,null)},
$S:z+3}
C.byJ.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.OW()},
$S:22};(function aliases(){var w=C.a_7.prototype
w.aBB=w.l
w=C.a_H.prototype
w.aCa=w.l
w=C.a0f.prototype
w.aCI=w.l
w=C.a0g.prototype
w.aCJ=w.l})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.UG.prototype,"gaIe","MU",0)
w(v,"gaId","MS",0)
w(C.VU.prototype,"gaNp","NW",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d2,[C.aDm,C.aDn,C.bbP,C.bbK,C.bbQ,C.bo7,C.bo8,C.bo9,C.bo2,C.boa,C.bob,C.byR,C.byS,C.byQ,C.byz,C.byB,C.byE,C.byG,C.byt,C.byu,C.bys,C.byo,C.byp,C.byq,C.byr,C.byn,C.byM,C.byL,C.byP])
v(A.X,[C.zi,C.Ab,C.x0])
v(A.a9,[C.a_7,C.a_H,C.a0f])
u(C.UG,C.a_7)
v(A.db,[C.bbO,C.bbL,C.bbM,C.bbN,C.bbJ,C.bo6,C.bo3,C.bo4,C.bo5,C.byA,C.byC,C.byF,C.byy,C.byw,C.byx,C.byv,C.byN,C.byK,C.byI,C.byJ])
u(C.VU,C.a_H)
u(C.a0g,C.a0f)
u(C.apI,C.a0g)
v(A.f4,[C.byD,C.byO,C.byH])
w(C.a_7,A.cl)
w(C.a_H,A.cl)
w(C.a0f,A.cl)
w(C.a0g,A1.j_)})()
A.dB(b.typeUniverse,JSON.parse('{"zi":{"X":[],"o":[]},"UG":{"a9":["zi"]},"Ab":{"X":[],"o":[]},"VU":{"a9":["Ab"]},"x0":{"X":[],"o":[]},"apI":{"a9":["x0"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/rastreio/"}
var x=(function rtii(){var w=A.W
return{E:w("v<aQ>"),R:w("v<hv>"),t:w("v<Z<h,@>>"),s:w("v<h>"),V:w("v<d6>"),p:w("v<o>"),w:w("aT<fj>"),D:w("K<Z<h,@>>"),a:w("Z<h,@>"),P:w("bH"),N:w("h"),Y:w("hS"),l:w("o"),q:w("f0"),y:w("M"),z:w("@"),S:w("z"),h:w("Z<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Eq=new A.aS(B.Fz,1,B.p,-1)
D.a4l=new A.eV(D.Eq,B.o,D.Eq,B.o)
D.aad=new A.ov(16,null,null,null,null,A4.a8F,null)
D.adk=new A.ab(58123,"MaterialIcons",!0)
D.HR=new A.ab(62149,"MaterialIcons",!1)
D.qa=new A.ab(62298,"MaterialIcons",!1)
D.afJ=new A.bu(B.hG,14,B.aH,null,null)
D.C3={CADASTRO:0,"EM PROCESSO":1,"AGUARDANDO O.C":2,FINALIZADO:3}
D.ald=w(["CADASTRO"],x.s)
D.atm=w(["EM PROCESSO"],x.s)
D.aod=w(["AGUARDANDO O.C"],x.s)
D.alF=w(["FINALIZADO"],x.s)
D.m_=new A.al(D.C3,[D.ald,D.atm,D.aod,D.alF],A.W("al<h,K<h>>"))
D.a7G=new A.O(1,1,0.6274509803921569,0,B.r)
D.axS=new A.al(D.C3,[B.fQ,B.ie,D.a7G,B.Fp],A.W("al<h,O>"))
D.adU=new A.ab(61053,"MaterialIcons",!1)
D.adV=new A.ab(61105,"MaterialIcons",!1)
D.ae5=new A.ab(61713,"MaterialIcons",!1)
D.axT=new A.al(D.C3,[D.adU,D.adV,D.ae5,B.b2],A.W("al<h,ab>"))
D.Df=new A.V(!0,B.aH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aIQ=new A.V(!0,B.h,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aIZ=new A.V(!0,B.h,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLM=new A.a8("Novo Rastreio",null,B.b1,null,null,null,null,null,null,null,null)
D.aLS=new A.a8("Editar Rastreio",null,B.b1,null,null,null,null,null,null,null,null)
D.aLZ=new A.a8("CADASTRAR RASTREIO",null,A6.i_,null,null,null,null,null,null,null,null)
D.aMy=new A.a8("Novo rastreio",null,null,null,null,null,null,null,null,null,null)
D.aNR=new A.a8("Rastreio",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["rkGoYSfrSSmR01oE3h5AUuwqW4w="]=a.current})($__dart_deferred_initializers__);