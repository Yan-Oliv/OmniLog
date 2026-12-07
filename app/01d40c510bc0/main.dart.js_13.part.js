((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,C={zY:function zY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},W_:function W_(d){var _=this
_.d=d
_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.Q=null
_.at=_.as=$
_.ax=!1
_.c=_.a=_.ay=null},bfA:function bfA(d){this.a=d},bfB:function bfB(d,e){this.a=d
this.b=e},bfC:function bfC(d){this.a=d},bfF:function bfF(d){this.a=d},bfE:function bfE(){},bfD:function bfD(d){this.a=d},bfG:function bfG(){},bfH:function bfH(){},bfJ:function bfJ(){},bfK:function bfK(){},bfL:function bfL(){},bfM:function bfM(){},bfP:function bfP(d){this.a=d},bfN:function bfN(){},bfO:function bfO(d){this.a=d},bfQ:function bfQ(d){this.a=d},bfI:function bfI(d){this.a=d},
cq5(d,e,f,g,h,i,j,k){var w,v
if(j==null)w=k?"criado":"erro"
else w=j
if(d==null)v=k?"salvo":"erro_desconhecido"
else v=d
return new C.iS(i,k,h,w,v,e,f,g)},
cq6(d,e){var w,v,u,t,s,r,q,p="correcoes",o=null,n=A.a([],x.s),m=J.R(d)
if(x.j.b(m.h(d,p)))for(w=J.b7(m.h(d,p)),v=x.f;w.v();){u=w.gN(w)
if(v.b(u)){t=J.R(u)
n.push(A.d(t.h(u,"campo"))+": "+A.d(t.h(u,"antes"))+" \u2192 "+A.d(t.h(u,"depois")))}}w=A.bR(m.h(d,"mensagem"))
s=w==null?o:B.c.a1(w)
w=m.h(d,"arquivo")
w=w==null?o:J.K(w)
if(w==null)w="Desconhecido"
v=J.h(m.h(d,"sucesso"),!0)
t=s==null||s.length===0?o:s
r=m.h(d,"status")
r=r==null?o:J.K(r)
q=m.h(d,"codigo")
q=q==null?o:J.K(q)
m=m.h(d,"contratante")
return C.cq5(q,m==null?o:J.K(m),n,e,t,w,r,v)},
IP(d){switch(d){case"sessao_expirada":return"Sua sess\xe3o expirou. Fa\xe7a login novamente e reenvie este arquivo."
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
cpR(d,e,f,g,h,i,j){var w=null
return A.dw(w,w,!1,w,new C.aZR(f,h,j,i,g,e),d,w,!0,x.H)},
iS:function iS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
D3:function D3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aZR:function aZR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Zk:function Zk(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
bHJ:function bHJ(d){this.a=d},
bHP:function bHP(d,e){this.a=d
this.b=e},
bHN:function bHN(){},
bHO:function bHO(d,e){this.a=d
this.b=e},
bHK:function bHK(d){this.a=d},
bHL:function bHL(){},
bHM:function bHM(d,e){this.a=d
this.b=e},
bHQ:function bHQ(d){this.a=d},
csq(d,e,f,g){return new C.yw(e,f,g,d,null)},
Fm:function Fm(d,e,f){this.a=d
this.b=e
this.c=f},
yw:function yw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a0f:function a0f(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=null
_.x=_.w=_.r=0
_.y=""
_.z=!1
_.Q=e
_.as=!0
_.at=!1
_.cC$=f
_.a6$=g
_.c=_.a=null},
bNI:function bNI(d){this.a=d},
bNG:function bNG(d){this.a=d},
bNF:function bNF(d){this.a=d},
bNH:function bNH(d){this.a=d},
bNE:function bNE(d){this.a=d},
bN7:function bN7(d){this.a=d},
bN6:function bN6(d){this.a=d},
bNl:function bNl(d){this.a=d},
bN9:function bN9(d,e,f){this.a=d
this.b=e
this.c=f},
bN8:function bN8(d,e){this.a=d
this.b=e},
bNk:function bNk(d){this.a=d},
bNi:function bNi(d){this.a=d},
bNj:function bNj(d){this.a=d},
bNa:function bNa(){},
bNb:function bNb(){},
bNc:function bNc(d,e,f){this.a=d
this.b=e
this.c=f},
bNo:function bNo(d,e,f){this.a=d
this.b=e
this.c=f},
bNn:function bNn(d){this.a=d},
bNp:function bNp(d){this.a=d},
bNg:function bNg(d){this.a=d},
bNe:function bNe(d){this.a=d},
bNf:function bNf(d){this.a=d},
bNm:function bNm(d,e){this.a=d
this.b=e},
bNd:function bNd(d){this.a=d},
bNr:function bNr(d){this.a=d},
bNs:function bNs(d,e){this.a=d
this.b=e},
bNt:function bNt(d,e){this.a=d
this.b=e},
bNu:function bNu(d,e){this.a=d
this.b=e},
bNv:function bNv(){},
bNw:function bNw(d,e,f){this.a=d
this.b=e
this.c=f},
bNx:function bNx(){},
bNy:function bNy(){},
bNz:function bNz(d){this.a=d},
bNq:function bNq(d){this.a=d},
bNA:function bNA(d){this.a=d},
bNB:function bNB(){},
bND:function bND(d){this.a=d},
bNC:function bNC(){},
bNh:function bNh(d,e){this.a=d
this.b=e},
axV:function axV(){},
adP:function adP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
cow(d,e){var w=x.N,v=A.a([],x.e),u=$.a2O()
if(!u.b.test(d))A.af(A.dR(d,"method","Not a valid method"))
return new C.aWG(A.B(w,w),v,d,e,A.pp(new A.zI(),new A.zJ(),w,w))},
aWG:function aWG(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
aWH:function aWH(d,e){this.a=d
this.b=e},
b3Q:function b3Q(d){this.a=d},
b3O:function b3O(d,e,f,g){var _=this
_.a=d
_.c=e
_.r=f
_.w=g}},D,O,P,Q,R,F,H,E,S,I,T,L,U,V,G,K,W,M,X,Y,Z,A_,A0,A1,A2,A3
J=c[1]
A=c[0]
B=c[2]
N=c[87]
C=a.updateHolder(c[4],C)
D=c[147]
O=c[153]
P=c[154]
Q=c[126]
R=c[155]
F=c[148]
H=c[31]
E=c[136]
S=c[150]
I=c[76]
T=c[65]
L=c[56]
U=c[135]
V=c[35]
G=c[149]
K=c[77]
W=c[157]
M=c[138]
X=c[156]
Y=c[79]
Z=c[97]
A_=c[117]
A0=c[151]
A1=c[152]
A2=c[88]
A3=c[90]
C.zY.prototype={
a_(){return new C.W_(new A.aY(null,x.w))}}
C.W_.prototype={
ai(){var w,v,u=this
u.aG()
w=A.fq("dd/MM/yyyy",null).cY(new A.aj(Date.now(),0,!1))
v=$.ag()
u.e=new A.ac(new A.cp(w,B.co,B.aR),v)
u.f=new A.ac(B.p,v)
u.r=new A.ac(B.p,v)
u.w=new A.ac(B.p,v)
u.x=new A.ac(B.p,v)
u.y=new A.ac(B.p,v)
u.z=new A.ac(B.p,v)
u.as=new A.ac(new A.cp("0,00",B.co,B.aR),v)
u.at=new A.ac(new A.cp("0,00",B.co,B.aR),v)},
k(){var w,v=this,u=v.e
u===$&&A.b()
w=u.B$=$.ag()
u.E$=0
u=v.f
u===$&&A.b()
u.B$=w
u.E$=0
u=v.r
u===$&&A.b()
u.B$=w
u.E$=0
u=v.w
u===$&&A.b()
u.B$=w
u.E$=0
u=v.x
u===$&&A.b()
u.B$=w
u.E$=0
u=v.y
u===$&&A.b()
u.B$=w
u.E$=0
u=v.z
u===$&&A.b()
u.B$=w
u.E$=0
u=v.as
u===$&&A.b()
u.B$=w
u.E$=0
u=v.at
u===$&&A.b()
u.B$=w
u.E$=0
v.am()},
adx(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?B.aw:B.b6,B.h,u,u),B.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.v(8),B.o),u,u))},
aLp(d){return this.adx(d,!1)},
G4(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$G4=A.j(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:if(!q.d.gZ().eE()){w=1
break}q.q(new C.bfA(q))
t=4
p=A.aH("https://api-omnilog.omnyatech.com.br/api/contratos",0,null)
e=q.e
e===$&&A.b()
o=e.a.a
try{if(J.d4(o,"/")){n=J.Me(o,"/")
if(J.aP(n)===3)o=J.e(n,2)+"-"+J.e(n,1)+"-"+J.e(n,0)}}catch(a7){o=A.fq("yyyy-MM-dd",null).cY(new A.aj(Date.now(),0,!1))}e=q.as
e===$&&A.b()
m=q.NF(e.a.a)
e=q.at
e===$&&A.b()
l=q.NF(e.a.a)
if(m<=0){k=A.at("Frete Motorista deve ser maior que zero")
throw A.i(k)}if(l<=0){k=A.at("Frete Empresa deve ser maior que zero")
throw A.i(k)}e=x.N
k=A.B(e,x.Q)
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
J.b_(k,"valores_detalhados",B.O.hC(A.D(["pedagio",0,"desconto",0,"adiantamento",0,"saldo",0,"recibo",m],e,x.n)))
a0=x.s
J.b_(k,"conhecimentos",B.O.hC(A.a([q.f.a.a],a0)))
j=k
e=A.D(["Authorization","Bearer "+q.a.c,"Content-Type","application/json"],e,e)
w=7
return A.c(A.f5(p,B.O.hC(j),e),$async$G4)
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
a2=A.bp(a2.d,null)
if(a2==null)a2=0
a0=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],a0)
w=11
return A.c(A.dD(q.a.c,"contratos","Contrato cadastrado manualmente: CTE "+k+", Motorista "+e+", Empresa "+a1+" por "+a3,"contrato_cadastro",a2,a3,a4,null,a0,null),$async$G4)
case 11:q.aLp("Contrato cadastrado com sucesso!")
k=q.c
if(k==null){r=[1]
w=5
break}A.an(k,!1).av(!0)
w=9
break
case 10:h="Erro ao cadastrar"
try{k=i
g=B.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
a5=J.e(g,"message")
h=a5==null?h:a5}catch(a7){}k=A.at(h)
throw A.i(k)
case 9:r.push(6)
w=5
break
case 4:t=3
a6=s.pop()
f=A.M(a6)
q.q(new C.bfB(q,f))
k=q.ay
k.toString
q.adx(k,!0)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.q(new C.bfC(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$G4,v)},
NF(d){var w,v,u,t,s
if(d.length===0)return 0
w=A.aR(d,"R$","")
v=A.aR(w," ","")
if(B.c.p(v,",")){u=v.split(",")
t=u[0]
s=u[1]
w=A.kR(A.aR(t,".","")+"."+s)
return w==null?0:w}else if(B.c.p(v,".")){w=A.kR(A.aR(v,",",""))
return w==null?0:w}else{w=A.kR(v)
return w==null?0:w}},
NE(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
w=A.y(k).ax.a===B.v
k=w?B.h:l
k=A.S(l,l,k,l,l,l,l,l,l,l,l,l,l,l,B.aa,l,l,!0,l,l,l,l,l,l,l,l)
v=A.S(l,l,w?B.aN:B.aG,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l)
u=A.C(f,w?B.bA:B.l,l,l)
t=A.p("*",l,l,l,l,l,A.S(l,l,B.t,l,l,l,l,l,l,l,l,16,l,l,B.R,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
s=A.v(12)
r=w?B.H:B.L
q=A.v(12)
p=w?B.H:B.L
o=A.v(12)
n=w?B.bA:B.l
m=w?B.A:B.Y
return A.A(l,A.cy(!0,!1,d,A.bu(l,new A.ej(4,s,new A.aS(r,1,B.q,-1)),l,l,l,l,l,l,!0,new A.ej(4,q,new A.aS(p,1,B.q,-1)),l,l,l,l,l,m,!0,l,l,l,l,new A.ej(4,o,new A.aS(n,2,B.q,-1)),l,l,l,l,l,l,l,l,l,e,l,l,l,l,l,l,l,v,i,!0,!0,!1,l,u,l,l,l,l,l,l,new A.a_(B.U,t,l),l,l,l,l,l),!0,l,!1,l,l,g,l,h,l,1,l,!1,l,l,l,l,l,!1,l,k,B.Q,B.a5,l,j),B.j,l,l,l,l,l,B.aI,l,l,l,l)},
aLo(d,e,f,g,h){return this.NE(d,e,f,null,null,g,h)},
Zn(d,e,f,g,h,i){return this.NE(d,null,e,f,g,h,i)},
adw(d,e,f,g,h){return this.NE(d,null,e,f,null,g,h)},
Zm(d,e,f,g,h,i){return this.NE(d,e,f,g,null,h,i)},
I(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.y(d).ax.a===B.v,l=m?B.aF:B.Y,k=m?B.al:B.h,j=m?B.h:B.l,i=A.p("Novo Contrato",n,n,n,n,n,A.S(n,n,m?B.h:B.l,n,n,n,n,n,n,n,n,20,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.cB(A.a([A.bh(n,n,n,A.C(B.cu,m?B.aN:B.aG,n,n),n,n,new C.bfF(d),n,n,n,n)],h),k,n,!1,0,j,n,n,i,n)
if(o.ax){k=m?B.bA:B.l
k=A.N8(n,n,n,new A.la(k,x.K))
k=A.bx(A.W(A.a([k,B.T,A.p("Cadastrando contrato...",n,n,n,n,n,A.S(n,n,m?B.aN:B.aG,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.k,B.aD,B.i,0,B.n),n,n)}else{k=B.l.ag(0.1)
j=A.v(16)
w=A.aO(B.l.ag(0.3),B.q,1)
v=B.l.ag(0.2)
u=A.v(12)
u=A.A(n,A.C(D.afv,B.l,n,24),B.j,n,n,new A.H(v,n,n,u,n,n,B.m),n,n,n,F.nD,n,n,n)
v=A.p("Cadastro Manual",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
k=A.A(n,A.N(A.a([u,B.bL,A.ae(A.W(A.a([v,B.bv,A.p("Preencha os dados do contrato manualmente",n,n,n,n,n,A.S(n,n,m?B.aN:B.aG,n,n,n,n,n,n,n,n,13,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.y,B.f,B.i,0,B.n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.H(k,n,w,j,n,n,B.m),n,n,F.Hl,B.E,n,n,n)
j=o.e
j===$&&A.b()
j=A.ae(o.aLo(j,"dd/mm/aaaa",U.iB,"Data Emiss\xe3o *",new C.bfG()),1)
w=o.f
w===$&&A.b()
v=x.E
w=A.N(A.a([j,B.bL,A.ae(o.Zn(w,E.Iw,A.a([$.j3()],v),B.bn,"CTE *",new C.bfH()),1)],h),B.k,B.f,B.i,0,n)
j=o.r
j===$&&A.b()
j=o.adw(j,B.hP,A.a([new I.ci()],v),"Motorista *",new C.bfJ())
u=o.w
u===$&&A.b()
u=o.Zm(u,"ABC1D23 ou ABC1234",B.nN,A.a([new I.ci(),new A.iO(7,n)],v),"Placa",new C.bfK())
t=o.x
t===$&&A.b()
t=A.ae(o.Zm(t,"ex: Uberaba/MG",E.qB,A.a([new H.Aa()],v),"Origem *",new C.bfL()),1)
s=o.y
s===$&&A.b()
s=A.N(A.a([t,B.bL,A.ae(o.Zm(s,"ex: S\xe3o Paulo/SP",E.qB,A.a([new H.Aa()],v),"Destino *",new C.bfM()),1)],h),B.k,B.f,B.i,0,n)
t=o.Q
r=o.z
r===$&&A.b()
r=o.adw(r,E.nM,A.a([new I.ci()],v),"Empresa *",new C.bfN())
q=o.as
q===$&&A.b()
q=A.ae(o.Zn(q,E.AK,A.a([new L.kF()],v),B.bn,"Frete Motorista (R$) *",new C.bfO(o)),1)
p=o.at
p===$&&A.b()
v=A.a([k,w,j,u,s,new T.m_(t,new C.bfP(o),16,!0,n),r,A.N(A.a([q,B.bL,A.ae(o.Zn(p,E.Az,A.a([new L.kF()],v),B.bn,"Frete Empresa (R$) *",new C.bfQ(o)),1)],h),B.k,B.f,B.i,0,n)],h)
k=o.ay
if(k!=null){j=m?B.l8:B.l7
w=A.v(8)
u=A.aO(m?B.hD:B.z2,B.q,1)
t=A.C(B.aw,m?B.dt:B.t,n,n)
B.d.S(v,A.a([B.eD,A.A(n,A.N(A.a([t,B.W,A.ae(A.p(k,n,n,n,n,n,A.S(n,n,m?B.dt:B.t,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.H(j,n,u,w,n,n,B.m),n,n,n,B.U,n,n,n)],h))}v.push(B.mJ)
k=m?B.aG:B.aN
k=A.py(n,n,n,n,n,n,n,n,n,n,n,n,B.f0,n,new A.am(A.v(12),B.o),new A.aS(k,1,B.q,-1),n,n,n,n)
v.push(A.N(A.a([A.ae(A.HZ(A.p("Cancelar",n,n,n,n,n,A.S(n,n,m?B.aN:B.H,n,n,n,n,n,n,n,n,16,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),new C.bfI(d),k),1),B.bL,A.ae(A.dX(D.aR_,o.gaLq(),A.c6(n,n,B.F,n,n,n,n,n,n,B.h,n,n,B.f0,n,new A.am(A.v(12),B.o),n,n,n,n,n)),1)],h),B.k,B.f,B.i,0,n))
v.push(B.eD)
k=m?B.al:B.bN
j=A.v(8)
w=A.C(B.cu,m?B.aN:B.aG,n,20)
v.push(A.A(n,A.N(A.a([w,B.W,A.ae(A.p("Os valores devem ser informados em Reais (R$). Use v\xedrgula para os centavos (ex: 1.500,50).",n,n,n,n,n,A.S(n,n,m?B.aN:B.aG,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.H(k,n,n,j,n,n,B.m),n,n,n,B.U,n,n,n))
k=A.cU(A.eh(n,A.W(v,B.bG,B.f,B.i,0,B.n),o.d),n,B.K,B.bl,n,n,B.af)}return A.cm(i,l,k,n,n,n)}}
C.iS.prototype={
gaqy(){var w=this.d
if(w==="pendente_ia")return"analise"
if(this.e==="ja_lancado")return"ja_lancado"
if(w==="atualizado")return"corrigido"
if(this.b)return"salvo"
return"erro"}}
C.D3.prototype={
a_(){return new C.Zk(new A.aj(Date.now(),0,!1))}}
C.Zk.prototype={
tB(d){var w=this.a.c,v=A.a9(w).i("av<1>")
w=A.G(new A.av(w,new C.bHJ(d),v),v.i("r.E"))
return w},
ga2J(){var w=A.a([],x.s),v=new C.bHP(this,w)
v.$2("salvo","salvo(s)")
v.$2("corrigido","corrigido(s)")
v.$2("ja_lancado","j\xe1 lan\xe7ado(s)")
v.$2("analise","em an\xe1lise pela IA")
v.$2("erro","com erro")
return B.d.bi(w,", ")+" \u2014 total "+this.a.c.length},
a0q(){var w=this,v="RELAT\xd3RIO DE UPLOAD DE CONTRATOS \u2014 OmnyaLog\n",u=new A.ds(""),t=A.fq("dd/MM/yyyy HH:mm:ss",null),s=w.a.c,r=x.y,q=A.f0(new A.du(new A.a0(s,new C.bHN(),A.a9(s).i("a0<1,f?>")),r),r.i("r.E"))
u.a=v
r=v+("Gerado em: "+t.cY(w.d)+"\n")
u.a=r
s=w.a
s=u.a=r+("Usu\xe1rio: "+s.e+" (ID "+s.f+", perfil "+s.r+")\n")
if(q.a!==0){s+="Lote(s) no servidor: "+q.bi(0,", ")+"\n"
u.a=s}if(w.a.w)s=u.a=s+"ATEN\xc7\xc3O: upload cancelado pelo usu\xe1rio antes do fim.\n"
s+="Resumo: "+w.ga2J()+"\n"
u.a=s
r=window.navigator.userAgent
r.toString
u.a=s+("Navegador/plataforma: "+r+"\n")
r=new C.bHO(w,u)
r.$3("COM ERRO","erro","ERRO")
r.$3("EM AN\xc1LISE PELA IA","analise","IA")
r.$3("CORRIGIDOS (j\xe1 lan\xe7ados, dados atualizados pelo PDF)","corrigido","OK")
r.$3("J\xc1 LAN\xc7ADOS (sem altera\xe7\xe3o)","ja_lancado","OK")
r.$3("SALVOS","salvo","OK")
r=u.a
return r.charCodeAt(0)==0?r:r},
ajG(){var w,v,u,t,s,r,q=this,p=q.tB("erro"),o=q.d,n="Ol\xe1! Segue o log do upload de contratos do OmnyaLog.\n"+("Usu\xe1rio: "+q.a.e+" \u2014 "+A.fq("dd/MM/yyyy HH:mm",null).cY(o)+"\n")+("Resumo: "+q.ga2J()+"\n")
if(p.length!==0){n+="\nArquivos com erro:\n"
for(w=A.h7(p,0,A.ib(12,"count",x.S),A.a9(p).c),v=w.$ti,w=new A.c7(w,w.gu(0),v.i("c7<ar.E>")),v=v.i("ar.E");w.v();n=u){u=w.d
if(u==null)u=v.a(u)
t=u.a
s=u.c
u=s==null?C.IP(u.e):s
u=n+("\u2022 "+t+": "+u+"\n")}w=p.length
if(w>12)n+="\u2022 ... e mais "+(w-12)+" (ver arquivo de log)\n"}o=n+"\n"+("Arquivo completo: "+("log-upload-contratos-"+A.fq("yyyyMMdd-HHmmss",null).cY(o)+".txt")+" (vou anexar aqui; uma c\xf3pia tamb\xe9m foi enviada ao seu e-mail).\n")
r=o.charCodeAt(0)==0?o:o
return r.length>3000?B.c.ad(r,0,2990)+"\u2026":r},
Z5(){var w,v,u,t=(self.URL||self.webkitURL).createObjectURL(H.c0i([new Uint8Array(A.bX(B.bF.cK(this.a0q())))],"text/plain;charset=utf-8"))
t.toString
w=document
v=w.createElement("a")
v.href=t
v.download="log-upload-contratos-"+A.fq("yyyyMMdd-HHmmss",null).cY(this.d)+".txt"
u=v.style
u.display="none"
w=w.body
if(w!=null){w.children.toString
w.appendChild(v).toString}v.click()
B.a4y.iK(v);(self.URL||self.webkitURL).revokeObjectURL(t)},
Ol(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Ol=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=$.ccL()
q=new Uint8Array(A.bX(B.bF.cK(s.a0q())))
p=s.d
o=A.fq("yyyyMMdd-HHmmss",null).cY(p)
A.AF(0,0,!1)
o=new A.iZ("text/plain","log-upload-contratos-"+o+".txt",$,null)
q=o.aOe(q,"text/plain")
o.f=q
o.c=b.G.URL.createObjectURL(q)
o=A.a([o],x.r)
p=A.a(["log-upload-contratos-"+A.fq("yyyyMMdd-HHmmss",null).cY(p)+".txt"],x.s)
w=6
return A.c(r.mI(0,new C.b3O(s.ajG(),"Log de upload de contratos \u2014 OmnyaLog",o,p)),$async$Ol)
case 6:u=1
w=5
break
case 3:u=2
m=t.pop()
s.Z5()
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Ol,v)},
GT(){return this.aRV()},
aRV(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$GT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i={}
if(r.e){w=1
break}r.Z5()
q=Y.iC(A.aH("https://wa.me/5564992927107?text="+A.iB(2,r.ajG(),B.aV,!1),0,null),Z.dM)
r.q(new C.bHK(r))
i.a=null
i.b=!1
t=4
o=A.aH("https://api-omnilog.omnyatech.com.br/api/contratos/processar/log-suporte",0,null)
n=x.N
m=A.D(["Authorization","Bearer "+r.a.d,"Content-Type","application/json","Accept","application/json"],n,n)
l=r.a.c
k=x.y
w=7
return A.c(A.f5(o,B.O.hC(A.D(["lote_id",A.f0(new A.du(new A.a0(l,new C.bHL(),A.a9(l).i("a0<1,f?>")),k),k.i("r.E")).bi(0,","),"resumo",r.ga2J(),"conteudo",r.a0q()],n,n)),m).jX(0,G.jR),$async$GT)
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
return A.c(q,$async$GT)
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
break}r.q(new C.bHM(i,r))
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$GT,v)},
I(d){var w,v,u,t=this,s=null,r="Corrigidos",q="corrigido",p="ja_lancado",o="Com erro",n=A.aW(d,s,x.l).w.a.a<600,m=t.tB("erro"),l=n?12:40,k=A.v(16),j=m.length===0,i=j?G.AQ:D.afN
i=A.C(i,j?B.F:B.t,s,28)
j=x.p
i=A.a([A.N(A.a([i,A2.xF,A.ae(A.p(t.a.w?"Upload cancelado \u2014 relat\xf3rio parcial":"Relat\xf3rio do upload",s,s,s,s,s,D.aMb,s,s,s),1)],j),B.k,B.f,B.i,0,s),B.aZ,A.iy(B.cz,A.a([t.Gn("Salvos",t.tB("salvo").length,B.F),t.Gn(r,t.tB(q).length,B.l),t.Gn("J\xe1 lan\xe7ados",t.tB(p).length,D.GL),t.Gn("Em an\xe1lise (IA)",t.tB("analise").length,B.a7),t.Gn(o,m.length,B.t)],j),8,8),B.aZ,new A.h0(1,B.cK,A.n2(A.a([t.a2U(o,"erro",B.t,B.aw,!0),t.a2T("Em an\xe1lise pela IA","analise",B.a7,G.In),t.a2T(r,q,B.l,D.af2),t.a2U("Salvos","salvo",B.F,B.b6,m.length===0),t.a2T("J\xe1 lan\xe7ados (sem altera\xe7\xe3o)",p,D.GL,S.AY)],j),s,s,!0),s)],j)
if(t.f!=null){w=(t.r?B.a7:B.F).ag(0.1)
v=A.v(8)
u=t.f
u.toString
B.d.S(i,A.a([B.xG,A.A(s,A.p(u,s,s,s,s,s,A_.oU,s,s,s),B.j,s,s,new A.H(w,s,s,v,s,s,B.m),s,s,s,F.nD,s,s,s)],j))}i.push(G.a2f)
j=A.a([A.fD(D.ahn,D.aNt,t.gaJe(),s)],j)
if(n)j.push(A.fD(D.ah4,D.aQU,t.gaNt(),s))
w=t.e?s:t.gaRU()
v=A.c6(s,s,A0.hE,s,s,s,s,s,s,B.h,s,s,s,s,s,s,s,s,s,s)
j.push(A.e1(t.e?G.a2d:D.agH,D.aOc,w,v))
j.push(A.p9(B.Ed,new C.bHQ(d)))
i.push(A.iy(B.a3N,j,8,8))
return A.aIK(s,s,new A.dx(D.a5F,new A.a_(B.bl,A.W(i,B.bG,B.f,B.S,0,B.n),s),s),s,s,s,new A.aB(l,24,l,24),B.Dv,s,new A.am(k,B.o),s)},
Gn(d,e,f){var w=null,v=e>0,u=f.ag(v?0.12:0.04),t=A.v(20),s=A.aO(f.ag(v?0.4:0.15),B.q,1)
return A.A(w,A.p(d+": "+e,w,w,w,w,w,A.S(w,w,v?f:f.ag(0.6),w,w,w,w,w,w,w,w,13,w,w,B.am,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.H(u,w,s,t,w,w,B.m),w,w,w,D.acz,w,w,w)},
a2U(d,e,f,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.tB(e)
if(g.length===0)return B.b5
w=A.v(10)
v=f.ag(0.3)
u=A.C(a0,f,h,h)
t=A.p(d+" ("+g.length+")",h,h,h,h,h,A.S(h,h,f,h,h,h,h,h,h,h,h,h,h,h,B.am,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
s=x.p
r=A.a([],s)
for(q=g.length,p=e==="erro",o=0;o<g.length;g.length===q||(0,A.Q)(g),++o){n=g[o]
m=A.C(p?B.cM:B.hO,f,h,16)
l=A.p(n.a,h,h,h,h,h,B.kJ,h,h,h)
k=n.c
if(k==null)k=C.IP(n.e)
j=this.c
j.toString
j=A.y(j)
l=A.a([l,A.p(k,h,h,h,h,h,new A.Z(!0,j.cy,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],s)
for(k=n.r,j=k.length,i=0;i<k.length;k.length===j||(0,A.Q)(k),++i)l.push(A.p("\u2022 "+k[i],h,h,h,h,h,A1.jp,h,h,h))
r.push(new A.a_(F.Hn,A.N(A.a([m,B.W,new A.eM(1,B.bZ,A.W(l,B.y,B.f,B.i,0,B.n),h)],s),B.y,B.f,B.i,0,h),h))}return A.hV(A.tP(r,D.acB,h,a1,h,u,h,h,t),h,h,0,B.da,new A.am(w,new A.aS(v,1,B.q,-1)))},
a2T(d,e,f,g){return this.a2U(d,e,f,g,!1)}}
C.Fm.prototype={}
C.yw.prototype={
a_(){return new C.a0f(A.a([],x.C),A.a([],x.U),null,null)}}
C.a0f.prototype={
I(d){var w=null,v=A.y(d)
return A.cm(A.cB(w,v.ax.a===B.v?B.aF:B.h,w,w,0,w,w,w,D.aR4,w),v.fx,A.lp(new C.bNI(this)),w,w,w)},
aJB(d){var w=null
return A.d6(A.rd(O.B3,D.aQJ,new C.bN7(this),A.py(w,w,w,w,w,w,w,w,w,B.t,w,w,w,w,new A.am(A.v(12),B.o),new A.aS(B.t,1,B.q,-1),w,w,w,w)),48,1/0)},
Qn(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Qn=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=A.di(new C.bNl(u),null,x.z)
r=J
w=2
return A.c(A.an(s,!1).eb(t),$async$Qn)
case 2:if(r.h(e,!0)&&u.c!=null)u.c.W(x.q).f.bH(D.aHB)
return A.l(null,v)}})
return A.m($async$Qn,v)},
aoV(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=this.c
m.toString
w=A.y(m)
m=w.ax.a===B.v?B.al:B.h
v=A.v(16)
u=A.a([new A.aT(0,B.Z,w.go.ag(0.05),B.aK,10)],x.V)
t=B.l.ag(0.05)
s=A.v(16)
r=B.l.ag(0.1)
q=A.v(10)
q=A.A(n,A.C(e,B.l,n,20),B.j,n,n,new A.H(r,n,n,q,n,n,B.m),n,n,n,B.aJ,n,n,n)
r=A.ae(A.p(h,n,n,n,n,n,B.az,n,n,n),1)
p=f?B.dx:B.dw
o=x.p
o=A.a([A.cO(!1,B.e8,!0,A.A(n,A.N(A.a([q,B.N,r,A.C(p,w.cy,n,n)],o),B.k,B.f,B.i,0,n),B.j,n,n,new A.H(t,n,n,s,n,n,B.m),n,n,n,B.E,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,g,n,n,n,n,n,n,n)],o)
if(f)o.push(new A.a_(B.E,A.W(d,B.y,B.f,B.i,0,B.n),n))
return A.A(n,A.W(o,B.k,B.f,B.i,0,B.n),B.j,n,n,new A.H(m,n,n,v,u,n,B.m),n,n,B.aI,n,n,n,n)},
aKn(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=d.b<600
u=w.ax.a===B.v
m=o.d
t=m.length
s=v?16:18
t=A.p("Arquivos Selecionados ("+t+"/200)",n,n,n,n,n,A.S(n,n,u?B.h:n,n,n,n,n,n,n,n,n,s,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
s=x.p
r=A.a([],s)
q=m.length
if(q>10){p=o.e?n:o.gb1a()
r.push(A.fD(A.C(B.AS,n,n,18),A.p("Ver todos ("+q+")",n,n,n,n,n,n,n,n,n),p,A.dP(n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n)))}r.push(B.W)
if(!o.e)r.push(A.fD(D.agN,D.aOP,o.gb07(),A.dP(n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n)))
t=A.N(A.a([t,A.N(r,B.k,B.f,B.i,0,n)],s),B.k,B.eB,B.i,0,n)
r=v?300:400
m=m.length
if(m>10)m=11
return A.W(A.a([t,B.aZ,A.A(n,K.kd(new C.bN9(o,u,w),m,n,!0),B.j,n,new A.aE(0,1/0,0,r),n,n,n,n,n,n,n,n)],s),B.y,B.f,B.i,0,B.n)},
b1b(){var w=null,v=this.c
v.toString
A.dw(w,w,!0,w,new C.bNk(this),v,w,!0,x.z)},
aKI(d){var w,v,u,t=this,s=null,r=t.c
r.toString
w=A.y(r)
r=t.Q
v=new A.av(r,new C.bNa(),A.a9(r).i("av<1>")).gu(0)
r=t.Q
u=new A.av(r,new C.bNb(),A.a9(r).i("av<1>")).gu(0)
r=x.p
return A.W(A.a([A.N(A.a([t.adk("Sucesso",B.b.j(v),B.F),B.N,t.adk("Falha",B.b.j(u),B.t)],r),B.k,B.f,B.i,0,s),B.T,A.A(s,K.kd(new C.bNc(t,w.ax.a===B.v,w),t.Q.length,s,!0),B.j,s,new A.aE(0,1/0,0,400),s,s,s,s,s,s,s,s)],r),B.k,B.f,B.i,0,B.n)},
adk(d,e,f){var w=null,v=f.ag(0.1),u=A.v(20),t=A.aO(f.ag(0.3),B.q,1)
return A.A(w,A.N(A.a([A.p(d+": ",w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,13,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.p(e,w,w,w,w,w,A.S(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.R,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.S,0,w),B.j,w,w,new A.H(v,w,t,u,w,w,B.m),w,w,w,B.ll,w,w,w)},
Ck(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Ck=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
j=r.d.length
if(j>=200){r.a1Q("Limite m\xe1ximo de 200 arquivos atingido")
w=1
break}w=j>20?7:8
break
case 7:w=9
return A.c(r.Qi(),$async$Ck)
case 9:q=e
if(!q){w=1
break}case 8:w=10
return A.c($.a8O.cL().Em(!0,A.a(["pdf"],x.s),B.f1,!0),$async$Ck)
case 10:p=e
w=p!=null?11:12
break
case 11:i={}
for(o=0;o<J.aP(p.a);++o);i.a=i.b=0
n=r.aQ5(p.a,5,x.d)
r.ajL("Processando "+J.aP(p.a)+" arquivos...")
m=0,j=x.z
case 13:if(!(m<J.aP(n))){w=15
break}l=J.e(n,m)
w=16
return A.c(A.ey(D.abK,null,j),$async$Ck)
case 16:new C.bNo(i,r,l).$0()
r.c.eI()
case 14:++m
w=13
break
case 15:r.q(new C.bNp(r))
j=i.a
if(j>0&&r.c!=null)r.ajL(""+i.b+" arquivo(s) adicionado(s). "+j+" ignorado(s) (limite/tamanho/duplicado).")
else{j=i.b
if(j>0&&r.c!=null)r.b1f(""+j+" arquivos carregados com sucesso!")}case 12:t=2
w=6
break
case 4:t=3
g=s.pop()
k=A.M(g)
r.a1Q("Erro ao selecionar arquivos: "+A.d(k))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ck,v)},
aQ5(d,e,f){var w,v,u,t=A.a([],f.i("w<L<0>>"))
for(w=J.R(d),v=0;v<w.gu(d);v=u){u=v+e
t.push(w.e9(d,v,u<w.gu(d)?u:w.gu(d)))}return t},
Qi(){var w=0,v=A.n(x.v),u,t=this,s
var $async$Qi=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.bNg(t),s,null,!0,x.v),$async$Qi)
case 3:s=e
u=s==null?!1:s
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$Qi,v)},
b64(d){this.q(new C.bNm(this,d))},
ajf(){this.q(new C.bNd(this))},
yC(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$yC=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=q.d
if(a8.length===0){w=1
break}q.q(new C.bNr(q))
p=A.a([],x.U)
t=4
o=0,a0=x.z
case 7:if(!(a1=o,a2=a8.length,a1<a2)){w=9
break}if(q.z){q.y="Upload cancelado pelo usu\xe1rio"
w=9
break}n=o+10<a2?o+10:a2
m=B.d.e9(a8,o,n)
new C.bNs(q,o).$0()
q.c.eI()
t=11
w=14
return A.c(q.Ix(m,o),$async$yC)
case 14:l=b2
J.bUb(p,l)
new C.bNt(q,m).$0()
q.c.eI()
w=n<a8.length&&!q.z?15:16
break
case 15:w=17
return A.c(A.ey(B.dv,null,a0),$async$yC)
case 17:case 16:t=4
w=13
break
case 11:t=10
a9=s.pop()
k=A.M(a9)
for(a1=m,a4=a1.length,a5=0;a5<a1.length;a1.length===a4||(0,A.Q)(a1),++a5){j=a1[a5]
a6=j.a
a7=A.d(k)
J.dp(p,new C.iS(a6,!1,"Falha inesperada no envio do lote: "+a7,"erro","erro_desconhecido",null,B.aS,null))}new C.bNu(q,m).$0()
q.c.eI()
w=13
break
case 10:w=4
break
case 13:case 8:o+=10
w=7
break
case 9:i=q.z
if(i){a0=p
h=new A.a0(a0,new C.bNv(),A.a9(a0).i("a0<1,f>")).dj(0)
for(a0=a8.length,a5=0;a5<a8.length;a8.length===a0||(0,A.Q)(a8),++a5){g=a8[a5]
if(!J.d4(h,g.a)){a1=g.a
a4=C.IP("cancelado")
J.dp(p,new C.iS(a1,!1,a4,"erro","cancelado",null,B.aS,null))}}}q.q(new C.bNw(q,p,i))
a8=p
f=new A.av(a8,new C.bNx(),A.a9(a8).i("av<1>")).gu(0)
a8=p
e=new A.av(a8,new C.bNy(),A.a9(a8).i("av<1>")).gu(0)
w=f>0?18:19
break
case 18:a8=A.d(f)
a0=q.a
a1=a0.e
a4=a0.f
a0=A.bp(a0.d,null)
if(a0==null)a0=0
a6=A.a(["L1_CAP_ANL","ADM","L5_GER","L3_GTE","L2_GSR"],x.s)
w=20
return A.c(A.dD(q.a.c,"contratos","Foram inseridos "+a8+" novos contratos pelo usu\xe1rio "+a1,"contratos_upload",a0,a1,a4,null,a6,null),$async$yC)
case 20:case 19:a8=q.c
w=a8!=null?21:22
break
case 21:a0=q.a
a1=a0.c
a4=a0.e
a6=a0.d
w=23
return A.c(C.cpR(a8,i,p,a0.f,a1,a6,a4),$async$yC)
case 23:case 22:if(J.h(e,0)&&!i)A.ey(B.aQ,new C.bNz(q),x.a)
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
d=A.M(b0)
q.a1Q("Erro geral no upload: "+A.d(d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.q(new C.bNA(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$yC,v)},
Ix(d,e){return this.bbe(d,e)},
bbe(c1,c2){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Ix=A.j(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)A:switch(w){case 0:b8=x.U
b9=A.a([],b8)
for(a3=c1.length,a4=0;a4<a3;++a4);q=C.cow("POST",A.aH("https://api-omnilog.omnyatech.com.br/api/contratos/processar",0,null))
q.r.n(0,"Authorization","Bearer "+r.a.c)
if(r.a.c.length===0){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.Q)(c1),++a5){h=c1[a5]
b8=C.IP("sessao_expirada")
e.push(new C.iS(h.a,!1,b8,"erro","sessao_expirada",null,B.aS,null))}u=e
w=1
break}for(a3=c1.length,a6=x.X,a7=x.h,a8=x.N,a9=a6.i("fl<1>"),a5=0;a5<c1.length;c1.length===a3||(0,A.Q)(c1),++a5){b0=c1[a5]
b1=b0.b
b2=new A.oA(null,null,null,null,a6)
b3=b2.GR()
b4=new A.rN(b1)
b5=b3.c
if(b5==null)b3.b=b3.c=b4
else{b5.srQ(0,b4)
b3.c=b4}b2.ZN()
b2=A.bZv(new A.nL(new A.fl(b2,a9)))
b3=new A.HN("application".toLowerCase(),"octet-stream".toLowerCase(),new A.q7(A.B(a8,a8),a7))
q.y.push(new C.adP("arquivos[]",b1.length,b0.a,b3,b2))}t=4
w=7
return A.c(J.cfZ(q).xa(0,B.Hf,new C.bNB()),$async$Ix)
case 7:p=c5
w=8
return A.c(A.agd(p),$async$Ix)
case 8:o=c5
n=new C.bND(c1)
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
l=B.O.al(0,A.b3(A.b2(a3.e)).al(0,a3.w))
if(x.P.b(l))m=l}catch(c3){}if(m==null){a3=n.$2$detalhe("resposta_invalida","O servidor respondeu de forma inesperada (HTTP "+o.b+"). Envie o log ao suporte.")
u=a3
w=1
break}if(o.b===200&&x.j.b(J.e(m,"detalhes"))){a3=J.e(m,"lote_id")
k=a3==null?null:J.K(a3)
for(a3=J.b7(J.e(m,"detalhes")),a6=x.P;a3.v();){j=a3.gN(a3)
if(a6.b(j))J.dp(b9,C.cq6(j,k))}a3=b9
i=new A.a0(a3,new C.bNC(),A.a9(a3).i("a0<1,f>")).dj(0)
for(a3=c1.length,a5=0;a5<c1.length;c1.length===a3||(0,A.Q)(c1),++a5){h=c1[a5]
if(!J.d4(i,h.a)){a6=h.a
J.dp(b9,new C.iS(a6,!1,"O servidor n\xe3o retornou o resultado deste arquivo. Reenvie-o.","erro","resposta_invalida",null,B.aS,null))}}u=b9
w=1
break}a3=J.e(m,"codigo")
b7=a3==null?null:J.K(a3)
g=b7==null?"erro_desconhecido":b7
a3=J.e(m,"message")
f=a3==null?null:J.K(a3)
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
a3=A.M(c0)
if(a3 instanceof A.rG){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.Q)(c1),++a5){d=c1[a5]
b8=d.a
a3=C.IP("timeout")
J.dp(e,new C.iS(b8,!1,a3,"erro","timeout",null,B.aS,null))}u=e
w=1
break}else{a0=a3
a1=A.a([],b8)
for(e=c1.length,a5=0;a5<c1.length;c1.length===e||(0,A.Q)(c1),++a5){a2=c1[a5]
b8=a2.a
a3=A.d(a0)
J.dp(a1,new C.iS(b8,!1,"Sem conex\xe3o com o servidor. Verifique a internet e reenvie. ("+a3+")","erro","sem_conexao",null,B.aS,null))}u=a1
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ix,v)},
b1f(d){var w=null,v=this.c
if(v==null)return
v.W(x.q).f.bH(A.c2(w,w,w,B.F,B.an,B.w,w,A.N(A.a([B.iE,B.N,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.v(8),B.o),w,w))},
a1Q(d){var w=this,v=null
if(w.c==null)return
w.q(new C.bNh(w,d))
w.c.W(x.q).f.bH(A.c2(v,v,v,B.t,B.an,B.w,v,A.N(A.a([B.er,B.N,A.ae(A.p(d,v,v,v,v,v,v,v,v,v),1)],x.p),B.k,B.f,B.i,0,v),v,B.ao,v,v,v,v,v,v,v,new A.am(A.v(8),B.o),v,v))},
ajL(d){var w=null,v=this.c
if(v==null)return
v.W(x.q).f.bH(A.c2(w,w,w,B.a7,B.an,B.w,w,A.N(A.a([D.ahz,B.N,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.v(8),B.o),w,w))}}
C.axV.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.adP.prototype={
gu(d){return this.b}}
C.aWG.prototype={
gSW(){var w,v,u,t=this,s={},r=s.a=0
t.x.aP(0,new C.aWH(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.Q)(w),++r){u=w[r]
s.a=s.a+(74+B.bF.cK(t.ajP(u)).length+u.b+2)}return s.a+2+70+4},
rC(){var w=this,v=w.aJn()
w.r.n(0,"content-type","multipart/form-data; boundary="+v)
w.Yh()
return new A.nL(w.oI(v))},
oI(d){return this.aSG(d)},
aSG(d){var $async$oI=A.j(function(e,f){switch(e){case 2:r=u
w=r.pop()
break
case 1:s.push(f)
w=t}for(;;)switch(w){case 0:j="--"+d
i=B.bF.cK(j+"\r\n")
h=B.bF.cK(j+"--\r\n")
j=q.x,j=new A.cG(j,A.x(j).i("cG<1,2>")).ga7(0)
case 3:if(!j.v()){w=4
break}p=j.d
p.toString
w=5
u=[1]
return A.t1(A.Eu(i),$async$oI,v)
case 5:o=p.b
n=$.bU0()
p=A.aR(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.aR(p,'"',"%22")+'"'
p=$.c_j()
w=6
u=[1]
return A.t1(A.Eu(B.bF.cK((!p.b.test(o)?m+y.g:m)+"\r\n\r\n")),$async$oI,v)
case 6:w=7
u=[1]
return A.t1(A.Eu(B.bF.cK(o)),$async$oI,v)
case 7:w=8
u=[1]
return A.t1(A.Eu(D.K0),$async$oI,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.t1(A.Eu(i),$async$oI,v)
case 12:w=13
u=[1]
return A.t1(A.Eu(B.bF.cK(q.ajP(k))),$async$oI,v)
case 13:if(k.f)A.af(A.au("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.t1(A.cux(k.e),$async$oI,v)
case 14:w=15
u=[1]
return A.t1(A.Eu(D.K0),$async$oI,v)
case 15:case 10:j.length===p||(0,A.Q)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.t1(A.Eu(h),$async$oI,v)
case 16:case 1:return A.t1(null,0,v)
case 2:return A.t1(s.at(-1),1,v)}})
var w=0,v=A.cyd($async$oI,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.cyQ(v)},
aZK(d,e){var w,v=$.bU0()
v=A.aR(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.aR(v,'"',"%22")+'"'
v=$.c_j()
return(!v.b.test(e)?w+y.g:w)+"\r\n\r\n"},
ajP(d){var w=d.d.j(0),v=$.bU0(),u=A.aR(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.aR(u,'"',"%22")+'"'
w=A.aR(d.c,v,"%0D%0A")
t=t+'; filename="'+A.aR(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
aJn(){var w,v=J.iq(51,x.S)
for(w=0;w<51;++w)v[w]=D.at1[$.cc6().uA(66)]
return"dart-http-boundary-"+A.h6(v,0,null)}}
C.b3Q.prototype={
mI(d,e){return this.aAe(0,e)},
aAe(d,e){var w=0,v=A.n(x._),u,t=this
var $async$mI=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(e.a.length===0)throw A.i(A.cv("text provided, but cannot be empty",null))
u=t.a.mI(0,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$mI,v)}}
C.b3O.prototype={}
var z=a.updateTypes(["ah<~>()","J(iS)","~()","f?(iS)","f(iS)","D3(O)","zY(O)","J(Fm)","L<iS>(f{detalhe:f?})"])
C.bfA.prototype={
$0(){var w=this.a
w.ax=!0
w.ay=null},
$S:0}
C.bfB.prototype={
$0(){var w=J.K(this.b)
this.a.ay=A.aR(w,"Exception: ","")},
$S:0}
C.bfC.prototype={
$0(){this.a.ax=!1},
$S:0}
C.bfF.prototype={
$0(){var w=null
A.dw(w,w,!0,w,new C.bfE(),this.a,w,!0,x.z)},
$S:0}
C.bfE.prototype={
$1(d){var w=A.v(20)
return A.dH(A.a([A.cF(B.Ed,new C.bfD(d),null)],x.p),null,D.aQo,null,new A.am(w,B.o),D.aEi)},
$S:12}
C.bfD.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bfG.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.az("^\\d{2}/\\d{2}/\\d{4}$",!0,!1,!1)
if(!w.b.test(d))return"Formato inv\xe1lido"
return null},
$S:3}
C.bfH.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<3)return"CTE muito curto"
return null},
$S:3}
C.bfJ.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<5)return"Nome muito curto"
return null},
$S:3}
C.bfK.prototype={
$1(d){var w,v,u,t
if(d==null||d.length===0)return null
w=A.az("[^A-Z0-9]",!0,!1,!1)
v=A.aR(d,w,"")
if(v.length!==7)return"Placa deve ter 7 caracteres"
u=A.az("^[A-Z]{3}[0-9]{4}$",!0,!1,!1)
t=A.az("^[A-Z]{3}[0-9][A-Z][0-9]{2}$",!0,!1,!1)
if(!u.b.test(v))w=!t.b.test(v)
else w=!1
if(w)return"Formato inv\xe1lido. Use ABC1234 ou ABC1D23"
return null},
$S:3}
C.bfL.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.az("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.bfM.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.az("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.bfP.prototype={
$1(d){return this.a.Q=d},
$S:9}
C.bfN.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bfO.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.NF(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.bfQ.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.NF(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.bfI.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.aZR.prototype={
$1(d){var w=this
return new C.D3(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+5}
C.bHJ.prototype={
$1(d){return d.gaqy()===this.a},
$S:z+1}
C.bHP.prototype={
$2(d,e){var w=this.a.tB(d).length
if(w>0)this.b.push(""+w+" "+e)},
$S:76}
C.bHN.prototype={
$1(d){return d.w},
$S:z+3}
C.bHO.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o=this.a.tB(e),n=o.length
if(n===0)return
w=this.b
v=w.a=(w.a+="\n")+("=== "+d+" ("+n+") ===\n")
for(u="["+f+"] ",t=0;t<o.length;o.length===n||(0,A.Q)(o),++t,v=q){s=o[t]
r=s.f
r=r!=null?"  (contratante: "+r+")":""
r=v+(u+s.a+r+"\n")
w.a=r
v=s.e
q=s.c
if(q==null)q=C.IP(v)
q=r+("    "+v+": "+q+"\n")
w.a=q
for(v=s.r,r=v.length,p=0;p<r;++p){q+="    - "+v[p]+"\n"
w.a=q}}},
$S:913}
C.bHK.prototype={
$0(){var w=this.a
w.e=!0
w.f="Enviando c\xf3pia por e-mail\u2026"
w.r=!1},
$S:0}
C.bHL.prototype={
$1(d){return d.w},
$S:z+3}
C.bHM.prototype={
$0(){var w,v,u,t="log-upload-contratos-",s="yyyyMMdd-HHmmss",r=this.b
r.e=!1
w=this.a
r.r=w.b||!w.c
v=w.a
u=r.d
r.f=B.d.bi(A.a([v,w.c?'WhatsApp aberto na conversa com o suporte (64) 99292-7107: anexe o arquivo "'+(t+A.fq(s,null).cY(u)+".txt")+'" (baixado agora) e envie.':'N\xe3o foi poss\xedvel abrir o WhatsApp. Envie o arquivo "'+(t+A.fq(s,null).cY(u)+".txt")+'" para (64) 99292-7107.'],x.s),"\n")},
$S:0}
C.bHQ.prototype={
$0(){return A.an(this.a,!1).jm()},
$S:0}
C.bNI.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a2.b<600,e=f?16:24,d=this.a,a0=d.c
a0.toString
w=A.y(a0).ax.a===B.v
a0=w?B.al:B.h
v=A.v(16)
u=A.aO(B.a7.ag(0.3),B.q,2)
t=A.a([new A.aT(0,B.Z,B.a7.ag(0.1),B.aK,8)],x.V)
s=A.v(16)
r=B.a7.ag(0.1)
q=A.v(12)
r=A.A(g,A.C(P.qy,B.a7,g,f?32:40),B.j,g,g,new A.H(r,g,g,q,g,g,B.m),g,g,g,B.U,g,g,g)
q=x.p
p=A.N(A.a([A.p("Contratos sem PDF",g,g,g,g,g,A.S(g,g,B.a7,g,g,g,g,g,g,g,g,f?16:18,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.W,A.A(g,D.aQ_,B.j,g,g,new A.H(B.a7,g,g,A.v(12),g,g,B.m),g,g,g,B.cf,g,g,g)],q),B.k,B.f,B.i,0,g)
o=f?12:14
o=A.p("Para cargas que n\xe3o possuem contrato de frete em PDF",g,g,g,g,g,A.S(g,g,w?B.aN:B.aG,g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
n=B.a7.ag(0.1)
m=A.v(20)
l=A.C(R.Aw,B.a7,g,16)
a0=A.A(g,A.aEr(s,A.cK(!1,B.P,!0,g,A.cO(!1,g,!0,new A.a_(B.E,A.N(A.a([r,B.bL,A.ae(A.W(A.a([p,B.bv,o,B.a2,A.A(g,A.N(A.a([l,B.aM,A.p("Cadastrar manualmente",g,g,g,g,g,A.S(g,g,B.a7,g,g,g,g,g,g,g,g,f?12:13,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aM,A.C(F.Ay,B.a7,g,12)],q),B.k,B.f,B.S,0,g),B.j,g,g,new A.H(n,g,g,m,g,g,B.m),g,g,g,B.ll,g,g,g)],q),B.y,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,d.gb1w(),g,g,g,g,g,g,g),B.j,B.M,0,g,g,g,g,g,B.aP),B.d7),B.j,g,g,new A.H(a0,g,u,v,t,g,B.m),g,g,B.aI,g,g,g,g)
v=d.c
v.toString
A.y(v)
v=A.a([B.l,B.l.ag(0.7)],x.O)
u=A.v(16)
t=B.h.ag(0.2)
s=A.v(8)
t=A.A(g,A.C(B.cu,B.h,g,f?20:24),B.j,g,g,new A.H(t,g,g,s,g,g,B.m),g,g,g,B.aJ,g,g,g)
s=A.p("Limites do servidor",g,g,g,g,g,A.S(g,g,B.h,g,g,g,g,g,g,g,g,f?14:16,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
r=f?12:13
r=A.p("\ud83d\udcc4 M\xe1ximo de 200 arquivos por upload",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,r,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
p=f?12:13
p=A.p("\ud83d\udcbe Tamanho m\xe1ximo por arquivo: 10 MB",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,p,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
o=f?12:13
v=A.A(g,A.N(A.a([t,B.N,A.ae(A.W(A.a([s,B.bv,r,p,A.p("\u26a1 Upload em lotes de 10 arquivos",g,g,g,g,g,A.S(g,g,B.h.ag(0.9),g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.y,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.H(g,g,g,u,g,new A.is(B.dp,B.eV,B.cp,v,g,g),B.m),g,g,g,B.E,g,g,g)
u=d.as
o=d.c
o.toString
w=A.y(o).ax.a===B.v
t=d.d
k=t.length<200&&!d.e
s=k?d.gb7t():g
r=f?140:180
if(k)p=B.l
else p=w?B.H:B.aN
p=A.aO(p,B.q,2)
o=A.v(16)
if(k)n=B.l.ag(0.05)
else n=w?B.A.ag(0.1):B.bN
m=f?48:64
if(k)l=B.l
else l=w?B.aG:B.aN
m=A.C(D.AU,l,g,m)
if(k)l="Clique para selecionar PDFs"
else l=d.e?"Upload em andamento...":"Limite m\xe1ximo de 200 arquivos atingido"
j=f?16:18
if(k)i=B.l
else i=w?B.fV:B.aG
j=A.p(l,g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,j,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
l=f?12:14
if(k)i=B.l.ag(0.7)
else i=w?B.aG:B.fV
s=A.a([A.hr(g,A.A(g,A.W(A.a([m,B.aZ,j,B.bv,A.p("M\xfaltiplos arquivos permitidos",g,g,g,g,g,A.S(g,g,i,g,g,g,g,g,g,g,g,l,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.aD,B.i,0,B.n),B.j,g,g,new A.H(n,g,p,o,g,g,B.m),g,r,g,g,g,g,g),B.K,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,s,g,g,g,g,g,g),B.T],q)
if(t.length!==0)B.d.S(s,A.a([d.aKn(a2),B.T],q))
if(t.length!==0){t=d.e
r=t?g:d.gbbd()
p=t?X.a2c:D.ah5
r=A.a([A.d6(A.e1(p,A.p(t?"PROCESSANDO...":"PROCESSAR ARQUIVOS",g,g,g,g,g,B.d1,g,g,g),r,A.c6(g,g,B.F,g,g,g,0,g,g,B.h,g,g,g,g,new A.am(A.v(12),B.o),g,g,g,g,g)),56,1/0),B.a2],q)
if(d.e)r.push(d.aJB(a2))
s.push(A.W(r,B.k,B.f,B.i,0,B.n))}if(d.e){t=d.c
t.toString
h=A.y(t)
w=h.ax.a===B.v
t=w?B.A:B.Y
r=A.v(12)
p=A.aO(B.l.ag(0.3),B.q,1)
o=A.N(A.a([A.p(d.y,g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.am,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),A.p(B.e.aT(d.r*100,1)+"%",g,g,g,g,g,A.S(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.eB,B.i,0,g)
n=d.r
m=w?B.H:B.ds
B.d.S(s,A.a([B.T,A.A(g,A.W(A.a([o,B.a2,V.c3r(m,g,g,8,n,new A.la(B.l,x.K)),B.a2,A.p("Processados: "+d.w+" de "+d.x+" arquivos",g,g,g,g,g,A.S(g,g,h.cy,g,g,g,g,g,g,g,g,13,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.f,B.i,0,B.n),B.j,g,g,new A.H(t,g,p,r,g,g,B.m),g,g,g,B.E,g,g,g)],q))}a0=A.a([a0,B.T,v,B.T,d.aoV(s,D.AU,u,new C.bNG(d),"Upload de Arquivos")],q)
if(d.f!=null){v=d.c
v.toString
A.y(v)
v=B.t.ag(0.1)
u=A.v(12)
t=A.aO(B.t.ag(0.3),B.q,1)
s=A.C(B.aw,B.t,g,20)
r=d.f
r.toString
B.d.S(a0,A.a([B.T,A.A(g,A.N(A.a([s,B.N,A.ae(A.p(r,g,g,g,g,g,A.S(g,g,B.t,g,g,g,g,g,g,g,g,14,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.H(v,g,t,u,g,g,B.m),g,g,g,B.E,g,g,g)],q))}if(d.Q.length!==0){v=d.at
B.d.S(a0,A.a([B.T,d.aoV(A.a([d.aKI(a2)],q),D.afR,v,new C.bNH(d),"Resultados")],q))}return A.cU(A.W(a0,B.bG,B.f,B.i,0,B.n),g,B.K,new A.aB(e,e,e,e),g,g,B.af)},
$S:317}
C.bNG.prototype={
$0(){var w=this.a
return w.q(new C.bNF(w))},
$S:0}
C.bNF.prototype={
$0(){var w=this.a
return w.as=!w.as},
$S:0}
C.bNH.prototype={
$0(){var w=this.a
return w.q(new C.bNE(w))},
$S:0}
C.bNE.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.bN7.prototype={
$0(){var w=this.a
w.q(new C.bN6(w))},
$S:0}
C.bN6.prototype={
$0(){this.a.z=!0},
$S:0}
C.bNl.prototype={
$1(d){var w=this.a.a
return new C.zY(w.c,w.d,w.e,w.f,null)},
$S:z+6}
C.bN9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null
if(e===10&&o.a.d.length>10){w=o.b?B.A:B.Y
v=A.v(12)
u=A.aO(B.l,B.q,1)
return A.A(n,A.bx(A.p("+ "+(o.a.d.length-10)+" arquivos...",n,n,n,n,n,A.S(n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,B.am,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n,n),B.j,n,n,new A.H(w,n,u,v,n,n,B.m),n,n,B.da,B.U,n,n,n)}if(e>=10)return B.b5
w=o.a
t=w.d[e]
v=o.b
u=v?B.A:B.Y
s=A.v(12)
r=A.aO(v?B.H:B.L,B.q,1)
q=B.t.ag(0.1)
p=A.v(8)
p=A.A(n,A.C(M.lG,B.t,n,24),B.j,n,n,new A.H(q,n,n,p,n,n,B.m),n,n,n,B.aJ,n,n,n)
q=x.p
q=A.a([p,B.N,A.ae(A.W(A.a([A.p(t.a,n,1,B.au,n,n,A.S(n,n,v?B.h:n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),B.cR,A.p(B.e.aT(t.c/1024/1024,2)+" MB",n,n,n,n,n,A.S(n,n,o.c.cy,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.y,B.f,B.i,0,B.n),1)],q)
if(!w.e)q.push(A.bh(n,n,n,A.C(B.cM,B.t,n,n),n,n,new C.bN8(w,e),n,n,n,n))
return A.A(n,A.N(q,B.k,B.f,B.i,0,n),B.j,n,n,new A.H(u,n,r,s,n,n,B.m),n,n,B.da,B.U,n,n,n)},
$S:60}
C.bN8.prototype={
$0(){return this.a.b64(this.b)},
$S:0}
C.bNk.prototype={
$1(d){var w=null,v=this.a,u=v.d.length,t=A.p("Todos os arquivos ("+u+")",w,w,w,w,w,w,w,w,w)
u=A.d6(K.kd(new C.bNi(v),u,w,!1),400,17976931348623157e292)
return A.dH(A.a([A.cF(D.aOR,new C.bNj(d),w)],x.p),w,u,w,w,t)},
$S:12}
C.bNi.prototype={
$2(d,e){var w=null,v=this.a.d[e],u=A.p(v.a,w,1,B.au,w,w,w,w,w,w)
return A.jF(!1,w,w,w,!0,w,w,w,!0,w,D.age,w,w,w,w,w,!1,w,w,w,w,A.p(B.e.aT(v.c/1024/1024,2)+" MB",w,w,w,w,w,w,w,w,w),w,u,w,w,w)},
$S:914}
C.bNj.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bNa.prototype={
$1(d){return d.b},
$S:z+1}
C.bNb.prototype={
$1(d){return!d.b},
$S:z+1}
C.bNc.prototype={
$2(d,e){var w,v,u,t=null,s=this.a.Q[e],r=this.b,q=r?B.A:B.Y,p=A.v(12),o=A.aO(r?B.H:B.L,B.q,1)
r=s.b
w=r?B.F.ag(0.1):B.t.ag(0.1)
v=A.v(8)
u=r?B.hO:B.aw
w=A.A(t,A.C(u,r?B.F:B.t,t,16),B.j,t,t,new A.H(w,t,t,v,t,t,B.m),t,t,t,B.fX,t,t,t)
v=x.p
u=A.a([A.p(s.a,t,1,B.au,t,t,A.S(t,t,r?B.F:B.t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v)
r=s.c
if(r!=null)B.d.S(u,A.a([B.cR,A.p(r,t,t,t,t,t,A.S(t,t,this.c.cy,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v))
return A.A(t,A.N(A.a([w,B.N,A.ae(A.W(u,B.y,B.f,B.i,0,B.n),1)],v),B.k,B.f,B.i,0,t),B.j,t,t,new A.H(q,t,o,p,t,t,B.m),t,t,B.da,B.U,t,t,t)},
$S:207}
C.bNo.prototype={
$0(){var w,v,u,t,s,r,q,p,o
for(u=this.c,t=u.length,s=this.a,r=this.b.d,q=0;p=u.length,q<p;u.length===t||(0,A.Q)(u),++q){w=u[q]
if(r.length>=200){s.a=s.a+(p-J.cfS(u,w))
break}if(w.e>10485760){++s.a
continue}if(w.c!=null){v=B.d.fz(r,new C.bNn(w))
if(!v){p=w.b
o=w.c
o.toString
r.push(new C.Fm(p,o,w.e));++s.b}else ++s.a}else ++s.a}},
$S:0}
C.bNn.prototype={
$1(d){var w=this.a
return d.a===w.b&&d.c===w.e},
$S:z+7}
C.bNp.prototype={
$0(){B.d.a4(this.a.Q)},
$S:0}
C.bNg.prototype={
$1(d){var w=null,v=A.p("Voc\xea est\xe1 prestes a carregar "+this.a.d.length+" arquivos. Isso pode consumir muita mem\xf3ria. Deseja continuar?",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(D.aQX,new C.bNe(d),w),A.dX(D.aNw,new C.bNf(d),A.c6(w,w,B.a7,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,v,w,w,D.aPe)},
$S:12}
C.bNe.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bNf.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bNm.prototype={
$0(){var w=this.a
B.d.iX(w.d,this.b)
B.d.a4(w.Q)},
$S:0}
C.bNd.prototype={
$0(){var w=this.a
B.d.a4(w.d)
B.d.a4(w.Q)},
$S:0}
C.bNr.prototype={
$0(){var w=this.a
w.e=!0
w.f=null
w.w=w.r=0
w.x=w.d.length
B.d.a4(w.Q)
w.z=!1
w.y="Iniciando upload..."},
$S:0}
C.bNs.prototype={
$0(){var w=this.a
w.y="Enviando lote "+(B.b.aQ(this.b,10)+1)+"/"+B.e.fM(w.d.length/10)+"..."},
$S:0}
C.bNt.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bNu.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bNv.prototype={
$1(d){return d.a},
$S:z+4}
C.bNw.prototype={
$0(){var w,v=this.a
v.Q=this.b
v.at=!0
w=this.c
v.y=w?"Upload cancelado":"Upload conclu\xeddo!"
v.r=w?v.r:1},
$S:0}
C.bNx.prototype={
$1(d){return d.d==="criado"},
$S:z+1}
C.bNy.prototype={
$1(d){return d.gaqy()==="erro"},
$S:z+1}
C.bNz.prototype={
$0(){var w=this.a
if(w.c!=null)w.q(new C.bNq(w))},
$S:14}
C.bNq.prototype={
$0(){this.a.ajf()},
$S:0}
C.bNA.prototype={
$0(){var w=this.a
w.z=w.e=!1},
$S:0}
C.bNB.prototype={
$0(){throw A.i(A.csa("Tempo limite excedido no upload do lote",null))},
$S:348}
C.bND.prototype={
$2$detalhe(d,e){var w,v,u,t,s,r,q,p=A.a([],x.U)
for(v=this.a,u=v.length,t=e==null,s=0;s<v.length;v.length===u||(0,A.Q)(v),++s){w=v[s]
r=w.a
q=t?C.IP(d):e
J.dp(p,new C.iS(r,!1,q,"erro",d,null,B.aS,null))}return p},
$1(d){return this.$2$detalhe(d,null)},
$S:z+8}
C.bNC.prototype={
$1(d){return d.a},
$S:z+4}
C.bNh.prototype={
$0(){this.a.f=this.b},
$S:0}
C.aWH.prototype={
$2(d,e){var w=this.a
w.a=w.a+(74+B.bF.cK(this.b.aZK(d,e)).length+B.bF.cK(e).length+2)},
$S:76};(function installTearOffs(){var w=a._instance_0u
w(C.W_.prototype,"gaLq","G4",0)
var v
w(v=C.Zk.prototype,"gaJe","Z5",2)
w(v,"gaNt","Ol",0)
w(v,"gaRU","GT",0)
w(v=C.a0f.prototype,"gb1w","Qn",2)
w(v,"gb1a","b1b",2)
w(v,"gb7t","Ck",0)
w(v,"gb07","ajf",2)
w(v,"gbbd","yC",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.Y,[C.zY,C.D3,C.yw])
v(A.aa,[C.W_,C.Zk,C.axV])
v(A.d9,[C.bfA,C.bfB,C.bfC,C.bfF,C.bfD,C.bfI,C.bHK,C.bHM,C.bHQ,C.bNG,C.bNF,C.bNH,C.bNE,C.bN7,C.bN6,C.bN8,C.bNj,C.bNo,C.bNp,C.bNe,C.bNf,C.bNm,C.bNd,C.bNr,C.bNs,C.bNt,C.bNu,C.bNw,C.bNz,C.bNq,C.bNA,C.bNB,C.bNh])
v(A.dg,[C.bfE,C.bfG,C.bfH,C.bfJ,C.bfK,C.bfL,C.bfM,C.bfP,C.bfN,C.bfO,C.bfQ,C.aZR,C.bHJ,C.bHN,C.bHO,C.bHL,C.bNl,C.bNk,C.bNa,C.bNb,C.bNn,C.bNg,C.bNv,C.bNx,C.bNy,C.bND,C.bNC])
v(A.I,[C.iS,C.Fm,C.adP,C.b3Q,C.b3O])
v(A.fd,[C.bHP,C.bNI,C.bN9,C.bNi,C.bNc,C.aWH])
u(C.a0f,C.axV)
u(C.aWG,A.Ft)
w(C.axV,A.cn)})()
A.dF(b.typeUniverse,JSON.parse('{"zY":{"Y":[],"o":[]},"W_":{"aa":["zY"]},"D3":{"Y":[],"o":[]},"Zk":{"aa":["D3"]},"yw":{"Y":[],"o":[]},"a0f":{"aa":["yw"]}}'))
var y={g:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary",b:'Formato inv\xe1lido. Use "Cidade/UF" (ex: S\xe3o Paulo/SP, Guajar\xe1-Mirim/RO)'}
var x=(function rtii(){var w=A.X
return{K:w("la<P>"),C:w("w<Fm>"),V:w("w<aT>"),O:w("w<P>"),e:w("w<adP>"),U:w("w<iS>"),s:w("w<f>"),E:w("w<d1>"),p:w("w<o>"),r:w("w<iZ>"),t:w("w<z>"),w:w("aY<ft>"),D:w("L<iS>"),j:w("L<@>"),L:w("L<z>"),P:w("V<f,@>"),f:w("V<@,@>"),l:w("ke"),a:w("bC"),d:w("xA"),_:w("yd"),N:w("f"),h:w("q7<f,f>"),y:w("du<f>"),X:w("oA<L<z>>"),q:w("fb"),v:w("J"),z:w("@"),S:w("z"),Q:w("I?"),n:w("b4"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a5F=new A.aE(0,760,0,720)
D.GL=new A.P(1,0.39215686274509803,0.4549019607843137,0.5450980392156862,B.r)
D.abK=new A.bJ(1e4)
D.acz=new A.aB(10,5,10,5)
D.acB=new A.aB(12,0,12,8)
D.af2=new A.ab(58611,"MaterialIcons",!1)
D.AU=new A.ab(61284,"MaterialIcons",!1)
D.afv=new A.ab(61528,"MaterialIcons",!1)
D.afN=new A.ab(62224,"MaterialIcons",!1)
D.afR=new A.ab(62463,"MaterialIcons",!1)
D.age=new A.bl(M.lG,null,B.t,null,null)
D.afe=new A.ab(58913,"MaterialIcons",!1)
D.agH=new A.bl(D.afe,null,null,null,null)
D.agN=new A.bl(W.jZ,18,null,null,null)
D.afa=new A.ab(58771,"MaterialIcons",!1)
D.ah4=new A.bl(D.afa,null,null,null,null)
D.ah5=new A.bl(D.AU,null,null,null,null)
D.ahn=new A.bl(B.k_,null,null,null,null)
D.ahz=new A.bl(A3.J0,null,B.h,null,null)
D.K0=w([13,10],x.t)
D.at1=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.aQQ=new A.a7("Cadastro Manual",null,null,null,null,null,null,null,null,null,null)
D.anz=w([N.Ja,B.W,D.aQQ],x.p)
D.aEi=new A.lw(B.br,B.f,B.i,B.k,null,B.n,null,0,D.anz,null)
D.aNU=new A.a7("Contrato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHB=new A.fP(D.aNU,B.ci,null,null,null,null,null,null,B.an,null,null,null,null,B.ao,!1,null,null,null,B.w,null)
D.aMb=new A.Z(!0,null,null,null,null,null,20,B.R,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNt=new A.a7("Exportar log",null,null,null,null,null,null,null,null,null,null)
D.aNw=new A.a7("CONTINUAR",null,null,null,null,null,null,null,null,null,null)
D.aOc=new A.a7("Enviar log ao suporte",null,null,null,null,null,null,null,null,null,null)
D.aOP=new A.a7("Limpar todos",null,null,null,null,null,null,null,null,null,null)
D.aOR=new A.a7("FECHAR",null,null,null,null,null,null,null,null,null,null)
D.aPe=new A.a7("Muitos arquivos",null,null,null,null,null,null,null,null,null,null)
D.aQ_=new A.a7("Exce\xe7\xe3o",null,Q.oW,null,null,null,null,null,null,null,null)
D.aQo=new A.a7("Use este formul\xe1rio para cadastrar manualmente contratos que n\xe3o foram processados automaticamente via upload de PDF.\n\nTodos os campos marcados com * s\xe3o obrigat\xf3rios.\n\nA data padr\xe3o \xe9 a atual, mas pode ser alterada conforme necess\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.aQJ=new A.a7("CANCELAR UPLOAD",null,null,null,null,null,null,null,null,null,null)
D.aQU=new A.a7("Compartilhar arquivo",null,null,null,null,null,null,null,null,null,null)
D.aQX=new A.a7("CANCELAR",null,null,null,null,null,null,null,null,null,null)
D.aR_=new A.a7("Cadastrar",null,B.az,null,null,null,null,null,null,null,null)
D.aR4=new A.a7("Upload de Contratos",null,B.b4,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cLy","bU0",()=>A.az("\\r\\n|\\r|\\n",!0,!1,!1))
w($,"cHq","cc6",()=>A.bWP(null))
w($,"cKx","c_j",()=>A.az("^[\\x00-\\x7F]+$",!0,!1,!1))
w($,"cIu","ccL",()=>new C.b3Q($.ccK()))})()};
(a=>{a["m8FHtHoQYvF3uXn8Iilu/xBAC5w="]=a.current})($__dart_deferred_initializers__);