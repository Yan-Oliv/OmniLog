((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={F6:function F6(d,e,f){this.c=d
this.d=e
this.a=f},akd:function akd(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},bg0:function bg0(d){this.a=d},bfY:function bfY(d){this.a=d},bfZ:function bfZ(d){this.a=d},bg_:function bg_(d,e){this.a=d
this.b=e},bg1:function bg1(d,e){this.a=d
this.b=e},bg3:function bg3(d){this.a=d},bg2:function bg2(d,e){this.a=d
this.b=e},bg4:function bg4(){},zi:function zi(){},
bRS(d,e){var x
if(e==null)return new self.Blob(d)
x={}
x.type=e
return new self.Blob(d,x)}},D,E,F
A=c[0]
B=c[2]
C=a.updateHolder(c[31],C)
D=c[130]
E=c[180]
F=c[171]
C.F6.prototype={
a2(){var x=A.I(D.aqQ,y.w)
return new C.akd(x)},
wi(d){return this.d.$1(d)}}
C.akd.prototype={
ak(){var x,w,v=this
v.aH()
x=v.a.c
w=x==null?null:B.d.aL(x).toUpperCase()
if(w!=null&&w.length!==0&&w!=="N\xc3O IDENTIFICADO"){x=v.e
if(!B.c.p(x,w))x.push(w)
v.d=w}},
P3(){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$P3=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=$.ag()
s=v.c
s.toString
x=2
return A.c(A.dw(null,null,!0,null,new C.bg0(new A.ad(B.p,t)),s,null,!0,y.w),$async$P3)
case 2:u=e
v.t(new C.bg1(v,u==null?null:B.d.aL(u).toUpperCase()))
v.a.wi(v.d)
return A.l(null,w)}})
return A.m($async$P3,w)},
I(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d).ax.a===B.v,i=A.u(12),h=new A.eb(4,i,new A.aR(j?B.L:B.Q,1,B.r,-1))
i=l.d
x=j?B.an:k
w=A.S(k,k,j?B.h:B.bo,k,k,k,k,k,k,k,k,16,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v=l.a.c
v=(v==null?k:v.toUpperCase())==="N\xc3O IDENTIFICADO"?"N\xc3O IDENTIFICADO \u2014 selecione a contratante":"Selecione a contratante"
v=A.p(v,k,k,k,k,k,A.S(k,k,j?B.F_:B.Fu,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
u=A.a([],y.D)
for(t=l.e,s=t.length,r=y.E,q=0;q<t.length;t.length===s||(0,A.O)(t),++q){p=t[q]
u.push(new A.c3(p,!0,A.p(p,k,k,k,k,k,k,k,k,k),B.cz,k,r))}u.push(D.aac)
t=A.S(k,k,j?B.aK:B.aG,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
s=A.C(F.zI,j?B.bw:B.l,k,k)
r=A.u(12)
o=j?B.bw:B.l
n=A.u(12)
m=j?B.D:B.a5
return A.B(k,A.dW(A.bC(k,h,k,k,k,k,k,k,!0,h,k,new A.eb(4,n,D.a4a),k,k,k,m,!0,k,k,k,k,new A.eb(4,r,new A.aR(o,2,B.r,-1)),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,"Contratante *",!0,!0,!1,k,s,k,k,k,k,k,k,k,k,k,k,k,k),x,v,k,i,!0,u,k,new C.bg3(l),w,new C.bg4(),k,y.w),B.j,k,k,k,k,k,B.aI,k,k,k,k)}}
C.zi.prototype={
ly(d,e){var x,w,v=e.a
if(v.length===0)return e
x=e.b.c
w=this.aHO(v)
return new A.cj(w,A.j7(B.F,x>0&&x<=w.length?x:w.length),B.aQ)},
aHO(d){var x,w,v,u,t=d.split(" "),s=A.a([],y.x)
for(x=t.length,w=0;w<x;++w){v=t[w]
if(v.length===0){s.push(v)
continue}if(A.a0N(v,"/",0)){u=v.split("/")
if(u.length>=2)s.push(this.XN(u[0])+"/"+u[1].toUpperCase())
else s.push(this.XN(v))}else s.push(this.XN(v))}return B.c.by(s," ")},
XN(d){var x,w,v,u,t,s,r,q,p
if(d.length===0)return d
x=A.cO(["do","da","das","dos","de","e","o","a","os","as","em","na","no"],y.w)
if(B.d.p(d,"-")){w=d.split("-")
v=A.a([],y.x)
for(u=w.length,t=0;t<u;++t){s=w[t]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.d.de(r,1))}else v.push(s)}return B.c.by(v,"-")}else if(B.d.p(d,"'")){w=d.split("'")
v=A.a([],y.x)
for(q=0;q<w.length;++q){s=w[q]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.d.de(r,1))}else v.push(s)}return B.c.by(v,"'")}else{p=d.toLowerCase()
if(x.p(0,p))return p
else return p[0].toUpperCase()+B.d.de(p,1)}}}
var z=a.updateTypes([])
C.bg0.prototype={
$1(d){var x=null,w=this.a,v=A.h7(x,B.aW,!0,x,!0,B.x,x,A.hm(),w,x,x,x,x,x,2,D.agj,B.K,!0,x,!0,x,!1,x,B.bJ,x,x,x,x,x,x,80,x,1,x,x,!1,"\u2022",x,x,x,new C.bfY(d),x,!1,x,x,!1,x,!0,x,B.bq,x,x,x,x,x,x,x,x,x,x,x,x,!0,B.P,x,E.a1n,x,x,x,x)
return A.dF(A.a([A.cF(B.bv,new C.bfZ(d),x),A.q6(E.a1z,new C.bg_(d,w))],y.u),x,v,x,D.aP5)},
$S:12}
C.bfY.prototype={
$1(d){A.ap(this.a,!1).aC(d)
return null},
$S:8}
C.bfZ.prototype={
$0(){A.ap(this.a,!1).aC(null)
return null},
$S:0}
C.bg_.prototype={
$0(){var x=this.b.a.a
A.ap(this.a,!1).aC(x)
return null},
$S:0}
C.bg1.prototype={
$0(){var x,w,v=this.b
if(v!=null&&v.length!==0){x=this.a
w=x.e
if(!B.c.p(w,v))w.push(v)
x.d=v}},
$S:0}
C.bg3.prototype={
$1(d){var x
if(d==="__OUTRA__"){this.a.P3()
return}x=this.a
x.t(new C.bg2(x,d))
x.a.wi(d)},
$S:11}
C.bg2.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bg4.prototype={
$1(d){return d==null||d.length===0||d==="__OUTRA__"?"Selecione a contratante":null},
$S:3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.F6,A.W)
x(C.akd,A.a9)
w(A.d9,[C.bg0,C.bfY,C.bg3,C.bg4])
w(A.d_,[C.bfZ,C.bg_,C.bg1,C.bg2])
x(C.zi,A.d7)})()
A.dC(b.typeUniverse,JSON.parse('{"F6":{"W":[],"o":[]},"akd":{"a9":["F6"]},"zi":{"d7":[]}}'))
var y={E:A.Y("c3<i>"),D:A.Y("v<c3<i>>"),x:A.Y("v<i>"),u:A.Y("v<o>"),w:A.Y("i"),v:A.Y("~")};(function constants(){var x=a.makeConstList
D.a4a=new A.aR(B.t,1,B.r,-1)
D.aOh=new A.aa("Outra\u2026",null,null,null,null,null,null,null,null,null,null)
D.aac=new A.c3("__OUTRA__",!0,D.aOh,B.cz,null,y.E)
D.zM=new A.ac(57522,"MaterialIcons",!1)
D.nb=new A.ac(57627,"MaterialIcons",!1)
D.pZ=new A.ac(58283,"MaterialIcons",!1)
D.zZ=new A.ac(58498,"MaterialIcons",!1)
D.Hl=new A.ac(58636,"MaterialIcons",!1)
D.agj=new A.ir(null,null,null,null,null,null,null,null,null,null,"Nome curto da empresa (ex.: TRANSPORTES XYZ)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aqQ=x(["CIA CARGAS","LTM","TMRC"],y.x)
D.aP5=new A.aa("Outra contratante",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["4C3zVknguSVKB7Y946f9EiHI51s="]=a.current})($__dart_deferred_initializers__);