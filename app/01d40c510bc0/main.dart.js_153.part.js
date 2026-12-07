((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,F,P,Q,R,S,B={
css(d){var w="contatos"
return A.qB(w,new B.b8_(d),null,w,new B.b80(d))},
b7R(d){return B.csj(d)},
csj(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b7R=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aH("https://api-omnilog.omnyatech.com.br/api/contatos/s",0,null)
t=4
q=new A.aj(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dv(i,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b7R)
case 7:p=f
o=new A.aj(Date.now(),0,!1)
o.bl(q)
if(p.b===200){k=p
n=C.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
if(!J.f(J.e(n,"success"),!0)){k=A.at(J.e(n,"message"))
throw A.i(k)}m=J.e(n,"data")
k=J.eK(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.at("Falha ao buscar contatos: "+J.e0(p))
throw A.i(k)}r.push(6)
w=5
break
case 4:t=3
h=s.pop()
l=A.M(h)
A.d(l)
throw h
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7R,v)},
b7Z(d,e){return B.csr(d,e)},
csr(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b7Z=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.c+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b7Z)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b===200){m=q
o=C.O.al(0,A.b3(A.b2(m.e)).al(0,m.w))
if(J.f(J.e(o,"success"),!0)&&J.dG(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dG(o,"id")){u=o
w=1
break}else{m=A.at("Formato de resposta inv\xe1lido")
throw A.i(m)}}else{m=A.at("Contato n\xe3o encontrado: "+J.e0(q))
throw A.i(m)}t=2
w=6
break
case 4:t=3
j=s.pop()
n=A.M(j)
A.d(n)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7Z,v)},
b7T(d,e){return B.csl(d,e)},
csl(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b7T=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.c,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f4(l,C.O.hC(d),n),$async$b7T)
case 7:k=g
p=new A.aj(Date.now(),0,!1)
p.bl(q)
if(k.b!==201&&k.b!==200){n=A.at("Erro ao cadastrar contato: "+k.go_(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.M(j)
A.d(o)
u=!1
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7T,v)},
b7X(d,e,f){return B.csp(d,e,f)},
csp(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b7X=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aH(y.c+f,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.nB(l,C.O.hC(d),n),$async$b7X)
case 7:k=h
p=new A.aj(Date.now(),0,!1)
p.bl(q)
if(k.b!==200){n=A.at("Erro ao atualizar contato: "+k.go_(0))
throw A.i(n)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
o=A.M(j)
A.d(o)
u=!1
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
w=r.pop()
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$b7X,v)},
b7V(d,e){return B.csn(d,e)},
csn(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b7V=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aH(y.c+e,0,null)
u=3
r=new A.aj(Date.now(),0,!1)
n=x.N
w=6
return A.c(A4.jx(l,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b7V)
case 6:q=g
p=new A.aj(Date.now(),0,!1)
p.bl(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=A.at("Erro "+q.b+": "+J.e0(q))
throw A.i(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.M(k)
n=A.at("Erro ao deletar contato: "+A.d(o))
throw A.i(n)
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
w=s.pop()
break
case 5:return A.l(null,v)
case 1:return A.k(t.at(-1),v)}})
return A.m($async$b7V,v)},
b8_:function b8_(d){this.a=d},
b80:function b80(d){this.a=d},
zX:function zX(d,e,f){this.c=d
this.d=e
this.a=f},
VZ:function VZ(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bfu:function bfu(d){this.a=d},
bfv:function bfv(){},
bfw:function bfw(d){this.a=d},
bfx:function bfx(d){this.a=d},
bfy:function bfy(){},
cj3(d,e,f){return new B.wl(e,d,f,null)},
wl:function wl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Wu:function Wu(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.x=_.w=!1
_.fD$=g
_.fE$=h
_.cC$=i
_.a6$=j
_.c=_.a=null},
bmu:function bmu(d){this.a=d},
bmg:function bmg(d,e){this.a=d
this.b=e},
bmf:function bmf(){},
bmh:function bmh(d){this.a=d},
bmm:function bmm(d,e,f){this.a=d
this.b=e
this.c=f},
bml:function bml(d,e){this.a=d
this.b=e},
bmk:function bmk(){},
bmi:function bmi(d){this.a=d},
bmj:function bmj(d){this.a=d},
bm5:function bm5(d,e,f){this.a=d
this.b=e
this.c=f},
bm3:function bm3(d,e){this.a=d
this.b=e},
bm4:function bm4(d,e){this.a=d
this.b=e},
bm6:function bm6(){},
bme:function bme(d){this.a=d},
bmd:function bmd(d,e){this.a=d
this.b=e},
bma:function bma(d,e){this.a=d
this.b=e},
bm7:function bm7(d,e){this.a=d
this.b=e},
bm8:function bm8(d){this.a=d},
bm9:function bm9(){},
bmb:function bmb(d){this.a=d},
bmc:function bmc(d){this.a=d},
bmr:function bmr(d){this.a=d},
bmq:function bmq(d){this.a=d},
bms:function bms(d,e){this.a=d
this.b=e},
bmo:function bmo(d){this.a=d},
bmp:function bmp(d){this.a=d},
bmt:function bmt(d){this.a=d},
bmn:function bmn(d){this.a=d},
a11:function a11(){},
a12:function a12(){},
AU:function AU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xe:function Xe(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bre:function bre(d,e){this.a=d
this.b=e},
brf:function brf(d){this.a=d},
brg:function brg(){},
brh:function brh(d){this.a=d},
bri:function bri(d){this.a=d},
brj:function brj(){}},D,T,G,U,V,W,X,Y,L,M,N,Z,A_,A0,A1,H,I,E,A2,A3,A4,K,A5
J=c[1]
A=c[0]
C=c[2]
O=c[75]
F=c[74]
P=c[108]
Q=c[92]
R=c[191]
S=c[173]
B=a.updateHolder(c[10],B)
D=c[241]
T=c[78]
G=c[242]
U=c[52]
V=c[115]
W=c[154]
X=c[198]
Y=c[183]
L=c[50]
M=c[227]
N=c[217]
Z=c[180]
A_=c[230]
A0=c[200]
A1=c[119]
H=c[79]
I=c[97]
E=c[151]
A2=c[116]
A3=c[130]
A4=c[80]
K=c[124]
A5=c[123]
B.zX.prototype={
a_(){var w=$.ag()
return new B.VZ(new A.aY(null,x.w),new A.ac(C.p,w),new A.ac(C.p,w),new A.ac(C.p,w))}}
B.VZ.prototype={
ND(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$ND=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a5(t.e)
r=t.f
r=r==null?null:C.c.a5(r)
w=3
return A.c(B.b7T(A.D(["title",s,"desc",r,"numero",C.c.a5(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$ND)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHv)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHg)}case 1:return A.l(u,v)}})
return A.m($async$ND,v)},
I(d){var w=this,v=null
return A.cm(A.cB(v,v,v,v,v,v,v,v,D.aPl,v),v,new A.a_(C.E,A.eh(v,A.n0(A.a([A.cy(!0,!1,w.w,G.qO,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bfu(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bfv()),C.T,A.cy(!0,!1,w.x,G.qP,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bfw(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.Jt,!0,v,!1,v,v,A.a([new L.rg()],x.V),v,C.ci,v,1,v,!1,new B.bfx(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bfy()),C.bx,A.e1(M.f7,N.mN,w.gaLn(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f0,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.wl.prototype={
a_(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.Wu(u,v,new A.ac(C.p,$.ag()),w,w,w,w)}}
B.Wu.prototype={
ai(){var w,v=this
v.aG()
v.vl()
v.lX(A.cS(["contatos"],x.N),new B.bmu(v))
w=A.bp(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bS()
v.r=w
v.f.ac(0,v.gaeD())},
k(){var w=this.f
w.O(0,this.gaeD())
w.B$=$.ag()
w.E$=0
this.aFb()},
aNZ(){if(this.c==null)return
this.agl()},
vl(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$vl=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.css(r.a.c),$async$vl)
case 7:q=e
if(r.c==null){w=1
break}r.t(new B.bmg(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
if(r.c!=null)r.Or("Erro ao carregar contatos: "+A.d(p),!0)
if(r.c==null){w=1
break}r.t(new B.bmh(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$vl,v)},
Or(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.C(e?C.aw:C.b6,C.h,u,u),C.N,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.w,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.v(8),C.o),u,u))},
aNY(d){return this.Or(d,!1)},
agl(){var w=this.f.a.a.toLowerCase(),v=A.az("\\D",!0,!1,!1)
this.t(new B.bmm(this,w,A.aR(w,v,"")))},
a_2(){return C.d.p(A.a(["ADM","L3_GTE","L2_GSR","L4_MNG","L5_GER"],x.s),this.a.d)},
Bd(d){return this.aPn(d)},
aPn(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Bd=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bmk(),o,null,!0,x.y),$async$Bd)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b7V(r.a.c,d),$async$Bd)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.vl(),$async$Bd)
case 11:r.aNY("Contato exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.M(n)
if(r.c==null){w=1
break}r.Or("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bd,v)},
YG(d){return this.aHT(d)},
aHT(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$YG=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.az("\\D",!0,!1,!1)
r=A.aR(d,s,"")
if(r.length===0){t.Or("N\xfamero inv\xe1lido",!0)
w=1
break}s=t.c
s.toString
U.ays(new B.bm5(t,d,r),s,V.Dj,null,x.z)
case 1:return A.l(u,v)}})
return A.m($async$YG,v)},
aNW(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.B(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.Q)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.K(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aE(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bP<1>")
p=A.G(new A.bP(l,w),w.i("r.E"))
C.d.iP(p)
o=A.B(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.Q)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.d.eW(m,new B.bm6())
o.n(0,q,m)}return o},
aNX(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.v(12)
v=w.go
v=A.a([new A.aT(0,C.Z,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),C.aK,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.C(C.bg,r,p,p)
return A.iH(p,A.h7(p,C.aS,!1,p,!0,C.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,C.a8,p,Q.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por nome, descri\xe7\xe3o ou telefone...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bh(p,p,p,A.C(A2.dc,r,p,p),p,p,new B.bme(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a5,p,p,p,p),p,C.ah,new A.H(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aJP(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.y(j)
j=J.R(d)
v=j.h(d,"title")
if(v==null)v="Sem t\xedtulo"
u=j.h(d,"desc")
if(u==null)u=""
t=j.h(d,"numero")
if(t==null)t=""
s=l.a_2()
j=A.v(16)
r=A.v(16)
q=A.a([C.l,A.U(C.e.R(178.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)],x.O)
p=A.v(12)
o=J.R(v)
q=A.A(k,A.bx(A.p(o.gc3(v)?J.nE(o.h(v,0)):"?",k,k,k,k,k,Z.oU,k,k,k),k,k),C.j,k,k,new A.H(k,k,k,p,k,new A.is(C.dp,C.eV,C.cp,q,k,k),C.m),k,50,k,k,k,k,50)
p=w.ok
o=p.w
n=x.p
o=A.a([A.p(v,k,k,k,k,k,o==null?k:o.n3(C.am),k,k,k)],n)
if(J.eu(u)){p=p.z
C.d.S(o,A.a([C.bv,A.p(u,k,1,C.au,k,k,p==null?k:p.aO(w.cy),k,k,k)],n))}if(J.eu(t)){p=A.U(C.e.R(25.5),D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255)
m=A.v(12)
C.d.S(o,A.a([C.a2,A.A(k,A.N(A.a([D.agB,C.aM,A.p(t,k,k,k,k,k,A.S(k,k,D.eI,k,k,k,k,k,k,k,k,12,k,k,C.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],n),C.k,C.f,C.S,0,k),C.j,k,k,new A.H(p,k,k,m,k,k,C.m),k,k,k,C.cf,k,k,k)],n))}q=A.a([q,C.bL,A.ae(A.W(o,C.y,C.f,C.i,0,C.n),1)],n)
if(s)q.push(A.xF(k,A_.B6,k,new B.bm9(),new B.bma(l,d),new A.am(A.v(12),C.o),k,x.N))
else{p=C.e.R(25.5)
o=A.U(p,D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255)
m=A.v(8)
m=A.A(k,A.bh(k,k,k,A.C(D.Ii,D.eI,k,20),k,k,new B.bmb(t),k,k,k,"Ligar"),C.j,k,k,new A.H(o,k,k,m,k,k,C.m),k,k,k,k,k,k,k)
p=A.U(p,E.hE.l()>>>16&255,E.hE.l()>>>8&255,E.hE.l()&255)
o=A.v(8)
q.push(A.N(A.a([m,C.W,A.A(k,A.bh(k,k,k,A.C(C.h_,E.hE,k,20),k,k,new B.bmc(t),k,k,k,"WhatsApp"),C.j,k,k,new A.H(p,k,k,o,k,k,C.m),k,k,k,k,k,k,k)],n),C.k,C.f,C.S,0,k))}return A.A(k,A.cJ(!1,C.P,!0,j,A.cN(!1,r,!0,A.A(k,A.N(q,C.y,C.f,C.i,0,k),C.j,k,k,k,k,k,k,C.E,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.bmd(l,t),k,k,k,k,k,k,k),C.j,w.at,2,k,k,k,k,k,C.aP),C.j,k,k,k,k,k,C.X,k,k,k,k)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d)
if(!l.w)return A.cm(k,j.fx,C.be,k,k,k)
w=j.ax.a===C.v
v=w?C.aF:C.h
u=l.x?C.cM:C.bg
t=x.p
u=A.a([A.bh(k,k,k,A.C(u,w?C.h:C.l,k,k),k,k,new B.bmr(l),k,k,k,k)],t)
if(l.a_2())u.push(A.bh(k,k,k,A.C(W.qx,w?C.h:C.l,k,k),k,k,new B.bms(l,d),k,k,k,"Adicionar contato"))
w=A.cB(u,v,k,k,0,k,k,k,D.aOm,k)
v=A.a([],t)
if(l.x)v.push(l.aNX())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.y(u)
u=l.f.a.a.length===0
r=!u
q=r?S.f5:X.qD
p=s.cy
q=A.C(q,A.U(C.e.R(76.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255),k,80)
o=r?"Nenhum contato encontrado":"Nenhum contato dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.T,A.p(o,k,k,k,k,k,m==null?k:m.aO(p),k,k,k),C.a2],t)
if(u&&l.a_2()){u=n.z
t.push(A.p("Comece adicionando seu primeiro contato",k,k,k,k,k,u==null?k:u.aO(A.U(C.e.R(178.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255)),k,k,k))}u=A.bx(A.W(t,C.k,C.aD,C.i,0,C.n),k,k)}else{u=l.aNW(u)
t=A.x(u).i("cG<1,2>")
t=A.eQ(new A.cG(u,t),new B.bmt(l),t.i("r.E"),x.I)
u=A.G(t,A.x(t).i("r.E"))
u=A.n0(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cm(w,j.fx,A.W(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a11.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
B.a12.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFa()}}
B.AU.prototype={
a_(){var w=$.ag()
return new B.Xe(new A.aY(null,x.w),new A.ac(C.p,w),new A.ac(C.p,w),new A.ac(C.p,w))}}
B.Xe.prototype={
ai(){this.aG()
this.O4()},
k(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.am()},
O4(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$O4=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b7Z(o.c,o.e),$async$O4)
case 7:q=e
r.t(new B.bre(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.M(m)
o=r.c
if(o==null){w=1
break}o.W(x.q).f.bH(A.c2(null,null,null,null,null,C.w,null,A.p("Erro ao carregar contato: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ao,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).av(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$O4,v)},
R_(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$R_=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a5(t.e)
r=t.f
r=r==null?null:C.c.a5(r)
q=A.D(["title",s,"desc",r,"numero",C.c.a5(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b7X(q,r.c,r.e),$async$R_)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHo)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHf)}case 1:return A.l(u,v)}})
return A.m($async$R_,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aQ5,v)
return A.cm(u,v,w.z?C.be:new A.a_(C.E,A.eh(v,A.n0(A.a([A.cy(!0,!1,w.w,G.qO,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.brf(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.brg()),C.T,A.cy(!0,!1,w.x,G.qP,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.brh(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.Jt,!0,v,!1,v,v,A.a([new L.rg()],x.V),v,C.ci,v,1,v,!1,new B.bri(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.brj()),C.bx,A.e1(M.f7,N.mN,w.gb6Q(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f0,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
var z=a.updateTypes(["ah<~>()","~()","AU(O)","zX(O)"])
B.b8_.prototype={
$0(){return B.b7R(this.a)},
$S:17}
B.b80.prototype={
$0(){return O.t4("/contatos/s",this.a)},
$S:17}
B.bfu.prototype={
$1(d){return this.a.e=d},
$S:7}
B.bfv.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bfw.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bfx.prototype={
$1(d){return this.a.r=d},
$S:7}
B.bfy.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3}
B.bmu.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.vl(),$async$$0)
case 3:if(s.c==null){w=1
break}s.agl()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmg.prototype={
$0(){var w=this.a,v=x.P,u=A.bA(this.b,!0,v)
w.d=u
v=A.bA(u,!0,v)
w.e=v
C.d.eW(v,new B.bmf())
w.w=!0},
$S:0}
B.bmf.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.K(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.K(w==null?"":w).toLowerCase())},
$S:21}
B.bmh.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bmm.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bA(t,!0,x.P)
else{w=A.a9(t).i("av<1>")
v=A.G(new A.av(t,new B.bml(v,this.c),w),w.i("r.E"))
u.e=v}},
$S:0}
B.bml.prototype={
$1(d){var w,v,u,t,s=J.R(d),r=s.h(d,"title")
r=J.K(r==null?"":r)
w=s.h(d,"desc")
w=J.K(w==null?"":w)
s=s.h(d,"numero")
v=J.K(s==null?"":s).toLowerCase()
s=A.az("\\D",!0,!1,!1)
u=A.aR(v,s,"")
s=this.a
t=!0
if(!C.c.p(r.toLowerCase(),s))if(!C.c.p(w.toLowerCase(),s))if(!C.c.p(v,s)){s=this.b
s=s.length!==0&&C.c.p(u,s)}else s=t
else s=t
else s=t
return s},
$S:2}
B.bmk.prototype={
$1(d){var w=null,v=A.v(20),u=x.p,t=A.N(A.a([A.C(A5.dd,C.t,w,w),C.W,K.dG],u),C.k,C.f,C.i,0,w)
return A.dH(A.a([A.cF(C.bo,new B.bmi(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(K.cS,new B.bmj(d),A.c6(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.v(8),C.o),w,w,w,w,w))],u),w,D.aQN,w,new A.am(v,C.o),t)},
$S:12}
B.bmi.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
B.bmj.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
B.bm5.prototype={
$1(d){var w=null,v=A.A(w,w,C.j,w,w,new A.H(C.L,w,w,A.v(2),w,w,C.m),w,4,R.nB,w,w,w,40),u=C.e.R(25.5),t=A.U(u,D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255),s=this.b,r=this.a,q=this.c
t=A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.C(D.Ii,D.eI,w,w),C.j,w,w,new A.H(t,w,w,w,w,w,C.bd),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bm3(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,D.aPP,w,w,w)
u=A.U(u,E.hE.l()>>>16&255,E.hE.l()>>>8&255,E.hE.l()&255)
return A.me(!0,A.W(A.a([v,C.T,t,A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.C(C.h_,E.hE,w,w),C.j,w,w,new A.H(u,w,w,w,w,w,C.bd),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bm4(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,P.oZ,w,w,w)],x.p),C.k,C.f,C.S,0,C.n),C.aB,!0)},
$S:201}
B.bm3.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).av(null)
t=A.aH("tel:"+u.b,0,null)
w=4
return A.c(F.l5(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.qV),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bm4.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).av(null)
t=A.aH("https://wa.me/55"+u.b,0,null)
w=4
return A.c(F.l5(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.dM),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bm6.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.K(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.K(w==null?"":w).toLowerCase())},
$S:21}
B.bme.prototype={
$0(){this.a.f.ba(0,C.a_)},
$S:0}
B.bmd.prototype={
$0(){return this.a.YG(this.b)},
$S:0}
B.bma.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.di(new B.bm7(w,t.b),null,x.z)
A.an(v,!1).eb(u).bg(new B.bm8(w),x.a)}else if(d==="delete")t.a.Bd(J.e(t.b,"id"))},
$S:7}
B.bm7.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.AU(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bm8.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vl()},
$S:20}
B.bm9.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.lr(A.N(A.a([A.C(A3.f6,C.l,w,w),C.W,A0.xO],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.lr(A.N(A.a([A.C(A1.eq,C.t,w,w),C.W,K.cS],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.Q)},
$S:71}
B.bmb.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aH("tel:"+A.d(J.ayR(u.a,A.az("\\D",!0,!1,!1),"")),0,null)
w=4
return A.c(F.l5(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.qV),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmc.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aH("https://wa.me/55"+A.d(J.ayR(u.a,A.az("\\D",!0,!1,!1),"")),0,null)
w=4
return A.c(F.l5(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.dM),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmr.prototype={
$0(){var w=this.a
if(w.c==null)return
w.t(new B.bmq(w))},
$S:0}
B.bmq.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.ba(0,C.a_)},
$S:0}
B.bms.prototype={
$0(){var w=this.a,v=A.di(new B.bmo(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new B.bmp(w),x.a)},
$S:0}
B.bmo.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zX(v,w,null)},
$S:z+3}
B.bmp.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vl()},
$S:20}
B.bmt.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.y(s)
s=A.U(C.e.R(25.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
w=A.v(8)
v=x.p
v=A.a([new A.a_(Y.zH,A.N(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.S(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.H(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.S(v,J.cU(d.b,new B.bmn(t),x.l))
v.push(C.a2)
return A.W(v,C.y,C.f,C.i,0,C.n)},
$S:208}
B.bmn.prototype={
$1(d){return this.a.aJP(d)},
$S:107}
B.bre.prototype={
$0(){var w=this.a,v=this.b,u=J.R(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"numero")
w.r=v==null?"":v
w.w.saf(0,w.e)
v=w.f
if(v==null)v=""
w.x.saf(0,v)
w.y.saf(0,w.r)
w.z=!1},
$S:0}
B.brf.prototype={
$1(d){return this.a.e=d},
$S:7}
B.brg.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.brh.prototype={
$1(d){return this.a.f=d},
$S:7}
B.bri.prototype={
$1(d){return this.a.r=d},
$S:7}
B.brj.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3};(function aliases(){var w=B.a11.prototype
w.aFa=w.k
w=B.a12.prototype
w.aFb=w.k})();(function installTearOffs(){var w=a._instance_0u
w(B.VZ.prototype,"gaLn","ND",0)
w(B.Wu.prototype,"gaeD","aNZ",1)
w(B.Xe.prototype,"gb6Q","R_",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d8,[B.b8_,B.b80,B.bmu,B.bmg,B.bmh,B.bmm,B.bmi,B.bmj,B.bm3,B.bm4,B.bme,B.bmd,B.bmb,B.bmc,B.bmr,B.bmq,B.bms,B.bre])
v(A.X,[B.zX,B.wl,B.AU])
v(A.aa,[B.VZ,B.a11,B.Xe])
v(A.dg,[B.bfu,B.bfv,B.bfw,B.bfx,B.bfy,B.bml,B.bmk,B.bm5,B.bma,B.bm7,B.bm8,B.bm9,B.bmo,B.bmp,B.bmt,B.bmn,B.brf,B.brg,B.brh,B.bri,B.brj])
u(B.a12,B.a11)
u(B.Wu,B.a12)
v(A.fd,[B.bmf,B.bm6])
w(B.a11,A.cn)
w(B.a12,T.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"zX":{"X":[],"o":[]},"VZ":{"aa":["zX"]},"wl":{"X":[],"o":[]},"Wu":{"aa":["wl"]},"AU":{"X":[],"o":[]},"Xe":{"aa":["AU"]}}'))
var y={c:"https://api-omnilog.omnyatech.com.br/api/contatos/"}
var x=(function rtii(){var w=A.Y
return{I:w("kC"),E:w("w<aT>"),O:w("w<P>"),t:w("w<V<h,@>>"),Q:w("w<kO<h>>"),s:w("w<h>"),V:w("w<d0>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<h,@>>"),P:w("V<h,@>"),a:w("bC"),N:w("h"),l:w("o"),q:w("fb"),y:w("J"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.eI=new A.P(1,0.20392156862745098,0.6588235294117647,0.3254901960784314,C.r)
D.Ii=new A.ab(57638,"MaterialIcons",!1)
D.aeY=new A.ab(58530,"MaterialIcons",!1)
D.agB=new A.bl(D.aeY,12,D.eI,null,null)
D.Jt=new A.iM(null,null,null,"N\xfamero",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aOD=new A.a7("Erro ao atualizar contato.",null,null,null,null,null,null,null,null,null,null)
D.aHf=new A.fP(D.aOD,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aQC=new A.a7("Erro ao cadastrar contato.",null,null,null,null,null,null,null,null,null,null)
D.aHg=new A.fP(D.aQC,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aQE=new A.a7("Contato atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHo=new A.fP(D.aQE,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aRp=new A.a7("Contato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHv=new A.fP(D.aRp,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aOm=new A.a7("Contatos",null,C.b4,null,null,null,null,null,null,null,null)
D.aPl=new A.a7("Cadastrar Contato",null,null,null,null,null,null,null,null,null,null)
D.aPP=new A.a7("Ligar",null,null,null,null,null,null,null,null,null,null)
D.aQ5=new A.a7("Editar Contato",null,null,null,null,null,null,null,null,null,null)
D.aQN=new A.a7("Deseja realmente excluir este contato?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["SuPLWGBoXPvdP/6LzXwoKmNz4lo="]=a.current})($__dart_deferred_initializers__);