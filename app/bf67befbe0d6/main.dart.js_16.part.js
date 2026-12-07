((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,D={zq:function zq(){},
bUm(d,e){var x
if(e==null)return new self.Blob(d)
x={}
x.type=e
return new self.Blob(d,x)}},C
A=c[0]
B=c[2]
D=a.updateHolder(c[31],D)
C=c[133]
D.zq.prototype={
kQ(d,e){var x,w,v=e.a
if(v.length===0)return e
x=e.b.c
w=this.aIO(v)
return new A.cl(w,A.iC(B.G,x>0&&x<=w.length?x:w.length),B.aQ)},
aIO(d){var x,w,v,u,t=d.split(" "),s=A.a([],y.h)
for(x=t.length,w=0;w<x;++w){v=t[w]
if(v.length===0){s.push(v)
continue}if(A.a1_(v,"/",0)){u=v.split("/")
if(u.length>=2)s.push(this.Yf(u[0])+"/"+u[1].toUpperCase())
else s.push(this.Yf(v))}else s.push(this.Yf(v))}return B.d.bc(s," ")},
Yf(d){var x,w,v,u,t,s,r,q,p
if(d.length===0)return d
x=A.cR(["do","da","das","dos","de","e","o","a","os","as","em","na","no"],y.g)
if(B.c.p(d,"-")){w=d.split("-")
v=A.a([],y.h)
for(u=w.length,t=0;t<u;++t){s=w[t]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d3(r,1))}else v.push(s)}return B.d.bc(v,"-")}else if(B.c.p(d,"'")){w=d.split("'")
v=A.a([],y.h)
for(q=0;q<w.length;++q){s=w[q]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d3(r,1))}else v.push(s)}return B.d.bc(v,"'")}else{p=d.toLowerCase()
if(x.p(0,p))return p
else return p[0].toUpperCase()+B.c.d3(p,1)}}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit
x(D.zq,A.cX)})()
A.dA(b.typeUniverse,JSON.parse('{"zq":{"cX":[]}}'))
var y={h:A.X("v<h>"),g:A.X("h")};(function constants(){C.zV=new A.ac(57522,"MaterialIcons",!1)
C.ni=new A.ac(57627,"MaterialIcons",!1)
C.q6=new A.ac(58283,"MaterialIcons",!1)
C.A5=new A.ac(58498,"MaterialIcons",!1)
C.Hx=new A.ac(58636,"MaterialIcons",!1)})()};
(a=>{a["r18mJUVt36+e4Loz0J4UVfnrLmc="]=a.current})($__dart_deferred_initializers__);