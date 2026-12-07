((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,K,L,M,N,O,E,P,Q,G,H,R,S,T,B={
csY(d){return A.qC("links",new B.b89(d),null,"links",new B.b8a(d))},
b7Z(d){return B.csO(d)},
csO(d){var w=0,v=A.n(x.D),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h
var $async$b7Z=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=A.aH("https://api-omnilog.omnyatech.com.br/api/links/s",0,null)
t=4
q=new A.aj(Date.now(),0,!1)
k=x.N
w=7
return A.c(A.dv(i,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],k,k)),$async$b7Z)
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
break}else{k=A.au("Falha ao buscar links: "+J.e_(p))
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
return A.m($async$b7Z,v)},
b88(d,e){return B.csX(d,e)},
csX(d,e){var w=0,v=A.n(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b88=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.d+e,0,null)
t=4
r=new A.aj(Date.now(),0,!1)
m=x.N
w=7
return A.c(A.dv(k,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],m,m)),$async$b88)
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
throw A.i(m)}}else{m=A.au("Link n\xe3o encontrado: "+J.e_(q))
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
return A.m($async$b88,v)},
b80(d,e){return B.csQ(d,e)},
csQ(d,e){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i
var $async$b80=A.j(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:k=A.aH(y.d,0,null)
j=null
t=4
q=new A.aj(Date.now(),0,!1)
m=x.N
m=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],m,m)
w=7
return A.c(A.f5(k,C.O.hC(d),m),$async$b80)
case 7:j=g
p=new A.aj(Date.now(),0,!1)
p.bk(q)
if(j.b!==201&&j.b!==200){m=A.au("Erro ao cadastrar link: "+j.go_(0))
throw A.i(m)}u=!0
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
o=A.M(i)
A.d(o)
if(j!=null)try{m=j
n=C.O.al(0,A.b3(A.b2(m.e)).al(0,m.w))
A.d(n)}catch(h){m=j
A.b3(A.b2(m.e)).al(0,m.w)
m=j
A.b3(A.b2(m.e)).al(0,m.w)}u=!1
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
return A.m($async$b80,v)},
b84(d,e,f){return B.csU(d,e,f)},
csU(d,e,f){var w=0,v=A.n(x.y),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j
var $async$b84=A.j(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=A.aH(y.d+f,0,null)
k=null
t=4
q=new A.aj(Date.now(),0,!1)
n=x.N
n=A.D(["Authorization","Bearer "+e,"Content-Type","application/json"],n,n)
w=7
return A.c(A.nC(l,C.O.hC(d),n),$async$b84)
case 7:k=h
p=new A.aj(Date.now(),0,!1)
p.bk(q)
if(k.b!==200){n=A.au("Erro ao atualizar link: "+k.go_(0))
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
return A.m($async$b84,v)},
b82(d,e){return B.csS(d,e)},
csS(d,e){var w=0,v=A.n(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k
var $async$b82=A.j(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:l=A.aH(y.d+e,0,null)
u=3
r=new A.aj(Date.now(),0,!1)
n=x.N
w=6
return A.c(Y.jx(l,A.D(["Authorization","Bearer "+d,"Content-Type","application/json"],n,n)),$async$b82)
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
n=A.au("Erro ao deletar link: "+A.d(o))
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
return A.m($async$b82,v)},
b89:function b89(d){this.a=d},
b8a:function b8a(d){this.a=d},
A1:function A1(d,e,f){this.c=d
this.d=e
this.a=f},
W5:function W5(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.c=_.a=null},
bgs:function bgs(d){this.a=d},
bgt:function bgt(){},
bgu:function bgu(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgw:function bgw(){},
AY:function AY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Xk:function Xk(d,e,f,g){var _=this
_.d=d
_.e=""
_.f=null
_.r=""
_.w=e
_.x=f
_.y=g
_.z=!0
_.c=_.a=null},
bsm:function bsm(d,e){this.a=d
this.b=e},
bsn:function bsn(d){this.a=d},
bso:function bso(){},
bsp:function bsp(d){this.a=d},
bsq:function bsq(d){this.a=d},
bsr:function bsr(){},
cnA(d,e,f){return new B.xa(e,d,f,null)},
xa:function xa(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ym:function Ym(d,e,f,g,h,i,j){var _=this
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
bAD:function bAD(d){this.a=d},
bAp:function bAp(d,e){this.a=d
this.b=e},
bAo:function bAo(){},
bAq:function bAq(d){this.a=d},
bAv:function bAv(d,e){this.a=d
this.b=e},
bAu:function bAu(d){this.a=d},
bAt:function bAt(){},
bAr:function bAr(d){this.a=d},
bAs:function bAs(d){this.a=d},
bAg:function bAg(){},
bAn:function bAn(d){this.a=d},
bAm:function bAm(d,e){this.a=d
this.b=e},
bAk:function bAk(d,e){this.a=d
this.b=e},
bAh:function bAh(d,e){this.a=d
this.b=e},
bAi:function bAi(d){this.a=d},
bAj:function bAj(){},
bAl:function bAl(d,e){this.a=d
this.b=e},
bAA:function bAA(d){this.a=d},
bAz:function bAz(d){this.a=d},
bAB:function bAB(d,e){this.a=d
this.b=e},
bAx:function bAx(d){this.a=d},
bAy:function bAy(d){this.a=d},
bAC:function bAC(d){this.a=d},
bAw:function bAw(d){this.a=d},
a1J:function a1J(){},
a1K:function a1K(){}},D,I,U,V,W,X,Y,F,Z
J=c[1]
A=c[0]
C=c[2]
K=c[75]
L=c[74]
M=c[92]
N=c[173]
O=c[78]
E=c[242]
P=c[154]
Q=c[183]
G=c[227]
H=c[217]
R=c[230]
S=c[200]
T=c[119]
B=a.updateHolder(c[11],B)
D=c[244]
I=c[221]
U=c[79]
V=c[97]
W=c[116]
X=c[130]
Y=c[80]
F=c[124]
Z=c[123]
B.A1.prototype={
a0(){var w=$.ag()
return new B.W5(new A.aY(null,x.w),new A.ac(C.q,w),new A.ac(C.q,w),new A.ac(C.q,w))}}
B.W5.prototype={
NG(){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$NG=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a_(t.e)
r=t.f
r=r==null?null:C.c.a_(r)
w=3
return A.c(B.b80(A.D(["title",s,"desc",r,"link",C.c.a_(t.r),"user_id",t.a.d],x.N,x.X),t.a.c),$async$NG)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHD)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHB)}case 1:return A.l(u,v)}})
return A.m($async$NG,v)},
I(d){var w=this,v=null
return A.cm(A.cB(v,v,v,v,v,v,v,v,D.aQM,v),v,new A.a_(C.E,A.eh(v,A.n2(A.a([A.cy(!0,!1,w.w,E.qS,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bgs(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bgt()),C.T,A.cy(!0,!1,w.x,E.qT,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bgu(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.JB,!0,v,!1,v,v,v,v,C.oV,v,1,v,!1,new B.bgv(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bgw()),C.bx,A.e0(G.f9,H.mP,w.gaLv(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f1,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.AY.prototype={
a0(){var w=$.ag()
return new B.Xk(new A.aY(null,x.w),new A.ac(C.q,w),new A.ac(C.q,w),new A.ac(C.q,w))}}
B.Xk.prototype={
ai(){this.aG()
this.Oa()},
k(){var w=this,v=w.w,u=v.B$=$.ag()
v.E$=0
v=w.x
v.B$=u
v.E$=0
v=w.y
v.B$=u
v.E$=0
w.am()},
Oa(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Oa=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.a
w=7
return A.c(B.b88(o.c,o.e),$async$Oa)
case 7:q=e
r.q(new B.bsm(r,q))
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.M(m)
o=r.c
if(o==null){w=1
break}o.W(x.q).f.bH(A.c2(null,null,null,null,null,C.w,null,A.p("Erro ao carregar link: "+A.d(p),null,null,null,null,null,null,null,null,null),null,C.ao,null,null,null,null,null,null,null,null,null,null))
o=r.c
o.toString
A.an(o,!1).av(null)
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Oa,v)},
R0(){var w=0,v=A.n(x.H),u,t=this,s,r,q
var $async$R0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:if(!t.d.gZ().eE()){w=1
break}s=C.c.a_(t.e)
r=t.f
r=r==null?null:C.c.a_(r)
q=A.D(["title",s,"desc",r,"link",C.c.a_(t.r),"user_id",t.a.d],x.N,x.X)
r=t.a
w=3
return A.c(B.b84(q,r.c,r.e),$async$R0)
case 3:if(e){s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHF)
s=t.c
s.toString
A.an(s,!1).av(null)}else{s=t.c
if(s==null){w=1
break}s.W(x.q).f.bH(D.aHI)}case 1:return A.l(u,v)}})
return A.m($async$R0,v)},
I(d){var w=this,v=null,u=A.cB(v,v,v,v,v,v,v,v,D.aPy,v)
return A.cm(u,v,w.z?C.be:new A.a_(C.E,A.eh(v,A.n2(A.a([A.cy(!0,!1,w.w,E.qS,!0,v,!1,v,v,v,v,v,v,1,v,!1,new B.bsn(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bso()),C.T,A.cy(!0,!1,w.x,E.qT,!0,v,!1,v,v,v,v,v,v,3,v,!1,new B.bsp(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,v),C.T,A.cy(!0,!1,w.y,D.JB,!0,v,!1,v,v,v,v,C.oV,v,1,v,!1,new B.bsq(w),v,v,v,v,!1,v,v,C.Q,C.a5,v,new B.bsr()),C.bx,A.e0(G.f9,H.mP,w.gb6X(),A.c6(v,v,v,v,v,v,v,v,v,v,v,v,C.f1,v,v,v,v,v,v,v))],x.p),v,v,!1),w.d),v),v,v,v)}}
B.xa.prototype={
a0(){var w=null,v=x.t,u=A.a([],v)
v=A.a([],v)
return new B.Ym(u,v,new A.ac(C.q,$.ag()),w,w,w,w)}}
B.Ym.prototype={
ai(){var w,v=this
v.aG()
v.vm()
v.lX(A.cT(["links"],x.N),new B.bAD(v))
w=A.bp(v.a.e,null)
if(w==null)w=0
v.r!==$&&A.bS()
v.r=w
v.f.ac(0,v.gajh())},
k(){var w=this.f
w.O(0,this.gajh())
w.B$=$.ag()
w.E$=0
this.aFR()},
b0h(){if(this.c==null)return
this.agm()},
vm(){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$vm=A.j(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.csY(r.a.c),$async$vm)
case 7:q=e
if(r.c==null){w=1
break}r.q(new B.bAp(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.M(n)
if(r.c!=null)r.PZ("Erro ao carregar links: "+A.d(p),!0)
if(r.c==null){w=1
break}r.q(new B.bAq(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$vm,v)},
PZ(d,e){var w,v,u=null,t=this.c
if(t==null)return
t=t.W(x.q).f
w=A.N(A.a([A.B(e?C.aw:C.b6,C.h,u,u),C.M,A.ae(A.p(d,u,u,u,u,u,u,u,u,u),1)],x.p),C.k,C.f,C.i,0,u)
v=e?C.t:C.F
t.bH(A.c2(u,u,u,v,C.an,C.w,u,w,u,C.ao,u,u,u,u,u,u,u,new A.am(A.u(8),C.o),u,u))},
b0g(d){return this.PZ(d,!1)},
agm(){this.q(new B.bAv(this,this.f.a.a.toLowerCase()))},
a2c(){var w=this.a.d
return w==="ADM"||w==="L4_MNG"||w==="L5_GER"},
AP(d){return this.aHY(d)},
aHY(d){var w=0,v=A.n(x.H),u,t=this,s,r
var $async$AP=A.j(function(e,f){if(e===1)return A.k(f,v)
for(;;)switch(w){case 0:s=A.aj6(d)
r=s!=null
if(r){w=6
break}else f=r
w=7
break
case 6:w=8
return A.c(L.l7(s),$async$AP)
case 8:case 7:w=f?3:5
break
case 3:w=9
return A.c(U.iC(s,V.dM),$async$AP)
case 9:w=4
break
case 5:if(t.c==null){w=1
break}t.PZ("N\xe3o foi poss\xedvel abrir o link",!0)
case 4:case 1:return A.l(u,v)}})
return A.m($async$AP,v)},
Bc(d){return this.aPq(d)},
aPq(d){var w=0,v=A.n(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Bc=A.j(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
o.toString
w=5
return A.c(A.dw(null,null,!0,null,new B.bAt(),o,null,!0,x.y),$async$Bc)
case 5:w=f===!0?3:4
break
case 3:t=7
w=10
return A.c(B.b82(r.a.c,d),$async$Bc)
case 10:if(r.c==null){w=1
break}w=11
return A.c(r.vm(),$async$Bc)
case 11:r.b0g("Link exclu\xeddo com sucesso")
t=2
w=9
break
case 7:t=6
n=s.pop()
q=A.M(n)
if(r.c==null){w=1
break}r.PZ("Erro ao excluir: "+A.d(q),!0)
w=9
break
case 6:w=2
break
case 9:case 4:case 1:return A.l(u,v)
case 2:return A.k(s.at(-1),v)}})
return A.m($async$Bc,v)},
b0e(d){var w,v,u,t,s,r,q,p,o,n=x.N,m=x.D,l=A.C(n,m)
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
C.d.eW(m,new B.bAg())
o.n(0,q,m)}return o},
b0f(){var w,v,u,t,s,r,q,p=null,o=this.c
o.toString
w=A.y(o)
o=A.u(12)
v=w.go
v=A.a([new A.aR(0,C.Y,A.U(13,v.l()>>>16&255,v.l()>>>8&255,v.l()&255),C.aK,10)],x.V)
u=this.f
t=w.ok
s=t.Q
s=s==null?p:s.aO(w.cy)
r=w.k2.f
q=A.B(C.bg,r,p,p)
return A.iH(p,A.h8(p,C.aS,!1,p,!0,C.w,p,A.hl(),u,p,p,p,p,p,2,A.bu(p,C.a8,p,M.dL,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar links...",p,p,p,p,p,p,p,p,p,!0,!0,!1,p,q,p,p,p,p,p,p,u.a.a.length!==0?A.bj(p,p,p,A.B(W.db,r,p,p),p,p,new B.bAn(this),p,p,p,p):p,p,p,p,p,p),C.K,!0,p,!0,p,!1,p,C.bH,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,C.bl,p,p,p,p,p,p,p,p,p,p,p,t.y,!0,C.Q,p,C.a5,p,p,p,p),p,C.ah,new A.G(w.at,p,p,o,v,p,C.m),C.P,p,p,C.E,p)},
aKm(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.c
g.toString
t=A.y(g)
g=J.S(d)
s=g.h(d,"title")
if(s==null)s="Sem t\xedtulo"
r=g.h(d,"desc")
if(r==null)r=""
q=g.h(d,"link")
w=q==null?"":q
v=null
try{u=A.aH(w,0,h)
v=C.c.iL(J.cfU(u),"www.","")}catch(p){}g=A.u(16)
o=A.u(16)
n=C.e.R(25.5)
m=A.A(h,D.ahi,C.j,h,h,new A.G(A.U(n,C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255),h,h,A.u(12),h,h,C.m),h,50,h,h,h,h,50)
l=t.ok
k=l.w
j=x.p
k=A.a([A.p(s,h,h,h,h,h,k==null?h:k.n3(C.aj),h,h,h)],j)
if(J.eu(r)){l=l.z
C.d.S(k,A.a([C.bs,A.p(r,h,2,C.aq,h,h,l==null?h:l.aO(t.cy),h,h,h)],j))}if(v!=null){n=A.U(n,C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
l=A.u(12)
C.d.S(k,A.a([C.a2,A.A(h,A.N(A.a([D.agz,C.aM,A.p(v,h,h,h,h,h,D.aMD,h,h,h)],j),C.k,C.f,C.S,0,h),C.j,h,h,new A.G(n,h,h,l,h,h,C.m),h,h,h,C.cf,h,h,h)],j))}n=A.a([m,C.bL,A.ae(A.W(k,C.z,C.f,C.i,0,C.n),1)],j)
if(i.a2c())n.push(A.uD(h,R.B9,h,new B.bAj(),new B.bAk(i,d),new A.am(A.u(12),C.o),h,x.N))
else n.push(A.bj(h,h,h,A.B(I.IA,C.l,h,h),h,h,new B.bAl(i,w),h,h,h,"Abrir link"))
return A.A(h,A.cK(!1,C.P,!0,g,A.cO(!1,o,!0,A.A(h,A.N(n,C.z,C.f,C.i,0,h),C.j,h,h,h,h,h,h,C.E,h,h,h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.bAm(i,w),h,h,h,h,h,h,h),C.j,t.at,2,h,h,h,h,h,C.aP),C.j,h,h,h,h,h,C.X,h,h,h,h)},
I(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d)
if(!l.w)return A.cm(k,j.fx,C.be,k,k,k)
w=j.ax.a===C.v
v=w?C.aG:C.h
u=l.x?C.cM:C.bg
t=x.p
u=A.a([A.bj(k,k,k,A.B(u,w?C.h:C.l,k,k),k,k,new B.bAA(l),k,k,k,k)],t)
if(l.a2c())u.push(A.bj(k,k,k,A.B(P.qA,w?C.h:C.l,k,k),k,k,new B.bAB(l,d),k,k,k,"Adicionar link"))
w=A.cB(u,v,k,k,0,k,k,k,D.aO7,k)
v=A.a([],t)
if(l.x)v.push(l.b0f())
u=l.e
if(u.length===0){u=l.c
u.toString
s=A.y(u)
u=l.f.a.a.length===0
r=!u
q=r?N.f6:D.afO
p=s.cy
q=A.B(q,A.U(C.e.R(76.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255),k,80)
o=r?"Nenhum link encontrado":"Nenhum link dispon\xedvel"
n=s.ok
m=n.r
t=A.a([q,C.T,A.p(o,k,k,k,k,k,m==null?k:m.aO(p),k,k,k),C.a2],t)
if(u&&l.a2c()){u=n.z
t.push(A.p("Comece adicionando seu primeiro link",k,k,k,k,k,u==null?k:u.aO(A.U(C.e.R(178.5),p.l()>>>16&255,p.l()>>>8&255,p.l()&255)),k,k,k))}u=A.bx(A.W(t,C.k,C.aD,C.i,0,C.n),k,k)}else{u=l.b0e(u)
t=A.x(u).i("cG<1,2>")
t=A.eQ(new A.cG(u,t),new B.bAC(l),t.i("r.E"),x.I)
u=A.H(t,A.x(t).i("r.E"))
u=A.n2(u,C.E,k,!1)}v.push(A.ae(u,1))
return A.cm(w,j.fx,A.W(v,C.k,C.f,C.i,0,C.n),k,k,k)}}
B.a1J.prototype={
bI(){this.c0()
this.bY()
this.cZ()},
k(){var w=this,v=w.a6$
if(v!=null)v.O(0,w.gcX())
w.a6$=null
w.am()}}
B.a1K.prototype={
k(){var w=this.fE$
if(w!=null)w.aD(0)
w=this.fD$
if(w!=null)w.aD(0)
this.aFQ()}}
var z=a.updateTypes(["ah<~>()","~()","AY(P)","A1(P)"])
B.b89.prototype={
$0(){return B.b7Z(this.a)},
$S:17}
B.b8a.prototype={
$0(){return K.t5("/links/s",this.a)},
$S:17}
B.bgs.prototype={
$1(d){return this.a.e=d},
$S:6}
B.bgt.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bgu.prototype={
$1(d){return this.a.f=d},
$S:6}
B.bgv.prototype={
$1(d){return this.a.r=d},
$S:6}
B.bgw.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bsm.prototype={
$0(){var w=this.a,v=this.b,u=J.S(v),t=u.h(v,"title")
w.e=t==null?"":t
w.f=u.h(v,"desc")
v=u.h(v,"link")
w.r=v==null?"":v
w.w.sae(0,w.e)
v=w.f
if(v==null)v=""
w.x.sae(0,v)
w.y.sae(0,w.r)
w.z=!1},
$S:0}
B.bsn.prototype={
$1(d){return this.a.e=d},
$S:6}
B.bso.prototype={
$1(d){return d==null||d.length===0?"Informe o t\xedtulo":null},
$S:3}
B.bsp.prototype={
$1(d){return this.a.f=d},
$S:6}
B.bsq.prototype={
$1(d){return this.a.r=d},
$S:6}
B.bsr.prototype={
$1(d){return d==null||d.length===0?"Informe o link":null},
$S:3}
B.bAD.prototype={
$0(){var w=0,v=A.n(x.H),u,t=this,s
var $async$$0=A.j(function(d,e){if(d===1)return A.k(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.c(s.vm(),$async$$0)
case 3:if(s.c==null){w=1
break}s.agm()
case 1:return A.l(u,v)}})
return A.m($async$$0,v)},
$S:8}
B.bAp.prototype={
$0(){var w=this.a,v=x.P,u=A.bA(this.b,!0,v)
w.d=u
v=A.bA(u,!0,v)
w.e=v
C.d.eW(v,new B.bAo())
w.w=!0},
$S:0}
B.bAo.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.J(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.J(w==null?"":w).toLowerCase())},
$S:20}
B.bAq.prototype={
$0(){return this.a.w=!0},
$S:0}
B.bAv.prototype={
$0(){var w,v=this.b,u=this.a,t=u.d
if(v.length===0)u.e=A.bA(t,!0,x.P)
else{w=A.a9(t).i("at<1>")
v=A.H(new A.at(t,new B.bAu(v),w),w.i("r.E"))
u.e=v}},
$S:0}
B.bAu.prototype={
$1(d){var w=J.S(d),v=w.h(d,"title"),u=this.a
if(!C.c.p(J.J(v==null?"":v).toLowerCase(),u)){w=w.h(d,"desc")
w=C.c.p(J.J(w==null?"":w).toLowerCase(),u)}else w=!0
return w},
$S:2}
B.bAt.prototype={
$1(d){var w=null,v=A.u(20),u=x.p,t=A.N(A.a([A.B(Z.dc,C.t,w,w),C.W,F.dG],u),C.k,C.f,C.i,0,w)
return A.dH(A.a([A.cF(C.bo,new B.bAr(d),A.dP(w,w,w,w,w,w,w,w,w,A.y(d).cy,w,w,w,w,w,w,w,w,w,w)),A.dX(F.cS,new B.bAs(d),A.c6(w,w,C.t,w,w,w,w,w,w,C.h,w,w,w,w,new A.am(A.u(8),C.o),w,w,w,w,w))],u),w,D.aOg,w,new A.am(v,C.o),t)},
$S:12}
B.bAr.prototype={
$0(){A.an(this.a,!1).av(!1)
return null},
$S:0}
B.bAs.prototype={
$0(){A.an(this.a,!1).av(!0)
return null},
$S:0}
B.bAg.prototype={
$2(d,e){var w,v=J.e(d,"title")
v=J.J(v==null?"":v)
w=J.e(e,"title")
return C.c.bX(v.toLowerCase(),J.J(w==null?"":w).toLowerCase())},
$S:20}
B.bAn.prototype={
$0(){this.a.f.ba(0,C.a_)},
$S:0}
B.bAm.prototype={
$0(){return this.a.AP(this.b)},
$S:0}
B.bAk.prototype={
$1(d){var w,v,u,t=this
if(d==="edit"){w=t.a
v=w.c
v.toString
u=A.di(new B.bAh(w,t.b),null,x.z)
A.an(v,!1).eb(u).bg(new B.bAi(w),x.a)}else if(d==="delete")t.a.Bc(J.e(t.b,"id"))},
$S:6}
B.bAh.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.AY(v,w,J.e(this.b,"id"),null)},
$S:z+2}
B.bAi.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vm()},
$S:21}
B.bAj.prototype={
$1(d){var w=null,v=x.p,u=x.N
return A.a([A.lt(A.N(A.a([A.B(X.f7,C.l,w,w),C.W,S.xR],v),C.k,C.f,C.i,0,w),!0,w,"edit",u),A.lt(A.N(A.a([A.B(T.eq,C.t,w,w),C.W,F.cS],v),C.k,C.f,C.i,0,w),!0,w,"delete",u)],x.O)},
$S:63}
B.bAl.prototype={
$0(){return this.a.AP(this.b)},
$S:0}
B.bAA.prototype={
$0(){var w=this.a
if(w.c==null)return
w.q(new B.bAz(w))},
$S:0}
B.bAz.prototype={
$0(){var w=this.a,v=w.x
w.x=!v
if(v)w.f.ba(0,C.a_)},
$S:0}
B.bAB.prototype={
$0(){var w=this.a,v=A.di(new B.bAx(w),null,x.z)
A.an(this.b,!1).eb(v).bg(new B.bAy(w),x.a)},
$S:0}
B.bAx.prototype={
$1(d){var w=this.a,v=w.a.c
w=w.r
w===$&&A.b()
return new B.A1(v,w,null)},
$S:z+3}
B.bAy.prototype={
$1(d){var w=this.a
if(w.c!=null)w.vm()},
$S:21}
B.bAC.prototype={
$1(d){var w,v,u=null,t=this.a,s=t.c
s.toString
A.y(s)
s=A.U(C.e.R(25.5),C.l.l()>>>16&255,C.l.l()>>>8&255,C.l.l()&255)
w=A.u(8)
v=x.p
v=A.a([new A.a_(Q.zN,A.N(A.a([A.A(u,A.bx(A.p(d.a,u,u,u,u,u,A.R(u,u,C.l,u,u,u,u,u,u,u,u,16,u,u,C.R,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u,u),C.j,u,u,new A.G(s,u,u,w,u,u,C.m),u,32,u,u,u,u,32)],v),C.k,C.f,C.i,0,u),u)],v)
C.d.S(v,J.cV(d.b,new B.bAw(t),x.l))
v.push(C.a2)
return A.W(v,C.z,C.f,C.i,0,C.n)},
$S:208}
B.bAw.prototype={
$1(d){return this.a.aKm(d)},
$S:107};(function aliases(){var w=B.a1J.prototype
w.aFQ=w.k
w=B.a1K.prototype
w.aFR=w.k})();(function installTearOffs(){var w=a._instance_0u
w(B.W5.prototype,"gaLv","NG",0)
w(B.Xk.prototype,"gb6X","R0",0)
w(B.Ym.prototype,"gajh","b0h",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.d9,[B.b89,B.b8a,B.bsm,B.bAD,B.bAp,B.bAq,B.bAv,B.bAr,B.bAs,B.bAn,B.bAm,B.bAl,B.bAA,B.bAz,B.bAB])
v(A.Z,[B.A1,B.AY,B.xa])
v(A.ab,[B.W5,B.Xk,B.a1J])
v(A.dg,[B.bgs,B.bgt,B.bgu,B.bgv,B.bgw,B.bsn,B.bso,B.bsp,B.bsq,B.bsr,B.bAu,B.bAt,B.bAk,B.bAh,B.bAi,B.bAj,B.bAx,B.bAy,B.bAC,B.bAw])
u(B.a1K,B.a1J)
u(B.Ym,B.a1K)
v(A.fd,[B.bAo,B.bAg])
w(B.a1J,A.cn)
w(B.a1K,O.jk)})()
A.dF(b.typeUniverse,JSON.parse('{"A1":{"Z":[],"o":[]},"W5":{"ab":["A1"]},"AY":{"Z":[],"o":[]},"Xk":{"ab":["AY"]},"xa":{"Z":[],"o":[]},"Ym":{"ab":["xa"]}}'))
var y={d:"https://api-omnilog.omnyatech.com.br/api/links/"}
var x=(function rtii(){var w=A.Y
return{I:w("kF"),V:w("w<aR>"),t:w("w<V<f,@>>"),O:w("w<kf<f>>"),p:w("w<o>"),w:w("aY<ft>"),D:w("L<V<f,@>>"),P:w("V<f,@>"),a:w("bC"),N:w("f"),l:w("o"),q:w("fb"),y:w("K"),z:w("@"),X:w("I?"),H:w("~")}})();(function constants(){D.afO=new A.aa(61800,"MaterialIcons",!1)
D.agz=new A.bl(I.IC,12,C.l,null,null)
D.ahi=new A.bl(C.nP,28,C.l,null,null)
D.JB=new A.iM(null,null,null,"URL / Link",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aPE=new A.a6("Erro ao cadastrar link.",null,null,null,null,null,null,null,null,null,null)
D.aHB=new A.fP(D.aPE,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aPQ=new A.a6("Link cadastrado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHD=new A.fP(D.aPQ,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aRC=new A.a6("Link atualizado com sucesso!",null,null,null,null,null,null,null,null,null,null)
D.aHF=new A.fP(D.aRC,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aRm=new A.a6("Erro ao atualizar link.",null,null,null,null,null,null,null,null,null,null)
D.aHI=new A.fP(D.aRm,null,null,null,null,null,null,null,null,null,null,null,null,C.ao,!1,null,null,null,C.w,null)
D.aMD=new A.X(!0,C.l,null,null,null,null,11,C.ab,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aO7=new A.a6("Links \xdateis",null,C.b4,null,null,null,null,null,null,null,null)
D.aOg=new A.a6("Deseja realmente excluir este link?",null,null,null,null,null,null,null,null,null,null)
D.aPy=new A.a6("Editar Link",null,null,null,null,null,null,null,null,null,null)
D.aQM=new A.a6("Cadastrar Link",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["jbcnrCmskAiEd5JEfs+/8wVqp+Q="]=a.current})($__dart_deferred_initializers__);