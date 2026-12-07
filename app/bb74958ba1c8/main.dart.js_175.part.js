((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,U,H,V,I,W,M,X,Y,Z,A_,A0,A1,N,A2,A3,A4,A5,C={
ciW(d){return A.kE("rastreio",new C.aGb(d),null,new C.aGc(d),!0)},
aFx(d){return C.cip(d)},
cip(d){var w=0,v=A.n(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$aFx=A.j(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=A.aH("https://api-omnilog.omnyatech.com.br/api/rastreio/s",0,null)
t=4
r=new A.aj(Date.now(),0,!1)
j=x.N
w=7
return A.c(A.dv(f,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],j,j)),$async$aFx)
case 7:q=a2
p=new A.aj(Date.now(),0,!1)
p.bl(r)
j=q
o=H.jz(A.b3(A.b2(j.e)).al(0,j.w))
j=q.b
if(j>=200&&j<300&&H.Fl(o))try{i=J.e(o,"data")
n=i==null?[]:i
j=A.bA(n,!0,x.a)
u=j
w=1
break}catch(a0){m=A.M(a0)
j=A.at("Erro ao converter dados de rastreios: "+A.d(m))
throw A.i(j)}else{if(o!=null&&J.e(o,"message")!=null)g=J.e(o,"message")
else{j=q
g="Falha ao buscar rastreios: "+A.b3(A.b2(j.e)).al(0,j.w)}l=g
j=A.at(l)
throw A.i(j)}t=2
w=6
break
case 4:t=3
e=s.pop()
k=A.M(e)
A.d(k)
throw e
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFx,v)},
aGa(d,e){return C.ciV(d,e)},
ciV(d,e){var w=0,v=A.n(x.h),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aGa=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.a+d,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)),$async$aGa)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
m=q.b
if(m>=200&&m<300){m=q
o=H.jz(A.b3(A.b2(m.e)).al(0,m.w))
if(x.a.b(o))if(J.dG(o,"success")&&J.f(J.e(o,"success"),!0)){m=x.h.a(J.e(o,"data"))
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
return A.m($async$aGa,v)},
aFM(d,e){return C.ciC(d,e)},
ciC(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$aFM=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.a,0,null)
k=null
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f4(l,B.O.hC(d),n),$async$aFM)
case 7:k=g
q=new A.aj(Date.now(),0,!1)
q.bl(r)
n=k.b
if(!(n>=200&&n<300)){n=A.at("Erro ao cadastrar rastreio: "+k.go_(0))
throw A.i(n)}u=!0
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.M(j)
A.d(p)
if(k!=null){n=k
o=H.jz(A.b3(A.b2(n.e)).al(0,n.w))
A.d(o)}u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$aFM,v)},
aGn(d,e,f){return C.cj1(d,e,f)},
cj1(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$aGn=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aH(y.a+d,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Content-Type","application/json","Authorization","Bearer "+e],n,n)
w=7
return A.c(A.nB(l,B.O.fT(f,null),n),$async$aGn)
case 7:q=h
p=new A.aj(Date.now(),0,!1)
p.bl(r)
n=q.b
if(n>=200&&n<300){u=!0
w=1
break}else{q.toString
n=q
A.b3(A.b2(n.e)).al(0,n.w)
u=!1
w=1
break}t=2
w=6
break
case 4:t=3
k=s.pop()
o=A.M(k)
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
return A.m($async$aGn,v)},
aFS(d,e){return C.ciI(d,e)},
ciI(d,e){var w=0,v=A.n(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$aFS=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:m=A.aH(y.a+e,0,null)
u=3
s=new A.aj(Date.now(),0,!1)
o=x.N
w=6
return A.c(Am.jx(m,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],o,o)),$async$aFS)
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
p=A.M(l)
o=A.at("Erro ao deletar rastreio: "+A.d(p))
throw A.i(o)
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$aFS,v)},
aGb:function aGb(d){this.a=d},
aGc:function aGc(d){this.a=d},
A4:function A4(d,e,f){this.c=d
this.d=e
this.a=f},
W6:function W6(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3){var _=this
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
_.cC$=a2
_.a6$=a3
_.c=_.a=null},
bho:function bho(d,e){this.a=d
this.b=e},
bhn:function bhn(){},
bhk:function bhk(){},
bhl:function bhl(d,e){this.a=d
this.b=e},
bhj:function bhj(d,e){this.a=d
this.b=e},
bhm:function bhm(){},
bhi:function bhi(){},
bhp:function bhp(d){this.a=d},
a0M:function a0M(){},
B_:function B_(d,e,f,g){var _=this
_.c=d
_.d=e
_.f=f
_.a=g},
Xk:function Xk(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
_.cC$=a1
_.a6$=a2
_.c=_.a=null},
btS:function btS(d){this.a=d},
btT:function btT(d,e){this.a=d
this.b=e},
btU:function btU(d){this.a=d},
btR:function btR(){},
btO:function btO(){},
btP:function btP(d,e){this.a=d
this.b=e},
btN:function btN(d,e){this.a=d
this.b=e},
btQ:function btQ(){},
btV:function btV(d){this.a=d},
btW:function btW(d){this.a=d},
a1l:function a1l(){},
cpj(d,e,f,g){return new C.xL(e,f,g,d,null)},
xL:function xL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
asb:function asb(d,e,f,g,h,i,j){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=null
_.y=e
_.z=!0
_.Q=!1
_.as=f
_.fD$=g
_.fE$=h
_.cC$=i
_.a6$=j
_.c=_.a=null},
bFx:function bFx(d){this.a=d},
bFy:function bFy(d){this.a=d},
bFw:function bFw(d){this.a=d},
bFf:function bFf(d){this.a=d},
bFg:function bFg(d){this.a=d},
bFh:function bFh(d){this.a=d},
bFi:function bFi(d,e){this.a=d
this.b=e},
bFj:function bFj(){},
bFk:function bFk(d,e){this.a=d
this.b=e},
bFl:function bFl(d,e){this.a=d
this.b=e},
bFm:function bFm(d){this.a=d},
bFe:function bFe(d,e){this.a=d
this.b=e},
bFc:function bFc(d,e){this.a=d
this.b=e},
bFd:function bFd(d){this.a=d},
bFb:function bFb(d){this.a=d},
bF9:function bF9(d){this.a=d},
bFa:function bFa(d){this.a=d},
bF8:function bF8(d){this.a=d},
bF4:function bF4(d,e){this.a=d
this.b=e},
bF5:function bF5(d,e){this.a=d
this.b=e},
bF6:function bF6(d,e){this.a=d
this.b=e},
bF7:function bF7(d,e){this.a=d
this.b=e},
bF3:function bF3(d){this.a=d},
bFs:function bFs(d){this.a=d},
bFr:function bFr(d){this.a=d},
bFt:function bFt(d){this.a=d},
bFu:function bFu(d,e){this.a=d
this.b=e},
bFq:function bFq(d,e){this.a=d
this.b=e},
bFn:function bFn(d,e){this.a=d
this.b=e},
bFv:function bFv(d,e){this.a=d
this.b=e},
bFo:function bFo(d){this.a=d},
bFp:function bFp(d){this.a=d},
a21:function a21(){},
a22:function a22(){}},D,G,A6,A7,E,K,L,O,A8,A9,P,Q,Aa,Ab,Ac,Ad,Ae,Af,Ag,F,Ah,Ai,Aj,R,Ak,Al,Am,S,An,Ao,T
J=c[1]
A=c[0]
B=c[2]
U=c[63]
H=c[71]
V=c[75]
I=c[104]
W=c[74]
M=c[160]
X=c[131]
Y=c[95]
Z=c[122]
A_=c[61]
A0=c[92]
A1=c[181]
N=c[55]
A2=c[173]
A3=c[78]
A4=c[126]
A5=c[119]
C=a.updateHolder(c[12],C)
D=c[206]
G=c[110]
A6=c[51]
A7=c[210]
E=c[114]
K=c[159]
L=c[207]
O=c[112]
A8=c[121]
A9=c[175]
P=c[208]
Q=c[171]
Aa=c[120]
Ab=c[209]
Ac=c[46]
Ad=c[56]
Ae=c[72]
Af=c[118]
Ag=c[127]
F=c[76]
Ah=c[77]
Ai=c[79]
Aj=c[97]
R=c[100]
Ak=c[116]
Al=c[130]
Am=c[80]
S=c[124]
An=c[123]
Ao=c[169]
T=c[98]
C.A4.prototype={
a_(){var w=null,v=$.ag(),u=x.s
return new C.W6(new A.aY(w,x.w),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),new A.ac(B.p,v),A.jG(w,w,"###.###.###-##"),A.a(["SASCAR","ONIXSAT","OMNILINK"],u),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],u),A.a(["N\xc3O ESPELHADO","ESPELHADO"],u),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],u),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],u),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],u),w,w)}}
C.W6.prototype={
ai(){this.aG()
this.CW.saf(0,"CADASTRO")},
k(){var w=this,v=w.e,u=v.B$=$.ag()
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
w.aEV()},
NU(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
adF(d){return this.NU(d,!1)},
NV(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NV=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=x.N
w=3
return A.c(C.aFM(A.D(["dt_id",t.e.a.a,"motorista",t.f.a.a,"cpf",t.r.a.a,"placa_cavalo",t.w.a.a,"placa_reboque",t.x.a.a,"tipo_rastreador",t.y.a.a.toUpperCase(),"status_rastreador",t.z.a.a,"buonny",t.Q.a.a,"brk",t.as.a.a,"check_list",t.at.a.a,"id_rastreador",t.ax.a.a,"login_rast",t.ay.a.a,"pass_rast",t.ch.a.a,"status",t.CW.a.a,"user_id",t.a.d],s,s),t.a.c),$async$NV)
case 3:r=e
if(t.c==null){w=1
break}if(r){t.adF("Rastreio salvo com sucesso!")
s=t.c
s.toString
A.an(s,!1).av(null)}else t.NU("Erro ao salvar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$NV,v)},
NT(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NT=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:r=B.c.a5(t.r.a.a)
if(r.length===0){t.NU("Informe o CPF do motorista",!0)
w=1
break}w=3
return A.c(U.ul(r,t.a.c),$async$NT)
case 3:s=e
if(s==null){if(t.c==null){w=1
break}t.NU($.ha().a===B.c3?"Motorista n\xe3o encontrado":"Motorista n\xe3o dispon\xedvel na base offline. Ele pode existir no servidor: confira quando a conex\xe3o voltar.",!0)
w=1
break}t.t(new C.bho(t,s))
t.adF("Dados do motorista carregados")
case 1:return A.l(u,v)}})
return A.m($async$NT,v)},
NS(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.C(e,r,p,20)
r=A.bu(p,B.a8,p,B.b9,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a_(B.U,A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cy(!0,!1,d,r,!0,p,!1,p,p,f,p,B.as,p,1,p,!1,p,p,p,p,p,!1,p,s,B.Q,B.a5,p,h?new C.bhn():p),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)},
Zq(d,e,f,g){return this.NS(d,e,f,g,!1)},
adE(d,e,f){return this.NS(d,e,null,f,!1)},
B0(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=d.a.a
s=s.length!==0?s:o
r=A.C(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bu(o,B.a8,o,B.bh,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a_(B.U,q,o),o,o,o,o,o)
q=A.a9(f).i("a1<1,bN<h>>")
q=A.G(new A.a1(f,new C.bhk(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dL(r,p,o,o,s,!0,q,o,new C.bhl(this,d),o,o,new C.bhm(),o,x.N),B.j,o,o,new A.H(n,o,t,u,o,o,B.m),o,o,B.X,o,o,o,o)},
aJQ(){var w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.a([p.cx],x.V)
r=A.S(o,o,v?B.h:o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
r=A.ae(A.cy(!0,!1,p.r,A.bu(o,B.a8,o,B.b9,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,"CPF do Motorista",!0,!0,!1,o,A.C(T.c4,w.cy,o,20),o,o,o,o,o,o,new A.a_(B.U,A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),o),o,o,o,o,o),!0,o,!1,o,o,s,o,o,o,1,o,!1,o,o,o,o,o,!1,o,r,B.Q,B.a5,o,new C.bhi()),1)
s=A.U(B.e.R(25.5),B.l.l()>>>16&255,B.l.l()>>>8&255,B.l.l()&255)
q=A.v(8)
return A.A(o,A.N(A.a([r,A.A(o,A.bh(o,o,o,A.C(B.bg,B.l,o,o),o,o,p.gaLQ(),o,o,o,"Buscar motorista"),B.j,o,o,new A.H(s,o,o,q,o,o,B.m),o,o,R.cX,o,o,o,o)],x.p),B.k,B.f,B.i,0,o),B.j,o,o,new A.H(n,o,t,u,o,o,B.m),o,o,B.X,o,o,o,o)},
I(d){var w=this,v=null,u=A.y(d),t=u.ax.a===B.v,s=t?B.aF:B.h,r=x.V
return A.cm(A.cB(v,s,v,v,0,v,v,A.bh(v,v,v,A.C(B.db,t?B.h:B.l,v,v),v,v,new C.bhp(d),v,v,v,v),D.aNH,v),u.fx,A.cT(A.eh(v,A.W(A.a([new A.a_(E.bB,A.p("Informa\xe7\xf5es do Motorista",v,v,v,v,v,B.az,v,v,v),v),w.aJQ(),w.NS(w.f,B.aO,A.a([new F.ci()],r),"Motorista",!0),new A.a_(E.bB,A.p("Informa\xe7\xf5es do Ve\xedculo",v,v,v,v,v,B.az,v,v,v),v),w.Zq(w.e,M.h1,A.a([new F.ci()],r),"DT ID"),w.Zq(w.w,I.hR,A.a([new F.ci(),new A.iO(7,v)],r),"Placa do Cavalo"),w.Zq(w.x,I.eM,A.a([new F.ci(),new A.iO(7,v)],r),"Placa do Reboque"),new A.a_(E.bB,A.p("Informa\xe7\xf5es do Rastreador",v,v,v,v,v,B.az,v,v,v),v),w.B0(w.y,D.qH,w.cy,"Tipo de Rastreador",!0),w.B0(w.z,D.IX,w.dx,"Status do Rastreador",!0),w.NS(w.ax,K.eN,A.a([new F.ci()],r),"ID do Rastreador",!0),w.adE(w.ay,B.aO,"Login do Rastreador"),w.adE(w.ch,B.cN,"Senha do Rastreador"),new A.a_(E.bB,A.p("Status das An\xe1lises",v,v,v,v,v,B.az,v,v,v),v),w.B0(w.Q,G.k6,w.dy,"GR CIA",!0),w.B0(w.as,B.c5,w.db,"BRK",!0),w.B0(w.at,L.qC,w.fr,"Check-list",!0),new A.a_(E.bB,A.p("Status Geral",v,v,v,v,v,B.az,v,v,v),v),w.B0(w.CW,O.fD,w.fx,"Status",!0),B.bx,A.A(v,A.dX(D.aNW,w.gaLR(),A.c6(v,v,B.F,v,v,v,0,v,v,B.h,v,v,v,v,new A.am(A.v(12),B.o),v,v,v,v,v)),B.j,v,v,v,v,50,B.aI,v,v,v,1/0)],x.p),B.y,B.f,B.i,0,B.n),w.d),v,B.K,B.E,v,v,B.af),v,v,v)}}
C.a0M.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.B_.prototype={
a_(){var w=$.ag(),v=x.s
return new C.Xk(new A.aY(null,x.w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),new A.ac(B.p,w),A.a(["SASCAR","ONIXSAT","OMNILINK"],v),A.a(["N\xc3O ESPELHADO","ESPELHADO"],v),A.a(["PENDENTE","EM AN\xc1LISE","REPROVADO","APROVADO"],v),A.a(["PENDENTE","EM AN\xc1LISE - CAVALO","EM AN\xc1LISE - REBOQUE","EM AN\xc1LISE - MOTORISTA","EM AN\xc1LISE - CAVALO + REBOQUE","EM AN\xc1LISE - MOTORISTA + CAVALO","EM AN\xc1LISE - MOTORISTA + REBOQUE","EM AN\xc1LISE - COMPLETO","APROVADO"],v),A.a(["PENDENTE","SOLICITADO","REPROVADO","APROVADO"],v),A.a(["CADASTRO","EM PROCESSO","AGUARDANDO O.C","FINALIZADO"],v),null,null)}}
C.Xk.prototype={
ai(){this.aG()
this.P_()},
k(){var w=this,v=w.f,u=v.B$=$.ag()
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
w.aFu()},
P0(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aRh(d){return this.P0(d,!1)},
P_(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$P_=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(C.aGa(o.f,o.c),$async$P_)
case 7:q=e
if(q==null){if(r.c==null){w=1
break}r.P0("Erro: N\xe3o foi poss\xedvel carregar os dados.",!0)
A.ey(B.aQ,new C.btS(r),x.P)
w=1
break}A.d(q)
r.t(new C.btT(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.M(m)
A.d(p)
if(r.c==null){w=1
break}r.P0("Erro: "+A.d(p),!0)
r.t(new C.btU(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$P_,v)},
P1(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$P1=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=x.N
r=A.D(["dt_id",t.f.a.a,"motorista",t.r.a.a,"cpf",t.w.a.a,"placa_cavalo",t.x.a.a,"placa_reboque",t.y.a.a,"tipo_rastreador",t.z.a.a.toUpperCase(),"status_rastreador",t.Q.a.a,"buonny",t.as.a.a,"brk",t.at.a.a,"check_list",t.ax.a.a,"id_rastreador",t.ay.a.a,"login_rast",t.ch.a.a,"pass_rast",t.CW.a.a,"status",t.cx.a.a,"user_id",t.a.d],s,s)
s=t.a
w=3
return A.c(C.aGn(s.f,s.c,r),$async$P1)
case 3:q=e
if(t.c==null){w=1
break}if(q){t.aRh("Rastreio atualizado com sucesso!")
s=t.c
s.toString
A.an(s,!1).av(null)}else t.P0("Erro ao atualizar rastreio",!0)
case 1:return A.l(u,v)}})
return A.m($async$P1,v)},
Bs(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
v=w.ax.a===B.v
o=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=A.S(p,p,v?B.h:p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
r=w.cy
q=A.C(e,r,p,20)
r=A.bu(p,B.a8,p,B.b9,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,g,!0,!0,!1,p,q,p,p,p,p,p,p,h?new A.a_(B.U,A.p("*",p,p,p,p,p,A.S(p,p,B.t,p,p,p,p,p,p,p,p,16,p,p,B.R,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p):new A.a_(B.U,A.p("opcional",p,p,p,p,p,A.S(p,p,r,p,p,p,p,p,p,p,p,12,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p),p,p,p,p,p)
return A.A(p,A.cy(!0,!1,d,r,!0,p,!1,p,p,f,p,B.as,p,1,p,!1,p,p,p,p,p,!1,p,s,B.Q,B.a5,p,h?new C.btR():p),B.j,p,p,new A.H(o,p,t,u,p,p,B.m),p,p,B.X,p,p,p,p)},
afT(d,e,f,g){return this.Bs(d,e,f,g,!1)},
afS(d,e,f){return this.Bs(d,e,null,f,!1)},
Br(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
w=A.y(n)
v=w.ax.a===B.v
n=v?B.A:B.Y
u=A.v(12)
t=A.aO(v?B.H:B.L,B.q,1)
s=d.a.a
s=s.length!==0?s:o
r=A.C(e,w.cy,o,20)
q=A.p("*",o,o,o,o,o,A.S(o,o,B.t,o,o,o,o,o,o,o,o,16,o,o,B.R,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
r=A.bu(o,B.a8,o,B.bh,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,g,!0,!0,!1,o,r,o,o,o,o,o,o,new A.a_(B.U,q,o),o,o,o,o,o)
q=A.a9(f).i("a1<1,bN<h>>")
q=A.G(new A.a1(f,new C.btO(),q),q.i("ar.E"))
p=v?B.A:B.h
return A.A(o,A.dL(r,p,o,o,s,!0,q,o,new C.btP(this,d),o,o,new C.btQ(),o,x.N),B.j,o,o,new A.H(n,o,t,u,o,o,B.m),o,o,B.X,o,o,o,o)},
I(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=A.y(a7),a5=a4.ax.a===B.v,a6=a5?B.aF:B.h
a6=A.cB(a3,a6,a3,a3,0,a3,a3,A.bh(a3,a3,a3,A.C(B.db,a5?B.h:B.l,a3,a3),a3,a3,new C.btV(a7),a3,a3,a3,a3),D.aNO,a3)
if(a2.e)w=B.be
else{w=A.p("Informa\xe7\xf5es do Motorista",a3,a3,a3,a3,a3,B.az,a3,a3,a3)
v=x.V
u=a2.Bs(a2.r,B.aO,A.a([new F.ci()],v),"Motorista",!0)
t=a2.Bs(a2.w,T.c4,A.a([$.t8()],v),"CPF",!0)
s=A.p("Informa\xe7\xf5es do Ve\xedculo",a3,a3,a3,a3,a3,B.az,a3,a3,a3)
r=a2.afT(a2.f,M.h1,A.a([new F.ci()],v),"DT ID")
q=a2.Bs(a2.x,I.hR,A.a([new F.ci(),new A.iO(7,a3)],v),"Placa do Cavalo",!0)
p=a2.afT(a2.y,I.eM,A.a([new F.ci(),new A.iO(7,a3)],v),"Placa do Reboque")
o=A.p("Informa\xe7\xf5es do Rastreador",a3,a3,a3,a3,a3,B.az,a3,a3,a3)
n=a2.Br(a2.z,D.qH,a2.cy,"Tipo de Rastreador",!0)
m=a2.Br(a2.Q,D.IX,a2.db,"Status do Rastreador",!0)
v=a2.Bs(a2.ay,K.eN,A.a([new F.ci()],v),"ID do Rastreador",!0)
l=a2.afS(a2.ch,B.aO,"Login do Rastreador")
k=a2.afS(a2.CW,B.cN,"Senha do Rastreador")
j=A.p("Status das An\xe1lises",a3,a3,a3,a3,a3,B.az,a3,a3,a3)
i=a2.Br(a2.as,G.k6,a2.dx,"GR CIA",!0)
h=a2.Br(a2.at,B.c5,a2.dy,"BRK",!0)
g=a2.Br(a2.ax,L.qC,a2.fr,"Check-list",!0)
f=A.p("Status Geral",a3,a3,a3,a3,a3,B.az,a3,a3,a3)
e=a2.Br(a2.cx,O.fD,a2.fx,"Status",!0)
d=a4.cy
a0=A.U(B.e.R(76.5),d.l()>>>16&255,d.l()>>>8&255,d.l()&255)
a1=x.p
a1=A.cT(A.eh(a3,A.W(A.a([new A.a_(E.bB,w,a3),u,t,new A.a_(E.bB,s,a3),r,q,p,new A.a_(E.bB,o,a3),n,m,v,l,k,new A.a_(E.bB,j,a3),i,h,g,new A.a_(E.bB,f,a3),e,B.bx,A.N(A.a([A.ae(A.A(a3,A.HZ(B.bo,new C.btW(a7),A.px(a3,a3,a3,a3,a3,a3,a3,a3,a3,d,a3,a3,a3,a3,new A.am(A.v(12),B.o),new A.aS(a0,1,B.q,-1),a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,R.cX,a3,a3,a3,a3),1),A.ae(A.A(a3,A.dX(A8.xR,a2.gaRi(),A.c6(a3,a3,B.F,a3,a3,a3,0,a3,a3,B.h,a3,a3,a3,a3,new A.am(A.v(12),B.o),a3,a3,a3,a3,a3)),B.j,a3,a3,a3,a3,50,Z.iw,a3,a3,a3,a3),1)],a1),B.k,B.f,B.i,0,a3)],a1),B.y,B.f,B.i,0,B.n),a2.d),a3,B.K,B.E,a3,a3,B.af)
w=a1}return A.cm(a6,a4.fx,w,a3,a3,a3)}}
C.a1l.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.xL.prototype={
a_(){var w=null,v=x.N
return new C.asb(new A.ac(B.p,$.ag()),A.B(v,v),A.a([],x.t),w,w,w,w)}}
C.asb.prototype={
bem(){var w,v,u,t=A.B(x.N,x.S)
for(w=D.mh.gka(D.mh),w=w.ga7(w);w.v();){v=w.gN(w)
u=this.agq(v.b)
t.n(0,v.a,u.length)}return t},
ai(){var w=this
w.aG()
w.d=A_.U9(null,0,4,w)
w.e=w.Q3()
w.lX(A.cS(["rastreio","usuarios"],x.N),new C.bFx(w))
w.f.ac(0,new C.bFy(w))},
k(){var w,v=this
v.Q=!0
w=v.d
w===$&&A.b()
w.k()
w=v.f
w.B$=$.ag()
w.E$=0
v.aG4()},
QW(d){if(!this.Q&&this.c!=null)this.t(d)},
QE(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
al2(d){return this.QE(d,!1)},
ya(d){return this.b0q(d)},
Q3(){return this.ya(!1)},
b0q(a2){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$ya=A.j(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:if(r.c==null){w=1
break}if(!a2)r.QW(new C.bFf(r))
t=4
w=7
return A.c(A6.Fk(r.a.c,!0),$async$ya)
case 7:q=a4
p=A.bp(r.a.d,null)
h=r.y
h.a3(0)
for(g=J.b7(q);g.v();){o=g.gN(g)
f=J.K(J.e(o,"id"))
e=J.e(o,"name")
h.n(0,f,e==null?"Desconhecido":e)}if(p==null){if(r.c!=null)$.aC.ry$.push(new C.bFg(r))
r.QW(new C.bFh(r))
w=1
break}w=8
return A.c(A.mH(p,r.a.c),$async$ya)
case 8:n=a4
if(r.c==null){w=1
break}h=J.e(n,"filial_id")
r.x=h==null?null:J.K(h)
w=9
return A.c(C.ciW(r.a.c),$async$ya)
case 9:m=a4
if(r.c==null){w=1
break}h=x.N
l=A.B(h,h)
for(h=J.b7(q);h.v();){k=h.gN(h)
g=J.K(J.e(k,"id"))
f=J.e(k,"filial_id")
f=f==null?null:J.K(f)
if(f==null)f=""
J.b_(l,g,f)}h=J.ee(m,new C.bFi(r,l))
d=A.G(h,h.$ti.i("r.E"))
j=d
J.nD(j,new C.bFj())
r.QW(new C.bFk(r,j))
t=2
w=6
break
case 4:t=3
a1=s.pop()
i=A.M(a1)
if(r.c!=null)$.aC.ry$.push(new C.bFl(r,i))
r.QW(new C.bFm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$ya,v)},
agq(d){var w=this.r,v=this.as,u=A.a9(v).i("av<1>")
w=A.G(new A.av(v,new C.bFe(d,w.toLowerCase()),u),u.i("r.E"))
return w},
agR(d){var w,v,u,t,s,r=J.R(d),q=r.h(d,"placa_reboque"),p=B.c.a5(J.K(q==null?"":q))
q=r.h(d,"dt_id")
q=A.d(q==null?"":q)
w=r.h(d,"motorista")
w=A.d(w==null?"":w)
v=this.al1(r.h(d,"cpf"))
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
al1(d){var w,v
if(d==null||d.length===0)return""
w=A.az("\\D",!0,!1,!1)
v=A.aR(d,w,"")
if(v.length===11)return B.c.ad(v,0,3)+"."+B.c.ad(v,3,6)+"."+B.c.ad(v,6,9)+"-"+B.c.d6(v,9)
return d},
GU(d){return this.aRW(d)},
aRW(d){var w=0,v=A.n(x.H),u=this,t
var $async$GU=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:t=A.iB(4,"https://wa.me/?text="+u.agR(d),B.aV,!1)
w=5
return A.c(W.l5(A.aH(t,0,null)),$async$GU)
case 5:w=f?2:4
break
case 2:w=6
return A.c(Ai.iC(A.aH(t,0,null),Aj.dM),$async$GU)
case 6:w=3
break
case 4:u.QE("N\xe3o foi poss\xedvel abrir o WhatsApp",!0)
case 3:return A.l(null,v)}})
return A.m($async$GU,v)},
aRH(d){var w,v,u=this
if(u.a.f==="TST"){u.QE("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para editar rastreios",!0)
return}w=u.c
w.toString
v=A.di(new C.bFc(u,d),null,x.z)
A.an(w,!1).eb(v).bg(new C.bFd(u),x.P)},
Bg(d,e){return this.aPs(d,e)},
aPs(d,e){var w=0,v=A.n(x.H),u,t=this,s
var $async$Bg=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(t.a.f==="TST"){t.QE("Usu\xe1rios TST n\xe3o t\xeam permiss\xe3o para excluir rastreios",!0)
w=1
break}s=t.c
s.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bFb(e),s,null,!0,x.y),$async$Bg)
case 5:w=g===!0&&t.c!=null&&!t.Q?3:4
break
case 3:w=6
return A.c(C.aFS(t.a.c,d),$async$Bg)
case 6:t.al2("Rastreio exclu\xeddo com sucesso")
w=!t.Q&&t.c!=null?7:8
break
case 7:w=9
return A.c(t.Q3(),$async$Bg)
case 9:case 8:case 4:case 1:return A.l(u,v)}})
return A.m($async$Bg,v)},
b59(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aT(0,B.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),B.aK,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(B.bg,r,p,p)
return A.iH(p,A.h7(p,B.aS,!1,p,!0,B.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,B.a8,p,A0.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por motorista, placa ou rastreador...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(Ak.dc,r,p,p),p,p,new C.bF8(this),p,p,p,p):p,p,p,p,p,p),B.K,!0,p,!0,p,!1,p,B.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,B.Q,p,B.a5,p,p,p,p),p,B.ah,new A.H(w.at,p,p,o,v,p,B.m),B.P,p,p,B.E,p)},
aKE(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=a4.c
a6.toString
w=A.y(a6)
a6=J.R(a7)
v=a6.h(a7,"status")
if(v==null)v=""
u=D.azz.h(0,v)
if(u==null)u=B.bu
t=D.azA.h(0,v)
if(t==null)t=D.aeL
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
n=n==null?a5:J.K(n)
m=a4.y.h(0,n)
if(m==null)m="Desconhecido"
n=A.v(16)
l=A.v(16)
k=A.aO(A.U(51,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),B.q,1)
j=A.U(51,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255)
i=A.v(12)
i=A.A(a5,A.C(t,B.h,a5,28),B.j,a5,a5,new A.H(j,a5,a5,i,a5,a5,B.m),a5,50,a5,a5,a5,a5,50)
j=w.ok.w
j=A.ae(A.p(s,a5,a5,a5,a5,a5,j==null?a5:j.wj(B.h,B.am),a5,a5,a5),1)
h=A.U(51,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255)
g=A.v(12)
f=x.p
g=A.A(a5,A.N(A.a([i,B.bL,A.ae(A.W(A.a([A.N(A.a([j,A.A(a5,A.p(v,a5,a5,a5,a5,a5,Ao.oW,a5,a5,a5),B.j,a5,a5,new A.H(h,a5,a5,g,a5,a5,B.m),a5,a5,a5,B.cf,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.bv,A.p("DT: "+A.d(r),a5,a5,a5,a5,a5,D.Ea,a5,a5,a5),A.p(q,a5,a5,a5,a5,a5,D.Ea,a5,a5,a5)],f),B.y,B.f,B.i,0,B.n),1)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,a5,a5,a5,a5,B.E,a5,a5,a5)
h=B.e.R(25.5)
j=A.U(h,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
i=a4.yg(B.aO,"CPF",a4.al1(a6.h(a7,"cpf")))
e=a4.yg(D.qH,"Rastreador",A.d(p)+" ("+A.d(o)+")")
d=a6.h(a7,"buonny")
d=a4.yg(G.k6,"GR CIA",d==null?"":d)
a0=a6.h(a7,"brk")
a0=a4.yg(B.c5,"BRK",a0==null?"":a0)
a1=a6.h(a7,"check_list")
a1=a4.yg(L.qC,"Check-list",a1==null?"":a1)
a2=a6.h(a7,"id_rastreador")
a2=a4.al0(K.eN,!0,"ID Rastreador",a2==null?"":a2)
a3=a6.h(a7,"login_rast")
a3=a4.yg(B.aO,"Login",a3==null?"":a3)
a6=a6.h(a7,"pass_rast")
a6=A.A(a5,A.W(A.a([i,e,d,a0,a1,D.abv,a2,a3,a4.yg(B.cN,"Senha",a6==null?"":a6)],f),B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.H(j,a5,a5,a5,a5,a5,B.m),a5,a5,a5,B.E,a5,a5,a5)
j=A.U(h,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
j=A.a([g,a6,A.A(a5,A.N(A.a([D.ahk,B.W,A.p("Respons\xe1vel: "+m,a5,a5,a5,a5,a5,D.aKR,a5,a5,a5)],f),B.k,B.f,B.i,0,a5),B.j,a5,a5,new A.H(j,a5,D.a5w,a5,a5,a5,B.m),a5,a5,a5,B.bh,a5,a5,a5)],f)
if(a4.a.f!=="TST"){a6=A.U(h,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
j.push(A.A(a5,A.N(A.a([a4.QD(B.h,X.k4,"Copiar",new C.bF4(a4,a7)),a4.QD(B.h,Y.k5,"WhatsApp",new C.bF5(a4,a7)),a4.QD(B.h,Al.f6,"Editar",new C.bF6(a4,a7)),a4.QD(B.h,A5.eq,"Excluir",new C.bF7(a4,a7))],f),B.k,B.je,B.i,0,a5),B.j,a5,a5,new A.H(a6,a5,a5,Q.po,a5,a5,B.m),a5,a5,a5,B.aJ,a5,a5,a5))}else{a6=A.U(13,B.I.l()>>>16&255,B.I.l()>>>8&255,B.I.l()&255)
j.push(A.A(a5,A.bx(A.p("Modo somente leitura",a5,a5,a5,a5,a5,A.S(a5,a5,A.U(B.e.R(127.5),B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),a5,a5,a5,a5,a5,a5,a5,a5,10,B.bO,a5,a5,a5,a5,!0,a5,a5,a5,a5,a5,a5,a5,a5),a5,a5,a5),a5,a5),B.j,a5,a5,new A.H(a6,a5,a5,Q.po,a5,a5,B.m),a5,a5,a5,B.aJ,a5,a5,a5))}return A.A(a5,A.cJ(!1,B.P,!0,n,A.A(a5,A.W(j,B.k,B.f,B.i,0,B.n),B.j,a5,a5,new A.H(a5,a5,k,l,a5,a5,B.m),a5,a5,a5,a5,a5,a5,a5),B.j,u,2,a5,a5,a5,a5,a5,B.aP),B.j,a5,a5,a5,a5,a5,B.X,a5,a5,a5,a5)},
al0(d,e,f,g){var w,v,u=null
if(g.length===0)return B.b5
w=A.C(d,B.aH,u,14)
v=A.e_(u,u,u,u,u,u,u,u,u,P.a2I,f+": ")
return new A.a_(B.jT,A.N(A.a([w,B.W,A.ae(A.SW(u,u,u,B.e1,u,u,!0,u,A.e_(A.a([v,A.e_(u,u,u,u,u,u,u,u,u,A.S(u,u,B.h,u,u,u,u,u,u,u,u,u,u,u,e?B.R:B.aa,u,u,!0,u,u,u,u,u,u,u,u),g)],x.R),u,u,u,u,u,u,u,u,D.Ea,u),B.Q,u,u,B.aU,B.bz),1)],x.p),B.y,B.f,B.i,0,u),u)},
yg(d,e,f){return this.al0(d,!1,e,f)},
QD(d,e,f,g){var w=null,v=A.U(51,B.h.l()>>>16&255,B.h.l()>>>8&255,B.h.l()&255),u=A.v(8)
return A.ae(A.A(w,A.cJ(!1,B.P,!0,w,A.cN(!1,A.v(8),!0,new A.a_(A1.qf,A.W(A.a([A.C(e,B.h,w,16),B.cR,A.p(f,w,1,B.au,w,w,D.aKI,w,w,w)],x.p),B.k,B.f,B.S,0,B.n),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,g,w,w,w,w,w,w,w),B.j,B.M,0,w,w,w,w,w,B.aP),B.j,w,w,new A.H(v,w,w,u,w,w,B.m),w,w,Aa.qd,w,w,w,w),1)},
b58(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=this.r.length===0
v=!o
u=v?A2.f5:D.qH
t=w.cy
u=A.C(u,A.U(B.e.R(76.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255),p,80)
s=v?"Nenhum rastreio encontrado":"Nenhum rastreio cadastrado"
r=w.ok
q=r.r
u=A.a([u,B.T,A.p(s,p,p,p,p,p,q==null?p:q.aO(t),p,p,p),B.a2],x.p)
if(o){o=r.z
u.push(A.p("Comece adicionando o primeiro rastreio",p,p,p,p,p,o==null?p:o.aO(A.U(B.e.R(178.5),t.l()>>>16&255,t.l()>>>8&255,t.l()&255)),p,p,p))}if(v)u.push(A.fD(B.de,Ab.oY,new C.bF3(this),p))
return A.bx(A.W(u,B.k,B.aD,B.i,0,B.n),p,p)},
I(d){var w,v,u=this,t=null,s=A.y(d),r=s.ax.a===B.v,q=u.bem(),p=r?B.aF:B.h,o=u.w?B.cM:B.bg,n=x.p
o=A.a([A.bh(t,t,t,A.C(o,r?B.h:B.l,t,t),t,t,new C.bFs(u),t,t,t,t)],n)
n=A.a([],n)
if(u.w)n.push(u.b59())
w=u.d
w===$&&A.b()
v=D.mh.gdN(D.mh)
v=A.eQ(v,new C.bFt(q),A.x(v).i("r.E"),x.Y)
v=A.G(v,A.x(v).i("r.E"))
n.push(N.aic(w,t,B.l,!0,B.l,t,t,v,s.cy,t))
p=A.cB(o,p,new Ac.Ik(A.W(n,B.k,B.f,B.S,0,B.n),G.a26,t),t,0,t,t,t,D.aPT,t)
o=u.e
o===$&&A.b()
o=A.lj(new C.bFu(u,s),o,x.H)
n=u.a.f==="TST"?t:Ae.pb(B.l,Af.eb,D.aOx,new C.bFv(u,d))
return A.cm(p,s.fx,o,t,t,n)}}
C.a21.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.a22.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aG3()}}
var z=a.updateTypes(["ah<~>()","B_(O)","i6(h)","A4(O)"])
C.aGb.prototype={
$0(){return C.aFx(this.a)},
$S:17}
C.aGc.prototype={
$0(){return V.t4("/rastreio/s",this.a)},
$S:17}
C.bho.prototype={
$0(){var w=this.a,v=this.b,u=J.R(v),t=u.h(v,"nome")
if(t==null)t=""
w.f.saf(0,t)
t=u.h(v,"cpf")
if(t==null)t=""
w.r.saf(0,t)
t=u.h(v,"placa_cavalo")
if(t==null)t=""
w.w.saf(0,t)
t=u.h(v,"placa_reboque")
if(t==null)t=""
w.x.saf(0,t)
v=u.h(v,"rastreador")
if(v==null)v=""
w.y.saf(0,v)},
$S:0}
C.bhn.prototype={
$1(d){if(d==null||B.c.a5(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bhk.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.bhl.prototype={
$1(d){this.a.t(new C.bhj(this.b,d))},
$S:9}
C.bhj.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.saf(0,w)},
$S:0}
C.bhm.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bhi.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bhp.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.btS.prototype={
$0(){var w=this.a.c
if(w!=null)A.an(w,!1).av(null)},
$S:14}
C.btT.prototype={
$0(){var w=null,v=this.a,u=this.b,t=J.R(u),s=t.h(u,"dt_id")
s=s==null?w:J.K(s)
if(s==null)s=""
v.f.saf(0,s)
s=t.h(u,"motorista")
s=s==null?w:J.K(s)
if(s==null)s=""
v.r.saf(0,s)
s=t.h(u,"cpf")
s=s==null?w:J.K(s)
if(s==null)s=""
v.w.saf(0,s)
s=t.h(u,"placa_cavalo")
s=s==null?w:J.K(s)
if(s==null)s=""
v.x.saf(0,s)
s=t.h(u,"placa_reboque")
s=s==null?w:J.K(s)
if(s==null)s=""
v.y.saf(0,s)
s=t.h(u,"tipo_rastreador")
s=s==null?w:J.K(s)
if(s==null)s=""
v.z.saf(0,s)
s=t.h(u,"status_rastreador")
s=s==null?w:J.K(s)
if(s==null)s=""
v.Q.saf(0,s)
s=t.h(u,"buonny")
s=s==null?w:J.K(s)
if(s==null)s=""
v.as.saf(0,s)
s=t.h(u,"brk")
s=s==null?w:J.K(s)
if(s==null)s=""
v.at.saf(0,s)
s=t.h(u,"check_list")
s=s==null?w:J.K(s)
if(s==null)s=""
v.ax.saf(0,s)
s=t.h(u,"id_rastreador")
s=s==null?w:J.K(s)
if(s==null)s=""
v.ay.saf(0,s)
s=t.h(u,"login_rast")
s=s==null?w:J.K(s)
if(s==null)s=""
v.ch.saf(0,s)
s=t.h(u,"pass_rast")
s=s==null?w:J.K(s)
if(s==null)s=""
v.CW.saf(0,s)
u=t.h(u,"status")
u=u==null?w:J.K(u)
if(u==null)u=""
v.cx.saf(0,u)
v.e=!1},
$S:0}
C.btU.prototype={
$0(){this.a.e=!1},
$S:0}
C.btR.prototype={
$1(d){if(d==null||B.c.a5(d).length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.btO.prototype={
$1(d){var w=null
return A.cs(A.p(d,w,w,w,w,w,w,w,w,w),!0,d,x.N)},
$S:23}
C.btP.prototype={
$1(d){this.a.t(new C.btN(this.b,d))},
$S:9}
C.btN.prototype={
$0(){var w=this.b
if(w==null)w=""
this.a.saf(0,w)},
$S:0}
C.btQ.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.btV.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.btW.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bFx.prototype={
$0(){return this.a.ya(!0)},
$S:8}
C.bFy.prototype={
$0(){var w=this.a
w.t(new C.bFw(w))},
$S:0}
C.bFw.prototype={
$0(){var w=this.a
w.r=w.f.a.a},
$S:0}
C.bFf.prototype={
$0(){this.a.z=!0},
$S:0}
C.bFg.prototype={
$1(d){var w,v,u,t,s=this.a
if(!s.Q&&s.c!=null){w=s.a
v=w.e
u=w.f
w=A.bp(w.d,null)
if(w==null)w=0
t=A.a(["ADM"],x.s)
A.dD(s.a.c,"rastreios","ID de usu\xe1rio inv\xe1lido","logs",w,v,u,null,t,null)}},
$S:4}
C.bFh.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bFi.prototype={
$1(d){var w=this.b.h(0,J.K(J.e(d,"user_id")))
return J.f(w,this.a.x)},
$S:2}
C.bFj.prototype={
$2(d,e){var w,v="motorista",u=J.e(d,v),t=J.K(u==null?"":u).toLowerCase()
u=J.e(e,v)
w=J.K(u==null?"":u).toLowerCase()
return J.j6(t,w)},
$S:21}
C.bFk.prototype={
$0(){var w=this.a
w.as=this.b
w.z=!1},
$S:0}
C.bFl.prototype={
$1(d){var w,v,u,t,s,r=this.a
if(!r.Q&&r.c!=null){w=A.d(this.b)
v=r.a
u=v.e
t=v.f
v=A.bp(v.d,null)
if(v==null)v=0
s=A.a(["ADM"],x.s)
A.dD(r.a.c,"rastreios","Erro ao carregar dados: "+w,"logs",v,u,t,null,s,null)}},
$S:4}
C.bFm.prototype={
$0(){return this.a.z=!1},
$S:0}
C.bFe.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"status")
if(r==null)r=""
w=J.d3(this.a,r)
v=s.h(d,"motorista")
u=this.b
t=!0
if(!J.d3(J.zv(v==null?"":v),u)){v=s.h(d,"cpf")
if(!J.d3(J.zv(v==null?"":v),u)){v=s.h(d,"placa_cavalo")
if(!J.d3(J.zv(v==null?"":v),u)){s=s.h(d,"tipo_rastreador")
s=J.d3(J.zv(s==null?"":s),u)}else s=t
t=s}}return w&&t},
$S:2}
C.bFc.prototype={
$1(d){var w=this.a.a
return new C.B_(w.c,w.d,J.e(this.b,"id"),null)},
$S:z+1}
C.bFd.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.Q3()},
$S:20}
C.bFb.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(An.dd,B.t,w,w),B.W,S.dG],u),B.k,B.f,B.i,0,w),s=A.p('Excluir o rastreio de "'+this.a+'"?',w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.bF9(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(S.cS,new C.bFa(d),A.c6(w,w,B.t,w,w,w,w,w,w,B.h,w,w,w,w,new A.am(A.v(8),B.o),w,w,w,w,w))],u),w,s,w,new A.am(v,B.o),t)},
$S:12}
C.bF9.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bFa.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bF8.prototype={
$0(){this.a.f.ba(0,B.a_)},
$S:0}
C.bF4.prototype={
$0(){var w=this.a
A.k_(new A.j9(w.agR(this.b)))
w.al2("Mensagem copiada para a \xe1rea de transfer\xeancia")
return null},
$S:0}
C.bF5.prototype={
$0(){return this.a.GU(this.b)},
$S:0}
C.bF6.prototype={
$0(){return this.a.aRH(this.b)},
$S:0}
C.bF7.prototype={
$0(){var w=this.b,v=J.R(w)
return this.a.Bg(v.h(w,"id"),v.h(w,"motorista"))},
$S:0}
C.bF3.prototype={
$0(){this.a.f.ba(0,B.a_)},
$S:0}
C.bFs.prototype={
$0(){var w=this.a
w.t(new C.bFr(w))},
$S:0}
C.bFr.prototype={
$0(){var w=this.a,v=w.w
w.w=!v
if(v)w.f.ba(0,B.a_)},
$S:0}
C.bFt.prototype={
$1(d){var w,v,u,t=null,s=this.a.h(0,d)
if(s==null)s=0
w=x.p
v=A.a([A.p(d,t,t,t,t,t,t,t,t,t)],w)
if(s>0){u=A.v(8)
B.d.S(v,A.a([B.aM,A.A(t,A.p(B.b.j(s),t,t,t,t,t,A4.oV,t,t,t),B.j,t,t,new A.H(B.t,t,t,u,t,t,B.m),t,t,t,G.Hs,t,t,t)],w))}return N.aib(A.N(v,B.k,B.f,B.S,0,t))},
$S:z+2}
C.bFu.prototype={
$2(d,e){var w,v,u
if(e.a!==B.l9||this.a.z)return B.be
w=this.a
if(w.as.length===0)return w.b58()
v=w.d
v===$&&A.b()
u=D.mh.gka(D.mh)
return Ad.aie(u.fb(u,new C.bFq(w,this.b),x.l).eV(0),v)},
$S:205}
C.bFq.prototype={
$1(d){var w,v=null,u=this.a,t=u.agq(d.b),s=t.length
if(s===0){u=this.b
s=u.cy
w=A.C(Ag.qz,A.U(B.e.R(76.5),s.l()>>>16&255,s.l()>>>8&255,s.l()&255),v,60)
u=u.ok.y
u=u==null?v:u.aO(s)
return A.bx(A.W(A.a([w,B.T,A.p("Nenhum rastreio para "+d.a,v,v,v,v,v,u,v,v,v)],x.p),B.k,B.aD,B.i,0,B.n),v,v)}return Ah.kd(new C.bFn(u,t),s,B.E,!1)},
$S:905}
C.bFn.prototype={
$2(d,e){return this.a.aKE(this.b[e])},
$S:60}
C.bFv.prototype={
$0(){var w=this.a,v=A.di(new C.bFo(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new C.bFp(w),x.P)},
$S:0}
C.bFo.prototype={
$1(d){var w=this.a.a
return new C.A4(w.c,w.d,null)},
$S:z+3}
C.bFp.prototype={
$1(d){var w=this.a
if(!w.Q&&w.c!=null)w.Q3()},
$S:20};(function aliases(){var w=C.a0M.prototype
w.aEV=w.k
w=C.a1l.prototype
w.aFu=w.k
w=C.a21.prototype
w.aG3=w.k
w=C.a22.prototype
w.aG4=w.k})();(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.W6.prototype,"gaLR","NV",0)
w(v,"gaLQ","NT",0)
w(C.Xk.prototype,"gaRi","P1",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d8,[C.aGb,C.aGc,C.bho,C.bhj,C.bhp,C.btS,C.btT,C.btU,C.btN,C.btV,C.btW,C.bFx,C.bFy,C.bFw,C.bFf,C.bFh,C.bFk,C.bFm,C.bF9,C.bFa,C.bF8,C.bF4,C.bF5,C.bF6,C.bF7,C.bF3,C.bFs,C.bFr,C.bFv])
v(A.X,[C.A4,C.B_,C.xL])
v(A.aa,[C.a0M,C.a1l,C.a21])
u(C.W6,C.a0M)
v(A.dg,[C.bhn,C.bhk,C.bhl,C.bhm,C.bhi,C.btR,C.btO,C.btP,C.btQ,C.bFg,C.bFi,C.bFl,C.bFe,C.bFc,C.bFd,C.bFb,C.bFt,C.bFq,C.bFo,C.bFp])
u(C.Xk,C.a1l)
u(C.a22,C.a21)
u(C.asb,C.a22)
v(A.fd,[C.bFj,C.bFu,C.bFn])
w(C.a0M,A.cn)
w(C.a1l,A.cn)
w(C.a21,A.cn)
w(C.a22,A3.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A4":{"X":[],"o":[]},"W6":{"aa":["A4"]},"B_":{"X":[],"o":[]},"Xk":{"aa":["B_"]},"xL":{"X":[],"o":[]},"asb":{"aa":["xL"]}}'))
var y={a:"https://api-omnilog.omnyatech.com.br/api/rastreio/"}
var x=(function rtii(){var w=A.Y
return{E:w("w<aT>"),R:w("w<hI>"),t:w("w<V<h,@>>"),s:w("w<h>"),V:w("w<d0>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<h,@>>"),a:w("V<h,@>"),P:w("bC"),N:w("h"),Y:w("i6"),l:w("o"),q:w("fb"),y:w("J"),z:w("@"),S:w("z"),h:w("V<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Fn=new A.aS(B.GB,1,B.q,-1)
D.a5w=new A.eX(D.Fn,B.o,D.Fn,B.o)
D.abv=new A.p2(16,null,null,null,null,A7.a9W,null)
D.aeL=new A.ab(58123,"MaterialIcons",!0)
D.IX=new A.ab(62149,"MaterialIcons",!1)
D.qH=new A.ab(62298,"MaterialIcons",!1)
D.ahk=new A.bl(B.hP,14,B.aH,null,null)
D.CS={CADASTRO:0,"EM PROCESSO":1,"AGUARDANDO O.C":2,FINALIZADO:3}
D.amQ=w(["CADASTRO"],x.s)
D.av0=w(["EM PROCESSO"],x.s)
D.apR=w(["AGUARDANDO O.C"],x.s)
D.anh=w(["FINALIZADO"],x.s)
D.mh=new A.al(D.CS,[D.amQ,D.av0,D.apR,D.anh],A.Y("al<h,L<h>>"))
D.azz=new A.al(D.CS,[B.fV,B.ip,P.a8V,B.Gr],A.Y("al<h,P>"))
D.afj=new A.ab(61053,"MaterialIcons",!1)
D.afk=new A.ab(61105,"MaterialIcons",!1)
D.afv=new A.ab(61713,"MaterialIcons",!1)
D.azA=new A.al(D.CS,[D.afj,D.afk,D.afv,B.b6],A.Y("al<h,ab>"))
D.Ea=new A.Z(!0,B.aH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aKI=new A.Z(!0,B.h,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aKR=new A.Z(!0,B.h,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNH=new A.a7("Novo Rastreio",null,B.b4,null,null,null,null,null,null,null,null)
D.aNO=new A.a7("Editar Rastreio",null,B.b4,null,null,null,null,null,null,null,null)
D.aNW=new A.a7("CADASTRAR RASTREIO",null,A9.i8,null,null,null,null,null,null,null,null)
D.aOx=new A.a7("Novo rastreio",null,null,null,null,null,null,null,null,null,null)
D.aPT=new A.a7("Rastreio",null,B.b4,null,null,null,null,null,null,null,null)})()};
(a=>{a["f4hQyoxX8d9fynpMh2cW9iElNYQ="]=a.current})($__dart_deferred_initializers__);