((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={zd:function zd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},UC:function UC(d){var _=this
_.d=d
_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.Q=null
_.at=_.as=$
_.ax=!1
_.c=_.a=_.ay=null},bao:function bao(d){this.a=d},bap:function bap(d,e){this.a=d
this.b=e},baq:function baq(d){this.a=d},bat:function bat(d){this.a=d},bas:function bas(){},bar:function bar(d){this.a=d},bau:function bau(){},bav:function bav(){},bax:function bax(){},bay:function bay(){},baz:function baz(){},baA:function baA(){},baD:function baD(d){this.a=d},baB:function baB(){},baC:function baC(d){this.a=d},baE:function baE(d){this.a=d},baw:function baw(d){this.a=d},
ciC(d,e,f,g,h,i,j,k){var w,v
if(j==null)w=k?"criado":"erro"
else w=j
if(d==null)v=k?"salvo":"erro_desconhecido"
else v=d
return new C.iz(i,k,h,w,v,e,f,g)},
ciD(d,e){var w,v,u,t,s,r,q,p="correcoes",o=null,n=A.a([],x.s),m=J.R(d)
if(x.j.b(m.h(d,p)))for(w=J.bb(m.h(d,p)),v=x.f;w.v();){u=w.gN(w)
if(v.b(u)){t=J.R(u)
n.push(A.d(t.h(u,"campo"))+": "+A.d(t.h(u,"antes"))+" \u2192 "+A.d(t.h(u,"depois")))}}w=A.bM(m.h(d,"mensagem"))
s=w==null?o:B.c.a4(w)
w=m.h(d,"arquivo")
w=w==null?o:J.L(w)
if(w==null)w="Desconhecido"
v=J.f(m.h(d,"sucesso"),!0)
t=s==null||s.length===0?o:s
r=m.h(d,"status")
r=r==null?o:J.L(r)
q=m.h(d,"codigo")
q=q==null?o:J.L(q)
m=m.h(d,"contratante")
return C.ciC(q,m==null?o:J.L(m),n,e,t,w,r,v)},
HN(d){switch(d){case"sessao_expirada":return"Sua sess\xe3o expirou. Fa\xe7a login novamente e reenvie este arquivo."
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
cio(d,e,f,g,h,i,j){var w=null
return A.du(w,w,!1,w,new C.aW1(f,h,j,i,g,e),d,w,!0,x.H)},
iz:function iz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
Cd:function Cd(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aW1:function aW1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
XO:function XO(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
bBd:function bBd(d){this.a=d},
bBj:function bBj(d,e){this.a=d
this.b=e},
bBh:function bBh(){},
bBi:function bBi(d,e){this.a=d
this.b=e},
bBe:function bBe(d){this.a=d},
bBf:function bBf(){},
bBg:function bBg(d,e){this.a=d
this.b=e},
bBk:function bBk(d){this.a=d},
ckU(d,e,f,g){return new C.xQ(e,f,g,d,null)},
Em:function Em(d,e,f){this.a=d
this.b=e
this.c=f},
xQ:function xQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ZF:function ZF(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=null
_.x=_.w=_.r=0
_.y=""
_.z=!1
_.Q=e
_.as=!0
_.at=!1
_.cM$=f
_.a9$=g
_.c=_.a=null},
bGX:function bGX(d){this.a=d},
bGV:function bGV(d){this.a=d},
bGU:function bGU(d){this.a=d},
bGW:function bGW(d){this.a=d},
bGT:function bGT(d){this.a=d},
bGm:function bGm(d){this.a=d},
bGl:function bGl(d){this.a=d},
bGA:function bGA(d){this.a=d},
bGo:function bGo(d,e,f){this.a=d
this.b=e
this.c=f},
bGn:function bGn(d,e){this.a=d
this.b=e},
bGz:function bGz(d){this.a=d},
bGx:function bGx(d){this.a=d},
bGy:function bGy(d){this.a=d},
bGp:function bGp(){},
bGq:function bGq(){},
bGr:function bGr(d,e,f){this.a=d
this.b=e
this.c=f},
bGD:function bGD(d,e,f){this.a=d
this.b=e
this.c=f},
bGC:function bGC(d){this.a=d},
bGE:function bGE(d){this.a=d},
bGv:function bGv(d){this.a=d},
bGt:function bGt(d){this.a=d},
bGu:function bGu(d){this.a=d},
bGB:function bGB(d,e){this.a=d
this.b=e},
bGs:function bGs(d){this.a=d},
bGG:function bGG(d){this.a=d},
bGH:function bGH(d,e){this.a=d
this.b=e},
bGI:function bGI(d,e){this.a=d
this.b=e},
bGJ:function bGJ(d,e){this.a=d
this.b=e},
bGK:function bGK(){},
bGL:function bGL(d,e,f){this.a=d
this.b=e
this.c=f},
bGM:function bGM(){},
bGN:function bGN(){},
bGO:function bGO(d){this.a=d},
bGF:function bGF(d){this.a=d},
bGP:function bGP(d){this.a=d},
bGQ:function bGQ(){},
bGS:function bGS(d){this.a=d},
bGR:function bGR(){},
bGw:function bGw(d,e){this.a=d
this.b=e},
avk:function avk(){},
abM:function abM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
ch3(d,e){var w=x.N,v=A.a([],x.e),u=$.bSF()
if(!u.b.test(d))A.aj(A.e2(d,"method","Not a valid method"))
return new C.aTb(A.D(w,w),v,d,e,A.Bc(new A.a2f(),new A.a2g(),w,w))},
aTb:function aTb(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.r=h
_.w=!1},
aTc:function aTc(d,e){this.a=d
this.b=e},
b_M:function b_M(d){this.a=d},
b_K:function b_K(d,e,f,g){var _=this
_.a=d
_.c=e
_.r=f
_.w=g}},D,N,O,P,Q,F,H,E,R,S,I,L,T,U,G,K,V,M,W,X,Y,Z,A_,A0,A1,A2,A3
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[144]
N=c[150]
O=c[151]
P=c[123]
Q=c[152]
F=c[145]
H=c[31]
E=c[133]
R=c[49]
S=c[147]
I=c[75]
L=c[56]
T=c[132]
U=c[36]
G=c[146]
K=c[77]
V=c[154]
M=c[135]
W=c[153]
X=c[76]
Y=c[95]
Z=c[115]
A_=c[148]
A0=c[149]
A1=c[88]
A2=c[86]
A3=c[85]
C.zd.prototype={
a1(){return new C.UC(new A.aU(null,x.w))}}
C.UC.prototype={
am(){var w,v,u=this
u.aH()
w=A.fo("dd/MM/yyyy",null).d_(new A.ai(Date.now(),0,!1))
v=$.ag()
u.e=new A.ab(new A.cl(w,B.cl,B.aQ),v)
u.f=new A.ab(B.p,v)
u.r=new A.ab(B.p,v)
u.w=new A.ab(B.p,v)
u.x=new A.ab(B.p,v)
u.y=new A.ab(B.p,v)
u.z=new A.ab(B.p,v)
u.as=new A.ab(new A.cl("0,00",B.cl,B.aQ),v)
u.at=new A.ab(new A.cl("0,00",B.cl,B.aQ),v)},
l(){var w,v=this,u=v.e
u===$&&A.b()
w=u.A$=$.ag()
u.E$=0
u=v.f
u===$&&A.b()
u.A$=w
u.E$=0
u=v.r
u===$&&A.b()
u.A$=w
u.E$=0
u=v.w
u===$&&A.b()
u.A$=w
u.E$=0
u=v.x
u===$&&A.b()
u.A$=w
u.E$=0
u=v.y
u===$&&A.b()
u.A$=w
u.E$=0
u=v.z
u===$&&A.b()
u.A$=w
u.E$=0
u=v.as
u===$&&A.b()
u.A$=w
u.E$=0
u=v.at
u===$&&A.b()
u.A$=w
u.E$=0
v.ao()},
abA(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.X(x.q).f
w=A.M(A.a([A.B(e?B.aw:B.b2,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.x,u,w,u,B.aP,u,u,u,u,u,u,u,new A.am(A.t(8),B.o),u,u))},
aHZ(d){return this.abA(d,!1)},
Fk(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$Fk=A.j(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:if(!q.d.gY().es()){w=1
break}q.t(new C.bao(q))
t=4
p=A.aK("https://api-omnilog.omnyatech.com.br/api/contratos",0,null)
e=q.e
e===$&&A.b()
o=e.a.a
try{if(J.d_(o,"/")){n=J.Lb(o,"/")
if(J.aS(n)===3)o=J.e(n,2)+"-"+J.e(n,1)+"-"+J.e(n,0)}}catch(a7){o=A.fo("yyyy-MM-dd",null).d_(new A.ai(Date.now(),0,!1))}e=q.as
e===$&&A.b()
m=q.MH(e.a.a)
e=q.at
e===$&&A.b()
l=q.MH(e.a.a)
if(m<=0){k=A.at("Frete Motorista deve ser maior que zero")
throw A.i(k)}if(l<=0){k=A.at("Frete Empresa deve ser maior que zero")
throw A.i(k)}e=x.N
k=A.D(e,x.Q)
J.b_(k,"data_emissao",o)
a0=q.f
a0===$&&A.b()
J.b_(k,"cte",a0.a.a)
a0=q.r
a0===$&&A.b()
J.b_(k,"motorista_nome",a0.a.a.toUpperCase())
a0=q.w
a0===$&&A.b()
J.b_(k,"placa_veiculo",a0.a.a.toUpperCase())
a0=q.x
a0===$&&A.b()
J.b_(k,"cidade_origem",a0.a.a)
a0=q.y
a0===$&&A.b()
J.b_(k,"cidade_destino",a0.a.a)
a0=q.z
a0===$&&A.b()
J.b_(k,"empresa",a0.a.a.toUpperCase())
a0=q.Q
if(a0!=null)J.b_(k,"contratante",a0)
J.b_(k,"frete_motorista",m)
J.b_(k,"frete_empresa",l)
J.b_(k,"quantidade_ctes",1)
J.b_(k,"status","ativo")
J.b_(k,"valores_detalhados",B.O.hq(A.C(["pedagio",0,"desconto",0,"adiantamento",0,"saldo",0,"recibo",m],e,x.n)))
a0=x.s
J.b_(k,"conhecimentos",B.O.hq(A.a([q.f.a.a],a0)))
j=k
e=A.C(["Authorization","Bearer "+q.a.c,"Content-Type","application/json"],e,e)
w=7
return A.c(A.f3(p,B.O.hq(j),e),$async$Fk)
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
a2=A.bl(a2.d,null)
if(a2==null)a2=0
a0=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],a0)
w=11
return A.c(A.dy(q.a.c,"contratos","Contrato cadastrado manualmente: CTE "+k+", Motorista "+e+", Empresa "+a1+" por "+a3,"contrato_cadastro",a2,a3,a4,null,a0,null),$async$Fk)
case 11:q.aHZ("Contrato cadastrado com sucesso!")
k=q.c
if(k==null){r=[1]
w=5
break}A.an(k,!1).aB(!0)
w=9
break
case 10:h="Erro ao cadastrar"
try{k=i
g=B.O.ak(0,A.b4(A.b3(k.e)).ak(0,k.w))
a5=J.e(g,"message")
h=a5==null?h:a5}catch(a7){}k=A.at(h)
throw A.i(k)
case 9:r.push(6)
w=5
break
case 4:t=3
a6=s.pop()
f=A.J(a6)
q.t(new C.bap(q,f))
k=q.ay
k.toString
q.abA(k,!0)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.t(new C.baq(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Fk,v)},
MH(d){var w,v,u,t,s
if(d.length===0)return 0
w=A.aY(d,"R$","")
v=A.aY(w," ","")
if(B.c.p(v,",")){u=v.split(",")
t=u[0]
s=u[1]
w=A.kv(A.aY(t,".","")+"."+s)
return w==null?0:w}else if(B.c.p(v,".")){w=A.kv(A.aY(v,",",""))
return w==null?0:w}else{w=A.kv(v)
return w==null?0:w}},
MG(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
w=A.w(k).ax.a===B.u
k=w?B.h:l
k=A.S(l,l,k,l,l,l,l,l,l,l,l,l,l,l,B.aa,l,l,!0,l,l,l,l,l,l,l,l)
v=A.S(l,l,w?B.aM:B.aF,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l)
u=A.B(f,w?B.by:B.l,l,l)
t=A.p("*",l,l,l,l,l,A.S(l,l,B.t,l,l,l,l,l,l,l,l,16,l,l,B.S,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
s=A.t(12)
r=w?B.I:B.P
q=A.t(12)
p=w?B.I:B.P
o=A.t(12)
n=w?B.by:B.l
m=w?B.A:B.X
return A.A(l,A.cx(!0,!1,d,A.bs(l,new A.ee(4,s,new A.aT(r,1,B.q,-1)),l,l,l,l,l,l,!0,new A.ee(4,q,new A.aT(p,1,B.q,-1)),l,l,l,l,l,m,!0,l,l,l,l,new A.ee(4,o,new A.aT(n,2,B.q,-1)),l,l,l,l,l,l,l,l,l,e,l,l,l,l,l,l,l,v,i,!0,!0,!1,l,u,l,l,l,l,l,l,new A.a0(B.V,t,l),l,l,l,l,l),!0,l,!1,l,l,g,l,h,l,1,l,!1,l,l,l,l,l,!1,l,k,B.N,B.a5,l,j),B.j,l,l,l,l,l,B.aI,l,l,l,l)},
aHY(d,e,f,g,h){return this.MG(d,e,f,null,null,g,h)},
Y4(d,e,f,g,h,i){return this.MG(d,null,e,f,g,h,i)},
abz(d,e,f,g,h){return this.MG(d,null,e,f,null,g,h)},
Y3(d,e,f,g,h,i){return this.MG(d,e,f,g,null,h,i)},
I(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.w(d).ax.a===B.u,l=m?B.aE:B.X,k=m?B.al:B.h,j=m?B.h:B.l,i=A.p("Novo Contrato",n,n,n,n,n,A.S(n,n,m?B.h:B.l,n,n,n,n,n,n,n,n,20,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.cC(A.a([A.bh(n,n,n,A.B(B.cw,m?B.aM:B.aF,n,n),n,n,new C.bat(d),n,n,n,n)],h),k,n,!1,0,j,n,n,i,n)
if(o.ax){k=m?B.by:B.l
k=A.aBs(n,n,n,new A.mm(k,x.K))
k=A.by(A.Y(A.a([k,B.R,A.p("Cadastrando contrato...",n,n,n,n,n,A.S(n,n,m?B.aM:B.aF,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.k,B.aB,B.i,0,B.n),n,n)}else{k=B.l.ac(0.1)
j=A.t(16)
w=A.aO(B.l.ac(0.3),B.q,1)
v=B.l.ac(0.2)
u=A.t(12)
u=A.A(n,A.B(D.ae5,B.l,n,24),B.j,n,n,new A.G(v,n,n,u,n,n,B.m),n,n,n,F.z0,n,n,n)
v=A.p("Cadastro Manual",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,16,n,n,B.S,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
k=A.A(n,A.M(A.a([u,B.bI,A.ae(A.Y(A.a([v,B.bv,A.p("Preencha os dados do contrato manualmente",n,n,n,n,n,A.S(n,n,m?B.aM:B.aF,n,n,n,n,n,n,n,n,13,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.z,B.f,B.i,0,B.n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,w,j,n,n,B.m),n,n,F.Gm,B.E,n,n,n)
j=o.e
j===$&&A.b()
j=A.ae(o.aHY(j,"dd/mm/aaaa",T.iq,"Data Emiss\xe3o *",new C.bau()),1)
w=o.f
w===$&&A.b()
v=x.E
w=A.M(A.a([j,B.bI,A.ae(o.Y4(w,E.Hv,A.a([$.iN()],v),B.bm,"CTE *",new C.bav()),1)],h),B.k,B.f,B.i,0,n)
j=o.r
j===$&&A.b()
j=o.abz(j,B.hG,A.a([new I.cj()],v),"Motorista *",new C.bax())
u=o.w
u===$&&A.b()
u=o.Y3(u,"ABC1D23 ou ABC1234",B.nj,A.a([new I.cj(),new A.jo(7,n)],v),"Placa",new C.bay())
t=o.x
t===$&&A.b()
t=A.ae(o.Y3(t,"ex: Uberaba/MG",E.q6,A.a([new H.zq()],v),"Origem *",new C.baz()),1)
s=o.y
s===$&&A.b()
s=A.M(A.a([t,B.bI,A.ae(o.Y3(s,"ex: S\xe3o Paulo/SP",E.q6,A.a([new H.zq()],v),"Destino *",new C.baA()),1)],h),B.k,B.f,B.i,0,n)
t=o.Q
r=o.z
r===$&&A.b()
r=o.abz(r,E.ni,A.a([new I.cj()],v),"Empresa *",new C.baB())
q=o.as
q===$&&A.b()
q=A.ae(o.Y4(q,E.A4,A.a([new L.kj()],v),B.bm,"Frete Motorista (R$) *",new C.baC(o)),1)
p=o.at
p===$&&A.b()
v=A.a([k,w,j,u,s,new R.vH(t,new C.baD(o),16,!0,n),r,A.M(A.a([q,B.bI,A.ae(o.Y4(p,E.zU,A.a([new L.kj()],v),B.bm,"Frete Empresa (R$) *",new C.baE(o)),1)],h),B.k,B.f,B.i,0,n)],h)
k=o.ay
if(k!=null){j=m?B.kX:B.kW
w=A.t(8)
u=A.aO(m?B.id:B.yl,B.q,1)
t=A.B(B.aw,m?B.dm:B.t,n,n)
B.d.U(v,A.a([B.ez,A.A(n,A.M(A.a([t,B.Z,A.ae(A.p(k,n,n,n,n,n,A.S(n,n,m?B.dm:B.t,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(j,n,u,w,n,n,B.m),n,n,n,B.V,n,n,n)],h))}v.push(B.ml)
k=m?B.aF:B.aM
k=A.qB(n,n,n,n,n,n,n,n,n,n,n,n,B.eZ,n,new A.am(A.t(12),B.o),new A.aT(k,1,B.q,-1),n,n,n,n)
v.push(A.M(A.a([A.ae(A.GY(A.p("Cancelar",n,n,n,n,n,A.S(n,n,m?B.aM:B.I,n,n,n,n,n,n,n,n,16,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),new C.baw(d),k),1),B.bI,A.ae(A.dQ(D.aP_,o.gaI_(),A.c4(n,n,B.F,n,n,n,n,n,n,B.h,n,n,B.eZ,n,new A.am(A.t(12),B.o),n,n,n,n,n)),1)],h),B.k,B.f,B.i,0,n))
v.push(B.ez)
k=m?B.al:B.bL
j=A.t(8)
w=A.B(B.cw,m?B.aM:B.aF,n,20)
v.push(A.A(n,A.M(A.a([w,B.Z,A.ae(A.p("Os valores devem ser informados em Reais (R$). Use v\xedrgula para os centavos (ex: 1.500,50).",n,n,n,n,n,A.S(n,n,m?B.aM:B.aF,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,n,j,n,n,B.m),n,n,n,B.V,n,n,n))
k=A.cS(A.ec(n,A.Y(v,B.bT,B.f,B.i,0,B.n),o.d),n,B.K,B.bs,n,n,B.ag)}return A.ck(i,l,k,n,n,n)}}
C.iz.prototype={
gao3(){var w=this.d
if(w==="pendente_ia")return"analise"
if(this.e==="ja_lancado")return"ja_lancado"
if(w==="atualizado")return"corrigido"
if(this.b)return"salvo"
return"erro"}}
C.Cd.prototype={
a1(){return new C.XO(new A.ai(Date.now(),0,!1))}}
C.XO.prototype={
td(d){var w=this.a.c,v=A.a8(w).i("au<1>")
w=A.H(new A.au(w,new C.bBd(d),v),v.i("u.E"))
return w},
ga1e(){var w=A.a([],x.s),v=new C.bBj(this,w)
v.$2("salvo","salvo(s)")
v.$2("corrigido","corrigido(s)")
v.$2("ja_lancado","j\xe1 lan\xe7ado(s)")
v.$2("analise","em an\xe1lise pela IA")
v.$2("erro","com erro")
return B.d.bc(w,", ")+" \u2014 total "+this.a.c.length},
a_4(){var w=this,v="RELAT\xd3RIO DE UPLOAD DE CONTRATOS \u2014 OmnyaLog\n",u=new A.dn(""),t=A.fo("dd/MM/yyyy HH:mm:ss",null),s=w.a.c,r=x.y,q=A.eX(new A.dZ(new A.a3(s,new C.bBh(),A.a8(s).i("a3<1,h?>")),r),r.i("u.E"))
u.a=v
r=v+("Gerado em: "+t.d_(w.d)+"\n")
u.a=r
s=w.a
s=u.a=r+("Usu\xe1rio: "+s.e+" (ID "+s.f+", perfil "+s.r+")\n")
if(q.a!==0){s+="Lote(s) no servidor: "+q.bc(0,", ")+"\n"
u.a=s}if(w.a.w)s=u.a=s+"ATEN\xc7\xc3O: upload cancelado pelo usu\xe1rio antes do fim.\n"
s+="Resumo: "+w.ga1e()+"\n"
u.a=s
r=window.navigator.userAgent
r.toString
u.a=s+("Navegador/plataforma: "+r+"\n")
r=new C.bBi(w,u)
r.$3("COM ERRO","erro","ERRO")
r.$3("EM AN\xc1LISE PELA IA","analise","IA")
r.$3("CORRIGIDOS (j\xe1 lan\xe7ados, dados atualizados pelo PDF)","corrigido","OK")
r.$3("J\xc1 LAN\xc7ADOS (sem altera\xe7\xe3o)","ja_lancado","OK")
r.$3("SALVOS","salvo","OK")
r=u.a
return r.charCodeAt(0)==0?r:r},
ahq(){var w,v,u,t,s,r,q=this,p=q.td("erro"),o=q.d,n="Ol\xe1! Segue o log do upload de contratos do OmnyaLog.\n"+("Usu\xe1rio: "+q.a.e+" \u2014 "+A.fo("dd/MM/yyyy HH:mm",null).d_(o)+"\n")+("Resumo: "+q.ga1e()+"\n")
if(p.length!==0){n+="\nArquivos com erro:\n"
for(w=A.fV(p,0,A.hX(12,"count",x.S),A.a8(p).c),v=w.$ti,w=new A.c5(w,w.gu(0),v.i("c5<ar.E>")),v=v.i("ar.E");w.v();n=u){u=w.d
if(u==null)u=v.a(u)
t=u.a
s=u.c
u=s==null?C.HN(u.e):s
u=n+("\u2022 "+t+": "+u+"\n")}w=p.length
if(w>12)n+="\u2022 ... e mais "+(w-12)+" (ver arquivo de log)\n"}o=n+"\n"+("Arquivo completo: "+("log-upload-contratos-"+A.fo("yyyyMMdd-HHmmss",null).d_(o)+".txt")+" (vou anexar aqui; uma c\xf3pia tamb\xe9m foi enviada ao seu e-mail).\n")
r=o.charCodeAt(0)==0?o:o
return r.length>3000?B.c.af(r,0,2990)+"\u2026":r},
XN(){var w,v,u,t=(self.URL||self.webkitURL).createObjectURL(H.bUk([new Uint8Array(A.bV(B.bE.cG(this.a_4())))],"text/plain;charset=utf-8"))
t.toString
w=document
v=w.createElement("a")
v.href=t
v.download="log-upload-contratos-"+A.fo("yyyyMMdd-HHmmss",null).d_(this.d)+".txt"
u=v.style
u.display="none"
w=w.body
if(w!=null){w.children.toString
w.appendChild(v).toString}v.click()
B.a3o.iz(v);(self.URL||self.webkitURL).revokeObjectURL(t)},
Nk(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Nk=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=$.c5z()
q=new Uint8Array(A.bV(B.bE.cG(s.a_4())))
p=s.d
o=A.fo("yyyyMMdd-HHmmss",null).d_(p)
A.zT(0,0,!1)
o=new A.iG("text/plain","log-upload-contratos-"+o+".txt",$,null)
q=o.aKH(q,"text/plain")
o.f=q
o.c=b.G.URL.createObjectURL(q)
o=A.a([o],x.r)
p=A.a(["log-upload-contratos-"+A.fo("yyyyMMdd-HHmmss",null).d_(p)+".txt"],x.s)
w=6
return A.c(r.ms(0,new C.b_K(s.ahq(),"Log de upload de contratos \u2014 OmnyaLog",o,p)),$async$Nk)
case 6:u=1
w=5
break
case 3:u=2
m=t.pop()
s.XN()
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Nk,v)},
G6(){return this.aOd()},
aOd(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$G6=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i={}
if(r.e){w=1
break}r.XN()
q=X.jB(A.aK("https://wa.me/5564992927107?text="+A.iJ(2,r.ahq(),B.aZ,!1),0,null),Y.e8)
r.t(new C.bBe(r))
i.a=null
i.b=!1
t=4
o=A.aK("https://api-omnilog.omnyatech.com.br/api/contratos/processar/log-suporte",0,null)
n=x.N
m=A.C(["Authorization","Bearer "+r.a.d,"Content-Type","application/json","Accept","application/json"],n,n)
l=r.a.c
k=x.y
w=7
return A.c(A.f3(o,B.O.hq(A.C(["lote_id",A.eX(new A.dZ(new A.a3(l,new C.bBf(),A.a8(l).i("a3<1,h?>")),k),k.i("u.E")).bc(0,","),"resumo",r.ga1e(),"conteudo",r.a_4()],n,n)),m).me(0,G.jH),$async$G6)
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
return A.c(q,$async$G6)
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
break}r.t(new C.bBg(i,r))
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$G6,v)},
I(d){var w,v,u,t=this,s=null,r="Corrigidos",q="corrigido",p="ja_lancado",o="Com erro",n=A.b1(d,s,x.l).w.a.a<600,m=t.td("erro"),l=n?12:40,k=A.t(16),j=m.length===0,i=j?G.Aa:D.ael
i=A.B(i,j?B.F:B.t,s,28)
j=x.p
i=A.a([A.M(A.a([i,A2.x1,A.ae(A.p(t.a.w?"Upload cancelado \u2014 relat\xf3rio parcial":"Relat\xf3rio do upload",s,s,s,s,s,D.aKi,s,s,s),1)],j),B.k,B.f,B.i,0,s),B.ba,A.ja(B.cC,A.a([t.FD("Salvos",t.td("salvo").length,B.F),t.FD(r,t.td(q).length,B.l),t.FD("J\xe1 lan\xe7ados",t.td(p).length,D.FN),t.FD("Em an\xe1lise (IA)",t.td("analise").length,B.a7),t.FD(o,m.length,B.t)],j),8,8),B.ba,new A.fR(1,B.cF,A.nB(A.a([t.a1n(o,"erro",B.t,B.aw,!0),t.a1m("Em an\xe1lise pela IA","analise",B.a7,G.Ho),t.a1m(r,q,B.l,D.adD),t.a1n("Salvos","salvo",B.F,B.b2,m.length===0),t.a1m("J\xe1 lan\xe7ados (sem altera\xe7\xe3o)",p,D.FN,S.Ai)],j),s,s,!0),s)],j)
if(t.f!=null){w=(t.r?B.a7:B.F).ac(0.1)
v=A.t(8)
u=t.f
u.toString
B.d.U(i,A.a([B.x2,A.A(s,A.p(u,s,s,s,s,s,Z.os,s,s,s),B.j,s,s,new A.G(w,s,s,v,s,s,B.m),s,s,s,F.z0,s,s,s)],j))}i.push(G.a19)
j=A.a([A.fF(D.afM,D.aLA,t.gaFQ(),s)],j)
if(n)j.push(A.fF(D.afx,D.aOU,t.gaJY(),s))
w=t.e?s:t.gaOc()
v=A.c4(s,s,A_.hx,s,s,s,s,s,s,B.h,s,s,s,s,s,s,s,s,s,s)
j.push(A.dV(t.e?G.a17:D.afc,D.aMh,w,v))
j.push(A.qc(B.Dk,new C.bBk(d)))
i.push(A.ja(B.a2H,j,8,8))
return A.aFY(s,s,new A.dv(D.a4u,new A.a0(B.bs,A.Y(i,B.bT,B.f,B.T,0,B.n),s),s),s,s,s,new A.aD(l,24,l,24),B.CB,s,new A.am(k,B.o),s)},
FD(d,e,f){var w=null,v=e>0,u=f.ac(v?0.12:0.04),t=A.t(20),s=A.aO(f.ac(v?0.4:0.15),B.q,1)
return A.A(w,A.p(d+": "+e,w,w,w,w,w,A.S(w,w,v?f:f.ac(0.6),w,w,w,w,w,w,w,w,13,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(u,w,s,t,w,w,B.m),w,w,w,D.abh,w,w,w)},
a1n(d,e,f,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.td(e)
if(g.length===0)return B.b9
w=A.t(10)
v=f.ac(0.3)
u=A.B(a0,f,h,h)
t=A.p(d+" ("+g.length+")",h,h,h,h,h,A.S(h,h,f,h,h,h,h,h,h,h,h,h,h,h,B.am,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
s=x.p
r=A.a([],s)
for(q=g.length,p=e==="erro",o=0;o<g.length;g.length===q||(0,A.P)(g),++o){n=g[o]
m=A.B(p?B.cG:B.ir,f,h,16)
l=A.p(n.a,h,h,h,h,h,B.ot,h,h,h)
k=n.c
if(k==null)k=C.HN(n.e)
j=this.c
j.toString
j=A.w(j)
l=A.a([l,A.p(k,h,h,h,h,h,new A.W(!0,j.cy,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],s)
for(k=n.r,j=k.length,i=0;i<k.length;k.length===j||(0,A.P)(k),++i)l.push(A.p("\u2022 "+k[i],h,h,h,h,h,A0.je,h,h,h))
r.push(new A.a0(F.Gp,A.M(A.a([m,B.Z,new A.eE(1,B.bX,A.Y(l,B.z,B.f,B.i,0,B.n),h)],s),B.z,B.f,B.i,0,h),h))}return A.iS(A.t8(r,D.abi,h,a1,h,u,h,h,t),h,h,0,B.d6,new A.am(w,new A.aT(v,1,B.q,-1)))},
a1m(d,e,f,g){return this.a1n(d,e,f,g,!1)}}
C.Em.prototype={}
C.xQ.prototype={
a1(){return new C.ZF(A.a([],x.C),A.a([],x.U),null,null)}}
C.ZF.prototype={
I(d){var w=null,v=A.w(d)
return A.ck(A.cC(w,v.ax.a===B.u?B.aE:B.h,w,w,0,w,w,w,D.aP4,w),v.fx,A.lO(new C.bGX(this)),w,w,w)},
aGc(d){var w=null
return A.d6(A.tL(N.Am,D.aOK,new C.bGm(this),A.qB(w,w,w,w,w,w,w,w,w,B.t,w,w,w,w,new A.am(A.t(12),B.o),new A.aT(B.t,1,B.q,-1),w,w,w,w)),48,1/0)},
Pi(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Pi=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=A.dr(new C.bGA(u),null,x.z)
r=J
w=2
return A.c(A.an(s,!1).eh(t),$async$Pi)
case 2:if(r.f(e,!0)&&u.c!=null)u.c.X(x.q).f.bH(D.aFM)
return A.l(null,v)}})
return A.m($async$Pi,v)},
ams(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=this.c
m.toString
w=A.w(m)
m=w.ax.a===B.u?B.al:B.h
v=A.t(16)
u=A.a([new A.aQ(0,B.Y,w.go.ac(0.05),B.aK,10)],x.V)
t=B.l.ac(0.05)
s=A.t(16)
r=B.l.ac(0.1)
q=A.t(10)
q=A.A(n,A.B(e,B.l,n,20),B.j,n,n,new A.G(r,n,n,q,n,n,B.m),n,n,n,B.aJ,n,n,n)
r=A.ae(A.p(h,n,n,n,n,n,B.ax,n,n,n),1)
p=f?B.dq:B.dp
o=x.p
o=A.a([A.cO(!1,B.e3,!0,A.A(n,A.M(A.a([q,B.M,r,A.B(p,w.cy,n,n)],o),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(t,n,n,s,n,n,B.m),n,n,n,B.E,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,g,n,n,n,n,n,n,n)],o)
if(f)o.push(new A.a0(B.E,A.Y(d,B.z,B.f,B.i,0,B.n),n))
return A.A(n,A.Y(o,B.k,B.f,B.i,0,B.n),B.j,n,n,new A.G(m,n,n,v,u,n,B.m),n,n,B.aI,n,n,n,n)},
aGZ(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.w(m)
v=d.b<600
u=w.ax.a===B.u
m=o.d
t=m.length
s=v?16:18
t=A.p("Arquivos Selecionados ("+t+"/200)",n,n,n,n,n,A.S(n,n,u?B.h:n,n,n,n,n,n,n,n,n,s,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
s=x.p
r=A.a([],s)
q=m.length
if(q>10){p=o.e?n:o.gaXO()
r.push(A.fF(A.B(B.Ac,n,n,18),A.p("Ver todos ("+q+")",n,n,n,n,n,n,n,n,n),p,A.dJ(n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n)))}r.push(B.Z)
if(!o.e)r.push(A.fF(D.afh,D.aMS,o.gaWT(),A.dJ(n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n)))
t=A.M(A.a([t,A.M(r,B.k,B.f,B.i,0,n)],s),B.k,B.ex,B.i,0,n)
r=v?300:400
m=m.length
if(m>10)m=11
return A.Y(A.a([t,B.ba,A.A(n,K.jW(new C.bGo(o,u,w),m,n,!0),B.j,n,new A.aE(0,1/0,0,r),n,n,n,n,n,n,n,n)],s),B.z,B.f,B.i,0,B.n)},
aXP(){var w=null,v=this.c
v.toString
A.du(w,w,!0,w,new C.bGz(this),v,w,!0,x.z)},
aHj(d){var w,v,u,t=this,s=null,r=t.c
r.toString
w=A.w(r)
r=t.Q
v=new A.au(r,new C.bGp(),A.a8(r).i("au<1>")).gu(0)
r=t.Q
u=new A.au(r,new C.bGq(),A.a8(r).i("au<1>")).gu(0)
r=x.p
return A.Y(A.a([A.M(A.a([t.abm("Sucesso",B.b.j(v),B.F),B.M,t.abm("Falha",B.b.j(u),B.t)],r),B.k,B.f,B.i,0,s),B.R,A.A(s,K.jW(new C.bGr(t,w.ax.a===B.u,w),t.Q.length,s,!0),B.j,s,new A.aE(0,1/0,0,400),s,s,s,s,s,s,s,s)],r),B.k,B.f,B.i,0,B.n)},
abm(d,e,f){var w=null,v=f.ac(0.1),u=A.t(20),t=A.aO(f.ac(0.3),B.q,1)
return A.A(w,A.M(A.a([A.p(d+": ",w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,13,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.p(e,w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.S,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.T,0,w),B.j,w,w,new A.G(v,w,t,u,w,w,B.m),w,w,w,B.l7,w,w,w)},
BC(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$BC=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
j=r.d.length
if(j>=200){r.a0o("Limite m\xe1ximo de 200 arquivos atingido")
w=1
break}w=j>20?7:8
break
case 7:w=9
return A.c(r.Pd(),$async$BC)
case 9:q=e
if(!q){w=1
break}case 8:w=10
return A.c($.a6X.cI().DD(!0,A.a(["pdf"],x.s),B.f_,!0),$async$BC)
case 10:p=e
w=p!=null?11:12
break
case 11:i={}
for(o=0;o<J.aS(p.a);++o);i.a=i.b=0
n=r.aMw(p.a,5,x.d)
r.ahv("Processando "+J.aS(p.a)+" arquivos...")
m=0,j=x.z
case 13:if(!(m<J.aS(n))){w=15
break}l=J.e(n,m)
w=16
return A.c(A.ex(D.aar,null,j),$async$BC)
case 16:new C.bGD(i,r,l).$0()
r.c.ew()
case 14:++m
w=13
break
case 15:r.t(new C.bGE(r))
j=i.a
if(j>0&&r.c!=null)r.ahv(""+i.b+" arquivo(s) adicionado(s). "+j+" ignorado(s) (limite/tamanho/duplicado).")
else{j=i.b
if(j>0&&r.c!=null)r.aXT(""+j+" arquivos carregados com sucesso!")}case 12:t=2
w=6
break
case 4:t=3
g=s.pop()
k=A.J(g)
r.a0o("Erro ao selecionar arquivos: "+A.d(k))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$BC,v)},
aMw(d,e,f){var w,v,u,t=A.a([],f.i("v<K<0>>"))
for(w=J.R(d),v=0;v<w.gu(d);v=u){u=v+e
t.push(w.e7(d,v,u<w.gu(d)?u:w.gu(d)))}return t},
Pd(){var w=0,v=A.n(x.v),u,t=this,s
var $async$Pd=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.c(A.du(null,null,!0,null,new C.bGv(t),s,null,!0,x.v),$async$Pd)
case 3:s=e
u=s==null?!1:s
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$Pd,v)},
b13(d){this.t(new C.bGB(this,d))},
ah3(){this.t(new C.bGs(this))},
xX(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$xX=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=q.d
if(a8.length===0){w=1
break}q.t(new C.bGG(q))
p=A.a([],x.U)
t=4
o=0,a0=x.z
case 7:if(!(a1=o,a2=a8.length,a1<a2)){w=9
break}if(q.z){q.y="Upload cancelado pelo usu\xe1rio"
w=9
break}n=o+10<a2?o+10:a2
m=B.d.e7(a8,o,n)
new C.bGH(q,o).$0()
q.c.ew()
t=11
w=14
return A.c(q.HJ(m,o),$async$xX)
case 14:l=b2
J.bNl(p,l)
new C.bGI(q,m).$0()
q.c.ew()
w=n<a8.length&&!q.z?15:16
break
case 15:w=17
return A.c(A.ex(B.dF,null,a0),$async$xX)
case 17:case 16:t=4
w=13
break
case 11:t=10
a9=s.pop()
k=A.J(a9)
for(a1=m,a4=a1.length,a5=0;a5<a1.length;a1.length===a4||(0,A.P)(a1),++a5){j=a1[a5]
a6=j.a
a7=A.d(k)
J.dk(p,new C.iz(a6,!1,"Falha inesperada no envio do lote: "+a7,"erro","erro_desconhecido",null,B.aX,null))}new C.bGJ(q,m).$0()
q.c.ew()
w=13
break
case 10:w=4
break
case 13:case 8:o+=10
w=7
break
case 9:i=q.z
if(i){a0=p
h=new A.a3(a0,new C.bGK(),A.a8(a0).i("a3<1,h>")).de(0)
for(a0=a8.length,a5=0;a5<a8.length;a8.length===a0||(0,A.P)(a8),++a5){g=a8[a5]
if(!J.d_(h,g.a)){a1=g.a
a4=C.HN("cancelado")
J.dk(p,new C.iz(a1,!1,a4,"erro","cancelado",null,B.aX,null))}}}q.t(new C.bGL(q,p,i))
a8=p
f=new A.au(a8,new C.bGM(),A.a8(a8).i("au<1>")).gu(0)
a8=p
e=new A.au(a8,new C.bGN(),A.a8(a8).i("au<1>")).gu(0)
w=f>0?18:19
break
case 18:a8=A.d(f)
a0=q.a
a1=a0.e
a4=a0.f
a0=A.bl(a0.d,null)
if(a0==null)a0=0
a6=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],x.s)
w=20
return A.c(A.dy(q.a.c,"contratos","Foram inseridos "+a8+" novos contratos pelo usu\xe1rio "+a1,"contratos_upload",a0,a1,a4,null,a6,null),$async$xX)
case 20:case 19:a8=q.c
w=a8!=null?21:22
break
case 21:a0=q.a
a1=a0.c
a4=a0.e
a6=a0.d
w=23
return A.c(C.cio(a8,i,p,a0.f,a1,a6,a4),$async$xX)
case 23:case 22:if(J.f(e,0)&&!i)A.ex(B.aP,new C.bGO(q),x.a)
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
d=A.J(b0)
q.a0o("Erro geral no upload: "+A.d(d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.t(new C.bGP(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$xX,v)},
HJ(d,e){return this.b5R(d,e)},
b5R(c1,c2){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$HJ=A.j(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)A:switch(w){case 0:b8=x.U
b9=A.a([],b8)
for(a3=c1.length,a4=0;a4<a3;++a4);q=C.ch3("POST",A.aK("https://api-omnilog.omnyatech.com.br/api/contratos/processar",0,null))
q.r.m(0,"Authorization","Bearer "+r.a.c)
if(r.a.c.length===0){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.P)(c1),++a5){h=c1[a5]
b8=C.HN("sessao_expirada")
e.push(new C.iz(h.a,!1,b8,"erro","sessao_expirada",null,B.aX,null))}u=e
w=1
break}for(a3=c1.length,a6=x.X,a7=x.h,a8=x.N,a9=a6.i("hV<1>"),a5=0;a5<c1.length;c1.length===a3||(0,A.P)(c1),++a5){b0=c1[a5]
b1=b0.b
b2=new A.o3(null,null,null,null,a6)
b3=b2.G4()
b4=new A.uJ(b1)
b5=b3.c
if(b5==null)b3.b=b3.c=b4
else{b5.su7(0,b4)
b3.c=b4}b2.Yu()
b2=A.bSw(new A.oq(new A.hV(b2,a9)))
b3=new A.GL("application".toLowerCase(),"octet-stream".toLowerCase(),new A.pq(A.D(a8,a8),a7))
q.y.push(new C.abM("arquivos[]",b1.length,b0.a,b3,b2))}t=4
w=7
return A.c(J.c8G(q).wE(0,B.Gh,new C.bGQ()),$async$HJ)
case 7:p=c5
w=8
return A.c(A.ae5(p),$async$HJ)
case 8:o=c5
n=new C.bGS(c1)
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
l=B.O.ak(0,A.b4(A.b3(a3.e)).ak(0,a3.w))
if(x.P.b(l))m=l}catch(c3){}if(m==null){a3=n.$2$detalhe("resposta_invalida","O servidor respondeu de forma inesperada (HTTP "+o.b+"). Envie o log ao suporte.")
u=a3
w=1
break}if(o.b===200&&x.j.b(J.e(m,"detalhes"))){a3=J.e(m,"lote_id")
k=a3==null?null:J.L(a3)
for(a3=J.bb(J.e(m,"detalhes")),a6=x.P;a3.v();){j=a3.gN(a3)
if(a6.b(j))J.dk(b9,C.ciD(j,k))}a3=b9
i=new A.a3(a3,new C.bGR(),A.a8(a3).i("a3<1,h>")).de(0)
for(a3=c1.length,a5=0;a5<c1.length;c1.length===a3||(0,A.P)(c1),++a5){h=c1[a5]
if(!J.d_(i,h.a)){a6=h.a
J.dk(b9,new C.iz(a6,!1,"O servidor n\xe3o retornou o resultado deste arquivo. Reenvie-o.","erro","resposta_invalida",null,B.aX,null))}}u=b9
w=1
break}a3=J.e(m,"codigo")
b7=a3==null?null:J.L(a3)
g=b7==null?"erro_desconhecido":b7
a3=J.e(m,"message")
f=a3==null?null:J.L(a3)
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
a3=A.J(c0)
if(a3 instanceof A.xK){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.P)(c1),++a5){d=c1[a5]
b8=d.a
a3=C.HN("timeout")
J.dk(e,new C.iz(b8,!1,a3,"erro","timeout",null,B.aX,null))}u=e
w=1
break}else{a0=a3
a1=A.a([],b8)
for(e=c1.length,a5=0;a5<c1.length;c1.length===e||(0,A.P)(c1),++a5){a2=c1[a5]
b8=a2.a
a3=A.d(a0)
J.dk(a1,new C.iz(b8,!1,"Sem conex\xe3o com o servidor. Verifique a internet e reenvie. ("+a3+")","erro","sem_conexao",null,B.aX,null))}u=a1
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$HJ,v)},
aXT(d){var w=null,v=this.c
if(v==null)return
v.X(x.q).f.bH(A.c2(w,w,w,B.F,B.an,B.x,w,A.M(A.a([B.iu,B.M,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ap,w,w,w,w,w,w,w,new A.am(A.t(8),B.o),w,w))},
a0o(d){var w=this,v=null
if(w.c==null)return
w.t(new C.bGw(w,d))
w.c.X(x.q).f.bH(A.c2(v,v,v,B.t,B.an,B.x,v,A.M(A.a([B.en,B.M,A.ae(A.p(d,v,v,v,v,v,v,v,v,v),1)],x.p),B.k,B.f,B.i,0,v),v,B.ap,v,v,v,v,v,v,v,new A.am(A.t(8),B.o),v,v))},
ahv(d){var w=null,v=this.c
if(v==null)return
v.X(x.q).f.bH(A.c2(w,w,w,B.a7,B.an,B.x,w,A.M(A.a([D.afY,B.M,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ap,w,w,w,w,w,w,w,new A.am(A.t(8),B.o),w,w))}}
C.avk.prototype={
bI(){this.cc()
this.bZ()
this.d0()},
l(){var w=this,v=w.a9$
if(v!=null)v.O(0,w.gcX())
w.a9$=null
w.ao()}}
C.abM.prototype={
gu(d){return this.b}}
C.aTb.prototype={
ga3k(){var w,v,u,t=this,s={},r=s.a=0
t.x.aO(0,new C.aTc(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.P)(w),++r){u=w[r]
s.a=s.a+(74+B.bE.cG(t.ahz(u)).length+u.b+2)}return s.a+2+70+4},
w5(){var w=this,v=w.aFZ()
w.r.m(0,"content-type","multipart/form-data; boundary="+v)
w.a93()
return new A.oq(w.or(v))},
or(d){return this.aOY(d)},
aOY(d){var $async$or=A.j(function(e,f){switch(e){case 2:r=u
w=r.pop()
break
case 1:s.push(f)
w=t}for(;;)switch(w){case 0:j="--"+d
i=B.bE.cG(j+"\r\n")
h=B.bE.cG(j+"--\r\n")
j=q.x,j=new A.cE(j,A.x(j).i("cE<1,2>")).ga5(0)
case 3:if(!j.v()){w=4
break}p=j.d
p.toString
w=5
u=[1]
return A.rm(A.Dy(i),$async$or,v)
case 5:o=p.b
n=$.bNa()
p=A.aY(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.aY(p,'"',"%22")+'"'
p=$.bTj()
w=6
u=[1]
return A.rm(A.Dy(B.bE.cG((!p.b.test(o)?m+y.g:m)+"\r\n\r\n")),$async$or,v)
case 6:w=7
u=[1]
return A.rm(A.Dy(B.bE.cG(o)),$async$or,v)
case 7:w=8
u=[1]
return A.rm(A.Dy(D.IW),$async$or,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.rm(A.Dy(i),$async$or,v)
case 12:w=13
u=[1]
return A.rm(A.Dy(B.bE.cG(q.ahz(k))),$async$or,v)
case 13:if(k.f)A.aj(A.av("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.rm(A.cmY(k.e),$async$or,v)
case 14:w=15
u=[1]
return A.rm(A.Dy(D.IW),$async$or,v)
case 15:case 10:j.length===p||(0,A.P)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.rm(A.Dy(h),$async$or,v)
case 16:case 1:return A.rm(null,0,v)
case 2:return A.rm(s.at(-1),1,v)}})
var w=0,v=A.cqB($async$or,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.crd(v)},
aVE(d,e){var w,v=$.bNa()
v=A.aY(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.aY(v,'"',"%22")+'"'
v=$.bTj()
return(!v.b.test(e)?w+y.g:w)+"\r\n\r\n"},
ahz(d){var w=d.d.j(0),v=$.bNa(),u=A.aY(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.aY(u,'"',"%22")+'"'
w=A.aY(d.c,v,"%0D%0A")
t=t+'; filename="'+A.aY(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
aFZ(){var w,v=J.iu(51,x.S)
for(w=0;w<51;++w)v[w]=D.aro[$.c4V().u8(66)]
return"dart-http-boundary-"+A.fU(v,0,null)}}
C.b_M.prototype={
ms(d,e){return this.ax9(0,e)},
ax9(d,e){var w=0,v=A.n(x._),u,t=this
var $async$ms=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(e.a.length===0)throw A.i(A.cA("text provided, but cannot be empty",null))
u=t.a.ms(0,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$ms,v)}}
C.b_K.prototype={}
var z=a.updateTypes(["ah<~>()","N(iz)","~()","h?(iz)","h(iz)","Cd(Q)","zd(Q)","N(Em)","K<iz>(h{detalhe:h?})"])
C.bao.prototype={
$0(){var w=this.a
w.ax=!0
w.ay=null},
$S:0}
C.bap.prototype={
$0(){var w=J.L(this.b)
this.a.ay=A.aY(w,"Exception: ","")},
$S:0}
C.baq.prototype={
$0(){this.a.ax=!1},
$S:0}
C.bat.prototype={
$0(){var w=null
A.du(w,w,!0,w,new C.bas(),this.a,w,!0,x.z)},
$S:0}
C.bas.prototype={
$1(d){var w=A.t(20)
return A.dE(A.a([A.cF(B.Dk,new C.bar(d),null)],x.p),null,D.aOr,new A.am(w,B.o),D.aCs)},
$S:13}
C.bar.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bau.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aB("^\\d{2}/\\d{2}/\\d{4}$",!0,!1)
if(!w.b.test(d))return"Formato inv\xe1lido"
return null},
$S:3}
C.bav.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<3)return"CTE muito curto"
return null},
$S:3}
C.bax.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<5)return"Nome muito curto"
return null},
$S:3}
C.bay.prototype={
$1(d){var w,v,u,t
if(d==null||d.length===0)return null
w=A.aB("[^A-Z0-9]",!0,!1)
v=A.aY(d,w,"")
if(v.length!==7)return"Placa deve ter 7 caracteres"
u=A.aB("^[A-Z]{3}[0-9]{4}$",!0,!1)
t=A.aB("^[A-Z]{3}[0-9][A-Z][0-9]{2}$",!0,!1)
if(!u.b.test(v))w=!t.b.test(v)
else w=!1
if(w)return"Formato inv\xe1lido. Use ABC1234 ou ABC1D23"
return null},
$S:3}
C.baz.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aB("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.baA.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aB("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.baD.prototype={
$1(d){return this.a.Q=d},
$S:9}
C.baB.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.baC.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.MH(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.baE.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.MH(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.baw.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.aW1.prototype={
$1(d){var w=this
return new C.Cd(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+5}
C.bBd.prototype={
$1(d){return d.gao3()===this.a},
$S:z+1}
C.bBj.prototype={
$2(d,e){var w=this.a.td(d).length
if(w>0)this.b.push(""+w+" "+e)},
$S:78}
C.bBh.prototype={
$1(d){return d.w},
$S:z+3}
C.bBi.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o=this.a.td(e),n=o.length
if(n===0)return
w=this.b
v=w.a=(w.a+="\n")+("=== "+d+" ("+n+") ===\n")
for(u="["+f+"] ",t=0;t<o.length;o.length===n||(0,A.P)(o),++t,v=q){s=o[t]
r=s.f
r=r!=null?"  (contratante: "+r+")":""
r=v+(u+s.a+r+"\n")
w.a=r
v=s.e
q=s.c
if(q==null)q=C.HN(v)
q=r+("    "+v+": "+q+"\n")
w.a=q
for(v=s.r,r=v.length,p=0;p<r;++p){q+="    - "+v[p]+"\n"
w.a=q}}},
$S:889}
C.bBe.prototype={
$0(){var w=this.a
w.e=!0
w.f="Enviando c\xf3pia por e-mail\u2026"
w.r=!1},
$S:0}
C.bBf.prototype={
$1(d){return d.w},
$S:z+3}
C.bBg.prototype={
$0(){var w,v,u,t="log-upload-contratos-",s="yyyyMMdd-HHmmss",r=this.b
r.e=!1
w=this.a
r.r=w.b||!w.c
v=w.a
u=r.d
r.f=B.d.bc(A.a([v,w.c?'WhatsApp aberto na conversa com o suporte (64) 99292-7107: anexe o arquivo "'+(t+A.fo(s,null).d_(u)+".txt")+'" (baixado agora) e envie.':'N\xe3o foi poss\xedvel abrir o WhatsApp. Envie o arquivo "'+(t+A.fo(s,null).d_(u)+".txt")+'" para (64) 99292-7107.'],x.s),"\n")},
$S:0}
C.bBk.prototype={
$0(){return A.an(this.a,!1).jc()},
$S:0}
C.bGX.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a2.b<600,e=f?16:24,d=this.a,a0=d.c
a0.toString
w=A.w(a0).ax.a===B.u
a0=w?B.al:B.h
v=A.t(16)
u=A.aO(B.a7.ac(0.3),B.q,2)
t=A.a([new A.aQ(0,B.Y,B.a7.ac(0.1),B.aK,8)],x.V)
s=A.t(16)
r=B.a7.ac(0.1)
q=A.t(12)
r=A.A(g,A.B(O.q2,B.a7,g,f?32:40),B.j,g,g,new A.G(r,g,g,q,g,g,B.m),g,g,g,B.V,g,g,g)
q=x.p
p=A.M(A.a([A.p("Contratos sem PDF",g,g,g,g,g,A.S(g,g,B.a7,g,g,g,g,g,g,g,g,f?16:18,g,g,B.S,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.Z,A.A(g,D.aO2,B.j,g,g,new A.G(B.a7,g,g,A.t(12),g,g,B.m),g,g,g,B.cb,g,g,g)],q),B.k,B.f,B.i,0,g)
o=f?12:14
o=A.p("Para cargas que n\xe3o possuem contrato de frete em PDF",g,g,g,g,g,A.S(g,g,w?B.aM:B.aF,g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
n=B.a7.ac(0.1)
m=A.t(20)
l=A.B(Q.zR,B.a7,g,16)
a0=A.A(g,A.aBO(s,A.cL(!1,B.Q,!0,g,A.cO(!1,g,!0,new A.a0(B.E,A.M(A.a([r,B.bI,A.ae(A.Y(A.a([p,B.bv,o,B.a4,A.A(g,A.M(A.a([l,B.aL,A.p("Cadastrar manualmente",g,g,g,g,g,A.S(g,g,B.a7,g,g,g,g,g,g,g,g,f?12:13,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aL,A.B(F.zT,B.a7,g,12)],q),B.k,B.f,B.T,0,g),B.j,g,g,new A.G(n,g,g,m,g,g,B.m),g,g,g,B.l7,g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,d.gaY9(),g,g,g,g,g,g,g),B.j,B.L,0,g,g,g,g,g,B.aR),B.d4),B.j,g,g,new A.G(a0,g,u,v,t,g,B.m),g,g,B.aI,g,g,g,g)
v=d.c
v.toString
A.w(v)
v=A.a([B.l,B.l.ac(0.7)],x.O)
u=A.t(16)
t=B.h.ac(0.2)
s=A.t(8)
t=A.A(g,A.B(B.cw,B.h,g,f?20:24),B.j,g,g,new A.G(t,g,g,s,g,g,B.m),g,g,g,B.aJ,g,g,g)
s=A.p("Limites do servidor",g,g,g,g,g,A.S(g,g,B.h,g,g,g,g,g,g,g,g,f?14:16,g,g,B.S,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
r=f?12:13
r=A.p("\ud83d\udcc4 M\xe1ximo de 200 arquivos por upload",g,g,g,g,g,A.S(g,g,B.h.ac(0.9),g,g,g,g,g,g,g,g,r,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
p=f?12:13
p=A.p("\ud83d\udcbe Tamanho m\xe1ximo por arquivo: 10 MB",g,g,g,g,g,A.S(g,g,B.h.ac(0.9),g,g,g,g,g,g,g,g,p,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
o=f?12:13
v=A.A(g,A.M(A.a([t,B.M,A.ae(A.Y(A.a([s,B.bv,r,p,A.p("\u26a1 Upload em lotes de 10 arquivos",g,g,g,g,g,A.S(g,g,B.h.ac(0.9),g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(g,g,g,u,g,new A.ia(B.dk,B.eU,B.cm,v,g,g),B.m),g,g,g,B.E,g,g,g)
u=d.as
o=d.c
o.toString
w=A.w(o).ax.a===B.u
t=d.d
k=t.length<200&&!d.e
s=k?d.gb2q():g
r=f?140:180
if(k)p=B.l
else p=w?B.I:B.aM
p=A.aO(p,B.q,2)
o=A.t(16)
if(k)n=B.l.ac(0.05)
else n=w?B.A.ac(0.1):B.bL
m=f?48:64
if(k)l=B.l
else l=w?B.aF:B.aM
m=A.B(D.Ae,l,g,m)
if(k)l="Clique para selecionar PDFs"
else l=d.e?"Upload em andamento...":"Limite m\xe1ximo de 200 arquivos atingido"
j=f?16:18
if(k)i=B.l
else i=w?B.fR:B.aF
j=A.p(l,g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,j,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
l=f?12:14
if(k)i=B.l.ac(0.7)
else i=w?B.aF:B.fR
s=A.a([A.hM(g,A.A(g,A.Y(A.a([m,B.ba,j,B.bv,A.p("M\xfaltiplos arquivos permitidos",g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,l,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.aB,B.i,0,B.n),B.j,g,g,new A.G(n,g,p,o,g,g,B.m),g,r,g,g,g,g,g),B.K,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,s,g,g,g,g,g,g),B.R],q)
if(t.length!==0)B.d.U(s,A.a([d.aGZ(a2),B.R],q))
if(t.length!==0){t=d.e
r=t?g:d.gb5Q()
p=t?W.a16:D.afy
r=A.a([A.d6(A.dV(p,A.p(t?"PROCESSANDO...":"PROCESSAR ARQUIVOS",g,g,g,g,g,B.dg,g,g,g),r,A.c4(g,g,B.F,g,g,g,0,g,g,B.h,g,g,g,g,new A.am(A.t(12),B.o),g,g,g,g,g)),56,1/0),B.a4],q)
if(d.e)r.push(d.aGc(a2))
s.push(A.Y(r,B.k,B.f,B.i,0,B.n))}if(d.e){t=d.c
t.toString
h=A.w(t)
w=h.ax.a===B.u
t=w?B.A:B.X
r=A.t(12)
p=A.aO(B.l.ac(0.3),B.q,1)
o=A.M(A.a([A.p(d.y,g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),A.p(B.e.aT(d.r*100,1)+"%",g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.S,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.ex,B.i,0,g)
n=d.r
m=w?B.I:B.dl
B.d.U(s,A.a([B.R,A.A(g,A.Y(A.a([o,B.a4,U.bXo(m,g,g,8,n,new A.mm(B.l,x.K)),B.a4,A.p("Processados: "+d.w+" de "+d.x+" arquivos",g,g,g,g,g,A.S(g,g,h.cy,g,g,g,g,g,g,g,g,13,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.f,B.i,0,B.n),B.j,g,g,new A.G(t,g,p,r,g,g,B.m),g,g,g,B.E,g,g,g)],q))}a0=A.a([a0,B.R,v,B.R,d.ams(s,D.Ae,u,new C.bGV(d),"Upload de Arquivos")],q)
if(d.f!=null){v=d.c
v.toString
A.w(v)
v=B.t.ac(0.1)
u=A.t(12)
t=A.aO(B.t.ac(0.3),B.q,1)
s=A.B(B.aw,B.t,g,20)
r=d.f
r.toString
B.d.U(a0,A.a([B.R,A.A(g,A.M(A.a([s,B.M,A.ae(A.p(r,g,g,g,g,g,A.S(g,g,B.t,g,g,g,g,g,g,g,g,14,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(v,g,t,u,g,g,B.m),g,g,g,B.E,g,g,g)],q))}if(d.Q.length!==0){v=d.at
B.d.U(a0,A.a([B.R,d.ams(A.a([d.aHj(a2)],q),D.aep,v,new C.bGW(d),"Resultados")],q))}return A.cS(A.Y(a0,B.bT,B.f,B.i,0,B.n),g,B.K,new A.aD(e,e,e,e),g,g,B.ag)},
$S:234}
C.bGV.prototype={
$0(){var w=this.a
return w.t(new C.bGU(w))},
$S:0}
C.bGU.prototype={
$0(){var w=this.a
return w.as=!w.as},
$S:0}
C.bGW.prototype={
$0(){var w=this.a
return w.t(new C.bGT(w))},
$S:0}
C.bGT.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.bGm.prototype={
$0(){var w=this.a
w.t(new C.bGl(w))},
$S:0}
C.bGl.prototype={
$0(){this.a.z=!0},
$S:0}
C.bGA.prototype={
$1(d){var w=this.a.a
return new C.zd(w.c,w.d,w.e,w.f,null)},
$S:z+6}
C.bGo.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null
if(e===10&&o.a.d.length>10){w=o.b?B.A:B.X
v=A.t(12)
u=A.aO(B.l,B.q,1)
return A.A(n,A.by(A.p("+ "+(o.a.d.length-10)+" arquivos...",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n,n),B.j,n,n,new A.G(w,n,u,v,n,n,B.m),n,n,B.d6,B.V,n,n,n)}if(e>=10)return B.b9
w=o.a
t=w.d[e]
v=o.b
u=v?B.A:B.X
s=A.t(12)
r=A.aO(v?B.I:B.P,B.q,1)
q=B.t.ac(0.1)
p=A.t(8)
p=A.A(n,A.B(M.lq,B.t,n,24),B.j,n,n,new A.G(q,n,n,p,n,n,B.m),n,n,n,B.aJ,n,n,n)
q=x.p
q=A.a([p,B.M,A.ae(A.Y(A.a([A.p(t.a,n,1,B.av,n,n,A.S(n,n,v?B.h:n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),B.cY,A.p(B.e.aT(t.c/1024/1024,2)+" MB",n,n,n,n,n,A.S(n,n,o.c.cy,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.z,B.f,B.i,0,B.n),1)],q)
if(!w.e)q.push(A.bh(n,n,n,A.B(B.cG,B.t,n,n),n,n,new C.bGn(w,e),n,n,n,n))
return A.A(n,A.M(q,B.k,B.f,B.i,0,n),B.j,n,n,new A.G(u,n,r,s,n,n,B.m),n,n,B.d6,B.V,n,n,n)},
$S:58}
C.bGn.prototype={
$0(){return this.a.b13(this.b)},
$S:0}
C.bGz.prototype={
$1(d){var w=null,v=this.a,u=v.d.length,t=A.p("Todos os arquivos ("+u+")",w,w,w,w,w,w,w,w,w)
u=A.d6(K.jW(new C.bGx(v),u,w,!1),400,17976931348623157e292)
return A.dE(A.a([A.cF(D.aMU,new C.bGy(d),w)],x.p),w,u,w,t)},
$S:13}
C.bGx.prototype={
$2(d,e){var w=null,v=this.a.d[e],u=A.p(v.a,w,1,B.av,w,w,w,w,w,w)
return A.l2(!1,w,w,w,!0,w,w,w,!0,w,D.aeN,w,w,w,w,w,!1,w,w,w,w,A.p(B.e.aT(v.c/1024/1024,2)+" MB",w,w,w,w,w,w,w,w,w),w,u,w,w,w)},
$S:890}
C.bGy.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bGp.prototype={
$1(d){return d.b},
$S:z+1}
C.bGq.prototype={
$1(d){return!d.b},
$S:z+1}
C.bGr.prototype={
$2(d,e){var w,v,u,t=null,s=this.a.Q[e],r=this.b,q=r?B.A:B.X,p=A.t(12),o=A.aO(r?B.I:B.P,B.q,1)
r=s.b
w=r?B.F.ac(0.1):B.t.ac(0.1)
v=A.t(8)
u=r?B.ir:B.aw
w=A.A(t,A.B(u,r?B.F:B.t,t,16),B.j,t,t,new A.G(w,t,t,v,t,t,B.m),t,t,t,B.ik,t,t,t)
v=x.p
u=A.a([A.p(s.a,t,1,B.av,t,t,A.S(t,t,r?B.F:B.t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v)
r=s.c
if(r!=null)B.d.U(u,A.a([B.cY,A.p(r,t,t,t,t,t,A.S(t,t,this.c.cy,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v))
return A.A(t,A.M(A.a([w,B.M,A.ae(A.Y(u,B.z,B.f,B.i,0,B.n),1)],v),B.k,B.f,B.i,0,t),B.j,t,t,new A.G(q,t,o,p,t,t,B.m),t,t,B.d6,B.V,t,t,t)},
$S:187}
C.bGD.prototype={
$0(){var w,v,u,t,s,r,q,p,o
for(u=this.c,t=u.length,s=this.a,r=this.b.d,q=0;p=u.length,q<p;u.length===t||(0,A.P)(u),++q){w=u[q]
if(r.length>=200){s.a=s.a+(p-J.c8A(u,w))
break}if(w.e>10485760){++s.a
continue}if(w.c!=null){v=B.d.fI(r,new C.bGC(w))
if(!v){p=w.b
o=w.c
o.toString
r.push(new C.Em(p,o,w.e));++s.b}else ++s.a}else ++s.a}},
$S:0}
C.bGC.prototype={
$1(d){var w=this.a
return d.a===w.b&&d.c===w.e},
$S:z+7}
C.bGE.prototype={
$0(){B.d.a8(this.a.Q)},
$S:0}
C.bGv.prototype={
$1(d){var w=null,v=A.p("Voc\xea est\xe1 prestes a carregar "+this.a.d.length+" arquivos. Isso pode consumir muita mem\xf3ria. Deseja continuar?",w,w,w,w,w,w,w,w,w)
return A.dE(A.a([A.cF(D.aOX,new C.bGt(d),w),A.dQ(D.aLD,new C.bGu(d),A.c4(w,w,B.a7,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,v,w,D.aNi)},
$S:13}
C.bGt.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bGu.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bGB.prototype={
$0(){var w=this.a
B.d.iQ(w.d,this.b)
B.d.a8(w.Q)},
$S:0}
C.bGs.prototype={
$0(){var w=this.a
B.d.a8(w.d)
B.d.a8(w.Q)},
$S:0}
C.bGG.prototype={
$0(){var w=this.a
w.e=!0
w.f=null
w.w=w.r=0
w.x=w.d.length
B.d.a8(w.Q)
w.z=!1
w.y="Iniciando upload..."},
$S:0}
C.bGH.prototype={
$0(){var w=this.a
w.y="Enviando lote "+(B.b.aP(this.b,10)+1)+"/"+B.e.hb(w.d.length/10)+"..."},
$S:0}
C.bGI.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bGJ.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bGK.prototype={
$1(d){return d.a},
$S:z+4}
C.bGL.prototype={
$0(){var w,v=this.a
v.Q=this.b
v.at=!0
w=this.c
v.y=w?"Upload cancelado":"Upload conclu\xeddo!"
v.r=w?v.r:1},
$S:0}
C.bGM.prototype={
$1(d){return d.d==="criado"},
$S:z+1}
C.bGN.prototype={
$1(d){return d.gao3()==="erro"},
$S:z+1}
C.bGO.prototype={
$0(){var w=this.a
if(w.c!=null)w.t(new C.bGF(w))},
$S:14}
C.bGF.prototype={
$0(){this.a.ah3()},
$S:0}
C.bGP.prototype={
$0(){var w=this.a
w.z=w.e=!1},
$S:0}
C.bGQ.prototype={
$0(){throw A.i(A.ckE("Tempo limite excedido no upload do lote",null))},
$S:231}
C.bGS.prototype={
$2$detalhe(d,e){var w,v,u,t,s,r,q,p=A.a([],x.U)
for(v=this.a,u=v.length,t=e==null,s=0;s<v.length;v.length===u||(0,A.P)(v),++s){w=v[s]
r=w.a
q=t?C.HN(d):e
J.dk(p,new C.iz(r,!1,q,"erro",d,null,B.aX,null))}return p},
$1(d){return this.$2$detalhe(d,null)},
$S:z+8}
C.bGR.prototype={
$1(d){return d.a},
$S:z+4}
C.bGw.prototype={
$0(){this.a.f=this.b},
$S:0}
C.aTc.prototype={
$2(d,e){var w=this.a
w.a=w.a+(74+B.bE.cG(this.b.aVE(d,e)).length+B.bE.cG(e).length+2)},
$S:78};(function installTearOffs(){var w=a._instance_0u
w(C.UC.prototype,"gaI_","Fk",0)
var v
w(v=C.XO.prototype,"gaFQ","XN",2)
w(v,"gaJY","Nk",0)
w(v,"gaOc","G6",0)
w(v=C.ZF.prototype,"gaY9","Pi",2)
w(v,"gaXO","aXP",2)
w(v,"gb2q","BC",0)
w(v,"gaWT","ah3",2)
w(v,"gb5Q","xX",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.Z,[C.zd,C.Cd,C.xQ])
v(A.a9,[C.UC,C.XO,C.avk])
v(A.d3,[C.bao,C.bap,C.baq,C.bat,C.bar,C.baw,C.bBe,C.bBg,C.bBk,C.bGV,C.bGU,C.bGW,C.bGT,C.bGm,C.bGl,C.bGn,C.bGy,C.bGD,C.bGE,C.bGt,C.bGu,C.bGB,C.bGs,C.bGG,C.bGH,C.bGI,C.bGJ,C.bGL,C.bGO,C.bGF,C.bGP,C.bGQ,C.bGw])
v(A.db,[C.bas,C.bau,C.bav,C.bax,C.bay,C.baz,C.baA,C.baD,C.baB,C.baC,C.baE,C.aW1,C.bBd,C.bBh,C.bBi,C.bBf,C.bGA,C.bGz,C.bGp,C.bGq,C.bGC,C.bGv,C.bGK,C.bGM,C.bGN,C.bGS,C.bGR])
v(A.I,[C.iz,C.Em,C.abM,C.b_M,C.b_K])
v(A.f6,[C.bBj,C.bGX,C.bGo,C.bGx,C.bGr,C.aTc])
u(C.ZF,C.avk)
u(C.aTb,A.LL)
w(C.avk,A.cm)})()
A.dA(b.typeUniverse,JSON.parse('{"zd":{"Z":[],"o":[]},"UC":{"a9":["zd"]},"Cd":{"Z":[],"o":[]},"XO":{"a9":["Cd"]},"xQ":{"Z":[],"o":[]},"ZF":{"a9":["xQ"]}}'))
var y={g:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary",b:'Formato inv\xe1lido. Use "Cidade/UF" (ex: S\xe3o Paulo/SP, Guajar\xe1-Mirim/RO)'}
var x=(function rtii(){var w=A.X
return{K:w("mm<O>"),C:w("v<Em>"),V:w("v<aQ>"),O:w("v<O>"),e:w("v<abM>"),U:w("v<iz>"),s:w("v<h>"),E:w("v<cX>"),p:w("v<o>"),r:w("v<iG>"),t:w("v<z>"),w:w("aU<fk>"),D:w("K<iz>"),j:w("K<@>"),L:w("K<z>"),P:w("V<h,@>"),f:w("V<@,@>"),l:w("jX"),a:w("bH"),d:w("wT"),_:w("xw"),N:w("h"),h:w("pq<h,h>"),y:w("dZ<h>"),X:w("o3<K<z>>"),q:w("f1"),v:w("N"),z:w("@"),S:w("z"),Q:w("I?"),n:w("b9"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a4u=new A.aE(0,760,0,720)
D.FN=new A.O(1,0.39215686274509803,0.4549019607843137,0.5450980392156862,B.r)
D.aar=new A.bN(1e4)
D.abh=new A.aD(10,5,10,5)
D.abi=new A.aD(12,0,12,8)
D.adD=new A.ac(58611,"MaterialIcons",!1)
D.Ae=new A.ac(61284,"MaterialIcons",!1)
D.ae5=new A.ac(61528,"MaterialIcons",!1)
D.ael=new A.ac(62224,"MaterialIcons",!1)
D.aep=new A.ac(62463,"MaterialIcons",!1)
D.aeN=new A.bv(M.lq,null,B.t,null,null)
D.adQ=new A.ac(58913,"MaterialIcons",!1)
D.afc=new A.bv(D.adQ,null,null,null,null)
D.afh=new A.bv(V.jP,18,null,null,null)
D.adM=new A.ac(58771,"MaterialIcons",!1)
D.afx=new A.bv(D.adM,null,null,null,null)
D.afy=new A.bv(D.Ae,null,null,null,null)
D.afM=new A.bv(B.jQ,null,null,null,null)
D.afY=new A.bv(A1.HY,null,B.h,null,null)
D.IW=w([13,10],x.t)
D.aro=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.aOQ=new A.a7("Cadastro Manual",null,null,null,null,null,null,null,null,null,null)
D.alX=w([A3.I8,B.Z,D.aOQ],x.p)
D.aCs=new A.lU(B.bq,B.f,B.i,B.k,null,B.n,null,0,D.alX,null)
D.aM_=new A.a7("Contrato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aFM=new A.fE(D.aM_,B.cd,null,null,null,null,null,null,B.an,null,null,null,null,B.ap,!1,null,null,null,B.x,null)
D.aKi=new A.W(!0,null,null,null,null,null,20,B.S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLA=new A.a7("Exportar log",null,null,null,null,null,null,null,null,null,null)
D.aLD=new A.a7("CONTINUAR",null,null,null,null,null,null,null,null,null,null)
D.aMh=new A.a7("Enviar log ao suporte",null,null,null,null,null,null,null,null,null,null)
D.aMS=new A.a7("Limpar todos",null,null,null,null,null,null,null,null,null,null)
D.aMU=new A.a7("FECHAR",null,null,null,null,null,null,null,null,null,null)
D.aNi=new A.a7("Muitos arquivos",null,null,null,null,null,null,null,null,null,null)
D.aO2=new A.a7("Exce\xe7\xe3o",null,P.ov,null,null,null,null,null,null,null,null)
D.aOr=new A.a7("Use este formul\xe1rio para cadastrar manualmente contratos que n\xe3o foram processados automaticamente via upload de PDF.\n\nTodos os campos marcados com * s\xe3o obrigat\xf3rios.\n\nA data padr\xe3o \xe9 a atual, mas pode ser alterada conforme necess\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.aOK=new A.a7("CANCELAR UPLOAD",null,null,null,null,null,null,null,null,null,null)
D.aOU=new A.a7("Compartilhar arquivo",null,null,null,null,null,null,null,null,null,null)
D.aOX=new A.a7("CANCELAR",null,null,null,null,null,null,null,null,null,null)
D.aP_=new A.a7("Cadastrar",null,B.ax,null,null,null,null,null,null,null,null)
D.aP4=new A.a7("Upload de Contratos",null,B.b1,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cDH","bNa",()=>A.aB("\\r\\n|\\r|\\n",!0,!1))
w($,"czE","c4V",()=>A.bPW(null))
w($,"cCI","bTj",()=>A.aB("^[\\x00-\\x7F]+$",!0,!1))
w($,"cAI","c5z",()=>new C.b_M($.c5y()))})()};
(a=>{a["TFobxhXXTOYlJv/BvmWXNUgFKuw="]=a.current})($__dart_deferred_initializers__);