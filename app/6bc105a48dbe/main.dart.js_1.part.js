((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ceP(d){return new C.w1(d,null)},
w1:function w1(d,e){this.c=d
this.a=e},
DE:function DE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
amg:function amg(d,e,f){this.a=d
this.b=e
this.c=f},
Wu:function Wu(d,e,f,g,h){var _=this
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
bs8:function bs8(d){this.a=d},
bs9:function bs9(d,e,f){this.a=d
this.b=e
this.c=f},
bsa:function bsa(d,e){this.a=d
this.b=e},
bs2:function bs2(d,e,f){this.a=d
this.b=e
this.c=f},
bse:function bse(d){this.a=d},
bsf:function bsf(d){this.a=d},
bsc:function bsc(d){this.a=d},
bsd:function bsd(d){this.a=d},
bsg:function bsg(d){this.a=d},
bsh:function bsh(d,e){this.a=d
this.b=e},
bsi:function bsi(d){this.a=d},
bs6:function bs6(d){this.a=d},
bs7:function bs7(d,e){this.a=d
this.b=e},
bs4:function bs4(d,e){this.a=d
this.b=e},
bs3:function bs3(d,e,f){this.a=d
this.b=e
this.c=f},
bs5:function bs5(d){this.a=d},
bsb:function bsb(){},
wO:function wO(d,e){this.a=d
this.$ti=e}},D,E,F,G,H,I,K,L,M
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[3],C)
D=c[81]
E=c[80]
F=c[86]
G=c[35]
H=c[84]
I=c[82]
K=c[83]
L=c[85]
M=c[57]
C.w1.prototype={
a1(){var w=x.N
return new C.Wu(A.D(w,w),A.a([],x.o),A.a([],x.h),A.b8(w),A.b8(w))}}
C.DE.prototype={}
C.amg.prototype={}
C.Wu.prototype={
gagt(){var w="application/json",v=x.N
return A.C(["Authorization","Bearer "+this.a.c,"Accept",w,"Content-Type",w],v,v)},
gaaE(){var w,v,u,t=this
if(t.Q===t.y){w=t.as
v=w.a
u=t.z
w=v!==u.a||!w.b8J(u)}else w=!0
return w},
am(){this.aH()
this.Fs()},
Fs(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Fs=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.t(new C.bs8(s))
u=3
w=6
return A.c(A.dC(A.aK(y.b,0,null),s.gagt()).me(0,E.yW),$async$Fs)
case 6:r=e
if(r.b===403)throw A.i("Somente o administrador pode acessar esta tela.")
if(r.b!==200){m=r.b
throw A.i("N\xe3o foi poss\xedvel carregar (c\xf3digo "+m+").")}m=r
l=x.f
q=l.a(J.e(l.a(B.O.f6(0,A.b4(A.b3(m.e)).ak(0,m.w),null)),"data"))
p=l.a(J.e(q,"catalogo"))
o=l.a(J.e(q,"estado"))
s.t(new C.bs9(s,p,o))
u=1
w=5
break
case 3:u=2
j=t.pop()
n=A.J(j)
s.t(new C.bsa(s,n))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Fs,v)},
aht(d){var w,v,u,t,s,r,q,p=x.N,o=A.D(p,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
o.m(0,t.a,t)}s=A.b8(p)
r=A.b8(p)
q=d
for(;;){if(!(q!=null&&o.aD(0,q)&&r.H(0,q)))break
s.U(0,o.h(0,q).d)
q=o.h(0,q).c}return s},
ahu(d,e){var w,v,u,t,s,r,q,p=A.eX(this.aht(d),x.N)
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
if(e.p(0,t.a))for(s=t.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q)p.H(0,s[q])}return p},
aVG(d,e){var w,v,u,t,s,r,q=x.N,p=A.D(q,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
p.m(0,t.a,t)}w=p.h(0,d)
s=w==null?null:w.c
r=A.b8(q)
for(;;){if(!(s!=null&&r.H(0,s)))break
if(s===e)return!0
q=p.h(0,s)
s=q==null?null:q.c}return!1},
aFi(d,e){this.t(new C.bs2(this,e,d))},
B1(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$B1=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=q.ahu(q.y,q.z).bh(q.ahu(q.Q,q.as))
i=A.x(j).i("fD<1,h>")
h=A.H(new A.fD(j,new C.bse(q),i),i.i("u.E"))
B.d.iG(h)
w=h.length!==0?3:4
break
case 3:j=q.c
j.toString
w=5
return A.c(A.du(null,null,!0,null,new C.bsf(h),j,null,!0,x.y),$async$B1)
case 5:if(e!==!0){w=1
break}case 4:q.t(new C.bsg(q))
t=7
j=A.aK(y.b,0,null)
i=q.gagt()
m=q.Q
l=q.as
l=A.H(l,A.x(l).c)
w=10
return A.c(A.ne(j,B.O.fV(A.C(["pacote",m,"extensoes",l],x.N,x.K),null),i).me(0,E.yW),$async$B1)
case 10:p=e
if(p.b!==200){j=p.b
throw A.i("N\xe3o foi poss\xedvel salvar (c\xf3digo "+j+").")}j=p
i=x.f
o=i.a(J.e(i.a(B.O.f6(0,A.b4(A.b3(j.e)).ak(0,j.w),null)),"data"))
q.t(new C.bsh(q,o))
j=q.a.c
$.awp=null
w=11
return A.c(A.bU2(j),$async$B1)
case 11:j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(D.aFL)
r.push(9)
w=8
break
case 7:t=6
g=s.pop()
n=A.J(g)
j=q.c
if(j==null){r=[1]
w=8
break}j.X(x.q).f.bH(A.c2(null,null,null,B.c7,null,B.x,null,A.p(J.L(n),null,null,null,null,null,null,null,null,null),null,B.ap,null,null,null,null,null,null,null,null,null,null))
r.push(9)
w=8
break
case 6:r=[2]
case 8:t=2
if(q.c!=null)q.t(new C.bsi(q))
w=r.pop()
break
case 9:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$B1,v)},
I(d){var w,v,u,t,s=this,r=null,q=A.w(d),p=q.ax,o=p.a===B.u,n=o?B.aE:B.h,m=A.B(I.fB,o?B.h:B.l,r,r),l=x.p
n=A.cC(A.a([A.bh(r,r,r,m,r,r,s.d||s.e?r:s.gabS(),r,r,r,"Recarregar")],l),n,r,r,0,r,r,r,D.aPi,r)
if(s.d||s.f!=null)m=r
else{m=A.bOF(B.l,r,B.a11,r)
w=s.gaaE()&&!s.e?s.gaPO():r
v=s.e?D.aFe:K.qg
m=A.nN(!0,new A.a0(D.abs,G.aJ5(v,r,A.p(s.gaaE()?"Salvar altera\xe7\xf5es":"Nenhuma altera\xe7\xe3o",r,r,r,r,r,r,r,r,r),w,m),r),B.aH,!0)}if(s.d)p=B.jA
else{w=s.f
if(w!=null)p=A.by(new A.a0(B.cN,A.Y(A.a([D.afm,B.ba,A.p(w,r,r,r,r,r,r,B.bW,r,r),B.ba,A.tL(B.dH,B.a1O,s.gabS(),r)],l),B.k,B.f,B.T,0,B.n),r),r,r)
else{w=B.l.ac(0.08)
v=A.t(12)
v=A.a([A.A(r,D.aCm,B.j,r,r,new A.G(w,r,A.aO(B.l.ac(0.25),B.q,1),v,r,r,B.m),r,r,r,H.Gr,r,r,r),B.R],l)
for(w=s.w,u=w.length,t=0;t<w.length;w.length===u||(0,A.P)(w),++t)B.d.U(v,A.a([s.aIQ(w[t],q),B.ba],l))
v.push(s.aIP(q))
v.push(B.ba)
w=p.RG
p=(w==null?p.k2:w).ac(0.4)
w=A.t(12)
v.push(A.iS(new A.a0(D.Gs,A.Y(A.a([D.aCt,B.om,s.OV("Cadastros > Usu\xe1rios"),s.OV("Cadastros > Filiais"),s.OV("Gest\xe3o de Acessos")],l),B.z,B.f,B.i,0,B.n),r),r,p,0,r,new A.am(w,B.o)))
p=s.at
if(p!=null)B.d.U(v,A.a([B.ba,A.p("\xdaltima altera\xe7\xe3o: "+s.aPv(p),r,r,r,r,r,q.ok.Q,B.bW,r,r)],l))
p=A.nB(v,B.E,r,!1)}}return A.ck(n,q.fx,p,m,r,r)},
aIQ(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.a,f=i.Q,e=g===f||i.aVG(f,g),d=a0.c==null
f=!d
if(f){w=i.w
v=A.bP4(new A.au(w,new C.bs6(a0),A.a8(w).i("au<1>")))}else v=h
w=a0.d
u=w.length
t=v!=null
s=t?i.aht(v.a).a:0
r=A.t(12)
q=e?B.l:a1.ch
p=e?1.5:1
o=a1.Cd(B.L)
n=A.zy(h,!1,h,h,h,!1,h,h,!f||i.e?h:new C.bs7(i,a0),h,h,h,h,h,!1,e)
m=A.p(a0.b,h,h,h,h,h,B.dg,h,h,h)
l=A.a([],x.s)
if(d)l.push("Pacote m\xednimo, sempre inclu\xeddo")
l.push(""+(u+s)+" telas")
f=A.p(B.d.bc(l," \xb7 "),h,h,h,h,h,a1.ok.Q,h,h,h)
u=A.a([],x.p)
if(t)u.push(i.ah4("Tudo do "+v.b.toLowerCase()+" +",!0))
for(t=w.length,k=0;k<w.length;w.length===t||(0,A.P)(w),++k){j=w[k]
s=i.r.h(0,j)
u.push(i.OV(s==null?j:s))}return A.iS(new A.kC(o,A.t8(u,D.abx,B.z,!1,new C.wO("pacote_"+g,x.O),n,f,D.abE,m),h),B.d4,h,0,h,new A.am(r,new A.aT(q,p,B.q,-1)))},
aIP(d){var w,v,u,t,s,r,q=this,p=null,o=A.t(12),n=A.a([D.aMv,B.om],x.p),m=q.x,l=m.length
if(l===0)n.push(A.p("A desenvolver",p,p,p,p,p,A.S(p,p,d.cy,p,p,p,p,p,p,p,p,p,B.bY,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
else for(w=0;w<m.length;m.length===l||(0,A.P)(m),++w){v=m[w]
u=q.as.p(0,v.a)
t=q.e?p:new C.bs4(q,v)
s=A.p(v.b,p,p,p,p,p,p,p,p,p)
r=v.c
n.push(M.EB(p,B.aH,B.jY,t,p,A.p(new A.a3(r,new C.bs5(q),A.a8(r).i("a3<1,h>")).bc(0,", "),p,p,p,p,p,p,p,p,p),s,u))}return A.iS(new A.a0(D.Gs,A.Y(n,B.z,B.f,B.i,0,B.n),p),p,p,0,p,new A.am(o,new A.aT(d.ch,1,B.q,-1)))},
ah4(d,e){var w=null,v=A.p("\u2022  ",w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),u=e?B.am:B.aa
return new A.a0(B.l5,A.M(A.a([v,A.ae(A.p(d,w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w)},
OV(d){return this.ah4(d,!1)},
aPv(d){var w=A.lE(d),v=w==null?null:w.zp()
if(v==null)return d
w=new C.bsb()
return A.d(w.$1(A.ds(v)))+"/"+A.d(w.$1(A.cd(v)))+"/"+A.c1(v)+" "+A.d(w.$1(A.iy(v)))+":"+A.d(w.$1(A.C5(v)))}}
C.wO.prototype={}
var z=a.updateTypes(["ah<~>()","N(DE)"])
C.bs8.prototype={
$0(){var w=this.a
w.d=!0
w.f=null},
$S:0}
C.bs9.prototype={
$0(){var w,v,u,t,s,r,q,p="modulos",o="extensoes",n=this.a,m=this.b,l=J.R(m),k=x.N
n.r=A.e6(x.f.a(l.h(m,p)),k,k)
w=A.a([],x.o)
for(r=x.j,q=J.bb(r.a(l.h(m,"pacotes")));q.v();){v=q.gN(q)
J.dk(w,new C.DE(J.e(v,"chave"),J.e(v,"nome"),J.e(v,"inclui"),A.bz(r.a(J.e(v,p)),!0,k)))}n.w=w
u=A.a([],x.h)
for(w=J.bb(r.a(l.h(m,o)));w.v();){t=w.gN(w)
J.dk(u,new C.amg(J.e(t,"chave"),J.e(t,"nome"),A.bz(r.a(J.e(t,p)),!0,k)))}n.x=u
w=this.c
u=J.R(w)
n.y=n.Q=A.c0(u.h(w,"pacote"))
r=A.h5(r.a(u.h(w,o)),k)
n.z=r
s=A.eX(r,k)
n.as=s
w=u.h(w,"atualizado_em")
n.at=w==null?null:J.L(w)
n.d=!1},
$S:0}
C.bsa.prototype={
$0(){var w=this.a
w.f=J.L(this.b)
w.d=!1},
$S:0}
C.bs2.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.Q=v.a
else{v=v.c
w.Q=v==null?w.Q:v}},
$S:0}
C.bse.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:42}
C.bsf.prototype={
$1(d){var w=null,v=A.p("Estas telas v\xe3o deixar de aparecer para todos os usu\xe1rios:\n\n\u2022 "+B.d.bc(this.a,"\n\u2022 ")+"\n\nOs dados ficam guardados e voltam se o acesso for liberado de novo.",w,w,w,w,w,w,w,w,w)
return A.dE(A.a([A.cF(B.bo,new C.bsc(d),w),A.qc(D.aNO,new C.bsd(d))],x.p),w,v,w,D.aNw)},
$S:13}
C.bsc.prototype={
$0(){A.an(this.a,!1).aB(!1)
return null},
$S:0}
C.bsd.prototype={
$0(){A.an(this.a,!1).aB(!0)
return null},
$S:0}
C.bsg.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bsh.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.R(s)
t.y=t.Q=A.c0(r.h(s,"pacote"))
v=x.N
u=A.h5(x.j.a(r.h(s,"extensoes")),v)
t.z=u
w=A.eX(u,v)
t.as=w
s=r.h(s,"atualizado_em")
t.at=s==null?null:J.L(s)},
$S:0}
C.bsi.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bs6.prototype={
$1(d){return d.a===this.a.c},
$S:z+1}
C.bs7.prototype={
$1(d){return this.a.aFi(this.b,d===!0)},
$S:37}
C.bs4.prototype={
$1(d){var w=this.a
return w.t(new C.bs3(w,d,this.b))},
$S:37}
C.bs3.prototype={
$0(){var w=this.a.as,v=this.c.a
return this.b===!0?w.H(0,v):w.K(0,v)},
$S:0}
C.bs5.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:42}
C.bsb.prototype={
$1(d){return B.c.ec(B.b.j(d),2,"0")},
$S:81};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.Wu.prototype,"gabS","Fs",0)
w(v,"gaPO","B1",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.w1,A.Z)
v(A.I,[C.DE,C.amg])
w(C.Wu,A.a9)
v(A.d3,[C.bs8,C.bs9,C.bsa,C.bs2,C.bsc,C.bsd,C.bsg,C.bsh,C.bsi,C.bs3])
v(A.db,[C.bse,C.bsf,C.bs6,C.bs7,C.bs4,C.bs5,C.bsb])
w(C.wO,A.dj)})()
A.dA(b.typeUniverse,JSON.parse('{"w1":{"Z":[],"o":[]},"Wu":{"a9":["w1"]},"wO":{"dj":["1"],"qt":[],"jn":[],"dj.T":"1"}}'))
var y={b:"https://api-omnilog.omnyatech.com.br/api/acessos/gestao"}
var x=(function rtii(){var w=A.X
return{s:w("v<h>"),p:w("v<o>"),h:w("v<amg>"),o:w("v<DE>"),j:w("K<@>"),f:w("V<@,@>"),K:w("I"),O:w("wO<h>"),N:w("h"),Z:w("DE"),q:w("f1"),y:w("N"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Gs=new A.aD(16,14,16,12)
D.abs=new A.aD(16,8,16,12)
D.abx=new A.aD(28,0,16,12)
D.abE=new A.aD(4,4,12,4)
D.afm=new A.bv(B.aw,48,B.c7,null,null)
D.aMK=new A.a7("As telas fora do pacote e das extens\xf5es marcadas n\xe3o aparecem para ningu\xe9m, inclusive para o administrador. Dentro do pacote, cada perfil continua vendo s\xf3 o que j\xe1 via.",null,null,null,null,null,null,null,null,null,null)
D.ac3=new A.eE(1,B.bX,D.aMK,null)
D.ar9=w([L.I8,F.x1,D.ac3],x.p)
D.aCm=new A.lU(B.bq,B.f,B.i,B.z,null,B.n,null,0,D.ar9,null)
D.afE=new A.bv(B.cH,18,null,null,null)
D.aMA=new A.a7("Exclusivas do administrador",null,B.dg,null,null,null,null,null,null,null,null)
D.anO=w([D.afE,B.mk,D.aMA],x.p)
D.aCt=new A.lU(B.bq,B.f,B.i,B.k,null,B.n,null,0,D.anO,null)
D.aFe=new A.cW(18,18,F.F6,null)
D.aOl=new A.a7("Acessos atualizados.",null,null,null,null,null,null,null,null,null,null)
D.aFL=new A.fE(D.aOl,B.F,null,null,null,null,null,null,null,null,null,null,null,B.ap,!1,null,null,null,B.x,null)
D.aMv=new A.a7("Extens\xf5es",null,B.dg,null,null,null,null,null,null,null,null)
D.aNw=new A.a7("Remover acesso?",null,null,null,null,null,null,null,null,null,null)
D.aNO=new A.a7("Remover acesso",null,null,null,null,null,null,null,null,null,null)
D.aPi=new A.a7("Gest\xe3o de Acessos",null,B.b1,null,null,null,null,null,null,null,null)})()};
(a=>{a["i5io/MfeqnhykJyUwXYLf+wcr7Q="]=a.current})($__dart_deferred_initializers__);