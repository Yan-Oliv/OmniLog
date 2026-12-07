((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ceh(d){return new C.w0(d,null)},
w0:function w0(d,e){this.c=d
this.a=e},
DC:function DC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
amc:function amc(d,e,f){this.a=d
this.b=e
this.c=f},
Wr:function Wr(d,e,f,g,h){var _=this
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
brF:function brF(d){this.a=d},
brG:function brG(d,e,f){this.a=d
this.b=e
this.c=f},
brH:function brH(d,e){this.a=d
this.b=e},
brz:function brz(d,e,f){this.a=d
this.b=e
this.c=f},
brL:function brL(d){this.a=d},
brM:function brM(d){this.a=d},
brJ:function brJ(d){this.a=d},
brK:function brK(d){this.a=d},
brN:function brN(d){this.a=d},
brO:function brO(d,e){this.a=d
this.b=e},
brP:function brP(d){this.a=d},
brD:function brD(d){this.a=d},
brE:function brE(d,e){this.a=d
this.b=e},
brB:function brB(d,e){this.a=d
this.b=e},
brA:function brA(d,e,f){this.a=d
this.b=e
this.c=f},
brC:function brC(d){this.a=d},
brI:function brI(){},
wN:function wN(d,e){this.a=d
this.$ti=e}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[3],C)
D=c[80]
E=c[79]
F=c[85]
G=c[35]
H=c[83]
I=c[81]
K=c[82]
L=c[84]
M=c[56]
C.w0.prototype={
a1(){var w=x.N
return new C.Wr(A.D(w,w),A.a([],x.o),A.a([],x.h),A.b7(w),A.b7(w))}}
C.DC.prototype={}
C.amc.prototype={}
C.Wr.prototype={
gagp(){var w="application/json",v=x.N
return A.C(["Authorization","Bearer "+this.a.c,"Accept",w,"Content-Type",w],v,v)},
gaaA(){var w,v,u,t=this
if(t.Q===t.y){w=t.as
v=w.a
u=t.z
w=v!==u.a||!w.b8u(u)}else w=!0
return w},
am(){this.aH()
this.Fq()},
Fq(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Fq=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.t(new C.brF(s))
u=3
w=6
return A.c(A.dC(A.aK(y.b,0,null),s.gagp()).n8(0,E.yU),$async$Fq)
case 6:r=e
if(r.b===403)throw A.i("Somente o administrador pode acessar esta tela.")
if(r.b!==200){m=r.b
throw A.i("N\xe3o foi poss\xedvel carregar (c\xf3digo "+m+").")}m=r
l=x.f
q=l.a(J.e(l.a(B.N.fc(0,A.b5(A.b4(m.e)).al(0,m.w),null)),"data"))
p=l.a(J.e(q,"catalogo"))
o=l.a(J.e(q,"estado"))
s.t(new C.brG(s,p,o))
u=1
w=5
break
case 3:u=2
j=t.pop()
n=A.J(j)
s.t(new C.brH(s,n))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Fq,v)},
ahp(d){var w,v,u,t,s,r,q,p=x.N,o=A.D(p,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
o.m(0,t.a,t)}s=A.b7(p)
r=A.b7(p)
q=d
for(;;){if(!(q!=null&&o.aD(0,q)&&r.H(0,q)))break
s.U(0,o.h(0,q).d)
q=o.h(0,q).c}return s},
ahq(d,e){var w,v,u,t,s,r,q,p=A.f8(this.ahp(d),x.N)
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
if(e.p(0,t.a))for(s=t.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q)p.H(0,s[q])}return p},
aVt(d,e){var w,v,u,t,s,r,q=x.N,p=A.D(q,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
p.m(0,t.a,t)}w=p.h(0,d)
s=w==null?null:w.c
r=A.b7(q)
for(;;){if(!(s!=null&&r.H(0,s)))break
if(s===e)return!0
q=p.h(0,s)
s=q==null?null:q.c}return!1},
aFc(d,e){this.t(new C.brz(this,e,d))},
B0(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$B0=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=q.ahq(q.y,q.z).bn(q.ahq(q.Q,q.as))
i=A.x(j).i("fD<1,h>")
h=A.H(new A.fD(j,new C.brL(q),i),i.i("u.E"))
B.d.iT(h)
w=h.length!==0?3:4
break
case 3:j=q.c
j.toString
w=5
return A.c(A.dt(null,null,!0,null,new C.brM(h),j,null,!0,x.y),$async$B0)
case 5:if(e!==!0){w=1
break}case 4:q.t(new C.brN(q))
t=7
j=A.aK(y.b,0,null)
i=q.gagp()
m=q.Q
l=q.as
l=A.H(l,A.x(l).c)
w=10
return A.c(A.nd(j,B.N.fV(A.C(["pacote",m,"extensoes",l],x.N,x.K),null),i).n8(0,E.yU),$async$B0)
case 10:p=e
if(p.b!==200){j=p.b
throw A.i("N\xe3o foi poss\xedvel salvar (c\xf3digo "+j+").")}j=p
i=x.f
o=i.a(J.e(i.a(B.N.fc(0,A.b5(A.b4(j.e)).al(0,j.w),null)),"data"))
q.t(new C.brO(q,o))
j=q.a.c
$.awl=null
w=11
return A.c(A.bTx(j),$async$B0)
case 11:j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(D.aFI)
r.push(9)
w=8
break
case 7:t=6
g=s.pop()
n=A.J(g)
j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(A.c1(null,null,null,B.c7,null,B.x,null,A.p(J.L(n),null,null,null,null,null,null,null,null,null),null,B.ap,null,null,null,null,null,null,null,null,null,null))
r.push(9)
w=8
break
case 6:r=[2]
case 8:t=2
if(q.c!=null)q.t(new C.brP(q))
w=r.pop()
break
case 9:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$B0,v)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax,o=p.a===B.u,n=o?B.aF:B.h,m=A.B(I.fz,o?B.h:B.l,r,r),l=x.p
n=A.cB(A.a([A.bk(r,r,r,m,r,r,s.d||s.e?r:s.gabO(),r,r,r,"Recarregar")],l),n,r,r,0,r,r,r,D.aPb,r)
if(s.d||s.f!=null)m=r
else{m=A.bO9(B.l,r,B.a1_,r)
w=s.gaaA()&&!s.e?s.gaPB():r
v=s.e?D.aFb:K.qd
m=A.nM(!0,new A.a0(D.abq,G.aIV(v,r,A.p(s.gaaA()?"Salvar altera\xe7\xf5es":"Nenhuma altera\xe7\xe3o",r,r,r,r,r,r,r,r,r),w,m),r),B.aK,!0)}if(s.d)p=B.jz
else{w=s.f
if(w!=null)p=A.bx(new A.a0(B.cM,A.Y(A.a([D.afk,B.ba,A.p(w,r,r,r,r,r,r,B.bV,r,r),B.ba,A.tL(B.dH,B.a1M,s.gabO(),r)],l),B.k,B.f,B.V,0,B.n),r),r,r)
else{w=B.l.ac(0.08)
v=A.t(12)
v=A.a([A.A(r,D.aCj,B.j,r,r,new A.G(w,r,A.aO(B.l.ac(0.25),B.p,1),v,r,r,B.m),r,r,r,H.Go,r,r,r),B.S],l)
for(w=s.w,u=w.length,t=0;t<w.length;w.length===u||(0,A.P)(w),++t)B.d.U(v,A.a([s.aIE(w[t],q),B.ba],l))
v.push(s.aID(q))
v.push(B.ba)
w=p.RG
p=(w==null?p.k2:w).ac(0.4)
w=A.t(12)
v.push(A.iR(new A.a0(D.Gp,A.Y(A.a([D.aCq,B.oj,s.OS("Cadastros > Usu\xe1rios"),s.OS("Cadastros > Filiais"),s.OS("Gest\xe3o de Acessos")],l),B.z,B.f,B.i,0,B.n),r),r,p,0,r,new A.am(w,B.o)))
p=s.at
if(p!=null)B.d.U(v,A.a([B.ba,A.p("\xdaltima altera\xe7\xe3o: "+s.aPi(p),r,r,r,r,r,q.ok.Q,B.bV,r,r)],l))
p=A.nA(v,B.E,r,!1)}}return A.cj(n,q.fx,p,m,r,r)},
aIE(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.a,f=i.Q,e=g===f||i.aVt(f,g),d=a0.c==null
f=!d
if(f){w=i.w
v=A.bOz(new A.au(w,new C.brD(a0),A.a7(w).i("au<1>")))}else v=h
w=a0.d
u=w.length
t=v!=null
s=t?i.ahp(v.a).a:0
r=A.t(12)
q=e?B.l:a1.ch
p=e?1.5:1
o=a1.Cc(B.L)
n=A.zw(h,!1,h,h,h,!1,h,h,!f||i.e?h:new C.brE(i,a0),h,h,h,h,h,!1,e)
m=A.p(a0.b,h,h,h,h,h,B.dg,h,h,h)
l=A.a([],x.s)
if(d)l.push("Pacote m\xednimo, sempre inclu\xeddo")
l.push(""+(u+s)+" telas")
f=A.p(B.d.bc(l," \xb7 "),h,h,h,h,h,a1.ok.Q,h,h,h)
u=A.a([],x.p)
if(t)u.push(i.ah0("Tudo do "+v.b.toLowerCase()+" +",!0))
for(t=w.length,k=0;k<w.length;w.length===t||(0,A.P)(w),++k){j=w[k]
s=i.r.h(0,j)
u.push(i.OS(s==null?j:s))}return A.iR(new A.kC(o,A.t8(u,D.abv,B.z,!1,new C.wN("pacote_"+g,x.O),n,f,D.abC,m),h),B.d4,h,0,h,new A.am(r,new A.aS(q,p,B.p,-1)))},
aID(d){var w,v,u,t,s,r,q=this,p=null,o=A.t(12),n=A.a([D.aMq,B.oj],x.p),m=q.x,l=m.length
if(l===0)n.push(A.p("A desenvolver",p,p,p,p,p,A.R(p,p,d.cy,p,p,p,p,p,p,p,p,p,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
else for(w=0;w<m.length;m.length===l||(0,A.P)(m),++w){v=m[w]
u=q.as.p(0,v.a)
t=q.e?p:new C.brB(q,v)
s=A.p(v.b,p,p,p,p,p,p,p,p,p)
r=v.c
n.push(M.Ez(p,B.aK,B.jX,t,p,A.p(new A.a3(r,new C.brC(q),A.a7(r).i("a3<1,h>")).bc(0,", "),p,p,p,p,p,p,p,p,p),s,u))}return A.iR(new A.a0(D.Gp,A.Y(n,B.z,B.f,B.i,0,B.n),p),p,p,0,p,new A.am(o,new A.aS(d.ch,1,B.p,-1)))},
ah0(d,e){var w=null,v=A.p("\u2022  ",w,w,w,w,w,A.R(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),u=e?B.am:B.aa
return new A.a0(B.l5,A.N(A.a([v,A.ae(A.p(d,w,w,w,w,w,A.R(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w)},
OS(d){return this.ah0(d,!1)},
aPi(d){var w=A.lE(d),v=w==null?null:w.zo()
if(v==null)return d
w=new C.brI()
return A.d(w.$1(A.dr(v)))+"/"+A.d(w.$1(A.cd(v)))+"/"+A.c0(v)+" "+A.d(w.$1(A.iy(v)))+":"+A.d(w.$1(A.C4(v)))}}
C.wN.prototype={}
var z=a.updateTypes(["ah<~>()","M(DC)"])
C.brF.prototype={
$0(){var w=this.a
w.d=!0
w.f=null},
$S:0}
C.brG.prototype={
$0(){var w,v,u,t,s,r,q,p="modulos",o="extensoes",n=this.a,m=this.b,l=J.S(m),k=x.N
n.r=A.ed(x.f.a(l.h(m,p)),k,k)
w=A.a([],x.o)
for(r=x.j,q=J.bd(r.a(l.h(m,"pacotes")));q.v();){v=q.gN(q)
J.dj(w,new C.DC(J.e(v,"chave"),J.e(v,"nome"),J.e(v,"inclui"),A.by(r.a(J.e(v,p)),!0,k)))}n.w=w
u=A.a([],x.h)
for(w=J.bd(r.a(l.h(m,o)));w.v();){t=w.gN(w)
J.dj(u,new C.amc(J.e(t,"chave"),J.e(t,"nome"),A.by(r.a(J.e(t,p)),!0,k)))}n.x=u
w=this.c
u=J.S(w)
n.y=n.Q=A.c2(u.h(w,"pacote"))
r=A.hf(r.a(u.h(w,o)),k)
n.z=r
s=A.f8(r,k)
n.as=s
w=u.h(w,"atualizado_em")
n.at=w==null?null:J.L(w)
n.d=!1},
$S:0}
C.brH.prototype={
$0(){var w=this.a
w.f=J.L(this.b)
w.d=!1},
$S:0}
C.brz.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.Q=v.a
else{v=v.c
w.Q=v==null?w.Q:v}},
$S:0}
C.brL.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:43}
C.brM.prototype={
$1(d){var w=null,v=A.p("Estas telas v\xe3o deixar de aparecer para todos os usu\xe1rios:\n\n\u2022 "+B.d.bc(this.a,"\n\u2022 ")+"\n\nOs dados ficam guardados e voltam se o acesso for liberado de novo.",w,w,w,w,w,w,w,w,w)
return A.dD(A.a([A.cE(B.bo,new C.brJ(d),w),A.qa(D.aNI,new C.brK(d))],x.p),w,v,w,D.aNq)},
$S:13}
C.brJ.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.brK.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.brN.prototype={
$0(){return this.a.e=!0},
$S:0}
C.brO.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.S(s)
t.y=t.Q=A.c2(r.h(s,"pacote"))
v=x.N
u=A.hf(x.j.a(r.h(s,"extensoes")),v)
t.z=u
w=A.f8(u,v)
t.as=w
s=r.h(s,"atualizado_em")
t.at=s==null?null:J.L(s)},
$S:0}
C.brP.prototype={
$0(){return this.a.e=!1},
$S:0}
C.brD.prototype={
$1(d){return d.a===this.a.c},
$S:z+1}
C.brE.prototype={
$1(d){return this.a.aFc(this.b,d===!0)},
$S:36}
C.brB.prototype={
$1(d){var w=this.a
return w.t(new C.brA(w,d,this.b))},
$S:36}
C.brA.prototype={
$0(){var w=this.a.as,v=this.c.a
return this.b===!0?w.H(0,v):w.K(0,v)},
$S:0}
C.brC.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:43}
C.brI.prototype={
$1(d){return B.c.ec(B.b.j(d),2,"0")},
$S:79};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.Wr.prototype,"gabO","Fq",0)
w(v,"gaPB","B0",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.w0,A.X)
v(A.I,[C.DC,C.amc])
w(C.Wr,A.a9)
v(A.d2,[C.brF,C.brG,C.brH,C.brz,C.brJ,C.brK,C.brN,C.brO,C.brP,C.brA])
v(A.db,[C.brL,C.brM,C.brD,C.brE,C.brB,C.brC,C.brI])
w(C.wN,A.dJ)})()
A.dB(b.typeUniverse,JSON.parse('{"w0":{"X":[],"o":[]},"Wr":{"a9":["w0"]},"wN":{"dJ":["1"],"qs":[],"jn":[],"dJ.T":"1"}}'))
var y={b:"https://api-omnilog.omnyatech.com.br/api/acessos/gestao"}
var x=(function rtii(){var w=A.W
return{s:w("v<h>"),p:w("v<o>"),h:w("v<amc>"),o:w("v<DC>"),j:w("K<@>"),f:w("Z<@,@>"),K:w("I"),O:w("wN<h>"),N:w("h"),Z:w("DC"),q:w("f0"),y:w("M"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Gp=new A.aC(16,14,16,12)
D.abq=new A.aC(16,8,16,12)
D.abv=new A.aC(28,0,16,12)
D.abC=new A.aC(4,4,12,4)
D.afk=new A.bu(B.av,48,B.c7,null,null)
D.aMF=new A.a8("As telas fora do pacote e das extens\xf5es marcadas n\xe3o aparecem para ningu\xe9m, inclusive para o administrador. Dentro do pacote, cada perfil continua vendo s\xf3 o que j\xe1 via.",null,null,null,null,null,null,null,null,null,null)
D.ac1=new A.eE(1,B.bX,D.aMF,null)
D.ar8=w([L.I5,F.x_,D.ac1],x.p)
D.aCj=new A.lU(B.bq,B.f,B.i,B.z,null,B.n,null,0,D.ar8,null)
D.afC=new A.bu(B.cG,18,null,null,null)
D.aMv=new A.a8("Exclusivas do administrador",null,B.dg,null,null,null,null,null,null,null,null)
D.anM=w([D.afC,B.mk,D.aMv],x.p)
D.aCq=new A.lU(B.bq,B.f,B.i,B.k,null,B.n,null,0,D.anM,null)
D.aFb=new A.cW(18,18,F.F3,null)
D.aOf=new A.a8("Acessos atualizados.",null,null,null,null,null,null,null,null,null,null)
D.aFI=new A.fE(D.aOf,B.F,null,null,null,null,null,null,null,null,null,null,null,B.ap,!1,null,null,null,B.x,null)
D.aMq=new A.a8("Extens\xf5es",null,B.dg,null,null,null,null,null,null,null,null)
D.aNq=new A.a8("Remover acesso?",null,null,null,null,null,null,null,null,null,null)
D.aNI=new A.a8("Remover acesso",null,null,null,null,null,null,null,null,null,null)
D.aPb=new A.a8("Gest\xe3o de Acessos",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["WJRkuABcqCMX67Ro4lbn0C/TRHo="]=a.current})($__dart_deferred_initializers__);