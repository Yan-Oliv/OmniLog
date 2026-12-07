((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,C={zZ:function zZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},W2:function W2(d){var _=this
_.d=d
_.z=_.y=_.x=_.w=_.r=_.f=_.e=$
_.Q=null
_.at=_.as=$
_.ax=!1
_.c=_.a=_.ay=null},bfG:function bfG(d){this.a=d},bfH:function bfH(d,e){this.a=d
this.b=e},bfI:function bfI(d){this.a=d},bfL:function bfL(d){this.a=d},bfK:function bfK(){},bfJ:function bfJ(d){this.a=d},bfM:function bfM(){},bfN:function bfN(){},bfP:function bfP(){},bfQ:function bfQ(){},bfR:function bfR(){},bfS:function bfS(){},bfV:function bfV(d){this.a=d},bfT:function bfT(){},bfU:function bfU(d){this.a=d},bfW:function bfW(d){this.a=d},bfO:function bfO(d){this.a=d},
cqd(d,e,f,g,h,i,j,k){var w,v
if(j==null)w=k?"criado":"erro"
else w=j
if(d==null)v=k?"salvo":"erro_desconhecido"
else v=d
return new C.iS(i,k,h,w,v,e,f,g)},
cqe(d,e){var w,v,u,t,s,r,q,p="correcoes",o=null,n=A.a([],x.s),m=J.S(d)
if(x.j.b(m.h(d,p)))for(w=J.b7(m.h(d,p)),v=x.f;w.v();){u=w.gN(w)
if(v.b(u)){t=J.S(u)
n.push(A.d(t.h(u,"campo"))+": "+A.d(t.h(u,"antes"))+" \u2192 "+A.d(t.h(u,"depois")))}}w=A.bR(m.h(d,"mensagem"))
s=w==null?o:B.c.a_(w)
w=m.h(d,"arquivo")
w=w==null?o:J.J(w)
if(w==null)w="Desconhecido"
v=J.h(m.h(d,"sucesso"),!0)
t=s==null||s.length===0?o:s
r=m.h(d,"status")
r=r==null?o:J.J(r)
q=m.h(d,"codigo")
q=q==null?o:J.J(q)
m=m.h(d,"contratante")
return C.cqd(q,m==null?o:J.J(m),n,e,t,w,r,v)},
IR(d){switch(d){case"sessao_expirada":return"Sua sess\xe3o expirou. Fa\xe7a login novamente e reenvie este arquivo."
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
cpZ(d,e,f,g,h,i,j){var w=null
return A.dw(w,w,!1,w,new C.aZY(f,h,j,i,g,e),d,w,!0,x.H)},
iS:function iS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
D4:function D4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aZY:function aZY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Zn:function Zn(d){var _=this
_.d=d
_.e=!1
_.f=null
_.r=!1
_.c=_.a=null},
bHQ:function bHQ(d){this.a=d},
bHW:function bHW(d,e){this.a=d
this.b=e},
bHU:function bHU(){},
bHV:function bHV(d,e){this.a=d
this.b=e},
bHR:function bHR(d){this.a=d},
bHS:function bHS(){},
bHT:function bHT(d,e){this.a=d
this.b=e},
bHX:function bHX(d){this.a=d},
csy(d,e,f,g){return new C.yw(e,f,g,d,null)},
Fo:function Fo(d,e,f){this.a=d
this.b=e
this.c=f},
yw:function yw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a0i:function a0i(d,e,f,g){var _=this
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
bNP:function bNP(d){this.a=d},
bNN:function bNN(d){this.a=d},
bNM:function bNM(d){this.a=d},
bNO:function bNO(d){this.a=d},
bNL:function bNL(d){this.a=d},
bNe:function bNe(d){this.a=d},
bNd:function bNd(d){this.a=d},
bNs:function bNs(d){this.a=d},
bNg:function bNg(d,e,f){this.a=d
this.b=e
this.c=f},
bNf:function bNf(d,e){this.a=d
this.b=e},
bNr:function bNr(d){this.a=d},
bNp:function bNp(d){this.a=d},
bNq:function bNq(d){this.a=d},
bNh:function bNh(){},
bNi:function bNi(){},
bNj:function bNj(d,e,f){this.a=d
this.b=e
this.c=f},
bNv:function bNv(d,e,f){this.a=d
this.b=e
this.c=f},
bNu:function bNu(d){this.a=d},
bNw:function bNw(d){this.a=d},
bNn:function bNn(d){this.a=d},
bNl:function bNl(d){this.a=d},
bNm:function bNm(d){this.a=d},
bNt:function bNt(d,e){this.a=d
this.b=e},
bNk:function bNk(d){this.a=d},
bNy:function bNy(d){this.a=d},
bNz:function bNz(d,e){this.a=d
this.b=e},
bNA:function bNA(d,e){this.a=d
this.b=e},
bNB:function bNB(d,e){this.a=d
this.b=e},
bNC:function bNC(){},
bND:function bND(d,e,f){this.a=d
this.b=e
this.c=f},
bNE:function bNE(){},
bNF:function bNF(){},
bNG:function bNG(d){this.a=d},
bNx:function bNx(d){this.a=d},
bNH:function bNH(d){this.a=d},
bNI:function bNI(){},
bNK:function bNK(d){this.a=d},
bNJ:function bNJ(){},
bNo:function bNo(d,e){this.a=d
this.b=e},
ay0:function ay0(){},
adT:function adT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
coE(d,e){var w=x.N,v=A.a([],x.e),u=$.a2R()
if(!u.b.test(d))A.af(A.dR(d,"method","Not a valid method"))
return new C.aWN(A.C(w,w),v,d,e,A.pp(new A.zJ(),new A.zK(),w,w))},
aWN:function aWN(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.c=null
_.e=_.d=!0
_.f=5
_.r=h
_.w=!1},
aWO:function aWO(d,e){this.a=d
this.b=e},
b3X:function b3X(d){this.a=d},
b3V:function b3V(d,e,f,g){var _=this
_.a=d
_.c=e
_.r=f
_.w=g}},D,O,P,Q,R,F,H,E,I,S,L,T,U,G,K,V,M,W,X,Y,Z,A_,A0,A1,A2,A3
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
I=c[76]
S=c[65]
L=c[56]
T=c[135]
U=c[35]
G=c[149]
K=c[77]
V=c[157]
M=c[138]
W=c[156]
X=c[79]
Y=c[97]
Z=c[150]
A_=c[117]
A0=c[151]
A1=c[152]
A2=c[90]
A3=c[88]
C.zZ.prototype={
a0(){return new C.W2(new A.aY(null,x.w))}}
C.W2.prototype={
ai(){var w,v,u=this
u.aG()
w=A.fq("dd/MM/yyyy",null).cY(new A.aj(Date.now(),0,!1))
v=$.ag()
u.e=new A.ac(new A.cp(w,B.co,B.aR),v)
u.f=new A.ac(B.q,v)
u.r=new A.ac(B.q,v)
u.w=new A.ac(B.q,v)
u.x=new A.ac(B.q,v)
u.y=new A.ac(B.q,v)
u.z=new A.ac(B.q,v)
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
adw(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?B.aw:B.b6,B.h,u,u),B.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),B.k,B.f,B.i,0,u)
v=e?B.t:B.F
t.bH(A.c2(u,u,u,v,B.an,B.w,u,w,u,B.aQ,u,u,u,u,u,u,u,new A.am(A.u(8),B.o),u,u))},
aLp(d){return this.adw(d,!1)},
G2(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$G2=A.j(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:if(!q.d.gZ().eE()){w=1
break}q.q(new C.bfG(q))
t=4
p=A.aH("https://api-omnilog.omnyatech.com.br/api/contratos",0,null)
e=q.e
e===$&&A.b()
o=e.a.a
try{if(J.d5(o,"/")){n=J.Mg(o,"/")
if(J.aP(n)===3)o=J.e(n,2)+"-"+J.e(n,1)+"-"+J.e(n,0)}}catch(a7){o=A.fq("yyyy-MM-dd",null).cY(new A.aj(Date.now(),0,!1))}e=q.as
e===$&&A.b()
m=q.ND(e.a.a)
e=q.at
e===$&&A.b()
l=q.ND(e.a.a)
if(m<=0){k=A.au("Frete Motorista deve ser maior que zero")
throw A.i(k)}if(l<=0){k=A.au("Frete Empresa deve ser maior que zero")
throw A.i(k)}e=x.N
k=A.C(e,x.Q)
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
return A.c(A.f5(p,B.O.hC(j),e),$async$G2)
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
return A.c(A.dD(q.a.c,"contratos","Contrato cadastrado manualmente: CTE "+k+", Motorista "+e+", Empresa "+a1+" por "+a3,"contrato_cadastro",a2,a3,a4,null,a0,null),$async$G2)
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
h=a5==null?h:a5}catch(a7){}k=A.au(h)
throw A.i(k)
case 9:r.push(6)
w=5
break
case 4:t=3
a6=s.pop()
f=A.M(a6)
q.q(new C.bfH(q,f))
k=q.ay
k.toString
q.adw(k,!0)
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.q(new C.bfI(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$G2,v)},
ND(d){var w,v,u,t,s
if(d.length===0)return 0
w=A.aS(d,"R$","")
v=A.aS(w," ","")
if(B.c.p(v,",")){u=v.split(",")
t=u[0]
s=u[1]
w=A.kS(A.aS(t,".","")+"."+s)
return w==null?0:w}else if(B.c.p(v,".")){w=A.kS(A.aS(v,",",""))
return w==null?0:w}else{w=A.kS(v)
return w==null?0:w}},
NC(d,e,f,g,h,i,j){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.c
k.toString
w=A.y(k).ax.a===B.v
k=w?B.h:l
k=A.R(l,l,k,l,l,l,l,l,l,l,l,l,l,l,B.aa,l,l,!0,l,l,l,l,l,l,l,l)
v=A.R(l,l,w?B.aN:B.aF,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l)
u=A.B(f,w?B.bA:B.l,l,l)
t=A.p("*",l,l,l,l,l,A.R(l,l,B.t,l,l,l,l,l,l,l,l,16,l,l,B.R,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
s=A.u(12)
r=w?B.H:B.L
q=A.u(12)
p=w?B.H:B.L
o=A.u(12)
n=w?B.bA:B.l
m=w?B.A:B.Z
return A.A(l,A.cy(!0,!1,d,A.bu(l,new A.ej(4,s,new A.aT(r,1,B.p,-1)),l,l,l,l,l,l,!0,new A.ej(4,q,new A.aT(p,1,B.p,-1)),l,l,l,l,l,m,!0,l,l,l,l,new A.ej(4,o,new A.aT(n,2,B.p,-1)),l,l,l,l,l,l,l,l,l,e,l,l,l,l,l,l,l,v,i,!0,!0,!1,l,u,l,l,l,l,l,l,new A.a_(B.U,t,l),l,l,l,l,l),!0,l,!1,l,l,g,l,h,l,1,l,!1,l,l,l,l,l,!1,l,k,B.Q,B.a5,l,j),B.j,l,l,l,l,l,B.aI,l,l,l,l)},
aLo(d,e,f,g,h){return this.NC(d,e,f,null,null,g,h)},
Zl(d,e,f,g,h,i){return this.NC(d,null,e,f,g,h,i)},
adv(d,e,f,g,h){return this.NC(d,null,e,f,null,g,h)},
Zk(d,e,f,g,h,i){return this.NC(d,e,f,g,null,h,i)},
I(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.y(d).ax.a===B.v,l=m?B.aG:B.Z,k=m?B.am:B.h,j=m?B.h:B.l,i=A.p("Novo Contrato",n,n,n,n,n,A.R(n,n,m?B.h:B.l,n,n,n,n,n,n,n,n,20,n,n,B.aj,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),h=x.p
i=A.cB(A.a([A.bj(n,n,n,A.B(B.cv,m?B.aN:B.aF,n,n),n,n,new C.bfL(d),n,n,n,n)],h),k,n,!1,0,j,n,n,i,n)
if(o.ax){k=m?B.bA:B.l
k=A.Nb(n,n,n,new A.lb(k,x.K))
k=A.bx(A.W(A.a([k,B.T,A.p("Cadastrando contrato...",n,n,n,n,n,A.R(n,n,m?B.aN:B.aF,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.k,B.aD,B.i,0,B.n),n,n)}else{k=B.l.af(0.1)
j=A.u(16)
w=A.aO(B.l.af(0.3),B.p,1)
v=B.l.af(0.2)
u=A.u(12)
u=A.A(n,A.B(D.afI,B.l,n,24),B.j,n,n,new A.G(v,n,n,u,n,n,B.m),n,n,n,F.nD,n,n,n)
v=A.p("Cadastro Manual",n,n,n,n,n,A.R(n,n,B.l,n,n,n,n,n,n,n,n,16,n,n,B.R,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
k=A.A(n,A.N(A.a([u,B.bL,A.ae(A.W(A.a([v,B.bs,A.p("Preencha os dados do contrato manualmente",n,n,n,n,n,A.R(n,n,m?B.aN:B.aF,n,n,n,n,n,n,n,n,13,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],h),B.z,B.f,B.i,0,B.n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,w,j,n,n,B.m),n,n,F.Hp,B.E,n,n,n)
j=o.e
j===$&&A.b()
j=A.ae(o.aLo(j,"dd/mm/aaaa",T.iC,"Data Emiss\xe3o *",new C.bfM()),1)
w=o.f
w===$&&A.b()
v=x.E
w=A.N(A.a([j,B.bL,A.ae(o.Zl(w,E.IE,A.a([$.j3()],v),B.bn,"CTE *",new C.bfN()),1)],h),B.k,B.f,B.i,0,n)
j=o.r
j===$&&A.b()
j=o.adv(j,B.hQ,A.a([new I.ci()],v),"Motorista *",new C.bfP())
u=o.w
u===$&&A.b()
u=o.Zk(u,"ABC1D23 ou ABC1234",B.nN,A.a([new I.ci(),new A.iO(7,n)],v),"Placa",new C.bfQ())
t=o.x
t===$&&A.b()
t=A.ae(o.Zk(t,"ex: Uberaba/MG",E.qD,A.a([new H.Ab()],v),"Origem *",new C.bfR()),1)
s=o.y
s===$&&A.b()
s=A.N(A.a([t,B.bL,A.ae(o.Zk(s,"ex: S\xe3o Paulo/SP",E.qD,A.a([new H.Ab()],v),"Destino *",new C.bfS()),1)],h),B.k,B.f,B.i,0,n)
t=o.Q
r=o.z
r===$&&A.b()
r=o.adv(r,E.nM,A.a([new I.ci()],v),"Empresa *",new C.bfT())
q=o.as
q===$&&A.b()
q=A.ae(o.Zl(q,E.AP,A.a([new L.kG()],v),B.bn,"Frete Motorista (R$) *",new C.bfU(o)),1)
p=o.at
p===$&&A.b()
v=A.a([k,w,j,u,s,new S.m0(t,new C.bfV(o),16,!0,n),r,A.N(A.a([q,B.bL,A.ae(o.Zl(p,E.AE,A.a([new L.kG()],v),B.bn,"Frete Empresa (R$) *",new C.bfW(o)),1)],h),B.k,B.f,B.i,0,n)],h)
k=o.ay
if(k!=null){j=m?B.l8:B.l7
w=A.u(8)
u=A.aO(m?B.hE:B.z5,B.p,1)
t=A.B(B.aw,m?B.dt:B.t,n,n)
B.d.S(v,A.a([B.eD,A.A(n,A.N(A.a([t,B.W,A.ae(A.p(k,n,n,n,n,n,A.R(n,n,m?B.dt:B.t,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(j,n,u,w,n,n,B.m),n,n,n,B.U,n,n,n)],h))}v.push(B.mJ)
k=m?B.aF:B.aN
k=A.py(n,n,n,n,n,n,n,n,n,n,n,n,B.f1,n,new A.am(A.u(12),B.o),new A.aT(k,1,B.p,-1),n,n,n,n)
v.push(A.N(A.a([A.ae(A.I0(A.p("Cancelar",n,n,n,n,n,A.R(n,n,m?B.aN:B.H,n,n,n,n,n,n,n,n,16,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),new C.bfO(d),k),1),B.bL,A.ae(A.dX(D.aRk,o.gaLq(),A.c6(n,n,B.F,n,n,n,n,n,n,B.h,n,n,B.f1,n,new A.am(A.u(12),B.o),n,n,n,n,n)),1)],h),B.k,B.f,B.i,0,n))
v.push(B.eD)
k=m?B.am:B.bN
j=A.u(8)
w=A.B(B.cv,m?B.aN:B.aF,n,20)
v.push(A.A(n,A.N(A.a([w,B.W,A.ae(A.p("Os valores devem ser informados em Reais (R$). Use v\xedrgula para os centavos (ex: 1.500,50).",n,n,n,n,n,A.R(n,n,m?B.aN:B.aF,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),1)],h),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(k,n,n,j,n,n,B.m),n,n,n,B.U,n,n,n))
k=A.cU(A.eh(n,A.W(v,B.bG,B.f,B.i,0,B.n),o.d),n,B.K,B.bl,n,n,B.af)}return A.cm(i,l,k,n,n,n)}}
C.iS.prototype={
gaqy(){var w=this.d
if(w==="pendente_ia")return"analise"
if(this.e==="ja_lancado")return"ja_lancado"
if(w==="atualizado")return"corrigido"
if(this.b)return"salvo"
return"erro"}}
C.D4.prototype={
a0(){return new C.Zn(new A.aj(Date.now(),0,!1))}}
C.Zn.prototype={
tB(d){var w=this.a.c,v=A.a9(w).i("at<1>")
w=A.H(new A.at(w,new C.bHQ(d),v),v.i("r.E"))
return w},
ga2I(){var w=A.a([],x.s),v=new C.bHW(this,w)
v.$2("salvo","salvo(s)")
v.$2("corrigido","corrigido(s)")
v.$2("ja_lancado","j\xe1 lan\xe7ado(s)")
v.$2("analise","em an\xe1lise pela IA")
v.$2("erro","com erro")
return B.d.bi(w,", ")+" \u2014 total "+this.a.c.length},
a0o(){var w=this,v="RELAT\xd3RIO DE UPLOAD DE CONTRATOS \u2014 OmnyaLog\n",u=new A.ds(""),t=A.fq("dd/MM/yyyy HH:mm:ss",null),s=w.a.c,r=x.y,q=A.f0(new A.du(new A.a0(s,new C.bHU(),A.a9(s).i("a0<1,f?>")),r),r.i("r.E"))
u.a=v
r=v+("Gerado em: "+t.cY(w.d)+"\n")
u.a=r
s=w.a
s=u.a=r+("Usu\xe1rio: "+s.e+" (ID "+s.f+", perfil "+s.r+")\n")
if(q.a!==0){s+="Lote(s) no servidor: "+q.bi(0,", ")+"\n"
u.a=s}if(w.a.w)s=u.a=s+"ATEN\xc7\xc3O: upload cancelado pelo usu\xe1rio antes do fim.\n"
s+="Resumo: "+w.ga2I()+"\n"
u.a=s
r=window.navigator.userAgent
r.toString
u.a=s+("Navegador/plataforma: "+r+"\n")
r=new C.bHV(w,u)
r.$3("COM ERRO","erro","ERRO")
r.$3("EM AN\xc1LISE PELA IA","analise","IA")
r.$3("CORRIGIDOS (j\xe1 lan\xe7ados, dados atualizados pelo PDF)","corrigido","OK")
r.$3("J\xc1 LAN\xc7ADOS (sem altera\xe7\xe3o)","ja_lancado","OK")
r.$3("SALVOS","salvo","OK")
r=u.a
return r.charCodeAt(0)==0?r:r},
ajG(){var w,v,u,t,s,r,q=this,p=q.tB("erro"),o=q.d,n="Ol\xe1! Segue o log do upload de contratos do OmnyaLog.\n"+("Usu\xe1rio: "+q.a.e+" \u2014 "+A.fq("dd/MM/yyyy HH:mm",null).cY(o)+"\n")+("Resumo: "+q.ga2I()+"\n")
if(p.length!==0){n+="\nArquivos com erro:\n"
for(w=A.h7(p,0,A.ib(12,"count",x.S),A.a9(p).c),v=w.$ti,w=new A.c7(w,w.gu(0),v.i("c7<ar.E>")),v=v.i("ar.E");w.v();n=u){u=w.d
if(u==null)u=v.a(u)
t=u.a
s=u.c
u=s==null?C.IR(u.e):s
u=n+("\u2022 "+t+": "+u+"\n")}w=p.length
if(w>12)n+="\u2022 ... e mais "+(w-12)+" (ver arquivo de log)\n"}o=n+"\n"+("Arquivo completo: "+("log-upload-contratos-"+A.fq("yyyyMMdd-HHmmss",null).cY(o)+".txt")+" (vou anexar aqui; uma c\xf3pia tamb\xe9m foi enviada ao seu e-mail).\n")
r=o.charCodeAt(0)==0?o:o
return r.length>3000?B.c.ad(r,0,2990)+"\u2026":r},
Z3(){var w,v,u,t=(self.URL||self.webkitURL).createObjectURL(H.c0o([new Uint8Array(A.bX(B.bF.cK(this.a0o())))],"text/plain;charset=utf-8"))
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
B.a4I.iK(v);(self.URL||self.webkitURL).revokeObjectURL(t)},
Oj(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Oj=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=$.ccT()
q=new Uint8Array(A.bX(B.bF.cK(s.a0o())))
p=s.d
o=A.fq("yyyyMMdd-HHmmss",null).cY(p)
A.AG(0,0,!1)
o=new A.iZ("text/plain","log-upload-contratos-"+o+".txt",$,null)
q=o.aOf(q,"text/plain")
o.f=q
o.c=b.G.URL.createObjectURL(q)
o=A.a([o],x.r)
p=A.a(["log-upload-contratos-"+A.fq("yyyyMMdd-HHmmss",null).cY(p)+".txt"],x.s)
w=6
return A.c(r.mI(0,new C.b3V(s.ajG(),"Log de upload de contratos \u2014 OmnyaLog",o,p)),$async$Oj)
case 6:u=1
w=5
break
case 3:u=2
m=t.pop()
s.Z3()
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Oj,v)},
GR(){return this.aRY()},
aRY(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$GR=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i={}
if(r.e){w=1
break}r.Z3()
q=X.iC(A.aH("https://wa.me/5564992927107?text="+A.iB(2,r.ajG(),B.aV,!1),0,null),Y.dM)
r.q(new C.bHR(r))
i.a=null
i.b=!1
t=4
o=A.aH("https://api-omnilog.omnyatech.com.br/api/contratos/processar/log-suporte",0,null)
n=x.N
m=A.D(["Authorization","Bearer "+r.a.d,"Content-Type","application/json","Accept","application/json"],n,n)
l=r.a.c
k=x.y
w=7
return A.c(A.f5(o,B.O.hC(A.D(["lote_id",A.f0(new A.du(new A.a0(l,new C.bHS(),A.a9(l).i("a0<1,f?>")),k),k.i("r.E")).bi(0,","),"resumo",r.ga2I(),"conteudo",r.a0o()],n,n)),m).jX(0,G.jQ),$async$GR)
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
return A.c(q,$async$GR)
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
break}r.q(new C.bHT(i,r))
case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$GR,v)},
I(d){var w,v,u,t=this,s=null,r="Corrigidos",q="corrigido",p="ja_lancado",o="Com erro",n=A.aW(d,s,x.l).w.a.a<600,m=t.tB("erro"),l=n?12:40,k=A.u(16),j=m.length===0,i=j?G.AV:D.ag_
i=A.B(i,j?B.F:B.t,s,28)
j=x.p
i=A.a([A.N(A.a([i,A3.oQ,A.ae(A.p(t.a.w?"Upload cancelado \u2014 relat\xf3rio parcial":"Relat\xf3rio do upload",s,s,s,s,s,D.aMv,s,s,s),1)],j),B.k,B.f,B.i,0,s),B.aZ,A.i8(B.cq,A.a([t.Gl("Salvos",t.tB("salvo").length,B.F),t.Gl(r,t.tB(q).length,B.l),t.Gl("J\xe1 lan\xe7ados",t.tB(p).length,D.GO),t.Gl("Em an\xe1lise (IA)",t.tB("analise").length,B.a7),t.Gl(o,m.length,B.t)],j),8,8),B.aZ,new A.h0(1,B.cK,A.n2(A.a([t.a2T(o,"erro",B.t,B.aw,!0),t.a2S("Em an\xe1lise pela IA","analise",B.a7,G.Iv),t.a2S(r,q,B.l,D.aff),t.a2T("Salvos","salvo",B.F,B.b6,m.length===0),t.a2S("J\xe1 lan\xe7ados (sem altera\xe7\xe3o)",p,D.GO,Z.qJ)],j),s,s,!0),s)],j)
if(t.f!=null){w=(t.r?B.a7:B.F).af(0.1)
v=A.u(8)
u=t.f
u.toString
B.d.S(i,A.a([B.xI,A.A(s,A.p(u,s,s,s,s,s,A_.oW,s,s,s),B.j,s,s,new A.G(w,s,s,v,s,s,B.m),s,s,s,F.nD,s,s,s)],j))}i.push(G.a2p)
j=A.a([A.fD(D.ahD,D.aNO,t.gaJe(),s)],j)
if(n)j.push(A.fD(D.ahk,D.aRe,t.gaNt(),s))
w=t.e?s:t.gaRX()
v=A.c6(s,s,A0.hF,s,s,s,s,s,s,B.h,s,s,s,s,s,s,s,s,s,s)
j.push(A.e0(t.e?G.a2n:D.agX,D.aOx,w,v))
j.push(A.p9(B.Ef,new C.bHX(d)))
i.push(A.i8(B.a3X,j,8,8))
return A.aIQ(s,s,new A.dx(D.a5P,new A.a_(B.bl,A.W(i,B.bG,B.f,B.S,0,B.n),s),s),s,s,s,new A.ax(l,24,l,24),B.Dx,s,new A.am(k,B.o),s)},
Gl(d,e,f){var w=null,v=e>0,u=f.af(v?0.12:0.04),t=A.u(20),s=A.aO(f.af(v?0.4:0.15),B.p,1)
return A.A(w,A.p(d+": "+e,w,w,w,w,w,A.R(w,w,v?f:f.af(0.6),w,w,w,w,w,w,w,w,13,w,w,B.aj,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.j,w,w,new A.G(u,w,s,t,w,w,B.m),w,w,w,D.acJ,w,w,w)},
a2T(d,e,f,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=this.tB(e)
if(g.length===0)return B.b5
w=A.u(10)
v=f.af(0.3)
u=A.B(a0,f,h,h)
t=A.p(d+" ("+g.length+")",h,h,h,h,h,A.R(h,h,f,h,h,h,h,h,h,h,h,h,h,h,B.aj,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
s=x.p
r=A.a([],s)
for(q=g.length,p=e==="erro",o=0;o<g.length;g.length===q||(0,A.Q)(g),++o){n=g[o]
m=A.B(p?B.cM:B.hP,f,h,16)
l=A.p(n.a,h,h,h,h,h,B.mN,h,h,h)
k=n.c
if(k==null)k=C.IR(n.e)
j=this.c
j.toString
j=A.y(j)
l=A.a([l,A.p(k,h,h,h,h,h,new A.X(!0,j.cy,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],s)
for(k=n.r,j=k.length,i=0;i<k.length;k.length===j||(0,A.Q)(k),++i)l.push(A.p("\u2022 "+k[i],h,h,h,h,h,A1.jp,h,h,h))
r.push(new A.a_(F.Ht,A.N(A.a([m,B.W,new A.eM(1,B.c_,A.W(l,B.z,B.f,B.i,0,B.n),h)],s),B.z,B.f,B.i,0,h),h))}return A.ii(A.tP(r,D.acM,h,a1,h,u,h,h,t),h,h,0,B.d9,new A.am(w,new A.aT(v,1,B.p,-1)))},
a2S(d,e,f,g){return this.a2T(d,e,f,g,!1)}}
C.Fo.prototype={}
C.yw.prototype={
a0(){return new C.a0i(A.a([],x.C),A.a([],x.U),null,null)}}
C.a0i.prototype={
I(d){var w=null,v=A.y(d)
return A.cm(A.cB(w,v.ax.a===B.v?B.aG:B.h,w,w,0,w,w,w,D.aRp,w),v.fx,A.lq(new C.bNP(this)),w,w,w)},
aJB(d){var w=null
return A.d1(A.rd(O.B6,D.aR3,new C.bNe(this),A.py(w,w,w,w,w,w,w,w,w,B.t,w,w,w,w,new A.am(A.u(12),B.o),new A.aT(B.t,1,B.p,-1),w,w,w,w)),48,1/0)},
Ql(){var w=0,v=A.n(x.H),u=this,t,s,r
var $async$Ql=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=A.di(new C.bNs(u),null,x.z)
r=J
w=2
return A.c(A.an(s,!1).eb(t),$async$Ql)
case 2:if(r.h(e,!0)&&u.c!=null)u.c.W(x.q).f.bH(D.aHS)
return A.l(null,v)}})
return A.m($async$Ql,v)},
aoV(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=null,m=this.c
m.toString
w=A.y(m)
m=w.ax.a===B.v?B.am:B.h
v=A.u(16)
u=A.a([new A.aR(0,B.Y,w.go.af(0.05),B.aK,10)],x.V)
t=B.l.af(0.05)
s=A.u(16)
r=B.l.af(0.1)
q=A.u(10)
q=A.A(n,A.B(e,B.l,n,20),B.j,n,n,new A.G(r,n,n,q,n,n,B.m),n,n,n,B.aJ,n,n,n)
r=A.ae(A.p(h,n,n,n,n,n,B.az,n,n,n),1)
p=f?B.dx:B.dw
o=x.p
o=A.a([A.cO(!1,B.e8,!0,A.A(n,A.N(A.a([q,B.M,r,A.B(p,w.cy,n,n)],o),B.k,B.f,B.i,0,n),B.j,n,n,new A.G(t,n,n,s,n,n,B.m),n,n,n,B.E,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,g,n,n,n,n,n,n,n)],o)
if(f)o.push(new A.a_(B.E,A.W(d,B.z,B.f,B.i,0,B.n),n))
return A.A(n,A.W(o,B.k,B.f,B.i,0,B.n),B.j,n,n,new A.G(m,n,n,v,u,n,B.m),n,n,B.aI,n,n,n,n)},
aKn(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
m.toString
w=A.y(m)
v=d.b<600
u=w.ax.a===B.v
m=o.d
t=m.length
s=v?16:18
t=A.p("Arquivos Selecionados ("+t+"/200)",n,n,n,n,n,A.R(n,n,u?B.h:n,n,n,n,n,n,n,n,n,s,n,n,B.aj,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
s=x.p
r=A.a([],s)
q=m.length
if(q>10){p=o.e?n:o.gb1b()
r.push(A.fD(A.B(B.AX,n,n,18),A.p("Ver todos ("+q+")",n,n,n,n,n,n,n,n,n),p,A.dP(n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n)))}r.push(B.W)
if(!o.e)r.push(A.fD(D.ah2,D.aP9,o.gb08(),A.dP(n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n)))
t=A.N(A.a([t,A.N(r,B.k,B.f,B.i,0,n)],s),B.k,B.eB,B.i,0,n)
r=v?300:400
m=m.length
if(m>10)m=11
return A.W(A.a([t,B.aZ,A.A(n,K.kd(new C.bNg(o,u,w),m,n,!0),B.j,n,new A.aE(0,1/0,0,r),n,n,n,n,n,n,n,n)],s),B.z,B.f,B.i,0,B.n)},
b1c(){var w=null,v=this.c
v.toString
A.dw(w,w,!0,w,new C.bNr(this),v,w,!0,x.z)},
aKI(d){var w,v,u,t=this,s=null,r=t.c
r.toString
w=A.y(r)
r=t.Q
v=new A.at(r,new C.bNh(),A.a9(r).i("at<1>")).gu(0)
r=t.Q
u=new A.at(r,new C.bNi(),A.a9(r).i("at<1>")).gu(0)
r=x.p
return A.W(A.a([A.N(A.a([t.adj("Sucesso",B.b.j(v),B.F),B.M,t.adj("Falha",B.b.j(u),B.t)],r),B.k,B.f,B.i,0,s),B.T,A.A(s,K.kd(new C.bNj(t,w.ax.a===B.v,w),t.Q.length,s,!0),B.j,s,new A.aE(0,1/0,0,400),s,s,s,s,s,s,s,s)],r),B.k,B.f,B.i,0,B.n)},
adj(d,e,f){var w=null,v=f.af(0.1),u=A.u(20),t=A.aO(f.af(0.3),B.p,1)
return A.A(w,A.N(A.a([A.p(d+": ",w,w,w,w,w,A.R(w,w,f,w,w,w,w,w,w,w,w,13,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.p(e,w,w,w,w,w,A.R(w,w,f,w,w,w,w,w,w,w,w,15,w,w,B.R,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.k,B.f,B.S,0,w),B.j,w,w,new A.G(v,w,t,u,w,w,B.m),w,w,w,B.lm,w,w,w)},
Ci(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Ci=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
j=r.d.length
if(j>=200){r.a1P("Limite m\xe1ximo de 200 arquivos atingido")
w=1
break}w=j>20?7:8
break
case 7:w=9
return A.c(r.Qg(),$async$Ci)
case 9:q=e
if(!q){w=1
break}case 8:w=10
return A.c($.a8R.cL().Ek(!0,A.a(["pdf"],x.s),B.f2,!0),$async$Ci)
case 10:p=e
w=p!=null?11:12
break
case 11:i={}
for(o=0;o<J.aP(p.a);++o);i.a=i.b=0
n=r.aQ6(p.a,5,x.d)
r.ajL("Processando "+J.aP(p.a)+" arquivos...")
m=0,j=x.z
case 13:if(!(m<J.aP(n))){w=15
break}l=J.e(n,m)
w=16
return A.c(A.ey(D.abU,null,j),$async$Ci)
case 16:new C.bNv(i,r,l).$0()
r.c.eI()
case 14:++m
w=13
break
case 15:r.q(new C.bNw(r))
j=i.a
if(j>0&&r.c!=null)r.ajL(""+i.b+" arquivo(s) adicionado(s). "+j+" ignorado(s) (limite/tamanho/duplicado).")
else{j=i.b
if(j>0&&r.c!=null)r.b1g(""+j+" arquivos carregados com sucesso!")}case 12:t=2
w=6
break
case 4:t=3
g=s.pop()
k=A.M(g)
r.a1P("Erro ao selecionar arquivos: "+A.d(k))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Ci,v)},
aQ6(d,e,f){var w,v,u,t=A.a([],f.i("w<L<0>>"))
for(w=J.S(d),v=0;v<w.gu(d);v=u){u=v+e
t.push(w.e9(d,v,u<w.gu(d)?u:w.gu(d)))}return t},
Qg(){var w=0,v=A.n(x.v),u,t=this,s
var $async$Qg=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.c
s.toString
w=3
return A.c(A.dw(null,null,!0,null,new C.bNn(t),s,null,!0,x.v),$async$Qg)
case 3:s=e
u=s==null?!1:s
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$Qg,v)},
b66(d){this.q(new C.bNt(this,d))},
ajf(){this.q(new C.bNk(this))},
yA(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
var $async$yA=A.j(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=q.d
if(a8.length===0){w=1
break}q.q(new C.bNy(q))
p=A.a([],x.U)
t=4
o=0,a0=x.z
case 7:if(!(a1=o,a2=a8.length,a1<a2)){w=9
break}if(q.z){q.y="Upload cancelado pelo usu\xe1rio"
w=9
break}n=o+10<a2?o+10:a2
m=B.d.e9(a8,o,n)
new C.bNz(q,o).$0()
q.c.eI()
t=11
w=14
return A.c(q.Iv(m,o),$async$yA)
case 14:l=b2
J.bUi(p,l)
new C.bNA(q,m).$0()
q.c.eI()
w=n<a8.length&&!q.z?15:16
break
case 15:w=17
return A.c(A.ey(B.dv,null,a0),$async$yA)
case 17:case 16:t=4
w=13
break
case 11:t=10
a9=s.pop()
k=A.M(a9)
for(a1=m,a4=a1.length,a5=0;a5<a1.length;a1.length===a4||(0,A.Q)(a1),++a5){j=a1[a5]
a6=j.a
a7=A.d(k)
J.dp(p,new C.iS(a6,!1,"Falha inesperada no envio do lote: "+a7,"erro","erro_desconhecido",null,B.aS,null))}new C.bNB(q,m).$0()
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
h=new A.a0(a0,new C.bNC(),A.a9(a0).i("a0<1,f>")).dj(0)
for(a0=a8.length,a5=0;a5<a8.length;a8.length===a0||(0,A.Q)(a8),++a5){g=a8[a5]
if(!J.d5(h,g.a)){a1=g.a
a4=C.IR("cancelado")
J.dp(p,new C.iS(a1,!1,a4,"erro","cancelado",null,B.aS,null))}}}q.q(new C.bND(q,p,i))
a8=p
f=new A.at(a8,new C.bNE(),A.a9(a8).i("at<1>")).gu(0)
a8=p
e=new A.at(a8,new C.bNF(),A.a9(a8).i("at<1>")).gu(0)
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
return A.c(A.dD(q.a.c,"contratos","Foram inseridos "+a8+" novos contratos pelo usu\xe1rio "+a1,"contratos_upload",a0,a1,a4,null,a6,null),$async$yA)
case 20:case 19:a8=q.c
w=a8!=null?21:22
break
case 21:a0=q.a
a1=a0.c
a4=a0.e
a6=a0.d
w=23
return A.c(C.cpZ(a8,i,p,a0.f,a1,a6,a4),$async$yA)
case 23:case 22:if(J.h(e,0)&&!i)A.ey(B.aQ,new C.bNG(q),x.a)
r.push(6)
w=5
break
case 4:t=3
b0=s.pop()
d=A.M(b0)
q.a1P("Erro geral no upload: "+A.d(d))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.q(new C.bNH(q))
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$yA,v)},
Iv(d,e){return this.bbi(d,e)},
bbi(c1,c2){var w=0,v=A.n(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Iv=A.j(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)A:switch(w){case 0:b8=x.U
b9=A.a([],b8)
for(a3=c1.length,a4=0;a4<a3;++a4);q=C.coE("POST",A.aH("https://api-omnilog.omnyatech.com.br/api/contratos/processar",0,null))
q.r.n(0,"Authorization","Bearer "+r.a.c)
if(r.a.c.length===0){e=A.a([],b8)
for(a1=c1.length,a5=0;a5<c1.length;c1.length===a1||(0,A.Q)(c1),++a5){h=c1[a5]
b8=C.IR("sessao_expirada")
e.push(new C.iS(h.a,!1,b8,"erro","sessao_expirada",null,B.aS,null))}u=e
w=1
break}for(a3=c1.length,a6=x.X,a7=x.h,a8=x.N,a9=a6.i("fl<1>"),a5=0;a5<c1.length;c1.length===a3||(0,A.Q)(c1),++a5){b0=c1[a5]
b1=b0.b
b2=new A.oA(null,null,null,null,a6)
b3=b2.GP()
b4=new A.rN(b1)
b5=b3.c
if(b5==null)b3.b=b3.c=b4
else{b5.srQ(0,b4)
b3.c=b4}b2.ZL()
b2=A.bZB(new A.nL(new A.fl(b2,a9)))
b3=new A.HP("application".toLowerCase(),"octet-stream".toLowerCase(),new A.q7(A.C(a8,a8),a7))
q.y.push(new C.adT("arquivos[]",b1.length,b0.a,b3,b2))}t=4
w=7
return A.c(J.cg6(q).x9(0,B.Hj,new C.bNI()),$async$Iv)
case 7:p=c5
w=8
return A.c(A.agh(p),$async$Iv)
case 8:o=c5
n=new C.bNK(c1)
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
k=a3==null?null:J.J(a3)
for(a3=J.b7(J.e(m,"detalhes")),a6=x.P;a3.v();){j=a3.gN(a3)
if(a6.b(j))J.dp(b9,C.cqe(j,k))}a3=b9
i=new A.a0(a3,new C.bNJ(),A.a9(a3).i("a0<1,f>")).dj(0)
for(a3=c1.length,a5=0;a5<c1.length;c1.length===a3||(0,A.Q)(c1),++a5){h=c1[a5]
if(!J.d5(i,h.a)){a6=h.a
J.dp(b9,new C.iS(a6,!1,"O servidor n\xe3o retornou o resultado deste arquivo. Reenvie-o.","erro","resposta_invalida",null,B.aS,null))}}u=b9
w=1
break}a3=J.e(m,"codigo")
b7=a3==null?null:J.J(a3)
g=b7==null?"erro_desconhecido":b7
a3=J.e(m,"message")
f=a3==null?null:J.J(a3)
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
a3=C.IR("timeout")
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
return A.m($async$Iv,v)},
b1g(d){var w=null,v=this.c
if(v==null)return
v.W(x.q).f.bH(A.c2(w,w,w,B.F,B.an,B.w,w,A.N(A.a([B.iF,B.M,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.u(8),B.o),w,w))},
a1P(d){var w=this,v=null
if(w.c==null)return
w.q(new C.bNo(w,d))
w.c.W(x.q).f.bH(A.c2(v,v,v,B.t,B.an,B.w,v,A.N(A.a([B.er,B.M,A.ae(A.p(d,v,v,v,v,v,v,v,v,v),1)],x.p),B.k,B.f,B.i,0,v),v,B.ao,v,v,v,v,v,v,v,new A.am(A.u(8),B.o),v,v))},
ajL(d){var w=null,v=this.c
if(v==null)return
v.W(x.q).f.bH(A.c2(w,w,w,B.a7,B.an,B.w,w,A.N(A.a([D.ahP,B.M,A.ae(A.p(d,w,w,w,w,w,w,w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w,B.ao,w,w,w,w,w,w,w,new A.am(A.u(8),B.o),w,w))}}
C.ay0.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
C.adT.prototype={
gu(d){return this.b}}
C.aWN.prototype={
gSU(){var w,v,u,t=this,s={},r=s.a=0
t.x.aQ(0,new C.aWO(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.Q)(w),++r){u=w[r]
s.a=s.a+(74+B.bF.cK(t.ajP(u)).length+u.b+2)}return s.a+2+70+4},
rC(){var w=this,v=w.aJn()
w.r.n(0,"content-type","multipart/form-data; boundary="+v)
w.Yf()
return new A.nL(w.oI(v))},
oI(d){return this.aSJ(d)},
aSJ(d){var $async$oI=A.j(function(e,f){switch(e){case 2:r=u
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
return A.t1(A.Ev(i),$async$oI,v)
case 5:o=p.b
n=$.bU7()
p=A.aS(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.aS(p,'"',"%22")+'"'
p=$.c_p()
w=6
u=[1]
return A.t1(A.Ev(B.bF.cK((!p.b.test(o)?m+y.g:m)+"\r\n\r\n")),$async$oI,v)
case 6:w=7
u=[1]
return A.t1(A.Ev(B.bF.cK(o)),$async$oI,v)
case 7:w=8
u=[1]
return A.t1(A.Ev(D.Ka),$async$oI,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.t1(A.Ev(i),$async$oI,v)
case 12:w=13
u=[1]
return A.t1(A.Ev(B.bF.cK(q.ajP(k))),$async$oI,v)
case 13:if(k.f)A.af(A.av("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.t1(A.cuF(k.e),$async$oI,v)
case 14:w=15
u=[1]
return A.t1(A.Ev(D.Ka),$async$oI,v)
case 15:case 10:j.length===p||(0,A.Q)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.t1(A.Ev(h),$async$oI,v)
case 16:case 1:return A.t1(null,0,v)
case 2:return A.t1(s.at(-1),1,v)}})
var w=0,v=A.cyl($async$oI,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.cyY(v)},
aZN(d,e){var w,v=$.bU7()
v=A.aS(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.aS(v,'"',"%22")+'"'
v=$.c_p()
return(!v.b.test(e)?w+y.g:w)+"\r\n\r\n"},
ajP(d){var w=d.d.j(0),v=$.bU7(),u=A.aS(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.aS(u,'"',"%22")+'"'
w=A.aS(d.c,v,"%0D%0A")
t=t+'; filename="'+A.aS(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
aJn(){var w,v=J.ir(51,x.S)
for(w=0;w<51;++w)v[w]=D.ath[$.cce().uz(66)]
return"dart-http-boundary-"+A.h6(v,0,null)}}
C.b3X.prototype={
mI(d,e){return this.aAe(0,e)},
aAe(d,e){var w=0,v=A.n(x._),u,t=this
var $async$mI=A.j(function(f,g){if(f===1)return A.k(g,v)
for(;;)switch(w){case 0:if(e.a.length===0)throw A.i(A.cv("text provided, but cannot be empty",null))
u=t.a.mI(0,e)
w=1
break
case 1:return A.l(u,v)}})
return A.m($async$mI,v)}}
C.b3V.prototype={}
var z=a.updateTypes(["ah<~>()","K(iS)","~()","f?(iS)","f(iS)","D4(P)","zZ(P)","K(Fo)","L<iS>(f{detalhe:f?})"])
C.bfG.prototype={
$0(){var w=this.a
w.ax=!0
w.ay=null},
$S:0}
C.bfH.prototype={
$0(){var w=J.J(this.b)
this.a.ay=A.aS(w,"Exception: ","")},
$S:0}
C.bfI.prototype={
$0(){this.a.ax=!1},
$S:0}
C.bfL.prototype={
$0(){var w=null
A.dw(w,w,!0,w,new C.bfK(),this.a,w,!0,x.z)},
$S:0}
C.bfK.prototype={
$1(d){var w=A.u(20)
return A.dH(A.a([A.cF(B.Ef,new C.bfJ(d),null)],x.p),null,D.aQJ,null,new A.am(w,B.o),D.aEz)},
$S:12}
C.bfJ.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bfM.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aA("^\\d{2}/\\d{2}/\\d{4}$",!0,!1,!1)
if(!w.b.test(d))return"Formato inv\xe1lido"
return null},
$S:3}
C.bfN.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<3)return"CTE muito curto"
return null},
$S:3}
C.bfP.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(d.length<5)return"Nome muito curto"
return null},
$S:3}
C.bfQ.prototype={
$1(d){var w,v,u,t
if(d==null||d.length===0)return null
w=A.aA("[^A-Z0-9]",!0,!1,!1)
v=A.aS(d,w,"")
if(v.length!==7)return"Placa deve ter 7 caracteres"
u=A.aA("^[A-Z]{3}[0-9]{4}$",!0,!1,!1)
t=A.aA("^[A-Z]{3}[0-9][A-Z][0-9]{2}$",!0,!1,!1)
if(!u.b.test(v))w=!t.b.test(v)
else w=!1
if(w)return"Formato inv\xe1lido. Use ABC1234 ou ABC1D23"
return null},
$S:3}
C.bfR.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aA("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.bfS.prototype={
$1(d){var w
if(d==null||d.length===0)return"Campo obrigat\xf3rio"
w=A.aA("^[A-Za-z\xc0-\xfa\\s'\\-]+/[A-Z]{2}$",!0,!1,!1)
if(!w.b.test(d))return y.b
return null},
$S:3}
C.bfV.prototype={
$1(d){return this.a.Q=d},
$S:9}
C.bfT.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
return null},
$S:3}
C.bfU.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.ND(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.bfW.prototype={
$1(d){if(d==null||d.length===0)return"Campo obrigat\xf3rio"
if(this.a.ND(d)<=0)return"Valor deve ser maior que zero"
return null},
$S:3}
C.bfO.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.aZY.prototype={
$1(d){var w=this
return new C.D4(w.a,w.b,w.c,w.d,w.e,w.f,null)},
$S:z+5}
C.bHQ.prototype={
$1(d){return d.gaqy()===this.a},
$S:z+1}
C.bHW.prototype={
$2(d,e){var w=this.a.tB(d).length
if(w>0)this.b.push(""+w+" "+e)},
$S:76}
C.bHU.prototype={
$1(d){return d.w},
$S:z+3}
C.bHV.prototype={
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
if(q==null)q=C.IR(v)
q=r+("    "+v+": "+q+"\n")
w.a=q
for(v=s.r,r=v.length,p=0;p<r;++p){q+="    - "+v[p]+"\n"
w.a=q}}},
$S:913}
C.bHR.prototype={
$0(){var w=this.a
w.e=!0
w.f="Enviando c\xf3pia por e-mail\u2026"
w.r=!1},
$S:0}
C.bHS.prototype={
$1(d){return d.w},
$S:z+3}
C.bHT.prototype={
$0(){var w,v,u,t="log-upload-contratos-",s="yyyyMMdd-HHmmss",r=this.b
r.e=!1
w=this.a
r.r=w.b||!w.c
v=w.a
u=r.d
r.f=B.d.bi(A.a([v,w.c?'WhatsApp aberto na conversa com o suporte (64) 99292-7107: anexe o arquivo "'+(t+A.fq(s,null).cY(u)+".txt")+'" (baixado agora) e envie.':'N\xe3o foi poss\xedvel abrir o WhatsApp. Envie o arquivo "'+(t+A.fq(s,null).cY(u)+".txt")+'" para (64) 99292-7107.'],x.s),"\n")},
$S:0}
C.bHX.prototype={
$0(){return A.an(this.a,!1).jm()},
$S:0}
C.bNP.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a2.b<600,e=f?16:24,d=this.a,a0=d.c
a0.toString
w=A.y(a0).ax.a===B.v
a0=w?B.am:B.h
v=A.u(16)
u=A.aO(B.a7.af(0.3),B.p,2)
t=A.a([new A.aR(0,B.Y,B.a7.af(0.1),B.aK,8)],x.V)
s=A.u(16)
r=B.a7.af(0.1)
q=A.u(12)
r=A.A(g,A.B(P.qA,B.a7,g,f?32:40),B.j,g,g,new A.G(r,g,g,q,g,g,B.m),g,g,g,B.U,g,g,g)
q=x.p
p=A.N(A.a([A.p("Contratos sem PDF",g,g,g,g,g,A.R(g,g,B.a7,g,g,g,g,g,g,g,g,f?16:18,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.W,A.A(g,D.aQk,B.j,g,g,new A.G(B.a7,g,g,A.u(12),g,g,B.m),g,g,g,B.cf,g,g,g)],q),B.k,B.f,B.i,0,g)
o=f?12:14
o=A.p("Para cargas que n\xe3o possuem contrato de frete em PDF",g,g,g,g,g,A.R(g,g,w?B.aN:B.aF,g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
n=B.a7.af(0.1)
m=A.u(20)
l=A.B(R.AB,B.a7,g,16)
a0=A.A(g,A.aEx(s,A.cK(!1,B.P,!0,g,A.cO(!1,g,!0,new A.a_(B.E,A.N(A.a([r,B.bL,A.ae(A.W(A.a([p,B.bs,o,B.a2,A.A(g,A.N(A.a([l,B.aM,A.p("Cadastrar manualmente",g,g,g,g,g,A.R(g,g,B.a7,g,g,g,g,g,g,g,g,f?12:13,g,g,B.aj,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),B.aM,A.B(F.AD,B.a7,g,12)],q),B.k,B.f,B.S,0,g),B.j,g,g,new A.G(n,g,g,m,g,g,B.m),g,g,g,B.lm,g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,d.gb1x(),g,g,g,g,g,g,g),B.j,B.N,0,g,g,g,g,g,B.aP),B.d2),B.j,g,g,new A.G(a0,g,u,v,t,g,B.m),g,g,B.aI,g,g,g,g)
v=d.c
v.toString
A.y(v)
v=A.a([B.l,B.l.af(0.7)],x.O)
u=A.u(16)
t=B.h.af(0.2)
s=A.u(8)
t=A.A(g,A.B(B.cv,B.h,g,f?20:24),B.j,g,g,new A.G(t,g,g,s,g,g,B.m),g,g,g,B.aJ,g,g,g)
s=A.p("Limites do servidor",g,g,g,g,g,A.R(g,g,B.h,g,g,g,g,g,g,g,g,f?14:16,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
r=f?12:13
r=A.p("\ud83d\udcc4 M\xe1ximo de 200 arquivos por upload",g,g,g,g,g,A.R(g,g,B.h.af(0.9),g,g,g,g,g,g,g,g,r,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
p=f?12:13
p=A.p("\ud83d\udcbe Tamanho m\xe1ximo por arquivo: 10 MB",g,g,g,g,g,A.R(g,g,B.h.af(0.9),g,g,g,g,g,g,g,g,p,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
o=f?12:13
v=A.A(g,A.N(A.a([t,B.M,A.ae(A.W(A.a([s,B.bs,r,p,A.p("\u26a1 Upload em lotes de 10 arquivos",g,g,g,g,g,A.R(g,g,B.h.af(0.9),g,g,g,g,g,g,g,g,o,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.z,B.f,B.i,0,B.n),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(g,g,g,u,g,new A.it(B.dp,B.eW,B.cp,v,g,g),B.m),g,g,g,B.E,g,g,g)
u=d.as
o=d.c
o.toString
w=A.y(o).ax.a===B.v
t=d.d
k=t.length<200&&!d.e
s=k?d.gb7v():g
r=f?140:180
if(k)p=B.l
else p=w?B.H:B.aN
p=A.aO(p,B.p,2)
o=A.u(16)
if(k)n=B.l.af(0.05)
else n=w?B.A.af(0.1):B.bN
m=f?48:64
if(k)l=B.l
else l=w?B.aF:B.aN
m=A.B(D.AZ,l,g,m)
if(k)l="Clique para selecionar PDFs"
else l=d.e?"Upload em andamento...":"Limite m\xe1ximo de 200 arquivos atingido"
j=f?16:18
if(k)i=B.l
else i=w?B.fV:B.aF
j=A.p(l,g,g,g,g,g,A.R(g,g,i,g,g,g,g,g,g,g,g,j,g,g,B.aj,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)
l=f?12:14
if(k)i=B.l.af(0.7)
else i=w?B.aF:B.fV
s=A.a([A.hr(g,A.A(g,A.W(A.a([m,B.aZ,j,B.bs,A.p("M\xfaltiplos arquivos permitidos",g,g,g,g,g,A.R(g,g,i,g,g,g,g,g,g,g,g,l,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.aD,B.i,0,B.n),B.j,g,g,new A.G(n,g,p,o,g,g,B.m),g,r,g,g,g,g,g),B.K,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,s,g,g,g,g,g,g),B.T],q)
if(t.length!==0)B.d.S(s,A.a([d.aKn(a2),B.T],q))
if(t.length!==0){t=d.e
r=t?g:d.gbbh()
p=t?W.a2m:D.ahl
r=A.a([A.d1(A.e0(p,A.p(t?"PROCESSANDO...":"PROCESSAR ARQUIVOS",g,g,g,g,g,B.dk,g,g,g),r,A.c6(g,g,B.F,g,g,g,0,g,g,B.h,g,g,g,g,new A.am(A.u(12),B.o),g,g,g,g,g)),56,1/0),B.a2],q)
if(d.e)r.push(d.aJB(a2))
s.push(A.W(r,B.k,B.f,B.i,0,B.n))}if(d.e){t=d.c
t.toString
h=A.y(t)
w=h.ax.a===B.v
t=w?B.A:B.Z
r=A.u(12)
p=A.aO(B.l.af(0.3),B.p,1)
o=A.N(A.a([A.p(d.y,g,g,g,g,g,A.R(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.aj,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),A.p(B.e.aT(d.r*100,1)+"%",g,g,g,g,g,A.R(g,g,B.l,g,g,g,g,g,g,g,g,14,g,g,B.R,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.eB,B.i,0,g)
n=d.r
m=w?B.H:B.ds
B.d.S(s,A.a([B.T,A.A(g,A.W(A.a([o,B.a2,U.c3x(m,g,g,8,n,new A.lb(B.l,x.K)),B.a2,A.p("Processados: "+d.w+" de "+d.x+" arquivos",g,g,g,g,g,A.R(g,g,h.cy,g,g,g,g,g,g,g,g,13,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q),B.k,B.f,B.i,0,B.n),B.j,g,g,new A.G(t,g,p,r,g,g,B.m),g,g,g,B.E,g,g,g)],q))}a0=A.a([a0,B.T,v,B.T,d.aoV(s,D.AZ,u,new C.bNN(d),"Upload de Arquivos")],q)
if(d.f!=null){v=d.c
v.toString
A.y(v)
v=B.t.af(0.1)
u=A.u(12)
t=A.aO(B.t.af(0.3),B.p,1)
s=A.B(B.aw,B.t,g,20)
r=d.f
r.toString
B.d.S(a0,A.a([B.T,A.A(g,A.N(A.a([s,B.M,A.ae(A.p(r,g,g,g,g,g,A.R(g,g,B.t,g,g,g,g,g,g,g,g,14,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),1)],q),B.k,B.f,B.i,0,g),B.j,g,g,new A.G(v,g,t,u,g,g,B.m),g,g,g,B.E,g,g,g)],q))}if(d.Q.length!==0){v=d.at
B.d.S(a0,A.a([B.T,d.aoV(A.a([d.aKI(a2)],q),D.ag3,v,new C.bNO(d),"Resultados")],q))}return A.cU(A.W(a0,B.bG,B.f,B.i,0,B.n),g,B.K,new A.ax(e,e,e,e),g,g,B.af)},
$S:317}
C.bNN.prototype={
$0(){var w=this.a
return w.q(new C.bNM(w))},
$S:0}
C.bNM.prototype={
$0(){var w=this.a
return w.as=!w.as},
$S:0}
C.bNO.prototype={
$0(){var w=this.a
return w.q(new C.bNL(w))},
$S:0}
C.bNL.prototype={
$0(){var w=this.a
return w.at=!w.at},
$S:0}
C.bNe.prototype={
$0(){var w=this.a
w.q(new C.bNd(w))},
$S:0}
C.bNd.prototype={
$0(){this.a.z=!0},
$S:0}
C.bNs.prototype={
$1(d){var w=this.a.a
return new C.zZ(w.c,w.d,w.e,w.f,null)},
$S:z+6}
C.bNg.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null
if(e===10&&o.a.d.length>10){w=o.b?B.A:B.Z
v=A.u(12)
u=A.aO(B.l,B.p,1)
return A.A(n,A.bx(A.p("+ "+(o.a.d.length-10)+" arquivos...",n,n,n,n,n,A.R(n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,B.aj,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),n,n),B.j,n,n,new A.G(w,n,u,v,n,n,B.m),n,n,B.d9,B.U,n,n,n)}if(e>=10)return B.b5
w=o.a
t=w.d[e]
v=o.b
u=v?B.A:B.Z
s=A.u(12)
r=A.aO(v?B.H:B.L,B.p,1)
q=B.t.af(0.1)
p=A.u(8)
p=A.A(n,A.B(M.lH,B.t,n,24),B.j,n,n,new A.G(q,n,n,p,n,n,B.m),n,n,n,B.aJ,n,n,n)
q=x.p
q=A.a([p,B.M,A.ae(A.W(A.a([A.p(t.a,n,1,B.aq,n,n,A.R(n,n,v?B.h:n,n,n,n,n,n,n,n,n,n,n,n,B.ab,n,n,!0,n,n,n,n,n,n,n,n),n,n,n),B.cR,A.p(B.e.aT(t.c/1024/1024,2)+" MB",n,n,n,n,n,A.R(n,n,o.c.cy,n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],q),B.z,B.f,B.i,0,B.n),1)],q)
if(!w.e)q.push(A.bj(n,n,n,A.B(B.cM,B.t,n,n),n,n,new C.bNf(w,e),n,n,n,n))
return A.A(n,A.N(q,B.k,B.f,B.i,0,n),B.j,n,n,new A.G(u,n,r,s,n,n,B.m),n,n,B.d9,B.U,n,n,n)},
$S:60}
C.bNf.prototype={
$0(){return this.a.b66(this.b)},
$S:0}
C.bNr.prototype={
$1(d){var w=null,v=this.a,u=v.d.length,t=A.p("Todos os arquivos ("+u+")",w,w,w,w,w,w,w,w,w)
u=A.d1(K.kd(new C.bNp(v),u,w,!1),400,17976931348623157e292)
return A.dH(A.a([A.cF(D.aPb,new C.bNq(d),w)],x.p),w,u,w,w,t)},
$S:12}
C.bNp.prototype={
$2(d,e){var w=null,v=this.a.d[e],u=A.p(v.a,w,1,B.aq,w,w,w,w,w,w)
return A.jF(!1,w,w,w,!0,w,w,w,!0,w,D.agu,w,w,w,w,w,!1,w,w,w,w,A.p(B.e.aT(v.c/1024/1024,2)+" MB",w,w,w,w,w,w,w,w,w),w,u,w,w,w)},
$S:914}
C.bNq.prototype={
$0(){A.an(this.a,!1).av(null)
return null},
$S:0}
C.bNh.prototype={
$1(d){return d.b},
$S:z+1}
C.bNi.prototype={
$1(d){return!d.b},
$S:z+1}
C.bNj.prototype={
$2(d,e){var w,v,u,t=null,s=this.a.Q[e],r=this.b,q=r?B.A:B.Z,p=A.u(12),o=A.aO(r?B.H:B.L,B.p,1)
r=s.b
w=r?B.F.af(0.1):B.t.af(0.1)
v=A.u(8)
u=r?B.hP:B.aw
w=A.A(t,A.B(u,r?B.F:B.t,t,16),B.j,t,t,new A.G(w,t,t,v,t,t,B.m),t,t,t,B.fX,t,t,t)
v=x.p
u=A.a([A.p(s.a,t,1,B.aq,t,t,A.R(t,t,r?B.F:B.t,t,t,t,t,t,t,t,t,t,t,t,B.ab,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v)
r=s.c
if(r!=null)B.d.S(u,A.a([B.cR,A.p(r,t,t,t,t,t,A.R(t,t,this.c.cy,t,t,t,t,t,t,t,t,12,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],v))
return A.A(t,A.N(A.a([w,B.M,A.ae(A.W(u,B.z,B.f,B.i,0,B.n),1)],v),B.k,B.f,B.i,0,t),B.j,t,t,new A.G(q,t,o,p,t,t,B.m),t,t,B.d9,B.U,t,t,t)},
$S:207}
C.bNv.prototype={
$0(){var w,v,u,t,s,r,q,p,o
for(u=this.c,t=u.length,s=this.a,r=this.b.d,q=0;p=u.length,q<p;u.length===t||(0,A.Q)(u),++q){w=u[q]
if(r.length>=200){s.a=s.a+(p-J.cg_(u,w))
break}if(w.e>10485760){++s.a
continue}if(w.c!=null){v=B.d.fz(r,new C.bNu(w))
if(!v){p=w.b
o=w.c
o.toString
r.push(new C.Fo(p,o,w.e));++s.b}else ++s.a}else ++s.a}},
$S:0}
C.bNu.prototype={
$1(d){var w=this.a
return d.a===w.b&&d.c===w.e},
$S:z+7}
C.bNw.prototype={
$0(){B.d.a4(this.a.Q)},
$S:0}
C.bNn.prototype={
$1(d){var w=null,v=A.p("Voc\xea est\xe1 prestes a carregar "+this.a.d.length+" arquivos. Isso pode consumir muita mem\xf3ria. Deseja continuar?",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(D.aRh,new C.bNl(d),w),A.dX(D.aNR,new C.bNm(d),A.c6(w,w,B.a7,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),w,v,w,w,D.aPz)},
$S:12}
C.bNl.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bNm.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bNt.prototype={
$0(){var w=this.a
B.d.iX(w.d,this.b)
B.d.a4(w.Q)},
$S:0}
C.bNk.prototype={
$0(){var w=this.a
B.d.a4(w.d)
B.d.a4(w.Q)},
$S:0}
C.bNy.prototype={
$0(){var w=this.a
w.e=!0
w.f=null
w.w=w.r=0
w.x=w.d.length
B.d.a4(w.Q)
w.z=!1
w.y="Iniciando upload..."},
$S:0}
C.bNz.prototype={
$0(){var w=this.a
w.y="Enviando lote "+(B.b.aP(this.b,10)+1)+"/"+B.e.fM(w.d.length/10)+"..."},
$S:0}
C.bNA.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bNB.prototype={
$0(){var w=this.a,v=w.w+this.b.length
w.w=v
w.r=v/w.x},
$S:0}
C.bNC.prototype={
$1(d){return d.a},
$S:z+4}
C.bND.prototype={
$0(){var w,v=this.a
v.Q=this.b
v.at=!0
w=this.c
v.y=w?"Upload cancelado":"Upload conclu\xeddo!"
v.r=w?v.r:1},
$S:0}
C.bNE.prototype={
$1(d){return d.d==="criado"},
$S:z+1}
C.bNF.prototype={
$1(d){return d.gaqy()==="erro"},
$S:z+1}
C.bNG.prototype={
$0(){var w=this.a
if(w.c!=null)w.q(new C.bNx(w))},
$S:14}
C.bNx.prototype={
$0(){this.a.ajf()},
$S:0}
C.bNH.prototype={
$0(){var w=this.a
w.z=w.e=!1},
$S:0}
C.bNI.prototype={
$0(){throw A.i(A.csi("Tempo limite excedido no upload do lote",null))},
$S:348}
C.bNK.prototype={
$2$detalhe(d,e){var w,v,u,t,s,r,q,p=A.a([],x.U)
for(v=this.a,u=v.length,t=e==null,s=0;s<v.length;v.length===u||(0,A.Q)(v),++s){w=v[s]
r=w.a
q=t?C.IR(d):e
J.dp(p,new C.iS(r,!1,q,"erro",d,null,B.aS,null))}return p},
$1(d){return this.$2$detalhe(d,null)},
$S:z+8}
C.bNJ.prototype={
$1(d){return d.a},
$S:z+4}
C.bNo.prototype={
$0(){this.a.f=this.b},
$S:0}
C.aWO.prototype={
$2(d,e){var w=this.a
w.a=w.a+(74+B.bF.cK(this.b.aZN(d,e)).length+B.bF.cK(e).length+2)},
$S:76};(function installTearOffs(){var w=a._instance_0u
w(C.W2.prototype,"gaLq","G2",0)
var v
w(v=C.Zn.prototype,"gaJe","Z3",2)
w(v,"gaNt","Oj",0)
w(v,"gaRX","GR",0)
w(v=C.a0i.prototype,"gb1x","Ql",2)
w(v,"gb1b","b1c",2)
w(v,"gb7v","Ci",0)
w(v,"gb08","ajf",2)
w(v,"gbbh","yA",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.Z,[C.zZ,C.D4,C.yw])
v(A.ab,[C.W2,C.Zn,C.ay0])
v(A.d9,[C.bfG,C.bfH,C.bfI,C.bfL,C.bfJ,C.bfO,C.bHR,C.bHT,C.bHX,C.bNN,C.bNM,C.bNO,C.bNL,C.bNe,C.bNd,C.bNf,C.bNq,C.bNv,C.bNw,C.bNl,C.bNm,C.bNt,C.bNk,C.bNy,C.bNz,C.bNA,C.bNB,C.bND,C.bNG,C.bNx,C.bNH,C.bNI,C.bNo])
v(A.dg,[C.bfK,C.bfM,C.bfN,C.bfP,C.bfQ,C.bfR,C.bfS,C.bfV,C.bfT,C.bfU,C.bfW,C.aZY,C.bHQ,C.bHU,C.bHV,C.bHS,C.bNs,C.bNr,C.bNh,C.bNi,C.bNu,C.bNn,C.bNC,C.bNE,C.bNF,C.bNK,C.bNJ])
v(A.I,[C.iS,C.Fo,C.adT,C.b3X,C.b3V])
v(A.fd,[C.bHW,C.bNP,C.bNg,C.bNp,C.bNj,C.aWO])
u(C.a0i,C.ay0)
u(C.aWN,A.Fv)
w(C.ay0,A.cn)})()
A.dF(b.typeUniverse,JSON.parse('{"zZ":{"Z":[],"o":[]},"W2":{"ab":["zZ"]},"D4":{"Z":[],"o":[]},"Zn":{"ab":["D4"]},"yw":{"Z":[],"o":[]},"a0i":{"ab":["yw"]}}'))
var y={g:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary",b:'Formato inv\xe1lido. Use "Cidade/UF" (ex: S\xe3o Paulo/SP, Guajar\xe1-Mirim/RO)'}
var x=(function rtii(){var w=A.Y
return{K:w("lb<O>"),C:w("w<Fo>"),V:w("w<aR>"),O:w("w<O>"),e:w("w<adT>"),U:w("w<iS>"),s:w("w<f>"),E:w("w<d2>"),p:w("w<o>"),r:w("w<iZ>"),t:w("w<z>"),w:w("aY<ft>"),D:w("L<iS>"),j:w("L<@>"),L:w("L<z>"),P:w("V<f,@>"),f:w("V<@,@>"),l:w("ke"),a:w("bC"),d:w("xA"),_:w("yd"),N:w("f"),h:w("q7<f,f>"),y:w("du<f>"),X:w("oA<L<z>>"),q:w("fb"),v:w("K"),z:w("@"),S:w("z"),Q:w("I?"),n:w("b4"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a5P=new A.aE(0,760,0,720)
D.GO=new A.O(1,0.39215686274509803,0.4549019607843137,0.5450980392156862,B.r)
D.abU=new A.bJ(1e4)
D.acJ=new A.ax(10,5,10,5)
D.acM=new A.ax(12,0,12,8)
D.aff=new A.aa(58611,"MaterialIcons",!1)
D.AZ=new A.aa(61284,"MaterialIcons",!1)
D.afI=new A.aa(61528,"MaterialIcons",!1)
D.ag_=new A.aa(62224,"MaterialIcons",!1)
D.ag3=new A.aa(62463,"MaterialIcons",!1)
D.agu=new A.bl(M.lH,null,B.t,null,null)
D.afr=new A.aa(58913,"MaterialIcons",!1)
D.agX=new A.bl(D.afr,null,null,null,null)
D.ah2=new A.bl(V.jY,18,null,null,null)
D.afn=new A.aa(58771,"MaterialIcons",!1)
D.ahk=new A.bl(D.afn,null,null,null,null)
D.ahl=new A.bl(D.AZ,null,null,null,null)
D.ahD=new A.bl(B.jZ,null,null,null,null)
D.ahP=new A.bl(A2.J9,null,B.h,null,null)
D.Ka=w([13,10],x.t)
D.ath=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.aRa=new A.a6("Cadastro Manual",null,null,null,null,null,null,null,null,null,null)
D.anP=w([N.Jj,B.W,D.aRa],x.p)
D.aEz=new A.lx(B.br,B.f,B.i,B.k,null,B.n,null,0,D.anP,null)
D.aOe=new A.a6("Contrato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHS=new A.fP(D.aOe,B.ci,null,null,null,null,null,null,B.an,null,null,null,null,B.ao,!1,null,null,null,B.w,null)
D.aMv=new A.X(!0,null,null,null,null,null,20,B.R,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNO=new A.a6("Exportar log",null,null,null,null,null,null,null,null,null,null)
D.aNR=new A.a6("CONTINUAR",null,null,null,null,null,null,null,null,null,null)
D.aOx=new A.a6("Enviar log ao suporte",null,null,null,null,null,null,null,null,null,null)
D.aP9=new A.a6("Limpar todos",null,null,null,null,null,null,null,null,null,null)
D.aPb=new A.a6("FECHAR",null,null,null,null,null,null,null,null,null,null)
D.aPz=new A.a6("Muitos arquivos",null,null,null,null,null,null,null,null,null,null)
D.aQk=new A.a6("Exce\xe7\xe3o",null,Q.oY,null,null,null,null,null,null,null,null)
D.aQJ=new A.a6("Use este formul\xe1rio para cadastrar manualmente contratos que n\xe3o foram processados automaticamente via upload de PDF.\n\nTodos os campos marcados com * s\xe3o obrigat\xf3rios.\n\nA data padr\xe3o \xe9 a atual, mas pode ser alterada conforme necess\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.aR3=new A.a6("CANCELAR UPLOAD",null,null,null,null,null,null,null,null,null,null)
D.aRe=new A.a6("Compartilhar arquivo",null,null,null,null,null,null,null,null,null,null)
D.aRh=new A.a6("CANCELAR",null,null,null,null,null,null,null,null,null,null)
D.aRk=new A.a6("Cadastrar",null,B.az,null,null,null,null,null,null,null,null)
D.aRp=new A.a6("Upload de Contratos",null,B.b4,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"cLG","bU7",()=>A.aA("\\r\\n|\\r|\\n",!0,!1,!1))
w($,"cHy","cce",()=>A.bWU(null))
w($,"cKF","c_p",()=>A.aA("^[\\x00-\\x7F]+$",!0,!1,!1))
w($,"cIC","ccT",()=>new C.b3X($.ccS()))})()};
(a=>{a["0Jy630t6aPq/TjIXM/hm2u5xGnc="]=a.current})($__dart_deferred_initializers__);