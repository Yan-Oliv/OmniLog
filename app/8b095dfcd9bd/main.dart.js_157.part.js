((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,O,F,P,Q,R,S,B={
csW(d){var w="contatos"
return A.qC(w,new B.b86(d),null,w,new B.b87(d))},
b7Y(d){return B.csN(d)},
csN(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b7Y=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aH("https://api-omnilog.omnyatech.com.br/api/contatos/s",0,null)
t=4
q=new A.aj(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dv(i,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b7Y)
case 7:p=f
o=new A.aj(Date.now(),0,!1)
o.bk(q)
if(p.b===200){k=p
n=C.O.al(0,A.b3(A.b2(k.e)).al(0,k.w))
if(!J.h(J.e(n,"success"),!0)){k=A.au(J.e(n,"message"))
throw A.i(k)}m=J.e(n,"data")
k=J.eK(m,x.P)
u=k
r=[1]
w=5
break}else{k=A.au("Falha ao buscar contatos: "+J.e_(p))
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
return A.m($async$b7Y,v)},
b85(d,e){return B.csV(d,e)},
csV(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b85=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.c+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b85)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bk(r)
if(q.b===200){m=q
o=C.O.al(0,A.b3(A.b2(m.e)).al(0,m.w))
if(J.h(J.e(o,"success"),!0)&&J.dG(o,"data")){m=J.e(o,"data")
u=m
w=1
break}else if(J.dG(o,"id")){u=o
w=1
break}else{m=A.au("Formato de resposta inv\xe1lido")
throw A.i(m)}}else{m=A.au("Contato n\xe3o encontrado: "+J.e_(q))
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
return A.m($async$b85,v)},
b8_(d,e){return B.csP(d,e)},
csP(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b8_=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=A.aH(y.c,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.f5(l,C.O.hC(d),n),$async$b8_)
case 7:k=g
p=new A.aj(Date.now(),0,!1)
p.bk(q)
if(k.b!==201&&k.b!==200){n=A.au("Erro ao cadastrar contato: "+k.go_(0))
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
return A.m($async$b8_,v)},
b83(d,e,f){return B.csT(d,e,f)},
csT(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b83=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aH(y.c+f,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.nC(l,C.O.hC(d),n),$async$b83)
case 7:k=h
p=new A.aj(Date.now(),0,!1)
p.bk(q)
if(k.b!==200){n=A.au("Erro ao atualizar contato: "+k.go_(0))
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
return A.m($async$b83,v)},
b81(d,e){return B.csR(d,e)},
csR(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b81=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aH(y.c+e,0,null)
u=3
r=new A.aj(Date.now(),0,!1)
n=x.N
w=6
return A.c(A4.jx(l,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b81)
case 6:q=g
p=new A.aj(Date.now(),0,!1)
p.bk(r)
if(q.b!==200){q.toString
q.toString
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=q
A.b3(A.b2(n.e)).al(0,n.w)
n=A.au("Erro "+q.b+": "+J.e_(q))
throw A.i(n)}s.push(5)
w=4
break
case 3:u=2
k=t.pop()
o=A.M(k)
n=A.au("Erro ao deletar contato: "+A.d(o))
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
return A.m($async$b81,v)},
b86:function b86(d){this.a=d},
b87:function b87(d){this.a=d},
zY:function zY(d,e,f){this.c=d
this.d=e
this.a=f},
W1:function W1(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bfB:function bfB(d){this.a=d},
bfC:function bfC(){},
bfD:function bfD(d){this.a=d},
bfE:function bfE(d){this.a=d},
bfF:function bfF(){},
cjx(d,e,f){return new B.wn(e,d,f,null)},
wn:function wn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Wx:function Wx(d,e,f,g,h,i,j){var _=this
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
bmG:function bmG(d){this.a=d},
bms:function bms(d,e){this.a=d
this.b=e},
bmr:function bmr(){},
bmt:function bmt(d){this.a=d},
bmy:function bmy(d,e,f){this.a=d
this.b=e
this.c=f},
bmx:function bmx(d,e){this.a=d
this.b=e},
bmw:function bmw(){},
bmu:function bmu(d){this.a=d},
bmv:function bmv(d){this.a=d},
bmh:function bmh(d,e,f){this.a=d
this.b=e
this.c=f},
bmf:function bmf(d,e){this.a=d
this.b=e},
bmg:function bmg(d,e){this.a=d
this.b=e},
bmi:function bmi(){},
bmq:function bmq(d){this.a=d},
bmp:function bmp(d,e){this.a=d
this.b=e},
bmm:function bmm(d,e){this.a=d
this.b=e},
bmj:function bmj(d,e){this.a=d
this.b=e},
bmk:function bmk(d){this.a=d},
bml:function bml(){},
bmn:function bmn(d){this.a=d},
bmo:function bmo(d){this.a=d},
bmD:function bmD(d){this.a=d},
bmC:function bmC(d){this.a=d},
bmE:function bmE(d,e){this.a=d
this.b=e},
bmA:function bmA(d){this.a=d},
bmB:function bmB(d){this.a=d},
bmF:function bmF(d){this.a=d},
bmz:function bmz(d){this.a=d},
a14:function a14(){},
a15:function a15(){},
AV:function AV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xh:function Xh(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
brt:function brt(d,e){this.a=d
this.b=e},
bru:function bru(d){this.a=d},
brv:function brv(){},
brw:function brw(d){this.a=d},
brx:function brx(d){this.a=d},
bry:function bry(){}},D,T,G,U,V,W,X,Y,L,M,N,Z,A_,A0,A1,H,I,E,A2,A3,A4,K,A5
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
U=c[154]
V=c[51]
W=c[115]
X=c[198]
Y=c[183]
L=c[49]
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
B.zY.prototype={
a0(){var w=$.ag()
return new B.W1(new A.aY(null,x.w),new A.ac(C.q,w),new A.ac(C.q,w),new A.ac(C.q,w))}}
B.W1.prototype={
NB(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NB=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a_(t.e)
r=t.f
r=r==null?null:C.c.a_(r)
w=3
return A.c(B.b8_(A.D(["title",s,"desc",r,"numero",C.c.a_(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$NB)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHO)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHz)}case 1:return A.l(u,v)}})
return A.m($async$NB,v)},
I(d){var w=this,v=null
return A.cm(A.cB(v,v,v,v,v,v,v,v,D.aPH,v),v,new A.a_(C.E,A.eh(v,A.n2(A.a([A.cy(!0,!1,w.w,G.qS,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bfB(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bfC()),C.T,A.cy(!0,!1,w.x,G.qT,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bfD(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.JD,!0,v,!1,v,v,A.a([new L.rh()],x.V),v,C.cj,v,1,v,!1,new B.bfE(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bfF()),C.bx,A.e0(M.f9,N.mP,w.gaLn(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f1,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.wn.prototype={
a0(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.Wx(u,v,new A.ac(C.q,$.ag()),w,w,w,w)}}
B.Wx.prototype={
ai(){var w,v=this
v.aG()
v.vl()
v.lX(A.cT(["contatos"],x.N),new B.bmG(v))
w=A.bp(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bS()
v.r=w
v.f.ac(0,v.gaeC())},
k(){var w=this.f
w.O(0,this.gaeC())
w.B$=$.ag()
w.E$=0
this.aFb()},
aNZ(){if(this.c==null)return
this.agk()},
vl(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$vl=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.csW(r.a.c),$async$vl)
case 7:q=e
if(r.c==null){w=1
break}r.q(new B.bms(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
if(r.c!=null)r.Op("Erro ao carregar contatos: "+A.d(p),!0)
if(r.c==null){w=1
break}r.q(new B.bmt(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$vl,v)},
Op(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?C.aw:C.b6,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.w,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.u(8),C.o),u,u))},
aNY(d){return this.Op(d,!1)},
agk(){var w=this.f.a.a.toLowerCase(),v=A.aA("\\D",!0,!1,!1)
this.q(new B.bmy(this,w,A.aS(w,v,"")))},
a_0(){return C.d.p(A.a(["ADM","L3_GTE","L2_GSR","L4_MNG","L5_GER"],x.s),this.a.d)},
Bb(d){return this.aPo(d)},
aPo(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Bb=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bmw(),o,null,!0,x.y),$async$Bb)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b81(r.a.c,d),$async$Bb)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.vl(),$async$Bb)
case 11:r.aNY("Contato exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.M(n)
if(r.c==null){w=1
break}r.Op("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bb,v)},
YE(d){return this.aHT(d)},
aHT(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$YE=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aA("\\D",!0,!1,!1)
r=A.aS(d,s,"")
if(r.length===0){t.Op("N\xfamero inv\xe1lido",!0)
w=1
break}s=t.c
s.toString
V.ayz(new B.bmh(t,d,r),s,W.Dl,null,x.z)
case 1:return A.l(u,v)}})
return A.m($async$YE,v)},
aNW(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.C(n,m)
for(w=d.length,v=x.t,u=0;u<d.length;d.length===w||(0,A.Q)(d),++u){t=d[u]
s=J.e(t,"title")
r=J.J(s==null?"":s)
q=r.length!==0?r[0].toUpperCase():"#"
if(!l.aE(0,q))l.n(0,q,A.a([],v))
l.h(0,q).push(t)}w=l.$ti.i("bP<1>")
p=A.H(new A.bP(l,w),w.i("r.E"))
C.d.iw(p)
o=A.C(n,m)
for(n=p.length,u=0;u<p.length;p.length===n||(0,A.Q)(p),++u){q=p[u]
m=l.h(0,q)
m.toString
C.d.eW(m,new B.bmi())
o.n(0,q,m)}return o},
aNX(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.u(12)
v=w.go
v=A.a([new A.aR(0,C.Y,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),C.aK,10)],x.E)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.B(C.bg,r,p,p)
return A.iH(p,A.h8(p,C.aS,!1,p,!0,C.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,C.a8,p,Q.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar por nome, descri\xe7\xe3o ou telefone...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(A2.db,r,p,p),p,p,new B.bmq(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a5,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aJP(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.y(j)
j=J.S(d)
v=j.h(d,"title")
if(v==null)v="Sem t\xedtulo"
u=j.h(d,"desc")
if(u==null)u=""
t=j.h(d,"numero")
if(t==null)t=""
s=l.a_0()
j=A.u(16)
r=A.u(16)
q=A.a([C.l,A.U(C.e.R(178.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)],x.O)
p=A.u(12)
o=J.S(v)
q=A.A(k,A.bx(A.p(o.gc3(v)?J.nF(o.h(v,0)):"?",k,k,k,k,k,Z.oX,k,k,k),k,k),C.j,k,k,new A.G(k,k,k,p,k,new A.it(C.dp,C.eW,C.cp,q,k,k),C.m),k,50,k,k,k,k,50)
p=w.ok
o=p.w
n=x.p
o=A.a([A.p(v,k,k,k,k,k,o==null?k:o.n3(C.aj),k,k,k)],n)
if(J.eu(u)){p=p.z
C.d.S(o,A.a([C.bs,A.p(u,k,1,C.aq,k,k,p==null?k:p.aO(w.cy),k,k,k)],n))}if(J.eu(t)){p=A.U(C.e.R(25.5),D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255)
m=A.u(12)
C.d.S(o,A.a([C.a2,A.A(k,A.N(A.a([D.agT,C.aM,A.p(t,k,k,k,k,k,A.R(k,k,D.eI,k,k,k,k,k,k,k,k,12,k,k,C.ab,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],n),C.k,C.f,C.S,0,k),C.j,k,k,new A.G(p,k,k,m,k,k,C.m),k,k,k,C.cf,k,k,k)],n))}q=A.a([q,C.bL,A.ae(A.W(o,C.z,C.f,C.i,0,C.n),1)],n)
if(s)q.push(A.uD(k,A_.B9,k,new B.bml(),new B.bmm(l,d),new A.am(A.u(12),C.o),k,x.N))
else{p=C.e.R(25.5)
o=A.U(p,D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255)
m=A.u(8)
m=A.A(k,A.bj(k,k,k,A.B(D.Iq,D.eI,k,20),k,k,new B.bmn(t),k,k,k,"Ligar"),C.j,k,k,new A.G(o,k,k,m,k,k,C.m),k,k,k,k,k,k,k)
p=A.U(p,E.hF.l()>>>16&255,E.hF.l()>>>8&255,E.hF.l()&255)
o=A.u(8)
q.push(A.N(A.a([m,C.W,A.A(k,A.bj(k,k,k,A.B(C.h_,E.hF,k,20),k,k,new B.bmo(t),k,k,k,"WhatsApp"),C.j,k,k,new A.G(p,k,k,o,k,k,C.m),k,k,k,k,k,k,k)],n),C.k,C.f,C.S,0,k))}return A.A(k,A.cK(!1,C.P,!0,j,A.cO(!1,r,!0,A.A(k,A.N(q,C.z,C.f,C.i,0,k),C.j,k,k,k,k,k,k,C.E,k,k,k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.bmp(l,t),k,k,k,k,k,k,k),C.j,w.at,2,k,k,k,k,k,C.aP),C.j,k,k,k,k,k,C.X,k,k,k,k)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d)
if(!l.w)return A.cm(k,j.fx,C.be,k,k,k)
w=j.ax.a===C.v
v=w?C.aG:C.h
u=l.x?C.cM:C.bg
t=x.p
u=A.a([A.bj(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.bmD(l),k,k,k,k)],t)
if(l.a_0())u.push(A.bj(k,k,k,A.B(U.qA,w?C.h:C.l,k,k),k,k,new B.bmE(l,d),k,k,k,"Adicionar contato"))
w=A.cB(u,v,k,k,0,k,k,k,D.aOJ,k)
v=A.a([],t)
if(l.x)v.push(l.aNX())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.y(u)
u=l.f.a.a.length===0
r=!u
q=r?S.f6:X.qG
p=s.cy
q=A.B(q,A.U(C.e.R(76.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255),k,80)
o=r?"Nenhum contato encontrado":"Nenhum contato dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.T,A.p(o,k,k,k,k,k,m==null?k:m.aO(p),k,k,k),C.a2],t)
if(u&&l.a_0()){u=n.z
t.push(A.p("Comece adicionando seu primeiro contato",k,k,k,k,k,u==null?k:u.aO(A.U(C.e.R(178.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255)),k,k,k))}u=A.bx(A.W(t,C.k,C.aD,C.i,0,C.n),k,k)}else{u=l.aNW(u)
t=A.x(u).i("cG<1,2>")
t=A.eQ(new A.cG(u,t),new B.bmF(l),t.i("r.E"),x.I)
u=A.H(t,A.x(t).i("r.E"))
u=A.n2(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cm(w,j.fx,A.W(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a14.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
B.a15.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFa()}}
B.AV.prototype={
a0(){var w=$.ag()
return new B.Xh(new A.aY(null,x.w),new A.ac(C.q,w),new A.ac(C.q,w),new A.ac(C.q,w))}}
B.Xh.prototype={
ai(){this.aG()
this.O2()},
k(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.am()},
O2(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$O2=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b85(o.c,o.e),$async$O2)
case 7:q=e
r.q(new B.brt(r,q))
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
return A.m($async$O2,v)},
QY(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$QY=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a_(t.e)
r=t.f
r=r==null?null:C.c.a_(r)
q=A.D(["title",s,"desc",r,"numero",C.c.a_(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b83(q,r.c,r.e),$async$QY)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHH)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHy)}case 1:return A.l(u,v)}})
return A.m($async$QY,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aQr,v)
return A.cm(u,v,w.z?C.be:new A.a_(C.E,A.eh(v,A.n2(A.a([A.cy(!0,!1,w.w,G.qS,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bru(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.brv()),C.T,A.cy(!0,!1,w.x,G.qT,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.brw(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.JD,!0,v,!1,v,v,A.a([new L.rh()],x.V),v,C.cj,v,1,v,!1,new B.brx(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bry()),C.bx,A.e0(M.f9,N.mP,w.gb6U(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f1,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
var z=a.updateTypes(["ah<~>()","~()","AV(P)","zY(P)"])
B.b86.prototype={
$0(){return B.b7Y(this.a)},
$S:17}
B.b87.prototype={
$0(){return O.t5("/contatos/s",this.a)},
$S:17}
B.bfB.prototype={
$1(d){return this.a.e=d},
$S:6}
B.bfC.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bfD.prototype={
$1(d){return this.a.f=d},
$S:6}
B.bfE.prototype={
$1(d){return this.a.r=d},
$S:6}
B.bfF.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3}
B.bmG.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.vl(),$async$$0)
case 3:if(s.c==null){w=1
break}s.agk()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bms.prototype={
$0(){var w=this.a,v=x.P,u=A.bA(this.b,!0,v)
w.d=u
v=A.bA(u,!0,v)
w.e=v
C.d.eW(v,new B.bmr())
w.w=!0},
$S:0}
B.bmr.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.J(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.J(w==null?"":w).toLowerCase())},
$S:20}
B.bmt.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bmy.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bA(t,!0,x.P)
else{w=A.a9(t).i("at<1>")
v=A.H(new A.at(t,new B.bmx(v,this.c),w),w.i("r.E"))
u.e=v}},
$S:0}
B.bmx.prototype={
$1(d){var w,v,u,t,s=J.S(d),r=s.h(d,"title")
r=J.J(r==null?"":r)
w=s.h(d,"desc")
w=J.J(w==null?"":w)
s=s.h(d,"numero")
v=J.J(s==null?"":s).toLowerCase()
s=A.aA("\\D",!0,!1,!1)
u=A.aS(v,s,"")
s=this.a
t=!0
if(!C.c.p(r.toLowerCase(),s))if(!C.c.p(w.toLowerCase(),s))if(!C.c.p(v,s)){s=this.b
s=s.length!==0&&C.c.p(u,s)}else s=t
else s=t
else s=t
return s},
$S:2}
B.bmw.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.N(A.a([A.B(A5.dc,C.t,w,w),C.W,K.dG],u),C.k,C.f,C.i,0,w)
return A.dH(A.a([A.cF(C.bo,new B.bmu(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(K.cS,new B.bmv(d),A.c6(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.u(8),C.o),w,w,w,w,w))],u),w,D.aR8,w,new A.am(v,C.o),t)},
$S:12}
B.bmu.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
B.bmv.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
B.bmh.prototype={
$1(d){var w=null,v=A.A(w,w,C.j,w,w,new A.G(C.L,w,w,A.u(2),w,w,C.m),w,4,R.nC,w,w,w,40),u=C.e.R(25.5),t=A.U(u,D.eI.l()>>>16&255,D.eI.l()>>>8&255,D.eI.l()&255),s=this.b,r=this.a,q=this.c
t=A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(D.Iq,D.eI,w,w),C.j,w,w,new A.G(t,w,w,w,w,w,C.bd),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bmf(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,D.aQa,w,w,w)
u=A.U(u,E.hF.l()>>>16&255,E.hF.l()>>>8&255,E.hF.l()&255)
return A.mh(!0,A.W(A.a([v,C.T,t,A.jF(!1,w,w,w,!0,w,w,w,!0,w,A.A(w,A.B(C.h_,E.hF,w,w),C.j,w,w,new A.G(u,w,w,w,w,w,C.bd),w,w,w,C.aJ,w,w,w),w,w,w,w,new B.bmg(r,q),!1,w,w,w,w,A.p(s,w,w,w,w,w,w,w,w,w),w,P.p1,w,w,w)],x.p),C.k,C.f,C.S,0,C.n),C.aA,!0)},
$S:201}
B.bmf.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).av(null)
t=A.aH("tel:"+u.b,0,null)
w=4
return A.c(F.l7(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.qZ),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmg.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=u.a.c
s.toString
A.an(s,!1).av(null)
t=A.aH("https://wa.me/55"+u.b,0,null)
w=4
return A.c(F.l7(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.dM),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmi.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.J(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.J(w==null?"":w).toLowerCase())},
$S:20}
B.bmq.prototype={
$0(){this.a.f.ba(0,C.a_)},
$S:0}
B.bmp.prototype={
$0(){return this.a.YE(this.b)},
$S:0}
B.bmm.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.di(new B.bmj(w,t.b),null,x.z)
A.an(v,!1).eb(u).bg(new B.bmk(w),x.a)}else if(d==="delete")t.a.Bb(J.e(t.b,"id"))},
$S:6}
B.bmj.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.AV(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bmk.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vl()},
$S:21}
B.bml.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.lt(A.N(A.a([A.B(A3.f7,C.l,w,w),C.W,A0.xR],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.lt(A.N(A.a([A.B(A1.eq,C.t,w,w),C.W,K.cS],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.Q)},
$S:63}
B.bmn.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aH("tel:"+A.d(J.ayY(u.a,A.aA("\\D",!0,!1,!1),"")),0,null)
w=4
return A.c(F.l7(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.qZ),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmo.prototype={
$0(){var w=0,v=A.n(x.H),u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:t=A.aH("https://wa.me/55"+A.d(J.ayY(u.a,A.aA("\\D",!0,!1,!1),"")),0,null)
w=4
return A.c(F.l7(t),$async$$0)
case 4:w=e?2:3
break
case 2:w=5
return A.c(H.iC(t,I.dM),$async$$0)
case 5:case 3:return A.l(null,v)}})
return A.m($async$$0,v)},
$S:8}
B.bmD.prototype={
$0(){var w=this.a
if(w.c==null)return
w.q(new B.bmC(w))},
$S:0}
B.bmC.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.ba(0,C.a_)},
$S:0}
B.bmE.prototype={
$0(){var w=this.a,v=A.di(new B.bmA(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new B.bmB(w),x.a)},
$S:0}
B.bmA.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.zY(v,w,null)},
$S:z+3}
B.bmB.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vl()},
$S:21}
B.bmF.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.y(s)
s=A.U(C.e.R(25.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
w=A.u(8)
v=x.p
v=A.a([new A.a_(Y.zN,A.N(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.R(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.S(v,J.cV(d.b,new B.bmz(t),x.l))
v.push(C.a2)
return A.W(v,C.z,C.f,C.i,0,C.n)},
$S:208}
B.bmz.prototype={
$1(d){return this.a.aJP(d)},
$S:107}
B.brt.prototype={
$0(){var w=this.a,v=this.b,u=J.S(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"numero")
w.r=v==null?"":v
w.w.sae(0,w.e)
v=w.f
if(v==null)v=""
w.x.sae(0,v)
w.y.sae(0,w.r)
w.z=!1},
$S:0}
B.bru.prototype={
$1(d){return this.a.e=d},
$S:6}
B.brv.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.brw.prototype={
$1(d){return this.a.f=d},
$S:6}
B.brx.prototype={
$1(d){return this.a.r=d},
$S:6}
B.bry.prototype={
$1(d){return d==null||d.length===0?"Informe o n\xfamero":null},
$S:3};(function aliases(){var w=B.a14.prototype
w.aFa=w.k
w=B.a15.prototype
w.aFb=w.k})();(function installTearOffs(){var w=a._instance_0u
w(B.W1.prototype,"gaLn","NB",0)
w(B.Wx.prototype,"gaeC","aNZ",1)
w(B.Xh.prototype,"gb6U","QY",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[B.b86,B.b87,B.bmG,B.bms,B.bmt,B.bmy,B.bmu,B.bmv,B.bmf,B.bmg,B.bmq,B.bmp,B.bmn,B.bmo,B.bmD,B.bmC,B.bmE,B.brt])
v(A.Z,[B.zY,B.wn,B.AV])
v(A.ab,[B.W1,B.a14,B.Xh])
v(A.dg,[B.bfB,B.bfC,B.bfD,B.bfE,B.bfF,B.bmx,B.bmw,B.bmh,B.bmm,B.bmj,B.bmk,B.bml,B.bmA,B.bmB,B.bmF,B.bmz,B.bru,B.brv,B.brw,B.brx,B.bry])
u(B.a15,B.a14)
u(B.Wx,B.a15)
v(A.fd,[B.bmr,B.bmi])
w(B.a14,A.cn)
w(B.a15,T.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"zY":{"Z":[],"o":[]},"W1":{"ab":["zY"]},"wn":{"Z":[],"o":[]},"Wx":{"ab":["wn"]},"AV":{"Z":[],"o":[]},"Xh":{"ab":["AV"]}}'))
var y={c:"https://api-omnilog.omnyatech.com.br/api/contatos/"}
var x=(function rtii(){var w=A.Y
return{I:w("kF"),E:w("w<aR>"),O:w("w<O>"),t:w("w<V<f,@>>"),Q:w("w<kf<f>>"),s:w("w<f>"),V:w("w<d2>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),P:w("V<f,@>"),a:w("bC"),N:w("f"),l:w("o"),q:w("fb"),y:w("K"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.eI=new A.O(1,0.20392156862745098,0.6588235294117647,0.3254901960784314,C.r)
D.Iq=new A.aa(57638,"MaterialIcons",!1)
D.afc=new A.aa(58530,"MaterialIcons",!1)
D.agT=new A.bl(D.afc,12,D.eI,null,null)
D.JD=new A.iM(null,null,null,"N\xfamero",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aP_=new A.a6("Erro ao atualizar contato.",null,null,null,null,null,null,null,null,null,null)
D.aHy=new A.fP(D.aP_,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aQY=new A.a6("Erro ao cadastrar contato.",null,null,null,null,null,null,null,null,null,null)
D.aHz=new A.fP(D.aQY,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aR_=new A.a6("Contato atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHH=new A.fP(D.aR_,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aRL=new A.a6("Contato cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHO=new A.fP(D.aRL,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aOJ=new A.a6("Contatos",null,C.b4,null,null,null,null,null,null,null,null)
D.aPH=new A.a6("Cadastrar Contato",null,null,null,null,null,null,null,null,null,null)
D.aQa=new A.a6("Ligar",null,null,null,null,null,null,null,null,null,null)
D.aQr=new A.a6("Editar Contato",null,null,null,null,null,null,null,null,null,null)
D.aR8=new A.a6("Deseja realmente excluir este contato?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["uOitottkP75Qae6mUDquAQWSDnA="]=a.current})($__dart_deferred_initializers__);