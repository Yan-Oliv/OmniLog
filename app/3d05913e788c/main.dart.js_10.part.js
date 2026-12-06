((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={z6:function z6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},Ut:function Ut(d){var _=this
_.d=d
_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.Q=null
_.at=_.as=$
_.ax=!1
_.c=_.a=_.ay=null},b9J:function b9J(d){this.a=d},b9K:function b9K(d,e){this.a=d
this.b=e},b9L:function b9L(d){this.a=d},b9O:function b9O(d){this.a=d},b9N:function b9N(){},b9M:function b9M(d){this.a=d},b9P:function b9P(){},b9Q:function b9Q(){},b9S:function b9S(){},b9T:function b9T(){},b9U:function b9U(){},b9V:function b9V(){},b9Y:function b9Y(d){this.a=d},b9W:function b9W(){},b9X:function b9X(d){this.a=d},b9Z:function b9Z(d){this.a=d},b9R:function b9R(d){this.a=d},
cg6(d,e,f,g,h,i,j,k){var w,v
if(j==null)w=k?"criado":"erro"
else w=j
if(d==null)v=k?"salvo":"erro_desconhecido"
else v=d
return new C.ix(i,k,h,w,v,e,f,g)},
cg7(d,e){var w,v,u,t,s,r,q,p="correcoes",o=null,n=A.a([],x.s),m=J.Q(d)
if(x.j.b(m.h(d,p)))for(w=J.ba(m.h(d,p)),v=x.f;w.v();){u=w.gN(w)
if(v.b(u)){t=J.Q(u)
n.push(A.d(t.h(u,"campo"))+": "+A.d(t.h(u,"antes"))+" \u2192 "+A.d(t.h(u,"depois")))}}w=A.bO(m.h(d,"mensagem"))
s=w==null?o:B.d.aL(w)
w=m.h(d,"arquivo")
w=w==null?o:J.U(w)
if(w==null)w="Desconhecido"
v=J.f(m.h(d,"sucesso"),!0)
t=s==null||s.length===0?o:s
r=m.h(d,"status")
r=r==null?o:J.U(r)
q=m.h(d,"codigo")
q=q==null?o:J.U(q)
m=m.h(d,"contratante")
return C.cg6(q,m==null?o:J.U(m),n,e,t,w,r,v)},
HH(d){switch(d){case"sessao_expirada":return"Sua sess\xe3o expirou. Fa\xe7a login novamente e reenvie este arquivo."
case"timeout":return"O servidor demorou demais para responder. Reenvie este arquivo (de prefer\xeancia em lotes menores)."
case"sem_conexao":return"Sem conex\xe3o com o servidor. Verifique a internet e reenvie."
case"lote_muito_grande":return"O lote ficou grande demais para o servidor. Envie menos arquivos por vez."
case"muitas_tentativas":return"Muitas tentativas em pouco tempo. Aguarde 1 minuto e reenvie."
case"servidor_indisponivel":return"Servidor temporariamente indispon\xedvel. Tente novamente em alguns minutos."
case"resposta_invalida":return"O servidor respondeu de forma inesperada. Envie o log ao suporte."
case"cancelado":return"Upload cancelado antes do envio deste arquivo."
case"arquivo_nao_pdf":return"O arquivo n\xe3o \xe9 um PDF v\xe1lido. Envie apenas contratos em PDF."
case"arquivo_muito_grande":return"Arquivo maior que 10 MB."
case"motorista_nao_encontrado":return"N\xe3o foi poss\xedvel identificar o nome do motorista no PDF."
case"data_nao_encontrada":return"N\xe3o foi poss\xedvel encontrar a data de emiss\xe3o no PDF."
case"pdf_sem_texto":return"N\xe3o foi poss\xedvel ler o conte\xfado do PDF."
case"nao_e_contrato":return"O arquivo n\xe3o parece ser um contrato de frete."
case"ja_lancado":return"Contrato j\xe1 lan\xe7ado anteriormente; nada a corrigir."
case"ja_lancado_sem_permissao":return"Contrato j\xe1 lan\xe7ado por outra filial; sem permiss\xe3o para alter\xe1-lo."
case"erro_banco":return"Falha ao gravar no banco de dados. Tente novamente."
default:return"Erro desconhecido ao processar o arquivo. Envie o log ao suporte."}},
cfT(d,e,f,g,h,i,j){var w=null
return A.dw(w,w,!1,w,new C.aVA(f,h,j,i,g,e),d,w,!0,x.H)},
ix:function ix(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
C8:function C8(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aVA:function aVA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
XD:function XD(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
byO:function byO(d){this.a=d},
byU:function byU(d,e){this.a=d
this.b=e},
byS:function byS(){},
byT:function byT(d,e){this.a=d
this.b=e},
byP:function byP(d){this.a=d},
byQ:function byQ(){},
byR:function byR(d,e){this.a=d
this.b=e},
byV:function byV(d){this.a=d},
cio(d,e,f,g){return new C.xJ(e,f,g,d,null)},
Eg:function Eg(d,e,f){this.a=d
this.b=e
this.c=f},
xJ:function xJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Zu:function Zu(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=null
_.x=_.w=_.r=0
_.y=""
_.z=!1
_.Q=e
_.as=!0
_.at=!1
_.cP$=f
_.aa$=g
_.c=_.a=null},
bEx:function bEx(d){this.a=d},
bEv:function bEv(d){this.a=d},
bEu:function bEu(d){this.a=d},
bEw:function bEw(d){this.a=d},
bEt:function bEt(d){this.a=d},
bDX:function bDX(d){this.a=d},
bDW:function bDW(d){this.a=d},
bEa:function bEa(d){this.a=d},
bDZ:function bDZ(d,e,f){this.a=d
this.b=e
this.c=f},
bDY:function bDY(d,e){this.a=d
this.b=e},
bE9:function bE9(d){this.a=d},
bE7:function bE7(d){this.a=d},
bE8:function bE8(d){this.a=d},
bE_:function bE_(){},
bE0:function bE0(){},
bE1:function bE1(d,e,f){this.a=d
this.b=e
this.c=f},
bEd:function bEd(d,e,f){this.a=d
this.b=e
this.c=f},
bEc:function bEc(d){this.a=d},
bEe:function bEe(d){this.a=d},
bE5:function bE5(d){this.a=d},
bE3:function bE3(d){this.a=d},
bE4:function bE4(d){this.a=d},
bEb:function bEb(d,e){this.a=d
this.b=e},
bE2:function bE2(d){this.a=d},
bEg:function bEg(d){this.a=d},
bEh:function bEh(d,e){this.a=d
this.b=e},
bEi:function bEi(d,e){this.a=d
this.b=e},
bEj:function bEj(d,e){this.a=d
this.b=e},
bEk:function bEk(){},
bEl:function bEl(d,e,f){this.a=d
this.b=e
this.c=f},
bEm:function bEm(){},
bEn:function bEn(){},
bEo:function bEo(d){this.a=d},
bEf:function bEf(d){this.a=d},
bEp:function bEp(d){this.a=d},
bEq:function bEq(){},
bEs:function bEs(d){this.a=d},
bEr:function bEr(){},
bE6:function bE6(d,e){this.a=d
this.b=e},
av8:function av8(){},
abB:function abB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
cey(d,e){var w=x.N,v=A.a([],x.e),u=$.bQb()
if(!u.b.test(d))A.ai(A.e0(d,"method","Not a valid method"))
return new C.aSK(A.D(w,w),v,d,e,A.B6(new A.a23(),new A.a24(),w,w))},
aSK:function aSK(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.r=h
_.w=!1},
aSL:function aSL(d,e){this.a=d
this.b=e},
b_k:function b_k(d){this.a=d},
b_i:function b_i(d,e,f,g){var _=this
_.a=d
_.c=e
_.r=f
_.w=g}},D,N,O,P,Q,F,H,E,R,I,L,S,T,G,K,U,M,V,W,X,Y,Z,A_,A0,A1,A2
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[141]
N=c[147]
O=c[148]
P=c[120]
Q=c[149]
F=c[142]
H=c[31]
E=c[130]
R=c[144]
I=c[72]
L=c[54]
S=c[129]
T=c[35]
G=c[143]
K=c[74]
U=c[151]
M=c[132]
V=c[150]
W=c[73]
X=c[92]
Y=c[112]
Z=c[145]
A_=c[146]
A0=c[85]
A1=c[83]
A2=c[82]
C.z6.prototype={
a2(){return new C.Ut(new A.b_(null,x.w))}}
C.Ut.prototype={
ak(){var w,v,u=this
u.aH()
w=A.fn("dd/MM/yyyy",null).cZ(new A.ak(Date.now(),0,!1))
v=$.ag()
u.e=new A.ad(new A.cj(w,B.cg,B.aQ),v)
u.f=new A.ad(B.p,v)
u.r=new A.ad(B.p,v)
u.w=new A.ad(B.p,v)
u.x=new A.ad(B.p,v)
u.y=new A.ad(B.p,v)
u.z=new A.ad(B.p,v)
u.as=new A.ad(new A.cj("0,00",B.cg,B.aQ),v)
u.at=new A.ad(new A.cj("0,00",B.cg,B.aQ),v)},
l(){var w,v=this,u=v.e
u===$&&A.b()
w=u.C$=$.ag()
u.E$=0
u=v.f
u===$&&A.b()
u.C$=w
u.E$=0
u=v.r
u===$&&A.b()
u.C$=w
u.E$=0
u=v.w
u===$&&A.b()
u.C$=w
u.E$=0
u=v.x
u===$&&A.b()
u.C$=w
u.E$=0
u=v.y
u===$&&A.b()
u.C$=w
u.E$=0
u=v.z
u===$&&A.b()
u.C$=w
u.E$=0
u=v.as
u===$&&A.b()
u.C$=w
u.E$=0
u=v.at
u===$&&A.b()
u.C$=w
u.E$=0
v.am()},
ab2(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.C(e?B.ax:B.b8,B.h,u,u),B.M,A.af(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.H
t.bH(A.c2(u,u,u,v,B.ap,B.x,u,w,u,B.aS,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aH6(d){return this.ab2(d,!1)},
F6(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$F6=A.j(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:if(!q.d.gZ().eD()){w=1
break}q.t(new C.b9J(q))
t=4
p=A.aK("https://api-omnilog.omnyatech.com.br/api/contratos",0,null)
e=q.e
e===$&&A.b()
o=e.a.a
try{if(J.dl(o,"/")){n=J.L5(o,"/")
if(J.b3(n)===3)o=J.e(n,2)+"-"+J.e(n,1)+"-"+J.e(n,0)}}catch(a7){o=A.fn("yyyy-MM-dd",null).cZ(new A.ak(Date.now(),0,!1))}e=q.as
e===$&&A.b()
m=q.Mn(e.a.a)
e=q.at
e===$&&A.b()
l=q.Mn(e.a.a)
if(m<=0){k=A.au("Frete Motorista deve ser maior que zero")
throw A.h(k)}if(l<=0){k=A.au("Frete Empresa deve ser maior que zero")
throw A.h(k)}e=x.N
k=A.D(e,x.Q)
J.aW(k,"data_emissao",o)
a0=q.f
a0===$&&A.b()
J.aW(k,"cte",a0.a.a)
a0=q.r
a0===$&&A.b()
J.aW(k,"motorista_nome",a0.a.a.toUpperCase())
a0=q.w
a0===$&&A.b()
J.aW(k,"placa_veiculo",a0.a.a.toUpperCase())
a0=q.x
a0===$&&A.b()
J.aW(k,"cidade_origem",a0.a.a)
a0=q.y
a0===$&&A.b()
J.aW(k,"cidade_destino",a0.a.a)
a0=q.z
a0===$&&A.b()
J.aW(k,"empresa",a0.a.a.toUpperCase())
a0=q.Q
if(a0!=null)J.aW(k,"contratante",a0)
J.aW(k,"frete_motorista",m)
J.aW(k,"frete_empresa",l)
J.aW(k,"quantidade_ctes",1)
J.aW(k,"status","ativo")
J.aW(k,"valores_detalhados",B.O.hC(A.A(["pedagio",0,"desconto",0,"adiantamento",0,"saldo",0,"recibo",m],e,x.n)))
a0=x.s
J.aW(k,"conhecimentos",B.O.hC(A.a([q.f.a.a],a0)))
j=k
e=A.A(["Authorization","Bearer "+q.a.c,"Content-Type","application/json"],e,e)
w=7
return A.c(A.fd(p,B.O.hC(j),e),$async$F6)
case 7:i=a9
w=i.b===201||i.b===200?8:10
break
case 8:if(q.c==null){r=[1]
w=5
break}k=q.f.a.a
e=q.r.a.a
a1=q.z.a.a
a2=q.a
a3=a2.e
a4=a2.f
a2=A.bu(a2.d,null)
if(a2==null)a2=0
a0=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],a0)
w=11
return A.c(A.dz(q.a.c,"contratos","Contrato cadastrado manualmente: CTE "+k+", Motorista "+e+", Empresa "+a1+" por "+a3,"contrato_cadastro",a2,a3,a4,null,a0,null),$async$F6)
case 11:q.aH6("Contrato cadastrado com sucesso!")
k=q.c
if(k==null){r=[1]
w=5
break}A.ap(k,!1).aC(!0)
w=9
break
case 10:h="Erro ao cadastrar"
try{k=i
g=B.O.ao(0,A.be(A.bd(k.e)).ao(0,k.w))
a5=J.e(g,"message")
h=a5==null?h:a5}catch(a7){}k=A.au(h)
throw A.h(k)
case 9:r.push(6)
w=5
break
case 4:t=3
a6=s.pop()
f=A.K(a6)
q.t(new C.b9K(q,f))
k=q.ay
k.toString
q.ab2(k,!0)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.t(new C.b9L(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$F6,v)},
Mn(d){var w,v,u,t,s
if(d.length===0)return 0
w=A.bm(d,"R$","")
v=A.bm(w," ","")
if(B.d.p(v,",")){u=v.split(",")
t=u[0]
s=u[1]
w=A.lO(A.bm(t,".","")+"."+s)
return w==null?0:w}else if(B.d.p(v,".")){w=A.lO(A.bm(v,",",""))
return w==null?0:w}else{w=A.lO(v)
return w==null?0:w}},
Mm(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
w=A.w(k).ax.a===B.v
k=w?B.h:l
k=A.S(l,l,k,l,l,l,l,l,l,l,l,l,l,l,B.a9,l,l,!0,l,l,l,l,l,l,l,l)
v=A.S(l,l,w?B.aK:B.aG,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l)
u=A.C(f,w?B.bw:B.l,l,l)
t=A.p("*",l,l,l,l,l,A.S(l,l,B.t,l,l,l,l,l,l,l,l,16,l,l,B.R,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
s=A.u(12)
r=w?B.L:B.Q
q=A.u(12)
p=w?B.L:B.Q
o=A.u(12)
n=w?B.bw:B.l
m=w?B.D:B.a5
return A.B(l,A.cM(!0,!1,d,A.bC(l,new A.eb(4,s,new A.aR(r,1,B.r,-1)),l,l,l,l,l,l,!0,new A.eb(4,q,new A.aR(p,1,B.r,-1)),l,l,l,l,l,m,!0,l,l,l,l,new A.eb(4,o,new A.aR(n,2,B.r,-1)),l,l,l,l,l,l,l,l,l,e,l,l,l,l,l,l,l,v,i,!0,!0,!1,l,u,l,l,l,l,l,l,new A.a4(B.a2,t,l),l,l,l,l,l),!0,l,!1,l,l,g,l,h,l,1,l,!1,l,l,l,l,l,!1,l,k,B.P,B.a8,l,j),B.j,l,l,l,l,l,B.aI,l,l,l,l)},
aH5(d,e,f,g,h){return this.Mm(d,e,f,null,null,g,h)},
XC(d,e,f,g,h,i){return this.Mm(d,null,e,f,g,h,i)},
ab1(d,e,f,g,h){return this.Mm(d,null,e,f,null,g,h)},
XB(d,e,f,g,h,i){return this.Mm(d,e,f,g,null,h,i)},
I(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.w(d).ax.a===B.v,l=m?B.aF:B.a5,k=m?B.an:B.h,j=m?B.h:B.l,i=A.p("Novo Contrato",n,n,n,n,n,A.S(n,n,m?B.h:B.l,n,n,n,n,n,n,n,n,20,n,n,B.al,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.cD(A.a([A.bn(n,n,n,A.C(B.cs,m?B.aK:B.aG,n,n),n,n,new C.b9O(d),n,n,n,n)],h),k,n,!1,0,j,n,n,i,n)
if(o.ax){k=m?B.bw:B.l
k=A.aBa(n,n,n,new A.mj(k,x.K))
k=A.bw(A.a_(A.a([k,B.S,A.p("Cadastrando contrato...",n,n,n,n,n,A.S(n,n,m?B.aK:B.aG,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.k,B.az,B.i,0,B.n),n,n)}else{k=B.l.ag(0.1)
j=A.u(16)
w=A.aX(B.l.ag(0.3),B.r,1)
v=B.l.ag(0.2)
u=A.u(12)
u=A.B(n,A.C(D.adV,B.l,n,24),B.j,n,n,new A.G(v,n,n,u,n,n,B.m),n,n,n,F.yR,n,n,n)
v=A.p("Cadastro Manual",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
k=A.B(n,A.M(A.a([u,B.bH,A.af(A.a_(A.a([v,B.bs,A.p("Preencha os dados do contrato manualmente",n,n,n,n,n,A.S(n,n,m?B.aK:B.aG,n,n,n,n,n,n,n,n,13,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.z,B.f,B.i,0,B.n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,w,j,n,n,B.m),n,n,F.Gc,B.E,n,n,n)
j=o.e
j===$&&A.b()
j=A.af(o.aH5(j,"dd/mm/aaaa",S.ig,"Data Emiss\xe3o *",new C.b9P()),1)
w=o.f
w===$&&A.b()
v=x.E
w=A.M(A.a([j,B.bH,A.af(o.XC(w,E.Hl,A.a([$.pH()],v),B.cG,"CTE *",new C.b9Q()),1)],h),B.k,B.f,B.i,0,n)
j=o.r
j===$&&A.b()
j=o.ab1(j,B.hA,A.a([new I.ct()],v),"Motorista *",new C.b9S())
u=o.w
u===$&&A.b()
u=o.XB(u,"ABC1D23 ou ABC1234",B.nc,A.a([new I.ct(),new A.lJ(7,n)],v),"Placa",new C.b9T())
t=o.x
t===$&&A.b()
t=A.af(o.XB(t,"ex: Uberaba/MG",E.pZ,A.a([new H.zi()],v),"Origem *",new C.b9U()),1)
s=o.y
s===$&&A.b()
s=A.M(A.a([t,B.bH,A.af(o.XB(s,"ex: S\xe3o Paulo/SP",E.pZ,A.a([new H.zi()],v),"Destino *",new C.b9V()),1)],h),B.k,B.f,B.i,0,n)
t=o.Q
r=o.z
r===$&&A.b()
r=o.ab1(r,E.nb,A.a([new I.ct()],v),"Empresa *",new C.b9W())
q=o.as
q===$&&A.b()
q=A.af(o.XC(q,E.zZ,A.a([new L.kh()],v),B.cG,"Frete Motorista (R$) *",new C.b9X(o)),1)
p=o.at
p===$&&A.b()
v=A.a([k,w,j,u,s,new H.F6(t,new C.b9Y(o),n),r,A.M(A.a([q,B.bH,A.af(o.XC(p,E.zM,A.a([new L.kh()],v),B.cG,"Frete Empresa (R$) *",new C.b9Z(o)),1)],h),B.k,B.f,B.i,0,n)],h)
k=o.ay
if(k!=null){j=m?B.kR:B.kQ
w=A.u(8)
u=A.aX(m?B.i5:B.ya,B.r,1)
t=A.C(B.ax,m?B.di:B.t,n,n)
B.c.U(v,A.a([B.ew,A.B(n,A.M(A.a([t,B.Z,A.af(A.p(k,n,n,n,n,n,A.S(n,n,m?B.di:B.t,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(j,n,u,w,n,n,B.m),n,n,n,B.a2,n,n,n)],h))}v.push(B.mf)
k=m?B.aG:B.aK
k=A.tE(n,n,n,n,n,n,n,n,n,n,n,n,B.eW,n,new A.am(A.u(12),B.o),new A.aR(k,1,B.r,-1),n,n,n,n)
v.push(A.M(A.a([A.af(A.GS(A.p("Cancelar",n,n,n,n,n,A.S(n,n,m?B.aK:B.L,n,n,n,n,n,n,n,n,16,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),new C.b9R(d),k),1),B.bH,A.af(A.dR(D.aOH,o.gaH7(),A.cc(n,n,B.H,n,n,n,n,n,n,B.h,n,n,B.eW,n,new A.am(A.u(12),B.o),n,n,n,n,n)),1)],h),B.k,B.f,B.i,0,n))
v.push(B.ew)
k=m?B.an:B.bK
j=A.u(8)
w=A.C(B.cs,m?B.aK:B.aG,n,20)
v.push(A.B(n,A.M(A.a([w,B.Z,A.af(A.p("Os valores devem ser informados em Reais (R$). Use v\xedrgula para os centavos (ex: 1.500,50).",n,n,n,n,n,A.S(n,n,m?B.aK:B.aG,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,n,j,n,n,B.m),n,n,n,B.a2,n,n,n))
k=A.cX(A.ej(n,A.a_(v,B.bV,B.f,B.i,0,B.n),o.d),n,B.K,B.bq,n,n,B.ag)}return A.cm(i,l,k,n,n,n)}}
C.ix.prototype={
gano(){var w=this.d
if(w==="pendente_ia")return"analise"
if(this.e==="ja_lancado")return"ja_lancado"
if(w==="atualizado")return"corrigido"
if(this.b)return"salvo"
return"erro"}}
C.C8.prototype={
a2(){return new C.XD(new A.ak(Date.now(),0,!1))}}
C.XD.prototype={
t7(d){var w=this.a.c,v=A.a7(w).i("at<1>")
w=A.I(new A.at(w,new C.byO(d),v),v.i("t.E"))
return w},
ga0J(){var w=A.a([],x.s),v=new C.byU(this,w)
v.$2("salvo","salvo(s)")
v.$2("corrigido","corrigido(s)")
v.$2("ja_lancado","j\xe1 lan\xe7ado(s)")
v.$2("analise","em an\xe1lise pela IA")
v.$2("erro","com erro")
return B.c.by(w,", ")+" \u2014 total "+this.a.c.length},
Zz(){var w=this,v="RELAT\xd3RIO DE UPLOAD DE CONTRATOS \u2014 OmnyaLog\n",u=new A.dj(""),t=A.fn("dd/MM/yyyy HH:mm:ss",null),s=w.a.c,r=x.y,q=A.f6(new A.dV(new A.a5(s,new C.byS(),A.a7(s).i("a5<1,i?>")),r),r.i("t.E"))
u.a=v
r=v+("Gerado em: "+t.cZ(w.d)+"\n")
u.a=r
s=w.a
s=u.a=r+("Usu\xe1rio: "+s.e+" (ID "+s.f+", perfil "+s.r+")\n")
if(q.a!==0){s+="Lote(s) no servidor: "+q.by(0,", ")+"\n"
u.a=s}if(w.a.w)s=u.a=s+"ATEN\xc7\xc3O: upload cancelado pelo usu\xe1rio antes do fim.\n"
s+="Resumo: "+w.ga0J()+"\n"
u.a=s
r=window.navigator.userAgent
r.toString
u.a=s+("Navegador/plataforma: "+r+"\n")
r=new C.byT(w,u)
r.$3("COM ERRO","erro","ERRO")
r.$3("EM AN\xc1LISE PELA IA","analise","IA")
r.$3("CORRIGIDOS (j\xe1 lan\xe7ados, dados atualizados pelo PDF)","corrigido","OK")
r.$3("J\xc1 LAN\xc7ADOS (sem altera\xe7\xe3o)","ja_lancado","OK")
r.$3("SALVOS","salvo","OK")
r=u.a
return r.charCodeAt(0)==0?r:r},
agN(){var w,v,u,t,s,r,q=this,p=q.t7("erro"),o=q.d,n="Ol\xe1! Segue o log do upload de contratos do OmnyaLog.\n"+("Usu\xe1rio: "+q.a.e+" \u2014 "+A.fn("dd/MM/yyyy HH:mm",null).cZ(o)+"\n")+("Resumo: "+q.ga0J()+"\n")
if(p.length!==0){n+="\nArquivos com erro:\n"
for(w=A.fT(p,0,A.hV(12,"count",x.S),A.a7(p).c),v=w.$ti,w=new A.c4(w,w.gu(0),v.i("c4<as.E>")),v=v.i("as.E");w.v();n=u){u=w.d
if(u==null)u=v.a(u)
t=u.a
s=u.c
u=s==null?C.HH(u.e):s
u=n+("\u2022 "+t+": "+u+"\n")}w=p.length
if(w>12)n+="\u2022 ... e mais "+(w-12)+" (ver arquivo de log)\n"}o=n+"\n"+("Arquivo completo: "+("log-upload-contratos-"+A.fn("yyyyMMdd-HHmmss",null).cZ(o)+".txt")+" (vou anexar aqui; uma c\xf3pia tamb\xe9m foi enviada ao seu e-mail).\n")
r=o.charCodeAt(0)==0?o:o
return r.length>3000?B.d.ad(r,0,2990)+"\u2026":r},
Xk(){var w,v,u,t=(self.URL||self.webkitURL).createObjectURL(H.bRS([new Uint8Array(A.bU(B.bB.cG(this.Zz())))],"text/plain;charset=utf-8"))
t.toString
w=document
v=w.createElement("a")
v.href=t
v.download="log-upload-contratos-"+A.fn("yyyyMMdd-HHmmss",null).cZ(this.d)+".txt"
u=v.style
u.display="none"
w=w.body
if(w!=null){w.children.toString
w.appendChild(v).toString}v.click()
B.a3e.iz(v);(self.URL||self.webkitURL).revokeObjectURL(t)},
MW(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$MW=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=$.c33()
q=new Uint8Array(A.bU(B.bB.cG(s.Zz())))
p=s.d
o=A.fn("yyyyMMdd-HHmmss",null).cZ(p)
A.zM(0,0,!1)
o=new A.iD("text/plain","log-upload-contratos-"+o+".txt",$,null)
q=o.aJF(q,"text/plain")
o.f=q
o.c=b.G.URL.createObjectURL(q)
o=A.a([o],x.r)
p=A.a(["log-upload-contratos-"+A.fn("yyyyMMdd-HHmmss",null).cZ(p)+".txt"],x.s)
w=6
return A.c(r.mp(0,new C.b_i(s.agN(),"Log de upload de contratos \u2014 OmnyaLog",o,p)),$async$MW)
case 6:u=1
w=5
break
case 3:u=2
m=t.pop()
s.Xk()
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$MW,v)},
FP(){return this.aMW()},
aMW(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$FP=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i={}
if(r.e){w=1
break}r.Xk()
q=W.jy(A.aK("https://wa.me/5564992927107?text="+A.iG(2,r.agN(),B.aY,!1),0,null),X.e5)
r.t(new C.byP(r))
i.a=null
i.b=!1
t=4
o=A.aK("https://api-omnilog.omnyatech.com.br/api/contratos/processar/log-suporte",0,null)
n=x.N
m=A.A(["Authorization","Bearer "+r.a.d,"Content-Type","application/json","Accept","application/json"],n,n)
l=r.a.c
k=x.y
w=7
return A.c(A.fd(o,B.O.hC(A.A(["lote_id",A.f6(new A.dV(new A.a5(l,new C.byQ(),A.a7(l).i("a5<1,i?>")),k),k.i("t.E")).by(0,","),"resumo",r.ga0J(),"conteudo",r.Zz()],n,n)),m).n7(0,G.jw),$async$FP)
case 7:p=e
if(p.b===200)i.a="C\xf3pia enviada ao e-mail do suporte."
else if(p.b===429){i.a="E-mail n\xe3o enviado: muitas tentativas. Aguarde 1 minuto."
i.b=!0}else{i.a="E-mail n\xe3o enviado (HTTP "+p.b+"). O arquivo foi baixado: anexe-o no WhatsApp."
i.b=!0}t=2
w=6
break
case 4:t=3
h=s.pop()
i.a="E-mail n\xe3o enviado (sem conex\xe3o). O arquivo foi baixado: anexe-o no WhatsApp."
i.b=!0
w=6
break
case 3:w=2
break
case 6:i.c=!1
t=9
f=i
w=12
return A.c(q,$async$FP)
case 12:f.c=e
t=2
w=11
break
case 9:t=8
g=s.pop()
w=11
break
case 8:w=2
break
case 11:if(r.c==null){w=1
break}r.t(new C.byR(i,r))
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$FP,v)},
I(d){var w,v,u,t=this,s=null,r="Corrigidos",q="corrigido",p="ja_lancado",o="Com erro",n=A.aZ(d,s,x.l).w.a.a<600,m=t.t7("erro"),l=n?12:40,k=A.u(16),j=m.length===0,i=j?G.A4:D.aeb
i=A.C(i,j?B.H:B.t,s,28)
j=x.p
i=A.a([A.M(A.a([i,A1.wV,A.af(A.p(t.a.w?"Upload cancelado \u2014 relat\xf3rio parcial":"Relat\xf3rio do upload",s,s,s,s,s,D.aK8,s,s,s),1)],j),B.k,B.f,B.i,0,s),B.b9,A.j8(B.cy,A.a([t.Fn("Salvos",t.t7("salvo").length,B.H),t.Fn(r,t.t7(q).length,B.l),t.Fn("J\xe1 lan\xe7ados",t.t7(p).length,D.FD),t.Fn("Em an\xe1lise (IA)",t.t7("analise").length,B.a6),t.Fn(o,m.length,B.t)],j),8,8),B.b9,new A.fP(1,B.cC,A.ny(A.a([t.a0S(o,"erro",B.t,B.ax,!0),t.a0R("Em an\xe1lise pela IA","analise",B.a6,G.He),t.a0R(r,q,B.l,D.ads),t.a0S("Salvos","salvo",B.H,B.b8,m.length===0),t.a0R("J\xe1 lan\xe7ados (sem altera\xe7\xe3o)",p,D.FD,R.Ab)],j),s,s,!0),s)],j)
if(t.f!=null){w=(t.r?B.a6:B.H).ag(0.1)
v=A.u(8)
u=t.f
u.toString
B.c.U(i,A.a([B.wW,A.B(s,A.p(u,s,s,s,s,s,Y.ol,s,s,s),B.j,s,s,new A.G(w,s,s,v,s,s,B.m),s,s,s,F.yR,s,s,s)],j))}i.push(G.a1_)
j=A.a([A.fE(D.afC,D.aLp,t.gaF0(),s)],j)
if(n)j.push(A.fE(D.afn,D.aOB,t.gaIW(),s))
w=t.e?s:t.gaMV()
v=A.cc(s,s,Z.hp,s,s,s,s,s,s,B.h,s,s,s,s,s,s,s,s,s,s)
j.push(A.e2(t.e?G.a0Y:D.af2,D.aM4,w,v))
j.push(A.q6(B.Da,new C.byV(d)))
i.push(A.j8(B.a2x,j,8,8))
return A.aFy(s,s,new A.dr(D.a4k,new A.a4(B.bq,A.a_(i,B.bV,B.f,B.U,0,B.n),s),s),s,s,s,new A.aB(l,24,l,24),B.Cr,s,new A.am(k,B.o),s)},
Fn(d,e,f){var w=null,v=e>0,u=f.ag(v?0.12:0.04),t=A.u(20),s=A.aX(f.ag(v?0.4:0.15),B.r,1)
return A.B(w,A.p(d+": "+e,w,w,w,w,w,A.S(w,w,v?f:f.ag(0.6),w,w,w,w,w,w,w,w,13,w,w,B.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(u,w,s,t,w,w,B.m),w,w,w,D.ab7,w,w,w)},
a0S(d,e,f,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.t7(e)
if(g.length===0)return B.b6
w=A.u(10)
v=f.ag(0.3)
u=A.C(a0,f,h,h)
t=A.p(d+" ("+g.length+")",h,h,h,h,h,A.S(h,h,f,h,h,h,h,h,h,h,h,h,h,h,B.al,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
s=x.p
r=A.a([],s)
for(q=g.length,p=e==="erro",o=0;o<g.length;g.length===q||(0,A.O)(g),++o){n=g[o]
m=A.C(p?B.cM:B.ih,f,h,16)
l=A.p(n.a,h,h,h,h,h,B.om,h,h,h)
k=n.c
if(k==null)k=C.HH(n.e)
j=this.c
j.toString
j=A.w(j)
l=A.a([l,A.p(k,h,h,h,h,h,new A.V(!0,j.cy,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],s)
for(k=n.r,j=k.length,i=0;i<k.length;k.length===j||(0,A.O)(k),++i)l.push(A.p("\u2022 "+k[i],h,h,h,h,h,A_.kr,h,h,h))
r.push(new A.a4(F.Gf,A.M(A.a([m,B.Z,new A.eM(1,B.c_,A.a_(l,B.z,B.f,B.i,0,B.n),h)],s),B.z,B.f,B.i,0,h),h))}return A.iO(A.t2(r,D.ab8,h,a1,h,u,h,h,t),h,h,0,B.d5,new A.am(w,new A.aR(v,1,B.r,-1)))},
a0R(d,e,f,g){return this.a0S(d,e,f,g,!1)}}
C.Eg.prototype={}
C.xJ.prototype={
a2(){return new C.Zu(A.a([],x.C),A.a([],x.U),null,null)}}
C.Zu.prototype={
I(d){var w=null,v=A.w(d)
return A.cm(A.cD(w,v.ax.a===B.v?B.aF:B.h,w,w,0,w,w,w,D.aOM,w),v.fx,A.lI(new C.bEx(this)),w,w,w)},
aFn(d){var w=null
return A.d3(A.wE(N.HS,D.aOs,new C.bDX(this),A.tE(w,w,w,w,w,w,w,w,w,B.t,w,w,w,w,new A.am(A.u(12),B.o),new A.aR(B.t,1,B.r,-1),w,w,w,w)),48,1/0)},
OS(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$OS=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=A.du(new C.bEa(u),null,x.z)
r=J
w=2
return A.c(A.ap(s,!1).ei(t),$async$OS)
case 2:if(r.f(e,!0)&&u.c!=null)u.c.X(x.q).f.bH(D.aFB)
return A.l(null,v)}})
return A.m($async$OS,v)},
alN(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=this.c
m.toString
w=A.w(m)
m=w.ax.a===B.v?B.an:B.h
v=A.u(16)
u=A.a([new A.aS(0,B.X,w.go.ag(0.05),B.aJ,10)],x.V)
t=B.l.ag(0.05)
s=A.u(16)
r=B.l.ag(0.1)
q=A.u(10)
q=A.B(n,A.C(e,B.l,n,20),B.j,n,n,new A.G(r,n,n,q,n,n,B.m),n,n,n,B.aL,n,n,n)
r=A.af(A.p(h,n,n,n,n,n,B.aA,n,n,n),1)
p=f?B.e3:B.e2
o=x.p
o=A.a([A.cS(!1,B.ey,!0,A.B(n,A.M(A.a([q,B.M,r,A.C(p,w.cy,n,n)],o),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(t,n,n,s,n,n,B.m),n,n,n,B.E,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,g,n,n,n,n,n,n,n)],o)
if(f)o.push(new A.a4(B.E,A.a_(d,B.z,B.f,B.i,0,B.n),n))
return A.B(n,A.a_(o,B.k,B.f,B.i,0,B.n),B.j,n,n,new A.G(m,n,n,v,u,n,B.m),n,n,B.aI,n,n,n,n)},
aG8(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=d.b<600
u=w.ax.a===B.v
m=o.d
t=m.length
s=v?16:18
t=A.p("Arquivos Selecionados ("+t+"/200)",n,n,n,n,n,A.S(n,n,u?B.h:n,n,n,n,n,n,n,n,n,s,n,n,B.al,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
s=x.p
r=A.a([],s)
q=m.length
if(q>10){p=o.e?n:o.gaWv()
r.push(A.fE(A.C(B.A6,n,n,18),A.p("Ver todos ("+q+")",n,n,n,n,n,n,n,n,n),p,A.dI(n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n)))}r.push(B.Z)
if(!o.e)r.push(A.fE(D.af7,D.aMF,o.gaVA(),A.dI(n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n)))
t=A.M(A.a([t,A.M(r,B.k,B.f,B.i,0,n)],s),B.k,B.eu,B.i,0,n)
r=v?300:400
m=m.length
if(m>10)m=11
return A.a_(A.a([t,B.b9,A.B(n,K.jU(new C.bDZ(o,u,w),m,n,!0),B.j,n,new A.aC(0,1/0,0,r),n,n,n,n,n,n,n,n)],s),B.z,B.f,B.i,0,B.n)},
aWw(){var w=null,v=this.c
v.toString
A.dw(w,w,!0,w,new C.bE9(this),v,w,!0,x.z)},
aGt(d){var w,v,u,t=this,s=null,r=t.c
r.toString
w=A.w(r)
r=t.Q
v=new A.at(r,new C.bE_(),A.a7(r).i("at<1>")).gu(0)
r=t.Q
u=new A.at(r,new C.bE0(),A.a7(r).i("at<1>")).gu(0)
r=x.p
return A.a_(A.a([A.M(A.a([t.aaP("Sucesso",B.b.j(v),B.H),B.M,t.aaP("Falha",B.b.j(u),B.t)],r),B.k,B.f,B.i,0,s),B.S,A.B(s,K.jU(new C.bE1(t,w.ax.a===B.v,w),t.Q.length,s,!0),B.j,s,new A.aC(0,1/0,0,400),s,s,s,s,s,s,s,s)],r),B.k,B.f,B.i,0,B.n)},
aaP(d,e,f){var w=null,v=f.ag(0.1),u=A.u(20),t=A.aX(f.ag(0.3),B.r,1)
return A.B(w,A.M(A.a([A.p(d+": ",w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,13,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.p(e,w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.R,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.U,0,w),B.j,w,w,new A.G(v,w,t,u,w,w,B.m),w,w,w,B.l0,w,w,w)},
Bs(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Bs=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
j=r.d.length
if(j>=200){r.a_T("Limite m\xe1ximo de 200 arquivos atingido")
w=1
break}w=j>20?7:8
break
case 7:w=9
return A.c(r.ON(),$async$Bs)
case 9:q=e
if(!q){w=1
break}case 8:w=10
return A.c($.a6M.cI().Dt(!0,A.a(["pdf"],x.s),B.eX,!0),$async$Bs)
case 10:p=e
w=p!=null?11:12
break
case 11:i={}
for(o=0;o<J.b3(p.a);++o);i.a=i.b=0
n=r.aLu(p.a,5,x.d)
r.agS("Processando "+J.b3(p.a)+" arquivos...")
m=0,j=x.z
case 13:if(!(m<J.b3(n))){w=15
break}l=J.e(n,m)
w=16
return A.c(A.ew(D.aah,null,j),$async$Bs)
case 16:new C.bEd(i,r,l).$0()
r.c.ev()
case 14:++m
w=13
break
case 15:r.t(new C.bEe(r))
j=i.a
if(j>0&&r.c!=null)r.agS(""+i.b+" arquivo(s) adicionado(s). "+j+" ignorado(s) (limite/tamanho/duplicado).")
else{j=i.b
if(j>0&&r.c!=null)r.aWA(""+j+" arquivos carregados com sucesso!")}case 12:t=2
w=6
break
case 4:t=3
g=s.pop()
k=A.K(g)
r.a_T("Erro ao selecionar arquivos: "+A.d(k))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bs,v)},
aLu(d,e,f){var w,v,u,t=A.a([],f.i("v<J<0>>"))
for(w=J.Q(d),v=0;v<w.gu(d);v=u){u=v+e
t.push(w.e7(d,v,u<w.gu(d)?u:w.gu(d)))}return t},
ON(){var w=0,v=A.n(x.v),u,t=this,s
var $async$ON=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.bE5(t),s,null,!0,x.v),$async$ON)
case 3:s=e
u=s==null?!1:s
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$ON,v)},
b_J(d){this.t(new C.bEb(this,d))},
agq(){this.t(new C.bE2(this))},
xQ(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$xQ=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=q.d
if(a8.length===0){w=1
break}q.t(new C.bEg(q))
p=A.a([],x.U)
t=4
o=0,a0=x.z
case 7:if(!(a1=o,a2=a8.length,a1<a2)){w=9
break}if(q.z){q.y="Upload cancelado pelo usu\xe1rio"
w=9
break}n=o+10<a2?o+10:a2
m=B.c.e7(a8,o,n)
new C.bEh(q,o).$0()
q.c.ev()
t=11
w=14
return A.c(q.Hq(m,o),$async$xQ)
case 14:l=b2
J.bKU(p,l)
new C.bEi(q,m).$0()
q.c.ev()
w=n<a8.length&&!q.z?15:16
break
case 15:w=17
return A.c(A.ew(B.dB,null,a0),$async$xQ)
case 17:case 16:t=4
w=13
break
case 11:t=10
a9=s.pop()
k=A.K(a9)
for(a1=m,a4=a1.length,a5=0;a5<a1.length;a1.length===a4||(0,A.O)(a1),++a5){j=a1[a5]
a6=j.a
a7=A.d(k)
J.dh(p,new C.ix(a6,!1,"Falha inesperada no envio do lote: "+a7,"erro","erro_desconhecido",null,B.aW,null))}new C.bEj(q,m).$0()
q.c.ev()
w=13
break
case 10:w=4
break
case 13:case 8:o+=10
w=7
break
case 9:i=q.z
if(i){a0=p
h=new A.a5(a0,new C.bEk(),A.a7(a0).i("a5<1,i>")).dd(0)
for(a0=a8.length,a5=0;a5<a8.length;a8.length===a0||(0,A.O)(a8),++a5){g=a8[a5]
if(!J.dl(h,g.a)){a1=g.a
a4=C.HH("cancelado")
J.dh(p,new C.ix(a1,!1,a4,"erro","cancelado",null,B.aW,null))}}}q.t(new C.bEl(q,p,i))
a8=p
f=new A.at(a8,new C.bEm(),A.a7(a8).i("at<1>")).gu(0)
a8=p
e=new A.at(a8,new C.bEn(),A.a7(a8).i("at<1>")).gu(0)
w=f>0?18:19
break
case 18:a8=A.d(f)
a0=q.a
a1=a0.e
a4=a0.f
a0=A.bu(a0.d,null)
if(a0==null)a0=0
a6=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],x.s)
w=20
return A.c(A.dz(q.a.c,"contratos","Foram inseridos "+a8+" novos contratos pelo usu\xe1rio "+a1,"contratos_upload",a0,a1,a4,null,a6,null),$async$xQ)
case 20:case 19:a8=q.c
w=a8!=null?21:22
break
case 21:a0=q.a
a1=a0.c
a4=a0.e
a6=a0.d
w=23
return A.c(C.cfT(a8,i,p,a0.f,a1,a6,a4),$async$xQ)
case 23:case 22:if(J.f(e,0)&&!i)A.ew(B.aS,new C.bEo(q),x.a)
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
d=A.K(b0)
q.a_T("Erro geral no upload: "+A.d(d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.t(new C.bEp(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xQ,v)},
Hq(d,e){return this.b4t(d,e)},
b4t(c1,c2){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Hq=A.j(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)A:switch(w){case 0:b8=x.U
b9=A.a([],b8)
for(a3=c1.length,a4=0;a4<a3;++a4);q=C.cey("POST",A.aK("https://api-omnilog.omnyatech.com.br/api/contratos/processar",0,null))
q.r.n(0,"Authorization","Bearer "+r.a.c)
if(r.a.c.length===0){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.O)(c1),++a5){h=c1[a5]
b8=C.HH("sessao_expirada")
e.push(new C.ix(h.a,!1,b8,"erro","sessao_expirada",null,B.aW,null))}u=e
w=1
break}for(a3=c1.length,a6=x.X,a7=x.h,a8=x.N,a9=a6.i("hS<1>"),a5=0;a5<c1.length;c1.length===a3||(0,A.O)(c1),++a5){b0=c1[a5]
b1=b0.b
b2=new A.o0(null,null,null,null,a6)
b3=b2.FN()
b4=new A.uA(b1)
b5=b3.c
if(b5==null)b3.b=b3.c=b4
else{b5.su2(0,b4)
b3.c=b4}b2.Y1()
b2=A.bQ2(new A.oo(new A.hS(b2,a9)))
b3=new A.GF("application".toLowerCase(),"octet-stream".toLowerCase(),new A.pm(A.D(a8,a8),a7))
q.y.push(new C.abB("arquivos[]",b1.length,b0.a,b3,b2))}t=4
w=7
return A.c(J.c6e(q).wy(0,B.G7,new C.bEq()),$async$Hq)
case 7:p=c5
w=8
return A.c(A.adV(p),$async$Hq)
case 8:o=c5
n=new C.bEs(c1)
switch(o.b){case 401:case 403:a3=n.$1("sessao_expirada")
u=a3
w=1
break A
case 413:a3=n.$1("lote_muito_grande")
u=a3
w=1
break A
case 429:a3=n.$1("muitas_tentativas")
u=a3
w=1
break A
case 502:case 503:case 504:case 520:case 521:case 522:case 524:a3=n.$1("servidor_indisponivel")
u=a3
w=1
break A}m=null
try{a3=o
l=B.O.ao(0,A.be(A.bd(a3.e)).ao(0,a3.w))
if(x.P.b(l))m=l}catch(c3){}if(m==null){a3=n.$2$detalhe("resposta_invalida","O servidor respondeu de forma inesperada (HTTP "+o.b+"). Envie o log ao suporte.")
u=a3
w=1
break}if(o.b===200&&x.j.b(J.e(m,"detalhes"))){a3=J.e(m,"lote_id")
k=a3==null?null:J.U(a3)
for(a3=J.ba(J.e(m,"detalhes")),a6=x.P;a3.v();){j=a3.gN(a3)
if(a6.b(j))J.dh(b9,C.cg7(j,k))}a3=b9
i=new A.a5(a3,new C.bEr(),A.a7(a3).i("a5<1,i>")).dd(0)
for(a3=c1.length,a5=0;a5<c1.length;c1.length===a3||(0,A.O)(c1),++a5){h=c1[a5]
if(!J.dl(i,h.a)){a6=h.a
J.dh(b9,new C.ix(a6,!1,"O servidor n\xe3o retornou o resultado deste arquivo. Reenvie-o.","erro","resposta_invalida",null,B.aW,null))}}u=b9
w=1
break}a3=J.e(m,"codigo")
b7=a3==null?null:J.U(a3)
g=b7==null?"erro_desconhecido":b7
a3=J.e(m,"message")
f=a3==null?null:J.U(a3)
a3=f==null||f.length===0?null:f
a3=n.$2$detalhe(g,a3)
u=a3
w=1
break
t=2
w=6
break
case 4:t=3
c0=s.pop()
a3=A.K(c0)
if(a3 instanceof A.xD){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.O)(c1),++a5){d=c1[a5]
b8=d.a
a3=C.HH("timeout")
J.dh(e,new C.ix(b8,!1,a3,"erro","timeout",null,B.aW,null))}u=e
w=1
break}else{a0=a3
a1=A.a([],b8)
for(e=c1.length,a5=0;a5<c1.length;c1.length===e||(0,A.O)(c1),++a5){a2=c1[a5]
b8=a2.a
a3=A.d(a0)
J.dh(a1,new C.ix(b8,!1,"Sem conex\xe3o com o servidor. Verifique a internet e reenvie. ("+a3+")","erro","sem_conexao",null,B.aW,null))}u=a1
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Hq,v)},
aWA(d){var w=null,v=this.c
if(v==null)return
v.X(x.q).f.bH(A.c2(w,w,w,B.H,B.ap,B.x,w,A.M(A.a([B.ik,B.M,A.af(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.u(8),B.o),w,w))},
a_T(d){var w=this,v=null
if(w.c==null)return
w.t(new C.bE6(w,d))
w.c.X(x.q).f.bH(A.c2(v,v,v,B.t,B.ap,B.x,v,A.M(A.a([B.ek,B.M,A.af(A.p(d,v,v,v,v,v,v,v,v,v),1)],x.p),B.k,B.f,B.i,0,v),v,B.ao,v,v,v,v,v,v,v,new A.am(A.u(8),B.o),v,v))},
agS(d){var w=null,v=this.c
if(v==null)return
v.X(x.q).f.bH(A.c2(w,w,w,B.a6,B.ap,B.x,w,A.M(A.a([D.afO,B.M,A.af(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.u(8),B.o),w,w))}}
C.av8.prototype={
bL(){this.cn()
this.cb()
this.d2()},
l(){var w=this,v=w.aa$
if(v!=null)v.O(0,w.gd0())
w.aa$=null
w.am()}}
C.abB.prototype={
gu(d){return this.b}}
C.aSK.prototype={
ga2P(){var w,v,u,t=this,s={},r=s.a=0
t.x.aP(0,new C.aSL(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.O)(w),++r){u=w[r]
s.a=s.a+(74+B.bB.cG(t.agW(u)).length+u.b+2)}return s.a+2+70+4},
w_(){var w=this,v=w.aF9()
w.r.n(0,"content-type","multipart/form-data; boundary="+v)
w.a8y()
return new A.oo(w.op(v))},
op(d){return this.aNG(d)},
aNG(d){var $async$op=A.j(function(e,f){switch(e){case 2:r=u
w=r.pop()
break
case 1:s.push(f)
w=t}for(;;)switch(w){case 0:j="--"+d
i=B.bB.cG(j+"\r\n")
h=B.bB.cG(j+"--\r\n")
j=q.x,j=new A.cB(j,A.x(j).i("cB<1,2>")).ga4(0)
case 3:if(!j.v()){w=4
break}p=j.d
p.toString
w=5
u=[1]
return A.rg(A.Ds(i),$async$op,v)
case 5:o=p.b
n=$.bKL()
p=A.bm(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.bm(p,'"',"%22")+'"'
p=$.bQQ()
w=6
u=[1]
return A.rg(A.Ds(B.bB.cG((!p.b.test(o)?m+y.g:m)+"\r\n\r\n")),$async$op,v)
case 6:w=7
u=[1]
return A.rg(A.Ds(B.bB.cG(o)),$async$op,v)
case 7:w=8
u=[1]
return A.rg(A.Ds(D.IK),$async$op,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.rg(A.Ds(i),$async$op,v)
case 12:w=13
u=[1]
return A.rg(A.Ds(B.bB.cG(q.agW(k))),$async$op,v)
case 13:if(k.f)A.ai(A.av("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.rg(A.cks(k.e),$async$op,v)
case 14:w=15
u=[1]
return A.rg(A.Ds(D.IK),$async$op,v)
case 15:case 10:j.length===p||(0,A.O)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.rg(A.Ds(h),$async$op,v)
case 16:case 1:return A.rg(null,0,v)
case 2:return A.rg(s.at(-1),1,v)}})
var w=0,v=A.co5($async$op,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.coI(v)},
aUm(d,e){var w,v=$.bKL()
v=A.bm(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.bm(v,'"',"%22")+'"'
v=$.bQQ()
return(!v.b.test(e)?w+y.g:w)+"\r\n\r\n"},
agW(d){var w=d.d.j(0),v=$.bKL(),u=A.bm(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.bm(u,'"',"%22")+'"'
w=A.bm(d.c,v,"%0D%0A")
t=t+'; filename="'+A.bm(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
aF9(){var w,v=J.is(51,x.S)
for(w=0;w<51;++w)v[w]=D.arf[$.c2p().u3(66)]
return"dart-http-boundary-"+A.fS(v,0,null)}}
C.b_k.prototype={
mp(d,e){return this.awu(0,e)},
awu(d,e){var w=0,v=A.n(x._),u,t=this
var $async$mp=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(e.a.length===0)throw A.h(A.cy("text provided, but cannot be empty",null))
u=t.a.mp(0,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$mp,v)}}
C.b_i.prototype={}
var z=a.updateTypes(["ah<~>()","L(ix)","~()","i?(ix)","i(ix)","C8(P)","z6(P)","L(Eg)","J<ix>(i{detalhe:i?})"])
C.b9J.prototype={
$0(){var w=this.a
w.ax=!0
w.ay=null},
$S:0}
C.b9K.prototype={
$0(){var w=J.U(this.b)
this.a.ay=A.bm(w,"Exception: ","")},
$S:0}
C.b9L.prototype={
$0(){this.a.ax=!1},
$S:0}
C.b9O.prototype={
$0(){var w=null
A.dw(w,w,!0,w,new C.b9N(),this.a,w,!0,x.z)},
$S:0}
C.b9N.prototype={
$1(d){var w=A.u(20)
return A.dF(A.a([A.cF(B.Da,new C.b9M(d),null)],x.p),null,D.aOa,new A.am(w,B.o),D.aCh)},
$S:12}
C.b9M.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.b9P.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aG("^\\d{2}/\\d{2}/\\d{4}$",!0,!1)
if(!w.b.test(d))return"Formato inv\xe1lido"
return null},
$S:3}
C.b9Q.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<3)return"CTE muito curto"
return null},
$S:3}
C.b9S.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<5)return"Nome muito curto"
return null},
$S:3}
C.b9T.prototype={
$1(d){var w,v,u,t
if(d==null||d.length===0)return null
w=A.aG("[^A-Z0-9]",!0,!1)
v=A.bm(d,w,"")
if(v.length!==7)return"Placa deve ter 7 caracteres"
u=A.aG("^[A-Z]{3}[0-9]{4}$",!0,!1)
t=A.aG("^[A-Z]{3}[0-9][A-Z][0-9]{2}$",!0,!1)
if(!u.b.test(v))w=!t.b.test(v)
else w=!1
if(w)return"Formato inv\xe1lido. Use ABC1234 ou ABC1D23"
return null},
$S:3}
C.b9U.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aG("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.b9V.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aG("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.b9Y.prototype={
$1(d){return this.a.Q=d},
$S:11}
C.b9W.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.b9X.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.Mn(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.b9Z.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.Mn(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.b9R.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.aVA.prototype={
$1(d){var w=this
return new C.C8(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+5}
C.byO.prototype={
$1(d){return d.gano()===this.a},
$S:z+1}
C.byU.prototype={
$2(d,e){var w=this.a.t7(d).length
if(w>0)this.b.push(""+w+" "+e)},
$S:74}
C.byS.prototype={
$1(d){return d.w},
$S:z+3}
C.byT.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o=this.a.t7(e),n=o.length
if(n===0)return
w=this.b
v=w.a=(w.a+="\n")+("=== "+d+" ("+n+") ===\n")
for(u="["+f+"] ",t=0;t<o.length;o.length===n||(0,A.O)(o),++t,v=q){s=o[t]
r=s.f
r=r!=null?"  (contratante: "+r+")":""
r=v+(u+s.a+r+"\n")
w.a=r
v=s.e
q=s.c
if(q==null)q=C.HH(v)
q=r+("    "+v+": "+q+"\n")
w.a=q
for(v=s.r,r=v.length,p=0;p<r;++p){q+="    - "+v[p]+"\n"
w.a=q}}},
$S:885}
C.byP.prototype={
$0(){var w=this.a
w.e=!0
w.f="Enviando c\xf3pia por e-mail\u2026"
w.r=!1},
$S:0}
C.byQ.prototype={
$1(d){return d.w},
$S:z+3}
C.byR.prototype={
$0(){var w,v,u,t="log-upload-contratos-",s="yyyyMMdd-HHmmss",r=this.b
r.e=!1
w=this.a
r.r=w.b||!w.c
v=w.a
u=r.d
r.f=B.c.by(A.a([v,w.c?'WhatsApp aberto na conversa com o suporte (64) 99292-7107: anexe o arquivo "'+(t+A.fn(s,null).cZ(u)+".txt")+'" (baixado agora) e envie.':'N\xe3o foi poss\xedvel abrir o WhatsApp. Envie o arquivo "'+(t+A.fn(s,null).cZ(u)+".txt")+'" para (64) 99292-7107.'],x.s),"\n")},
$S:0}
C.byV.prototype={
$0(){return A.ap(this.a,!1).jL()},
$S:0}
C.bEx.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a2.b<600,e=f?16:24,d=this.a,a0=d.c
a0.toString
w=A.w(a0).ax.a===B.v
a0=w?B.an:B.h
v=A.u(16)
u=A.aX(B.a6.ag(0.3),B.r,2)
t=A.a([new A.aS(0,B.X,B.a6.ag(0.1),B.aJ,8)],x.V)
s=A.u(16)
r=B.a6.ag(0.1)
q=A.u(12)
r=A.B(g,A.C(O.pX,B.a6,g,f?32:40),B.j,g,g,new A.G(r,g,g,q,g,g,B.m),g,g,g,B.a2,g,g,g)
q=x.p
p=A.M(A.a([A.p("Contratos sem PDF",g,g,g,g,g,A.S(g,g,B.a6,g,g,g,g,g,g,g,g,f?16:18,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.Z,A.B(g,D.aNN,B.j,g,g,new A.G(B.a6,g,g,A.u(12),g,g,B.m),g,g,g,B.cd,g,g,g)],q),B.k,B.f,B.i,0,g)
o=f?12:14
o=A.p("Para cargas que n\xe3o possuem contrato de frete em PDF",g,g,g,g,g,A.S(g,g,w?B.aK:B.aG,g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
n=B.a6.ag(0.1)
m=A.u(20)
l=A.C(Q.zH,B.a6,g,16)
a0=A.B(g,A.aBw(s,A.cJ(!1,B.N,!0,g,A.cS(!1,g,!0,new A.a4(B.E,A.M(A.a([r,B.bH,A.af(A.a_(A.a([p,B.bs,o,B.a3,A.B(g,A.M(A.a([l,B.aO,A.p("Cadastrar manualmente",g,g,g,g,g,A.S(g,g,B.a6,g,g,g,g,g,g,g,g,f?12:13,g,g,B.al,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aO,A.C(F.zL,B.a6,g,12)],q),B.k,B.f,B.U,0,g),B.j,g,g,new A.G(n,g,g,m,g,g,B.m),g,g,g,B.l0,g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,d.gaWR(),g,g,g,g,g,g,g),B.j,B.J,0,g,g,g,g,g,B.aN),B.d3),B.j,g,g,new A.G(a0,g,u,v,t,g,B.m),g,g,B.aI,g,g,g,g)
v=d.c
v.toString
A.w(v)
v=A.a([B.l,B.l.ag(0.7)],x.O)
u=A.u(16)
t=B.h.ag(0.2)
s=A.u(8)
t=A.B(g,A.C(B.cs,B.h,g,f?20:24),B.j,g,g,new A.G(t,g,g,s,g,g,B.m),g,g,g,B.aL,g,g,g)
s=A.p("Limites do servidor",g,g,g,g,g,A.S(g,g,B.h,g,g,g,g,g,g,g,g,f?14:16,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
r=f?12:13
r=A.p("\ud83d\udcc4 M\xe1ximo de 200 arquivos por upload",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,r,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
p=f?12:13
p=A.p("\ud83d\udcbe Tamanho m\xe1ximo por arquivo: 10 MB",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,p,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
o=f?12:13
v=A.B(g,A.M(A.a([t,B.M,A.af(A.a_(A.a([s,B.bs,r,p,A.p("\u26a1 Upload em lotes de 10 arquivos",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(g,g,g,u,g,new A.i8(B.dh,B.eQ,B.ch,v,g,g),B.m),g,g,g,B.E,g,g,g)
u=d.as
o=d.c
o.toString
w=A.w(o).ax.a===B.v
t=d.d
k=t.length<200&&!d.e
s=k?d.gb15():g
r=f?140:180
if(k)p=B.l
else p=w?B.L:B.aK
p=A.aX(p,B.r,2)
o=A.u(16)
if(k)n=B.l.ag(0.05)
else n=w?B.D.ag(0.1):B.bK
m=f?48:64
if(k)l=B.l
else l=w?B.aG:B.aK
m=A.C(D.A8,l,g,m)
if(k)l="Clique para selecionar PDFs"
else l=d.e?"Upload em andamento...":"Limite m\xe1ximo de 200 arquivos atingido"
j=f?16:18
if(k)i=B.l
else i=w?B.hq:B.aG
j=A.p(l,g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,j,g,g,B.al,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
l=f?12:14
if(k)i=B.l.ag(0.7)
else i=w?B.aG:B.hq
s=A.a([A.hJ(g,A.B(g,A.a_(A.a([m,B.b9,j,B.bs,A.p("M\xfaltiplos arquivos permitidos",g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,l,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.az,B.i,0,B.n),B.j,g,g,new A.G(n,g,p,o,g,g,B.m),g,r,g,g,g,g,g),B.K,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,s,g,g,g,g,g,g),B.S],q)
if(t.length!==0)B.c.U(s,A.a([d.aG8(a2),B.S],q))
if(t.length!==0){t=d.e
r=t?g:d.gb4s()
p=t?V.a0X:D.afo
r=A.a([A.d3(A.e2(p,A.p(t?"PROCESSANDO...":"PROCESSAR ARQUIVOS",g,g,g,g,g,B.ds,g,g,g),r,A.cc(g,g,B.H,g,g,g,0,g,g,B.h,g,g,g,g,new A.am(A.u(12),B.o),g,g,g,g,g)),56,1/0),B.a3],q)
if(d.e)r.push(d.aFn(a2))
s.push(A.a_(r,B.k,B.f,B.i,0,B.n))}if(d.e){t=d.c
t.toString
h=A.w(t)
w=h.ax.a===B.v
t=w?B.D:B.a5
r=A.u(12)
p=A.aX(B.l.ag(0.3),B.r,1)
o=A.M(A.a([A.p(d.y,g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.al,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),A.p(B.e.aT(d.r*100,1)+"%",g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.eu,B.i,0,g)
n=d.r
m=w?B.L:B.dx
B.c.U(s,A.a([B.S,A.B(g,A.a_(A.a([o,B.a3,T.bUW(m,g,g,8,n,new A.mj(B.l,x.K)),B.a3,A.p("Processados: "+d.w+" de "+d.x+" arquivos",g,g,g,g,g,A.S(g,g,h.cy,g,g,g,g,g,g,g,g,13,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.f,B.i,0,B.n),B.j,g,g,new A.G(t,g,p,r,g,g,B.m),g,g,g,B.E,g,g,g)],q))}a0=A.a([a0,B.S,v,B.S,d.alN(s,D.A8,u,new C.bEv(d),"Upload de Arquivos")],q)
if(d.f!=null){v=d.c
v.toString
A.w(v)
v=B.t.ag(0.1)
u=A.u(12)
t=A.aX(B.t.ag(0.3),B.r,1)
s=A.C(B.ax,B.t,g,20)
r=d.f
r.toString
B.c.U(a0,A.a([B.S,A.B(g,A.M(A.a([s,B.M,A.af(A.p(r,g,g,g,g,g,A.S(g,g,B.t,g,g,g,g,g,g,g,g,14,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(v,g,t,u,g,g,B.m),g,g,g,B.E,g,g,g)],q))}if(d.Q.length!==0){v=d.at
B.c.U(a0,A.a([B.S,d.alN(A.a([d.aGt(a2)],q),D.aef,v,new C.bEw(d),"Resultados")],q))}return A.cX(A.a_(a0,B.bV,B.f,B.i,0,B.n),g,B.K,new A.aB(e,e,e,e),g,g,B.ag)},
$S:328}
C.bEv.prototype={
$0(){var w=this.a
return w.t(new C.bEu(w))},
$S:0}
C.bEu.prototype={
$0(){var w=this.a
return w.as=!w.as},
$S:0}
C.bEw.prototype={
$0(){var w=this.a
return w.t(new C.bEt(w))},
$S:0}
C.bEt.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.bDX.prototype={
$0(){var w=this.a
w.t(new C.bDW(w))},
$S:0}
C.bDW.prototype={
$0(){this.a.z=!0},
$S:0}
C.bEa.prototype={
$1(d){var w=this.a.a
return new C.z6(w.c,w.d,w.e,w.f,null)},
$S:z+6}
C.bDZ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null
if(e===10&&o.a.d.length>10){w=o.b?B.D:B.a5
v=A.u(12)
u=A.aX(B.l,B.r,1)
return A.B(n,A.bw(A.p("+ "+(o.a.d.length-10)+" arquivos...",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,B.al,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n,n),B.j,n,n,new A.G(w,n,u,v,n,n,B.m),n,n,B.d5,B.a2,n,n,n)}if(e>=10)return B.b6
w=o.a
t=w.d[e]
v=o.b
u=v?B.D:B.a5
s=A.u(12)
r=A.aX(v?B.L:B.Q,B.r,1)
q=B.t.ag(0.1)
p=A.u(8)
p=A.B(n,A.C(M.lj,B.t,n,24),B.j,n,n,new A.G(q,n,n,p,n,n,B.m),n,n,n,B.aL,n,n,n)
q=x.p
q=A.a([p,B.M,A.af(A.a_(A.a([A.p(t.a,n,1,B.au,n,n,A.S(n,n,v?B.h:n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),B.cW,A.p(B.e.aT(t.c/1024/1024,2)+" MB",n,n,n,n,n,A.S(n,n,o.c.cy,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.z,B.f,B.i,0,B.n),1)],q)
if(!w.e)q.push(A.bn(n,n,n,A.C(B.cM,B.t,n,n),n,n,new C.bDY(w,e),n,n,n,n))
return A.B(n,A.M(q,B.k,B.f,B.i,0,n),B.j,n,n,new A.G(u,n,r,s,n,n,B.m),n,n,B.d5,B.a2,n,n,n)},
$S:58}
C.bDY.prototype={
$0(){return this.a.b_J(this.b)},
$S:0}
C.bE9.prototype={
$1(d){var w=null,v=this.a,u=v.d.length,t=A.p("Todos os arquivos ("+u+")",w,w,w,w,w,w,w,w,w)
u=A.d3(K.jU(new C.bE7(v),u,w,!1),400,17976931348623157e292)
return A.dF(A.a([A.cF(D.aMH,new C.bE8(d),w)],x.p),w,u,w,t)},
$S:12}
C.bE7.prototype={
$2(d,e){var w=null,v=this.a.d[e],u=A.p(v.a,w,1,B.au,w,w,w,w,w,w)
return A.kY(!1,w,w,w,!0,w,w,w,!0,w,D.aeD,w,w,w,w,w,!1,w,w,w,w,A.p(B.e.aT(v.c/1024/1024,2)+" MB",w,w,w,w,w,w,w,w,w),w,u,w,w,w)},
$S:886}
C.bE8.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bE_.prototype={
$1(d){return d.b},
$S:z+1}
C.bE0.prototype={
$1(d){return!d.b},
$S:z+1}
C.bE1.prototype={
$2(d,e){var w,v,u,t=null,s=this.a.Q[e],r=this.b,q=r?B.D:B.a5,p=A.u(12),o=A.aX(r?B.L:B.Q,B.r,1)
r=s.b
w=r?B.H.ag(0.1):B.t.ag(0.1)
v=A.u(8)
u=r?B.ih:B.ax
w=A.B(t,A.C(u,r?B.H:B.t,t,16),B.j,t,t,new A.G(w,t,t,v,t,t,B.m),t,t,t,B.ib,t,t,t)
v=x.p
u=A.a([A.p(s.a,t,1,B.au,t,t,A.S(t,t,r?B.H:B.t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v)
r=s.c
if(r!=null)B.c.U(u,A.a([B.cW,A.p(r,t,t,t,t,t,A.S(t,t,this.c.cy,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v))
return A.B(t,A.M(A.a([w,B.M,A.af(A.a_(u,B.z,B.f,B.i,0,B.n),1)],v),B.k,B.f,B.i,0,t),B.j,t,t,new A.G(q,t,o,p,t,t,B.m),t,t,B.d5,B.a2,t,t,t)},
$S:185}
C.bEd.prototype={
$0(){var w,v,u,t,s,r,q,p,o
for(u=this.c,t=u.length,s=this.a,r=this.b.d,q=0;p=u.length,q<p;u.length===t||(0,A.O)(u),++q){w=u[q]
if(r.length>=200){s.a=s.a+(p-J.c68(u,w))
break}if(w.e>10485760){++s.a
continue}if(w.c!=null){v=B.c.h7(r,new C.bEc(w))
if(!v){p=w.b
o=w.c
o.toString
r.push(new C.Eg(p,o,w.e));++s.b}else ++s.a}else ++s.a}},
$S:0}
C.bEc.prototype={
$1(d){var w=this.a
return d.a===w.b&&d.c===w.e},
$S:z+7}
C.bEe.prototype={
$0(){B.c.a7(this.a.Q)},
$S:0}
C.bE5.prototype={
$1(d){var w=null,v=A.p("Voc\xea est\xe1 prestes a carregar "+this.a.d.length+" arquivos. Isso pode consumir muita mem\xf3ria. Deseja continuar?",w,w,w,w,w,w,w,w,w)
return A.dF(A.a([A.cF(D.aOE,new C.bE3(d),w),A.dR(D.aLs,new C.bE4(d),A.cc(w,w,B.a6,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,v,w,D.aN3)},
$S:12}
C.bE3.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.bE4.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.bEb.prototype={
$0(){var w=this.a
B.c.iP(w.d,this.b)
B.c.a7(w.Q)},
$S:0}
C.bE2.prototype={
$0(){var w=this.a
B.c.a7(w.d)
B.c.a7(w.Q)},
$S:0}
C.bEg.prototype={
$0(){var w=this.a
w.e=!0
w.f=null
w.w=w.r=0
w.x=w.d.length
B.c.a7(w.Q)
w.z=!1
w.y="Iniciando upload..."},
$S:0}
C.bEh.prototype={
$0(){var w=this.a
w.y="Enviando lote "+(B.b.aO(this.b,10)+1)+"/"+B.e.ha(w.d.length/10)+"..."},
$S:0}
C.bEi.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bEj.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bEk.prototype={
$1(d){return d.a},
$S:z+4}
C.bEl.prototype={
$0(){var w,v=this.a
v.Q=this.b
v.at=!0
w=this.c
v.y=w?"Upload cancelado":"Upload conclu\xeddo!"
v.r=w?v.r:1},
$S:0}
C.bEm.prototype={
$1(d){return d.d==="criado"},
$S:z+1}
C.bEn.prototype={
$1(d){return d.gano()==="erro"},
$S:z+1}
C.bEo.prototype={
$0(){var w=this.a
if(w.c!=null)w.t(new C.bEf(w))},
$S:14}
C.bEf.prototype={
$0(){this.a.agq()},
$S:0}
C.bEp.prototype={
$0(){var w=this.a
w.z=w.e=!1},
$S:0}
C.bEq.prototype={
$0(){throw A.h(A.ci8("Tempo limite excedido no upload do lote",null))},
$S:230}
C.bEs.prototype={
$2$detalhe(d,e){var w,v,u,t,s,r,q,p=A.a([],x.U)
for(v=this.a,u=v.length,t=e==null,s=0;s<v.length;v.length===u||(0,A.O)(v),++s){w=v[s]
r=w.a
q=t?C.HH(d):e
J.dh(p,new C.ix(r,!1,q,"erro",d,null,B.aW,null))}return p},
$1(d){return this.$2$detalhe(d,null)},
$S:z+8}
C.bEr.prototype={
$1(d){return d.a},
$S:z+4}
C.bE6.prototype={
$0(){this.a.f=this.b},
$S:0}
C.aSL.prototype={
$2(d,e){var w=this.a
w.a=w.a+(74+B.bB.cG(this.b.aUm(d,e)).length+B.bB.cG(e).length+2)},
$S:74};(function installTearOffs(){var w=a._instance_0u
w(C.Ut.prototype,"gaH7","F6",0)
var v
w(v=C.XD.prototype,"gaF0","Xk",2)
w(v,"gaIW","MW",0)
w(v,"gaMV","FP",0)
w(v=C.Zu.prototype,"gaWR","OS",2)
w(v,"gaWv","aWw",2)
w(v,"gb15","Bs",0)
w(v,"gaVA","agq",2)
w(v,"gb4s","xQ",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.W,[C.z6,C.C8,C.xJ])
v(A.a9,[C.Ut,C.XD,C.av8])
v(A.d_,[C.b9J,C.b9K,C.b9L,C.b9O,C.b9M,C.b9R,C.byP,C.byR,C.byV,C.bEv,C.bEu,C.bEw,C.bEt,C.bDX,C.bDW,C.bDY,C.bE8,C.bEd,C.bEe,C.bE3,C.bE4,C.bEb,C.bE2,C.bEg,C.bEh,C.bEi,C.bEj,C.bEl,C.bEo,C.bEf,C.bEp,C.bEq,C.bE6])
v(A.d9,[C.b9N,C.b9P,C.b9Q,C.b9S,C.b9T,C.b9U,C.b9V,C.b9Y,C.b9W,C.b9X,C.b9Z,C.aVA,C.byO,C.byS,C.byT,C.byQ,C.bEa,C.bE9,C.bE_,C.bE0,C.bEc,C.bE5,C.bEk,C.bEm,C.bEn,C.bEs,C.bEr])
v(A.H,[C.ix,C.Eg,C.abB,C.b_k,C.b_i])
v(A.f3,[C.byU,C.bEx,C.bDZ,C.bE7,C.bE1,C.aSL])
u(C.Zu,C.av8)
u(C.aSK,A.LE)
w(C.av8,A.co)})()
A.dC(b.typeUniverse,JSON.parse('{"z6":{"W":[],"o":[]},"Ut":{"a9":["z6"]},"C8":{"W":[],"o":[]},"XD":{"a9":["C8"]},"xJ":{"W":[],"o":[]},"Zu":{"a9":["xJ"]}}'))
var y={g:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary",b:'Formato inv\xe1lido. Use "Cidade/UF" (ex: S\xe3o Paulo/SP, Guajar\xe1-Mirim/RO)'}
var x=(function rtii(){var w=A.Y
return{K:w("mj<N>"),C:w("v<Eg>"),V:w("v<aS>"),O:w("v<N>"),e:w("v<abB>"),U:w("v<ix>"),s:w("v<i>"),E:w("v<d7>"),p:w("v<o>"),r:w("v<iD>"),t:w("v<z>"),w:w("b_<fp>"),D:w("J<ix>"),j:w("J<@>"),L:w("J<z>"),P:w("X<i,@>"),f:w("X<@,@>"),l:w("jV"),a:w("bH"),d:w("wM"),_:w("xo"),N:w("i"),h:w("pm<i,i>"),y:w("dV<i>"),X:w("o0<J<z>>"),q:w("f0"),v:w("L"),z:w("@"),S:w("z"),Q:w("H?"),n:w("b5"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a4k=new A.aC(0,760,0,720)
D.FD=new A.N(1,0.39215686274509803,0.4549019607843137,0.5450980392156862,B.q)
D.aah=new A.bM(1e4)
D.ab7=new A.aB(10,5,10,5)
D.ab8=new A.aB(12,0,12,8)
D.ads=new A.ac(58611,"MaterialIcons",!1)
D.A8=new A.ac(61284,"MaterialIcons",!1)
D.adV=new A.ac(61528,"MaterialIcons",!1)
D.aeb=new A.ac(62224,"MaterialIcons",!1)
D.aef=new A.ac(62463,"MaterialIcons",!1)
D.aeD=new A.bt(M.lj,null,B.t,null,null)
D.adE=new A.ac(58913,"MaterialIcons",!1)
D.af2=new A.bt(D.adE,null,null,null,null)
D.af7=new A.bt(U.jF,18,null,null,null)
D.adA=new A.ac(58771,"MaterialIcons",!1)
D.afn=new A.bt(D.adA,null,null,null,null)
D.afo=new A.bt(D.A8,null,null,null,null)
D.afC=new A.bt(B.jG,null,null,null,null)
D.afO=new A.bt(A0.HL,null,B.h,null,null)
D.IK=w([13,10],x.t)
D.arf=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.aOy=new A.aa("Cadastro Manual",null,null,null,null,null,null,null,null,null,null)
D.alN=w([A2.HX,B.Z,D.aOy],x.p)
D.aCh=new A.lQ(B.bn,B.f,B.i,B.k,null,B.n,null,0,D.alN,null)
D.aLO=new A.aa("Contrato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFB=new A.fD(D.aLO,B.c9,null,null,null,null,null,null,B.ap,null,null,null,null,B.ao,!1,null,null,null,B.x,null)
D.aK8=new A.V(!0,null,null,null,null,null,20,B.R,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLp=new A.aa("Exportar log",null,null,null,null,null,null,null,null,null,null)
D.aLs=new A.aa("CONTINUAR",null,null,null,null,null,null,null,null,null,null)
D.aM4=new A.aa("Enviar log ao suporte",null,null,null,null,null,null,null,null,null,null)
D.aMF=new A.aa("Limpar todos",null,null,null,null,null,null,null,null,null,null)
D.aMH=new A.aa("FECHAR",null,null,null,null,null,null,null,null,null,null)
D.aN3=new A.aa("Muitos arquivos",null,null,null,null,null,null,null,null,null,null)
D.aNN=new A.aa("Exce\xe7\xe3o",null,P.oo,null,null,null,null,null,null,null,null)
D.aOa=new A.aa("Use este formul\xe1rio para cadastrar manualmente contratos que n\xe3o foram processados automaticamente via upload de PDF.\n\nTodos os campos marcados com * s\xe3o obrigat\xf3rios.\n\nA data padr\xe3o \xe9 a atual, mas pode ser alterada conforme necess\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.aOs=new A.aa("CANCELAR UPLOAD",null,null,null,null,null,null,null,null,null,null)
D.aOB=new A.aa("Compartilhar arquivo",null,null,null,null,null,null,null,null,null,null)
D.aOE=new A.aa("CANCELAR",null,null,null,null,null,null,null,null,null,null)
D.aOH=new A.aa("Cadastrar",null,B.aA,null,null,null,null,null,null,null,null)
D.aOM=new A.aa("Upload de Contratos",null,B.b7,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cBa","bKL",()=>A.aG("\\r\\n|\\r|\\n",!0,!1))
w($,"cx7","c2p",()=>A.bNs(null))
w($,"cAb","bQQ",()=>A.aG("^[\\x00-\\x7F]+$",!0,!1))
w($,"cyb","c33",()=>new C.b_k($.c32()))})()};
(a=>{a["GZsZZVdyORuYJyAO3fAq/GQVRLo="]=a.current})($__dart_deferred_initializers__);