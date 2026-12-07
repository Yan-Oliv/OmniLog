((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
clQ(d){return new C.wH(d,null)},
wH:function wH(d,e){this.c=d
this.a=e},
Ez:function Ez(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aoC:function aoC(d,e,f){this.a=d
this.b=e
this.c=f},
XT:function XT(d,e,f,g,h){var _=this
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
bxs:function bxs(d){this.a=d},
bxt:function bxt(d,e,f){this.a=d
this.b=e
this.c=f},
bxu:function bxu(d,e){this.a=d
this.b=e},
bxm:function bxm(d,e,f){this.a=d
this.b=e
this.c=f},
bxy:function bxy(d){this.a=d},
bxz:function bxz(d){this.a=d},
bxw:function bxw(d){this.a=d},
bxx:function bxx(d){this.a=d},
bxA:function bxA(d){this.a=d},
bxB:function bxB(d,e){this.a=d
this.b=e},
bxC:function bxC(d){this.a=d},
bxq:function bxq(d){this.a=d},
bxr:function bxr(d,e){this.a=d
this.b=e},
bxo:function bxo(d,e){this.a=d
this.b=e},
bxn:function bxn(d,e,f){this.a=d
this.b=e
this.c=f},
bxp:function bxp(d){this.a=d},
bxv:function bxv(){},
xu:function xu(d,e){this.a=d
this.$ti=e}},F,G,H,D,E,I,K,L,M,N
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[3],C)
F=c[85]
G=c[87]
H=c[58]
D=c[82]
E=c[81]
I=c[88]
K=c[86]
L=c[49]
M=c[83]
N=c[84]
C.wH.prototype={
a_(){var w=x.N
return new C.XT(A.B(w,w),A.a([],x.o),A.a([],x.h),A.bb(w),A.bb(w))}}
C.Ez.prototype={}
C.aoC.prototype={}
C.XT.prototype={
gaiA(){var w="application/json",v=x.N
return A.D(["Authorization","Bearer "+this.a.c,"Accept",w,"Content-Type",w],v,v)},
gacy(){var w,v,u,t=this
if(t.Q===t.y){w=t.as
v=w.a
u=t.z
w=v!==u.a||!w.beh(u)}else w=!0
return w},
ai(){this.aG()
this.Hb()},
Hb(){var w=0,v=A.n(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Hb=A.j(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.t(new C.bxs(s))
u=3
w=6
return A.c(A.dv(A.aH(y.b,0,null),s.gaiA()).jX(0,E.lh),$async$Hb)
case 6:r=e
if(r.b===403)throw A.i("Somente o administrador pode acessar esta tela.")
if(r.b!==200){m=r.b
throw A.i("N\xe3o foi poss\xedvel carregar (c\xf3digo "+m+").")}m=r
l=x.f
q=l.a(J.e(l.a(B.O.f7(0,A.b3(A.b2(m.e)).al(0,m.w),null)),"data"))
p=l.a(J.e(q,"catalogo"))
o=l.a(J.e(q,"estado"))
s.t(new C.bxt(s,p,o))
u=1
w=5
break
case 3:u=2
j=t.pop()
n=A.L(j)
s.t(new C.bxu(s,n))
w=5
break
case 2:w=1
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$Hb,v)},
ajI(d){var w,v,u,t,s,r,q,p=x.N,o=A.B(p,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
o.n(0,t.a,t)}s=A.bb(p)
r=A.bb(p)
q=d
for(;;){if(!(q!=null&&o.aE(0,q)&&r.G(0,q)))break
s.S(0,o.h(0,q).d)
q=o.h(0,q).c}return s},
ajJ(d,e){var w,v,u,t,s,r,q,p=A.f8(this.ajI(d),x.N)
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
if(e.p(0,t.a))for(s=t.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.P)(s),++q)p.G(0,s[q])}return p},
aZM(d,e){var w,v,u,t,s,r,q=x.N,p=A.B(q,x.Z)
for(w=this.w,v=w.length,u=0;u<w.length;w.length===v||(0,A.P)(w),++u){t=w[u]
p.n(0,t.a,t)}w=p.h(0,d)
s=w==null?null:w.c
r=A.bb(q)
for(;;){if(!(s!=null&&r.G(0,s)))break
if(s===e)return!0
q=p.h(0,s)
s=q==null?null:q.c}return!1},
aIH(d,e){this.t(new C.bxm(this,e,d))},
BI(){var w=0,v=A.n(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$BI=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=q.ajJ(q.y,q.z).bl(q.ajJ(q.Q,q.as))
i=A.x(j).i("fN<1,h>")
h=A.G(new A.fN(j,new C.bxy(q),i),i.i("r.E"))
B.d.iP(h)
w=h.length!==0?3:4
break
case 3:j=q.c
j.toString
w=5
return A.c(A.dw(null,null,!0,null,new C.bxz(h),j,null,!0,x.y),$async$BI)
case 5:if(e!==!0){w=1
break}case 4:q.t(new C.bxA(q))
t=7
j=A.aH(y.b,0,null)
i=q.gaiA()
m=q.Q
l=q.as
l=A.G(l,A.x(l).c)
w=10
return A.c(A.nB(j,B.O.fT(A.D(["pacote",m,"extensoes",l],x.N,x.K),null),i).jX(0,E.lh),$async$BI)
case 10:p=e
if(p.b!==200){j=p.b
throw A.i("N\xe3o foi poss\xedvel salvar (c\xf3digo "+j+").")}j=p
i=x.f
o=i.a(J.e(i.a(B.O.f7(0,A.b3(A.b2(j.e)).al(0,j.w),null)),"data"))
q.t(new C.bxB(q,o))
j=q.a.c
$.az_=null
w=11
return A.c(A.c_F(j),$async$BI)
case 11:j=q.c
if(j==null){r=[1]
w=8
break}j.W(x.q).f.bH(D.aHu)
r.push(9)
w=8
break
case 7:t=6
g=s.pop()
n=A.L(g)
j=q.c
if(j==null){r=[1]
w=8
break}j.W(x.q).f.bH(A.c2(null,null,null,B.bW,null,B.w,null,A.p(J.M(n),null,null,null,null,null,null,null,null,null),null,B.ao,null,null,null,null,null,null,null,null,null,null))
r.push(9)
w=8
break
case 6:r=[2]
case 8:t=2
if(q.c!=null)q.t(new C.bxC(q))
w=r.pop()
break
case 9:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$BI,v)},
I(d){var w,v,u,t,s=this,r=null,q=A.y(d),p=q.ax,o=p.a===B.v,n=o?B.aF:B.h,m=A.C(M.fE,o?B.h:B.l,r,r),l=x.p
n=A.cB(A.a([A.bh(r,r,r,m,r,r,s.d||s.e?r:s.gagZ(),r,r,r,"Recarregar")],l),n,r,r,0,r,r,r,D.aRc,r)
if(s.d||s.f!=null)m=r
else{m=A.bVb(B.l,r,B.a25,r)
w=s.gacy()&&!s.e?s.gaTy():r
v=s.e?N.a2a:F.qK
m=A.me(!0,new A.a_(D.acH,L.OR(v,r,A.p(s.gacy()?"Salvar altera\xe7\xf5es":"Nenhuma altera\xe7\xe3o",r,r,r,r,r,r,r,r,r),w,m),r),B.aB,!0)}if(s.d)p=B.hA
else{w=s.f
if(w!=null)p=A.bx(new A.a_(B.cr,A.W(A.a([D.agN,B.aZ,A.p(w,r,r,r,r,r,r,B.bD,r,r),B.aZ,A.rb(B.de,B.a2S,s.gagZ(),r)],l),B.k,B.f,B.S,0,B.n),r),r,r)
else{w=B.l.af(0.08)
v=A.v(12)
v=A.a([A.A(r,D.aE5,B.j,r,r,new A.H(w,r,A.aP(B.l.af(0.25),B.q,1),v,r,r,B.m),r,r,r,K.Ho,r,r,r),B.T],l)
for(w=s.w,u=w.length,t=0;t<w.length;w.length===u||(0,A.P)(w),++t)B.d.S(v,A.a([s.aMg(w[t],q),B.aZ],l))
v.push(s.aMf(q))
v.push(B.aZ)
w=p.RG
p=(w==null?p.k2:w).af(0.4)
w=A.v(12)
v.push(A.hV(new A.a_(D.Hp,A.W(A.a([D.aEd,B.jl,s.PZ("Cadastros > Usu\xe1rios"),s.PZ("Cadastros > Filiais"),s.PZ("Gest\xe3o de Acessos")],l),B.y,B.f,B.i,0,B.n),r),r,p,0,r,new A.am(w,B.o)))
p=s.at
if(p!=null)B.d.S(v,A.a([B.aZ,A.p("\xdaltima altera\xe7\xe3o: "+s.aTf(p),r,r,r,r,r,q.ok.Q,B.bD,r,r)],l))
p=A.n0(v,B.E,r,!1)}}return A.cm(n,q.fx,p,m,r,r)},
aMg(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.a,f=i.Q,e=g===f||i.aZM(f,g),d=a0.c==null
f=!d
if(f){w=i.w
v=A.bVB(new A.au(w,new C.bxq(a0),A.a9(w).i("au<1>")))}else v=h
w=a0.d
u=w.length
t=v!=null
s=t?i.ajI(v.a).a:0
r=A.v(12)
q=e?B.l:a1.ch
p=e?1.5:1
o=a1.D0(B.M)
n=A.Ah(h,!1,h,h,h,!1,h,h,!f||i.e?h:new C.bxr(i,a0),h,h,h,h,h,!1,e)
m=A.p(a0.b,h,h,h,h,h,B.d1,h,h,h)
l=A.a([],x.s)
if(d)l.push("Pacote m\xednimo, sempre inclu\xeddo")
l.push(""+(u+s)+" telas")
f=A.p(B.d.bi(l," \xb7 "),h,h,h,h,h,a1.ok.Q,h,h,h)
u=A.a([],x.p)
if(t)u.push(i.ajf("Tudo do "+v.b.toLowerCase()+" +",!0))
for(t=w.length,k=0;k<w.length;w.length===t||(0,A.P)(w),++k){j=w[k]
s=i.r.h(0,j)
u.push(i.PZ(s==null?j:s))}return A.hV(new A.kX(o,A.tO(u,D.acN,B.y,!1,new C.xu("pacote_"+g,x.O),n,f,D.acU,m),h),B.d7,h,0,h,new A.am(r,new A.aV(q,p,B.q,-1)))},
aMf(d){var w,v,u,t,s,r,q=this,p=null,o=A.v(12),n=A.a([D.aOi,B.jl],x.p),m=q.x,l=m.length
if(l===0)n.push(A.p("A desenvolver",p,p,p,p,p,A.S(p,p,d.cy,p,p,p,p,p,p,p,p,p,B.bO,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
else for(w=0;w<m.length;m.length===l||(0,A.P)(m),++w){v=m[w]
u=q.as.p(0,v.a)
t=q.e?p:new C.bxo(q,v)
s=A.p(v.b,p,p,p,p,p,p,p,p,p)
r=v.c
n.push(H.FE(p,B.aB,B.k7,t,p,A.p(new A.a1(r,new C.bxp(q),A.a9(r).i("a1<1,h>")).bi(0,", "),p,p,p,p,p,p,p,p,p),s,u))}return A.hV(new A.a_(D.Hp,A.W(n,B.y,B.f,B.i,0,B.n),p),p,p,0,p,new A.am(o,new A.aV(d.ch,1,B.q,-1)))},
ajf(d,e){var w=null,v=A.p("\u2022  ",w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),u=e?B.am:B.aa
return new A.a_(B.jT,A.N(A.a([v,A.ae(A.p(d,w,w,w,w,w,A.S(w,w,e?B.l:w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)],x.p),B.k,B.f,B.i,0,w),w)},
PZ(d){return this.ajf(d,!1)},
aTf(d){var w=A.le(d),v=w==null?null:w.xa()
if(v==null)return d
w=new C.bxv()
return A.d(w.$1(A.dm(v)))+"/"+A.d(w.$1(A.cd(v)))+"/"+A.c1(v)+" "+A.d(w.$1(A.i3(v)))+":"+A.d(w.$1(A.uC(v)))}}
C.xu.prototype={}
var z=a.updateTypes(["ah<~>()","J(Ez)"])
C.bxs.prototype={
$0(){var w=this.a
w.d=!0
w.f=null},
$S:0}
C.bxt.prototype={
$0(){var w,v,u,t,s,r,q,p="modulos",o="extensoes",n=this.a,m=this.b,l=J.R(m),k=x.N
n.r=A.dJ(x.f.a(l.h(m,p)),k,k)
w=A.a([],x.o)
for(r=x.j,q=J.b7(r.a(l.h(m,"pacotes")));q.v();){v=q.gN(q)
J.dp(w,new C.Ez(J.e(v,"chave"),J.e(v,"nome"),J.e(v,"inclui"),A.bA(r.a(J.e(v,p)),!0,k)))}n.w=w
u=A.a([],x.h)
for(w=J.b7(r.a(l.h(m,o)));w.v();){t=w.gN(w)
J.dp(u,new C.aoC(J.e(t,"chave"),J.e(t,"nome"),A.bA(r.a(J.e(t,p)),!0,k)))}n.x=u
w=this.c
u=J.R(w)
n.y=n.Q=A.c4(u.h(w,"pacote"))
r=A.hg(r.a(u.h(w,o)),k)
n.z=r
s=A.f8(r,k)
n.as=s
w=u.h(w,"atualizado_em")
n.at=w==null?null:J.M(w)
n.d=!1},
$S:0}
C.bxu.prototype={
$0(){var w=this.a
w.f=J.M(this.b)
w.d=!1},
$S:0}
C.bxm.prototype={
$0(){var w=this.a,v=this.c
if(this.b)w.Q=v.a
else{v=v.c
w.Q=v==null?w.Q:v}},
$S:0}
C.bxy.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bxz.prototype={
$1(d){var w=null,v=A.p("Estas telas v\xe3o deixar de aparecer para todos os usu\xe1rios:\n\n\u2022 "+B.d.bi(this.a,"\n\u2022 ")+"\n\nOs dados ficam guardados e voltam se o acesso for liberado de novo.",w,w,w,w,w,w,w,w,w)
return A.dH(A.a([A.cF(B.bo,new C.bxw(d),w),A.p8(D.aPF,new C.bxx(d))],x.p),w,v,w,w,D.aPm)},
$S:12}
C.bxw.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
C.bxx.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
C.bxA.prototype={
$0(){return this.a.e=!0},
$S:0}
C.bxB.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=J.R(s)
t.y=t.Q=A.c4(r.h(s,"pacote"))
v=x.N
u=A.hg(x.j.a(r.h(s,"extensoes")),v)
t.z=u
w=A.f8(u,v)
t.as=w
s=r.h(s,"atualizado_em")
t.at=s==null?null:J.M(s)},
$S:0}
C.bxC.prototype={
$0(){return this.a.e=!1},
$S:0}
C.bxq.prototype={
$1(d){return d.a===this.a.c},
$S:z+1}
C.bxr.prototype={
$1(d){return this.a.aIH(this.b,d===!0)},
$S:36}
C.bxo.prototype={
$1(d){var w=this.a
return w.t(new C.bxn(w,d,this.b))},
$S:36}
C.bxn.prototype={
$0(){var w=this.a.as,v=this.c.a
return this.b===!0?w.G(0,v):w.K(0,v)},
$S:0}
C.bxp.prototype={
$1(d){var w=this.a.r.h(0,d)
return w==null?d:w},
$S:45}
C.bxv.prototype={
$1(d){return B.c.ei(B.b.j(d),2,"0")},
$S:81};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.XT.prototype,"gagZ","Hb",0)
w(v,"gaTy","BI",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.wH,A.X)
v(A.I,[C.Ez,C.aoC])
w(C.XT,A.aa)
v(A.d8,[C.bxs,C.bxt,C.bxu,C.bxm,C.bxw,C.bxx,C.bxA,C.bxB,C.bxC,C.bxn])
v(A.dg,[C.bxy,C.bxz,C.bxq,C.bxr,C.bxo,C.bxp,C.bxv])
w(C.xu,A.db)})()
A.dF(b.typeUniverse,JSON.parse('{"wH":{"X":[],"o":[]},"XT":{"aa":["wH"]},"xu":{"db":["1"],"o2":[],"jh":[],"db.T":"1"}}'))
var y={b:"https://api-omnilog.omnyatech.com.br/api/acessos/gestao"}
var x=(function rtii(){var w=A.Y
return{s:w("w<h>"),p:w("w<o>"),h:w("w<aoC>"),o:w("w<Ez>"),j:w("K<@>"),f:w("V<@,@>"),K:w("I"),O:w("xu<h>"),N:w("h"),Z:w("Ez"),q:w("fb"),y:w("J"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Hp=new A.aB(16,14,16,12)
D.acH=new A.aB(16,8,16,12)
D.acN=new A.aB(28,0,16,12)
D.acU=new A.aB(4,4,12,4)
D.agN=new A.bl(B.aw,48,B.bW,null,null)
D.aOz=new A.a6("As telas fora do pacote e das extens\xf5es marcadas n\xe3o aparecem para ningu\xe9m, inclusive para o administrador. Dentro do pacote, cada perfil continua vendo s\xf3 o que j\xe1 via.",null,null,null,null,null,null,null,null,null,null)
D.adk=new A.eM(1,B.bZ,D.aOz,null)
D.asH=w([G.Ja,I.xE,D.adk],x.p)
D.aE5=new A.lv(B.br,B.f,B.i,B.y,null,B.n,null,0,D.asH,null)
D.ah6=new A.bl(B.cN,18,null,null,null)
D.aOn=new A.a6("Exclusivas do administrador",null,B.d1,null,null,null,null,null,null,null,null)
D.apl=w([D.ah6,B.mH,D.aOn],x.p)
D.aEd=new A.lv(B.br,B.f,B.i,B.k,null,B.n,null,0,D.apl,null)
D.aQc=new A.a6("Acessos atualizados.",null,null,null,null,null,null,null,null,null,null)
D.aHu=new A.fP(D.aQc,B.F,null,null,null,null,null,null,null,null,null,null,null,B.ao,!1,null,null,null,B.w,null)
D.aOi=new A.a6("Extens\xf5es",null,B.d1,null,null,null,null,null,null,null,null)
D.aPm=new A.a6("Remover acesso?",null,null,null,null,null,null,null,null,null,null)
D.aPF=new A.a6("Remover acesso",null,null,null,null,null,null,null,null,null,null)
D.aRc=new A.a6("Gest\xe3o de Acessos",null,B.b0,null,null,null,null,null,null,null,null)})()};
(a=>{a["2TrPf6v562dwFdwiwZEL0SZHJ78="]=a.current})($__dart_deferred_initializers__);