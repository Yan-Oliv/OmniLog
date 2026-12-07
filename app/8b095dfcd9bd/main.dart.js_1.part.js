((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
cmj(d){return new C.wI(d,null)},
wI:function wI(d,e){this.c=d
this.a=e},
EC:function EC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aoI:function aoI(d,e,f){this.a=d
this.b=e
this.c=f},
XW:function XW(d,e,f,g,h){var _=this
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
bxN:function bxN(d){this.a=d},
bxO:function bxO(d,e,f){this.a=d
this.b=e
this.c=f},
bxP:function bxP(d,e){this.a=d
this.b=e},
bxH:function bxH(d,e,f){this.a=d
this.b=e
this.c=f},
bxT:function bxT(d){this.a=d},
bxU:function bxU(d){this.a=d},
bxR:function bxR(d){this.a=d},
bxS:function bxS(d){this.a=d},
bxV:function bxV(d){this.a=d},
bxW:function bxW(d,e){this.a=d
this.b=e},
bxX:function bxX(d){this.a=d},
bxL:function bxL(d){this.a=d},
bxM:function bxM(d,e){this.a=d
this.b=e},
bxJ:function bxJ(d,e){this.a=d
this.b=e},
bxI:function bxI(d,e,f){this.a=d
this.b=e
this.c=f},
bxK:function bxK(d){this.a=d},
bxQ:function bxQ(){},
xv:function xv(d,e){this.a=d
this.$ti=e}},F,G,H,D,E,I,K,L,M,N
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[3],C)
F=c[85]
G=c[87]
H=c[57]
D=c[82]
E=c[81]
I=c[86]
K=c[48]
L=c[83]
M=c[84]
N=c[88]
C.wI.prototype={
a0(){var w=x.N
return new C.XW(A.C(w,w),A.a([],x.o),A.a([],x.h),A.bb(w),A.bb(w))}}
C.EC.prototype={}
C.aoI.prototype={}
C.XW.prototype={
gaiA(){var w="application/json",v=x.N
return A.D(["Authorization","Bearer "+this.a.c,"Accept",w,"Content-Type",w],v,v)},
gacy(){var w,v,u,t=this
if(t.Q===t.y){w=t.as
v=w.a
u=t.z
w=v!==u.a||!w.ben(u)}else w=!0
return w},
ai(){this.aG()
this.H9()},
H9(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$H9=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.q(new C.bxN(s))
u=3
w=6
return A.c(A.dv(A.aH(y.b,0,null),s.gaiA()).jX(0,E.li),$async$H9)
case 6:r=e
if(r.b===403)throw A.i("Somente o administrador pode acessar esta tela.")
if(r.b!==200){m=r.b
throw A.i("N\xe3o foi poss\xedvel carregar (c\xf3digo "+m+").")}m=r
l=x.f
q=l.a(J.e(l.a(B.O.f7(0,A.b3(A.b2(m.e)).al(0,m.w),null)),"data"))
p=l.a(J.e(q,"catalogo"))
o=l.a(J.e(q,"estado"))
s.q(new C.bxO(s,p,o))
u=1
w=5
break
case 3:u=2
j=t.pop()
n=A.M(j)
s.q(new C.bxP(s,n))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$H9,v)},
ajJ(d){var w,v,u,t,s,r,q,p=x.N,o=A.C(p,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.Q)(w),++u){t=w[u]
o.n(0,t.a,t)}s=A.bb(p)
r=A.bb(p)
q=d
for(;;){if(!(q!=null&&o.aE(0,q)&&r.G(0,q)))break
s.S(0,o.h(0,q).d)
q=o.h(0,q).c}return s},
ajK(d,e){var w,v,u,t,s,r,q,p=A.f0(this.ajJ(d),x.N)
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,A.Q)(w),++u){t=w[u]
if(e.p(0,t.a))for(s=t.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.Q)(s),++q)p.G(0,s[q])}return p},
aZP(d,e){var w,v,u,t,s,r,q=x.N,p=A.C(q,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.Q)(w),++u){t=w[u]
p.n(0,t.a,t)}w=p.h(0,d)
s=w==null?null:w.c
r=A.bb(q)
for(;;){if(!(s!=null&&r.G(0,s)))break
if(s===e)return!0
q=p.h(0,s)
s=q==null?null:q.c}return!1},
aIH(d,e){this.q(new C.bxH(this,e,d))},
BG(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$BG=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=q.ajK(q.y,q.z).bk(q.ajK(q.Q,q.as))
i=A.x(j).i("fN<1,f>")
h=A.H(new A.fN(j,new C.bxT(q),i),i.i("r.E"))
B.d.iw(h)
w=h.length!==0?3:4
break
case 3:j=q.c
j.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bxU(h),j,null,!0,x.y),$async$BG)
case 5:if(e!==!0){w=1
break}case 4:q.q(new C.bxV(q))
t=7
j=A.aH(y.b,0,null)
i=q.gaiA()
m=q.Q
l=q.as
l=A.H(l,A.x(l).c)
w=10
return A.c(A.nC(j,B.O.fT(A.D(["pacote",m,"extensoes",l],x.N,x.K),null),i).jX(0,E.li),$async$BG)
case 10:p=e
if(p.b!==200){j=p.b
throw A.i("N\xe3o foi poss\xedvel salvar (c\xf3digo "+j+").")}j=p
i=x.f
o=i.a(J.e(i.a(B.O.f7(0,A.b3(A.b2(j.e)).al(0,j.w),null)),"data"))
q.q(new C.bxW(q,o))
j=q.a.c
$.az7=null
w=11
return A.c(A.c06(j),$async$BG)
case 11:j=q.c
if(j==null){r=[1]
w=8
break}j.W(x.q).f.bH(D.aHR)
r.push(9)
w=8
break
case 7:t=6
g=s.pop()
n=A.M(g)
j=q.c
if(j==null){r=[1]
w=8
break}j.W(x.q).f.bH(A.c2(null,null,null,B.bW,null,B.w,null,A.p(J.J(n),null,null,null,null,null,null,null,null,null),null,B.ao,null,null,null,null,null,null,null,null,null,null))
r.push(9)
w=8
break
case 6:r=[2]
case 8:t=2
if(q.c!=null)q.q(new C.bxX(q))
w=r.pop()
break
case 9:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$BG,v)},
I(d){var w,v,u,t,s=this,r=null,q=A.y(d),p=q.ax,o=p.a===B.v,n=o?B.aG:B.h,m=A.B(L.fE,o?B.h:B.l,r,r),l=x.p
n=A.cB(A.a([A.bj(r,r,r,m,r,r,s.d||s.e?r:s.gagZ(),r,r,r,"Recarregar")],l),n,r,r,0,r,r,r,D.aRD,r)
if(s.d||s.f!=null)m=r
else{m=A.aM4(B.l,r,B.a2g,r)
w=s.gacy()&&!s.e?s.gaTB():r
v=s.e?M.a2l:F.qO
m=A.mh(!0,new A.a_(D.ad_,K.OU(v,r,A.p(s.gacy()?"Salvar altera\xe7\xf5es":"Nenhuma altera\xe7\xe3o",r,r,r,r,r,r,r,r,r),w,m),r),B.aA,!0)}if(s.d)p=B.hA
else{w=s.f
if(w!=null)p=A.bx(new A.a_(B.ct,A.W(A.a([D.ah8,B.aZ,A.p(w,r,r,r,r,r,r,B.bD,r,r),B.aZ,A.rd(B.dd,B.a31,s.gagZ(),r)],l),B.k,B.f,B.S,0,B.n),r),r,r)
else{w=B.l.af(0.08)
v=A.u(12)
v=A.a([A.A(r,D.aEs,B.j,r,r,new A.G(w,r,A.aO(B.l.af(0.25),B.p,1),v,r,r,B.m),r,r,r,I.Hu,r,r,r),B.T],l)
for(w=s.w,u=w.length,t=0;t<w.length;w.length===u||(0,A.Q)(w),++t)B.d.S(v,A.a([s.aMg(w[t],q),B.aZ],l))
v.push(s.aMf(q))
v.push(B.aZ)
w=p.RG
p=(w==null?p.k2:w).af(0.4)
w=A.u(12)
v.push(A.ii(new A.a_(D.Hv,A.W(A.a([D.aEA,B.kG,s.PY("Cadastros > Usu\xe1rios"),s.PY("Cadastros > Filiais"),s.PY("Gest\xe3o de Acessos")],l),B.z,B.f,B.i,0,B.n),r),r,p,0,r,new A.am(w,B.o)))
p=s.at
if(p!=null)B.d.S(v,A.a([B.aZ,A.p("\xdaltima altera\xe7\xe3o: "+s.aTi(p),r,r,r,r,r,q.ok.Q,B.bD,r,r)],l))
p=A.n2(v,B.E,r,!1)}}return A.cm(n,q.fx,p,m,r,r)},
aMg(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.a,f=i.Q,e=g===f||i.aZP(f,g),d=a0.c==null
f=!d
if(f){w=i.w
v=A.aaL(new A.at(w,new C.bxL(a0),A.a9(w).i("at<1>")))}else v=h
w=a0.d
u=w.length
t=v!=null
s=t?i.ajJ(v.a).a:0
r=A.u(12)
q=e?B.l:a1.ch
p=e?1.5:1
o=a1.CZ(B.N)
n=A.Aj(h,!1,h,h,h,!1,h,h,!f||i.e?h:new C.bxM(i,a0),h,h,h,h,h,!1,e)
m=A.p(a0.b,h,h,h,h,h,B.dk,h,h,h)
l=A.a([],x.s)
if(d)l.push("Pacote m\xednimo, sempre inclu\xeddo")
l.push(""+(u+s)+" telas")
f=A.p(B.d.bi(l," \xb7 "),h,h,h,h,h,a1.ok.Q,h,h,h)
u=A.a([],x.p)
if(t)u.push(i.ajg("Tudo do "+v.b.toLowerCase()+" +",!0))
for(t=w.length,k=0;k<w.length;w.length===t||(0,A.Q)(w),++k){j=w[k]
s=i.r.h(0,j)
u.push(i.PY(s==null?j:s))}return A.ii(new A.kZ(o,A.tP(u,D.ad5,B.z,!1,new C.xv("pacote_"+g,x.O),n,f,D.adc,m),h),B.d2,h,0,h,new A.am(r,new A.aT(q,p,B.p,-1)))},
aMf(d){var w,v,u,t,s,r,q=this,p=null,o=A.u(12),n=A.a([D.aOL,B.kG],x.p),m=q.x,l=m.length
if(l===0)n.push(A.p("A desenvolver",p,p,p,p,p,A.R(p,p,d.cy,p,p,p,p,p,p,p,p,p,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
else for(w=0;w<m.length;m.length===l||(0,A.Q)(m),++w){v=m[w]
u=q.as.p(0,v.a)
t=q.e?p:new C.bxJ(q,v)
s=A.p(v.b,p,p,p,p,p,p,p,p,p)
r=v.c
n.push(H.FG(p,B.aA,B.k6,t,p,A.p(new A.a0(r,new C.bxK(q),A.a9(r).i("a0<1,f>")).bi(0,", "),p,p,p,p,p,p,p,p,p),s,u))}return A.ii(new A.a_(D.Hv,A.W(n,B.z,B.f,B.i,0,B.n),p),p,p,0,p,new A.am(o,new A.aT(d.ch,1,B.p,-1)))},
ajg(d,e){var w=null,v=A.p("\u2022  ",w,w,w,w,w,A.R(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),u=e?B.aj:B.aa
return new A.a_(B.jS,A.N(A.a([v,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w)},
PY(d){return this.ajg(d,!1)},
aTi(d){var w=A.lg(d),v=w==null?null:w.xa()
if(v==null)return d
w=new C.bxQ()
return A.d(w.$1(A.dm(v)))+"/"+A.d(w.$1(A.cd(v)))+"/"+A.c1(v)+" "+A.d(w.$1(A.i2(v)))+":"+A.d(w.$1(A.uE(v)))}}
C.xv.prototype={}
var z=a.updateTypes(["ah<~>()","K(EC)"])
C.bxN.prototype={
$0(){var w=this.a
w.d=!0
w.f=null},
$S:0}
C.bxO.prototype={
$0(){var w,v,u,t,s,r,q,p="modulos",o="extensoes",n=this.a,m=this.b,l=J.S(m),k=x.N
n.r=A.dJ(x.f.a(l.h(m,p)),k,k)
w=A.a([],x.o)
for(r=x.j,q=J.b7(r.a(l.h(m,"pacotes")));q.v();){v=q.gN(q)
J.dp(w,new C.EC(J.e(v,"chave"),J.e(v,"nome"),J.e(v,"inclui"),A.bA(r.a(J.e(v,p)),!0,k)))}n.w=w
u=A.a([],x.h)
for(w=J.b7(r.a(l.h(m,o)));w.v();){t=w.gN(w)
J.dp(u,new C.aoI(J.e(t,"chave"),J.e(t,"nome"),A.bA(r.a(J.e(t,p)),!0,k)))}n.x=u
w=this.c
u=J.S(w)
n.y=n.Q=A.c4(u.h(w,"pacote"))
r=A.h1(r.a(u.h(w,o)),k)
n.z=r
s=A.f0(r,k)
n.as=s
w=u.h(w,"atualizado_em")
n.at=w==null?null:J.J(w)
n.d=!1},
$S:0}
C.bxP.prototype={
$0(){var w=this.a
w.f=J.J(this.b)
w.d=!1},
$S:0}
C.bxH.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.Q=v.a
else{v=v.c
w.Q=v==null?w.Q:v}},
$S:0}
C.bxT.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bxU.prototype={
$1(d){var w=null,v=A.p("Estas telas v\xe3o deixar de aparecer para todos os usu\xe1rios:\n\n\u2022 "+B.d.bi(this.a,"\n\u2022 ")+"\n\nOs dados ficam guardados e voltam se o acesso for liberado de novo.",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.bxR(d),w),A.p9(D.aQ5,new C.bxS(d))],x.p),w,v,w,w,D.aPN)},
$S:12}
C.bxR.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bxS.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bxV.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bxW.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.S(s)
t.y=t.Q=A.c4(r.h(s,"pacote"))
v=x.N
u=A.h1(x.j.a(r.h(s,"extensoes")),v)
t.z=u
w=A.f0(u,v)
t.as=w
s=r.h(s,"atualizado_em")
t.at=s==null?null:J.J(s)},
$S:0}
C.bxX.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bxL.prototype={
$1(d){return d.a===this.a.c},
$S:z+1}
C.bxM.prototype={
$1(d){return this.a.aIH(this.b,d===!0)},
$S:36}
C.bxJ.prototype={
$1(d){var w=this.a
return w.q(new C.bxI(w,d,this.b))},
$S:36}
C.bxI.prototype={
$0(){var w=this.a.as,v=this.c.a
return this.b===!0?w.G(0,v):w.K(0,v)},
$S:0}
C.bxK.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bxQ.prototype={
$1(d){return B.c.ei(B.b.j(d),2,"0")},
$S:81};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.XW.prototype,"gagZ","H9",0)
w(v,"gaTB","BG",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.wI,A.Z)
v(A.I,[C.EC,C.aoI])
w(C.XW,A.ab)
v(A.d9,[C.bxN,C.bxO,C.bxP,C.bxH,C.bxR,C.bxS,C.bxV,C.bxW,C.bxX,C.bxI])
v(A.dg,[C.bxT,C.bxU,C.bxL,C.bxM,C.bxJ,C.bxK,C.bxQ])
w(C.xv,A.cH)})()
A.dF(b.typeUniverse,JSON.parse('{"wI":{"Z":[],"o":[]},"XW":{"ab":["wI"]},"xv":{"cH":["1"],"o3":[],"jh":[],"cH.T":"1"}}'))
var y={b:"https://api-omnilog.omnyatech.com.br/api/acessos/gestao"}
var x=(function rtii(){var w=A.Y
return{s:w("w<f>"),p:w("w<o>"),h:w("w<aoI>"),o:w("w<EC>"),j:w("L<@>"),f:w("V<@,@>"),K:w("I"),O:w("xv<f>"),N:w("f"),Z:w("EC"),q:w("fb"),y:w("K"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Hv=new A.ax(16,14,16,12)
D.ad_=new A.ax(16,8,16,12)
D.ad5=new A.ax(28,0,16,12)
D.adc=new A.ax(4,4,12,4)
D.ah8=new A.bl(B.aw,48,B.bW,null,null)
D.aP1=new A.a6("As telas fora do pacote e das extens\xf5es marcadas n\xe3o aparecem para ningu\xe9m, inclusive para o administrador. Dentro do pacote, cada perfil continua vendo s\xf3 o que j\xe1 via.",null,null,null,null,null,null,null,null,null,null)
D.adD=new A.eM(1,B.c_,D.aP1,null)
D.at2=w([G.Jj,N.oQ,D.adD],x.p)
D.aEs=new A.lx(B.br,B.f,B.i,B.z,null,B.n,null,0,D.at2,null)
D.aht=new A.bl(B.cN,18,null,null,null)
D.aOQ=new A.a6("Exclusivas do administrador",null,B.dk,null,null,null,null,null,null,null,null)
D.apH=w([D.aht,B.kF,D.aOQ],x.p)
D.aEA=new A.lx(B.br,B.f,B.i,B.k,null,B.n,null,0,D.apH,null)
D.aQD=new A.a6("Acessos atualizados.",null,null,null,null,null,null,null,null,null,null)
D.aHR=new A.fP(D.aQD,B.F,null,null,null,null,null,null,null,null,null,null,null,B.ao,!1,null,null,null,B.w,null)
D.aOL=new A.a6("Extens\xf5es",null,B.dk,null,null,null,null,null,null,null,null)
D.aPN=new A.a6("Remover acesso?",null,null,null,null,null,null,null,null,null,null)
D.aQ5=new A.a6("Remover acesso",null,null,null,null,null,null,null,null,null,null)
D.aRD=new A.a6("Gest\xe3o de Acessos",null,B.b4,null,null,null,null,null,null,null,null)})()};
(a=>{a["EG2htmCUGq6HH60+wJPOv0UtduM="]=a.current})($__dart_deferred_initializers__);