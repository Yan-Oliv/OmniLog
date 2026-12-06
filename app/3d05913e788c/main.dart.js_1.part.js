((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ccj(d){return new C.vT(d,null)},
vT:function vT(d,e){this.c=d
this.a=e},
Dy:function Dy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
am4:function am4(d,e,f){this.a=d
this.b=e
this.c=f},
Wj:function Wj(d,e,f,g,h){var _=this
_.d=!0
_.e=!1
_.f=null
_.r=d
_.w=e
_.x=f
_.y="producao"
_.z=g
_.Q="producao"
_.as=h
_.c=_.a=_.at=null},
bpO:function bpO(d){this.a=d},
bpP:function bpP(d,e,f){this.a=d
this.b=e
this.c=f},
bpQ:function bpQ(d,e){this.a=d
this.b=e},
bpI:function bpI(d,e,f){this.a=d
this.b=e
this.c=f},
bpU:function bpU(d){this.a=d},
bpV:function bpV(d){this.a=d},
bpS:function bpS(d){this.a=d},
bpT:function bpT(d){this.a=d},
bpW:function bpW(d){this.a=d},
bpX:function bpX(d,e){this.a=d
this.b=e},
bpY:function bpY(d){this.a=d},
bpM:function bpM(d){this.a=d},
bpN:function bpN(d,e){this.a=d
this.b=e},
bpK:function bpK(d,e){this.a=d
this.b=e},
bpJ:function bpJ(d,e,f){this.a=d
this.b=e
this.c=f},
bpL:function bpL(d){this.a=d},
bpR:function bpR(){},
wG:function wG(d,e){this.a=d
this.$ti=e}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[3],C)
D=c[78]
E=c[77]
F=c[83]
G=c[34]
H=c[81]
I=c[79]
K=c[80]
L=c[82]
M=c[49]
C.vT.prototype={
a2(){var w=x.N
return new C.Wj(A.D(w,w),A.a([],x.o),A.a([],x.h),A.b6(w),A.b6(w))}}
C.Dy.prototype={}
C.am4.prototype={}
C.Wj.prototype={
gafQ(){var w="application/json",v=x.N
return A.A(["Authorization","Bearer "+this.a.c,"Accept",w,"Content-Type",w],v,v)},
gaa6(){var w,v,u,t=this
if(t.Q===t.y){w=t.as
v=w.a
u=t.z
w=v!==u.a||!w.b7k(u)}else w=!0
return w},
ak(){this.aH()
this.Fd()},
Fd(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Fd=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.t(new C.bpO(s))
u=3
w=6
return A.c(A.dD(A.aK(y.b,0,null),s.gafQ()).n7(0,E.yL),$async$Fd)
case 6:r=e
if(r.b===403)throw A.h("Somente o administrador pode acessar esta tela.")
if(r.b!==200){m=r.b
throw A.h("N\xe3o foi poss\xedvel carregar (c\xf3digo "+m+").")}m=r
l=x.f
q=l.a(J.e(l.a(B.O.fI(0,A.be(A.bd(m.e)).ao(0,m.w),null)),"data"))
p=l.a(J.e(q,"catalogo"))
o=l.a(J.e(q,"estado"))
s.t(new C.bpP(s,p,o))
u=1
w=5
break
case 3:u=2
j=t.pop()
n=A.K(j)
s.t(new C.bpQ(s,n))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Fd,v)},
agQ(d){var w,v,u,t,s,r,q,p=x.N,o=A.D(p,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.O)(w),++u){t=w[u]
o.n(0,t.a,t)}s=A.b6(p)
r=A.b6(p)
q=d
for(;;){if(!(q!=null&&o.aF(0,q)&&r.H(0,q)))break
s.U(0,o.h(0,q).d)
q=o.h(0,q).c}return s},
agR(d,e){var w,v,u,t,s,r,q,p=A.f6(this.agQ(d),x.N)
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,A.O)(w),++u){t=w[u]
if(e.p(0,t.a))for(s=t.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.O)(s),++q)p.H(0,s[q])}return p},
aUo(d,e){var w,v,u,t,s,r,q=x.N,p=A.D(q,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.O)(w),++u){t=w[u]
p.n(0,t.a,t)}w=p.h(0,d)
s=w==null?null:w.c
r=A.b6(q)
for(;;){if(!(s!=null&&r.H(0,s)))break
if(s===e)return!0
q=p.h(0,s)
s=q==null?null:q.c}return!1},
aEw(d,e){this.t(new C.bpI(this,e,d))},
AT(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$AT=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=q.agR(q.y,q.z).bF(q.agR(q.Q,q.as))
i=A.x(j).i("fC<1,i>")
h=A.I(new A.fC(j,new C.bpU(q),i),i.i("t.E"))
B.c.iT(h)
w=h.length!==0?3:4
break
case 3:j=q.c
j.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bpV(h),j,null,!0,x.y),$async$AT)
case 5:if(e!==!0){w=1
break}case 4:q.t(new C.bpW(q))
t=7
j=A.aK(y.b,0,null)
i=q.gafQ()
m=q.Q
l=q.as
l=A.I(l,A.x(l).c)
w=10
return A.c(A.og(j,B.O.hb(A.A(["pacote",m,"extensoes",l],x.N,x.K),null),i).n7(0,E.yL),$async$AT)
case 10:p=e
if(p.b!==200){j=p.b
throw A.h("N\xe3o foi poss\xedvel salvar (c\xf3digo "+j+").")}j=p
i=x.f
o=i.a(J.e(i.a(B.O.fI(0,A.be(A.bd(j.e)).ao(0,j.w),null)),"data"))
q.t(new C.bpX(q,o))
j=q.a.c
$.awb=null
w=11
return A.c(A.bRA(j),$async$AT)
case 11:j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(D.aFA)
r.push(9)
w=8
break
case 7:t=6
g=s.pop()
n=A.K(g)
j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(A.c2(null,null,null,B.c4,null,B.x,null,A.p(J.U(n),null,null,null,null,null,null,null,null,null),null,B.ao,null,null,null,null,null,null,null,null,null,null))
r.push(9)
w=8
break
case 6:r=[2]
case 8:t=2
if(q.c!=null)q.t(new C.bpY(q))
w=r.pop()
break
case 9:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$AT,v)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax,o=p.a===B.v,n=o?B.aF:B.h,m=A.C(I.fT,o?B.h:B.l,r,r),l=x.p
n=A.cD(A.a([A.bn(r,r,r,m,r,r,s.d||s.e?r:s.gabj(),r,r,r,"Recarregar")],l),n,r,r,0,r,r,r,D.aP_,r)
if(s.d||s.f!=null)m=r
else{m=A.bMb(B.l,r,B.a0R,r)
w=s.gaa6()&&!s.e?s.gaOw():r
v=s.e?D.aF3:K.HT
m=A.nK(!0,new A.a4(D.abi,G.aIE(v,r,A.p(s.gaa6()?"Salvar altera\xe7\xf5es":"Nenhuma altera\xe7\xe3o",r,r,r,r,r,r,r,r,r),w,m),r),B.aE,!0)}if(s.d)p=B.jp
else{w=s.f
if(w!=null)p=A.bw(new A.a4(B.cK,A.a_(A.a([D.afc,B.b9,A.p(w,r,r,r,r,r,r,B.bU,r,r),B.b9,A.wE(B.dE,B.a1E,s.gabj(),r)],l),B.k,B.f,B.U,0,B.n),r),r,r)
else{w=B.l.ag(0.08)
v=A.u(12)
v=A.a([A.B(r,D.aCb,B.j,r,r,new A.G(w,r,A.aX(B.l.ag(0.25),B.r,1),v,r,r,B.m),r,r,r,H.Gh,r,r,r),B.S],l)
for(w=s.w,u=w.length,t=0;t<w.length;w.length===u||(0,A.O)(w),++t)B.c.U(v,A.a([s.aHQ(w[t],q),B.b9],l))
v.push(s.aHP(q))
v.push(B.b9)
w=p.RG
p=(w==null?p.k2:w).ag(0.4)
w=A.u(12)
v.push(A.iO(new A.a4(D.Gi,A.a_(A.a([D.aCi,B.of,s.Ou("Cadastros > Usu\xe1rios"),s.Ou("Cadastros > Filiais"),s.Ou("Gest\xe3o de Acessos")],l),B.z,B.f,B.i,0,B.n),r),r,p,0,r,new A.am(w,B.o)))
p=s.at
if(p!=null)B.c.U(v,A.a([B.b9,A.p("\xdaltima altera\xe7\xe3o: "+s.aOd(p),r,r,r,r,r,q.ok.Q,B.bU,r,r)],l))
p=A.ny(v,B.E,r,!1)}}return A.cm(n,q.fx,p,m,r,r)},
aHQ(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.a,f=i.Q,e=g===f||i.aUo(f,g),d=a0.c==null
f=!d
if(f){w=i.w
v=A.bMB(new A.at(w,new C.bpM(a0),A.a7(w).i("at<1>")))}else v=h
w=a0.d
u=w.length
t=v!=null
s=t?i.agQ(v.a).a:0
r=A.u(12)
q=e?B.l:a1.ch
p=e?1.5:1
o=a1.C3(B.J)
n=A.zq(h,!1,h,h,h,!1,h,h,!f||i.e?h:new C.bpN(i,a0),h,h,h,h,h,!1,e)
m=A.p(a0.b,h,h,h,h,h,B.ds,h,h,h)
l=A.a([],x.s)
if(d)l.push("Pacote m\xednimo, sempre inclu\xeddo")
l.push(""+(u+s)+" telas")
f=A.p(B.c.by(l," \xb7 "),h,h,h,h,h,a1.ok.Q,h,h,h)
u=A.a([],x.p)
if(t)u.push(i.agr("Tudo do "+v.b.toLowerCase()+" +",!0))
for(t=w.length,k=0;k<w.length;w.length===t||(0,A.O)(w),++k){j=w[k]
s=i.r.h(0,j)
u.push(i.Ou(s==null?j:s))}return A.iO(new A.ky(o,A.t2(u,D.abn,B.z,!1,new C.wG("pacote_"+g,x.O),n,f,D.abu,m),h),B.d3,h,0,h,new A.am(r,new A.aR(q,p,B.r,-1)))},
aHP(d){var w,v,u,t,s,r,q=this,p=null,o=A.u(12),n=A.a([D.aMi,B.of],x.p),m=q.x,l=m.length
if(l===0)n.push(A.p("A desenvolver",p,p,p,p,p,A.S(p,p,d.cy,p,p,p,p,p,p,p,p,p,B.cr,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
else for(w=0;w<m.length;m.length===l||(0,A.O)(m),++w){v=m[w]
u=q.as.p(0,v.a)
t=q.e?p:new C.bpK(q,v)
s=A.p(v.b,p,p,p,p,p,p,p,p,p)
r=v.c
n.push(M.a2C(p,B.aE,B.nm,t,p,A.p(new A.a5(r,new C.bpL(q),A.a7(r).i("a5<1,i>")).by(0,", "),p,p,p,p,p,p,p,p,p),s,u))}return A.iO(new A.a4(D.Gi,A.a_(n,B.z,B.f,B.i,0,B.n),p),p,p,0,p,new A.am(o,new A.aR(d.ch,1,B.r,-1)))},
agr(d,e){var w=null,v=A.p("\u2022  ",w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),u=e?B.al:B.a9
return new A.a4(B.l_,A.M(A.a([v,A.af(A.p(d,w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w)},
Ou(d){return this.agr(d,!1)},
aOd(d){var w=A.ly(d),v=w==null?null:w.zj()
if(v==null)return d
w=new C.bpR()
return A.d(w.$1(A.dp(v)))+"/"+A.d(w.$1(A.cd(v)))+"/"+A.c_(v)+" "+A.d(w.$1(A.iw(v)))+":"+A.d(w.$1(A.C0(v)))}}
C.wG.prototype={}
var z=a.updateTypes(["ah<~>()","L(Dy)"])
C.bpO.prototype={
$0(){var w=this.a
w.d=!0
w.f=null},
$S:0}
C.bpP.prototype={
$0(){var w,v,u,t,s,r,q,p="modulos",o="extensoes",n=this.a,m=this.b,l=J.Q(m),k=x.N
n.r=A.ef(x.f.a(l.h(m,p)),k,k)
w=A.a([],x.o)
for(r=x.j,q=J.ba(r.a(l.h(m,"pacotes")));q.v();){v=q.gN(q)
J.dh(w,new C.Dy(J.e(v,"chave"),J.e(v,"nome"),J.e(v,"inclui"),A.by(r.a(J.e(v,p)),!0,k)))}n.w=w
u=A.a([],x.h)
for(w=J.ba(r.a(l.h(m,o)));w.v();){t=w.gN(w)
J.dh(u,new C.am4(J.e(t,"chave"),J.e(t,"nome"),A.by(r.a(J.e(t,p)),!0,k)))}n.x=u
w=this.c
u=J.Q(w)
n.y=n.Q=A.c0(u.h(w,"pacote"))
r=A.he(r.a(u.h(w,o)),k)
n.z=r
s=A.f6(r,k)
n.as=s
w=u.h(w,"atualizado_em")
n.at=w==null?null:J.U(w)
n.d=!1},
$S:0}
C.bpQ.prototype={
$0(){var w=this.a
w.f=J.U(this.b)
w.d=!1},
$S:0}
C.bpI.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.Q=v.a
else{v=v.c
w.Q=v==null?w.Q:v}},
$S:0}
C.bpU.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bpV.prototype={
$1(d){var w=null,v=A.p("Estas telas v\xe3o deixar de aparecer para todos os usu\xe1rios:\n\n\u2022 "+B.c.by(this.a,"\n\u2022 ")+"\n\nOs dados ficam guardados e voltam se o acesso for liberado de novo.",w,w,w,w,w,w,w,w,w)
return A.dF(A.a([A.cF(B.bv,new C.bpS(d),w),A.q6(D.aNy,new C.bpT(d))],x.p),w,v,w,D.aNh)},
$S:12}
C.bpS.prototype={
$0(){A.ap(this.a,!1).aC(!1)
return null},
$S:0}
C.bpT.prototype={
$0(){A.ap(this.a,!1).aC(!0)
return null},
$S:0}
C.bpW.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bpX.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.Q(s)
t.y=t.Q=A.c0(r.h(s,"pacote"))
v=x.N
u=A.he(x.j.a(r.h(s,"extensoes")),v)
t.z=u
w=A.f6(u,v)
t.as=w
s=r.h(s,"atualizado_em")
t.at=s==null?null:J.U(s)},
$S:0}
C.bpY.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bpM.prototype={
$1(d){return d.a===this.a.c},
$S:z+1}
C.bpN.prototype={
$1(d){return this.a.aEw(this.b,d===!0)},
$S:39}
C.bpK.prototype={
$1(d){var w=this.a
return w.t(new C.bpJ(w,d,this.b))},
$S:39}
C.bpJ.prototype={
$0(){var w=this.a.as,v=this.c.a
return this.b===!0?w.H(0,v):w.K(0,v)},
$S:0}
C.bpL.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bpR.prototype={
$1(d){return B.d.ec(B.b.j(d),2,"0")},
$S:76};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.Wj.prototype,"gabj","Fd",0)
w(v,"gaOw","AT",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.vT,A.W)
v(A.H,[C.Dy,C.am4])
w(C.Wj,A.a9)
v(A.d_,[C.bpO,C.bpP,C.bpQ,C.bpI,C.bpS,C.bpT,C.bpW,C.bpX,C.bpY,C.bpJ])
v(A.d9,[C.bpU,C.bpV,C.bpM,C.bpN,C.bpK,C.bpL,C.bpR])
w(C.wG,A.dB)})()
A.dC(b.typeUniverse,JSON.parse('{"vT":{"W":[],"o":[]},"Wj":{"a9":["vT"]},"wG":{"dB":["1"],"qo":[],"jl":[],"dB.T":"1"}}'))
var y={b:"https://api-omnilog.omnyatech.com.br/api/acessos/gestao"}
var x=(function rtii(){var w=A.Y
return{s:w("v<i>"),p:w("v<o>"),h:w("v<am4>"),o:w("v<Dy>"),j:w("J<@>"),f:w("X<@,@>"),K:w("H"),O:w("wG<i>"),N:w("i"),Z:w("Dy"),q:w("f0"),y:w("L"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Gi=new A.aB(16,14,16,12)
D.abi=new A.aB(16,8,16,12)
D.abn=new A.aB(28,0,16,12)
D.abu=new A.aB(4,4,12,4)
D.afc=new A.bt(B.ax,48,B.c4,null,null)
D.aMx=new A.aa("As telas fora do pacote e das extens\xf5es marcadas n\xe3o aparecem para ningu\xe9m, inclusive para o administrador. Dentro do pacote, cada perfil continua vendo s\xf3 o que j\xe1 via.",null,null,null,null,null,null,null,null,null,null)
D.abU=new A.eM(1,B.c_,D.aMx,null)
D.ar0=w([L.HX,F.wV,D.abU],x.p)
D.aCb=new A.lQ(B.bn,B.f,B.i,B.z,null,B.n,null,0,D.ar0,null)
D.afu=new A.bt(B.cT,18,null,null,null)
D.aMn=new A.aa("Exclusivas do administrador",null,B.ds,null,null,null,null,null,null,null,null)
D.anE=w([D.afu,B.me,D.aMn],x.p)
D.aCi=new A.lQ(B.bn,B.f,B.i,B.k,null,B.n,null,0,D.anE,null)
D.aF3=new A.cT(18,18,F.EX,null)
D.aO4=new A.aa("Acessos atualizados.",null,null,null,null,null,null,null,null,null,null)
D.aFA=new A.fD(D.aO4,B.H,null,null,null,null,null,null,null,null,null,null,null,B.ao,!1,null,null,null,B.x,null)
D.aMi=new A.aa("Extens\xf5es",null,B.ds,null,null,null,null,null,null,null,null)
D.aNh=new A.aa("Remover acesso?",null,null,null,null,null,null,null,null,null,null)
D.aNy=new A.aa("Remover acesso",null,null,null,null,null,null,null,null,null,null)
D.aP_=new A.aa("Gest\xe3o de Acessos",null,B.b7,null,null,null,null,null,null,null,null)})()};
(a=>{a["m0ne33t/9uQnj/uuIfYqfW+5U8o="]=a.current})($__dart_deferred_initializers__);