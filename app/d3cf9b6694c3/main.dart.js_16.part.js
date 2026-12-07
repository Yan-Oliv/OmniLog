((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={Fb:function Fb(d,e,f){this.c=d
this.d=e
this.a=f},akl:function akl(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},bgZ:function bgZ(d){this.a=d},bgW:function bgW(d){this.a=d},bgX:function bgX(d){this.a=d},bgY:function bgY(d,e){this.a=d
this.b=e},bh_:function bh_(d,e){this.a=d
this.b=e},bh1:function bh1(d){this.a=d},bh0:function bh0(d,e){this.a=d
this.b=e},bh2:function bh2(){},zo:function zo(){},
bTP(d,e){var x
if(e==null)return new self.Blob(d)
x={}
x.type=e
return new self.Blob(d,x)}},D,E,F
A=c[0]
B=c[2]
C=a.updateHolder(c[31],C)
D=c[132]
E=c[184]
F=c[174]
C.Fb.prototype={
a1(){var x=A.H(D.aqY,y.w)
return new C.akl(x)},
wo(d){return this.d.$1(d)}}
C.akl.prototype={
am(){var x,w,v=this
v.aH()
x=v.a.c
w=x==null?null:B.c.a8(x).toUpperCase()
if(w!=null&&w.length!==0&&w!=="N\xc3O IDENTIFICADO"){x=v.e
if(!B.d.p(x,w))x.push(w)
v.d=w}},
Pr(){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$Pr=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:t=$.ag()
s=v.c
s.toString
x=2
return A.c(A.dt(null,null,!0,null,new C.bgZ(new A.ad(B.q,t)),s,null,!0,y.w),$async$Pr)
case 2:u=e
v.t(new C.bh_(v,u==null?null:B.c.a8(u).toUpperCase()))
v.a.wo(v.d)
return A.l(null,w)}})
return A.m($async$Pr,w)},
I(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d).ax.a===B.u,i=A.t(12),h=new A.ee(4,i,new A.aS(j?B.I:B.O,1,B.p,-1))
i=l.d
x=j?B.al:k
w=A.R(k,k,j?B.h:B.br,k,k,k,k,k,k,k,k,16,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
v=l.a.c
v=(v==null?k:v.toUpperCase())==="N\xc3O IDENTIFICADO"?"N\xc3O IDENTIFICADO \u2014 selecione a contratante":"Selecione a contratante"
v=A.p(v,k,k,k,k,k,A.R(k,k,j?B.F6:B.FB,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
u=A.a([],y.D)
for(t=l.e,s=t.length,r=y.E,q=0;q<t.length;t.length===s||(0,A.P)(t),++q){p=t[q]
u.push(new A.bR(p,!0,A.p(p,k,k,k,k,k,k,k,k,k),B.cC,k,r))}u.push(D.aak)
t=A.R(k,k,j?B.aL:B.aG,k,k,k,k,k,k,k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,k,k)
s=A.B(F.zQ,j?B.by:B.l,k,k)
r=A.t(12)
o=j?B.by:B.l
n=A.t(12)
m=j?B.A:B.X
return A.A(k,A.dE(A.bv(k,h,k,k,k,k,k,k,!0,h,k,new A.ee(4,n,D.a4i),k,k,k,m,!0,k,k,k,k,new A.ee(4,r,new A.aS(o,2,B.p,-1)),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,"Contratante *",!0,!0,!1,k,s,k,k,k,k,k,k,k,k,k,k,k,k),x,v,k,i,!0,u,k,new C.bh1(l),k,w,new C.bh2(),k,y.w),B.j,k,k,k,k,k,B.aD,k,k,k,k)}}
C.zo.prototype={
ly(d,e){var x,w,v=e.a
if(v.length===0)return e
x=e.b.c
w=this.aIC(v)
return new A.ck(w,A.j9(B.G,x>0&&x<=w.length?x:w.length),B.aS)},
aIC(d){var x,w,v,u,t=d.split(" "),s=A.a([],y.x)
for(x=t.length,w=0;w<x;++w){v=t[w]
if(v.length===0){s.push(v)
continue}if(A.a0X(v,"/",0)){u=v.split("/")
if(u.length>=2)s.push(this.Yb(u[0])+"/"+u[1].toUpperCase())
else s.push(this.Yb(v))}else s.push(this.Yb(v))}return B.d.bc(s," ")},
Yb(d){var x,w,v,u,t,s,r,q,p
if(d.length===0)return d
x=A.cQ(["do","da","das","dos","de","e","o","a","os","as","em","na","no"],y.w)
if(B.c.p(d,"-")){w=d.split("-")
v=A.a([],y.x)
for(u=w.length,t=0;t<u;++t){s=w[t]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d9(r,1))}else v.push(s)}return B.d.bc(v,"-")}else if(B.c.p(d,"'")){w=d.split("'")
v=A.a([],y.x)
for(q=0;q<w.length;++q){s=w[q]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d9(r,1))}else v.push(s)}return B.d.bc(v,"'")}else{p=d.toLowerCase()
if(x.p(0,p))return p
else return p[0].toUpperCase()+B.c.d9(p,1)}}}
var z=a.updateTypes([])
C.bgZ.prototype={
$1(d){var x=null,w=this.a,v=A.h7(x,B.aX,!0,x,!0,B.x,x,A.hn(),w,x,x,x,x,x,2,D.agr,B.K,!0,x,!0,x,!1,x,B.bK,x,x,x,x,x,x,80,x,1,x,x,!1,"\u2022",x,x,x,new C.bgW(d),x,!1,x,x,!1,x,!0,x,B.bs,x,x,x,x,x,x,x,x,x,x,x,x,!0,B.Q,x,E.a1v,x,x,x,x)
return A.dD(A.a([A.cE(B.bo,new C.bgX(d),x),A.qa(E.a1I,new C.bgY(d,w))],y.u),x,v,x,D.aPh)},
$S:13}
C.bgW.prototype={
$1(d){A.an(this.a,!1).aB(d)
return null},
$S:7}
C.bgX.prototype={
$0(){A.an(this.a,!1).aB(null)
return null},
$S:0}
C.bgY.prototype={
$0(){var x=this.b.a.a
A.an(this.a,!1).aB(x)
return null},
$S:0}
C.bh_.prototype={
$0(){var x,w,v=this.b
if(v!=null&&v.length!==0){x=this.a
w=x.e
if(!B.d.p(w,v))w.push(v)
x.d=v}},
$S:0}
C.bh1.prototype={
$1(d){var x
if(d==="__OUTRA__"){this.a.Pr()
return}x=this.a
x.t(new C.bh0(x,d))
x.a.wo(d)},
$S:11}
C.bh0.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bh2.prototype={
$1(d){return d==null||d.length===0||d==="__OUTRA__"?"Selecione a contratante":null},
$S:3};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Fb,A.X)
x(C.akl,A.a9)
w(A.db,[C.bgZ,C.bgW,C.bh1,C.bh2])
w(A.d2,[C.bgX,C.bgY,C.bh_,C.bh0])
x(C.zo,A.d6)})()
A.dB(b.typeUniverse,JSON.parse('{"Fb":{"X":[],"o":[]},"akl":{"a9":["Fb"]},"zo":{"d6":[]}}'))
var y={E:A.W("bR<h>"),D:A.W("v<bR<h>>"),x:A.W("v<h>"),u:A.W("v<o>"),w:A.W("h"),v:A.W("~")};(function constants(){var x=a.makeConstList
D.a4i=new A.aS(B.t,1,B.p,-1)
D.aOs=new A.a8("Outra\u2026",null,null,null,null,null,null,null,null,null,null)
D.aak=new A.bR("__OUTRA__",!0,D.aOs,B.cC,null,y.E)
D.zU=new A.ab(57522,"MaterialIcons",!1)
D.ng=new A.ab(57627,"MaterialIcons",!1)
D.q3=new A.ab(58283,"MaterialIcons",!1)
D.A4=new A.ab(58498,"MaterialIcons",!1)
D.Hs=new A.ab(58636,"MaterialIcons",!1)
D.agr=new A.it(null,null,null,null,null,null,null,null,null,null,"Nome curto da empresa (ex.: TRANSPORTES XYZ)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.aqY=x(["CIA CARGAS","LTM","TMRC"],y.x)
D.aPh=new A.a8("Outra contratante",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["erdcOwFSyAxYVz2rjTz67fWc9MU="]=a.current})($__dart_deferred_initializers__);