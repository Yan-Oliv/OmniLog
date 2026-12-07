((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,D={Aa:function Aa(){},
c0i(d,e){var x
if(e==null)return new self.Blob(d)
x={}
x.type=e
return new self.Blob(d,x)}},C
A=c[0]
B=c[2]
D=a.updateHolder(c[31],D)
C=c[136]
D.Aa.prototype={
l2(d,e){var x,w,v=e.a
if(v.length===0)return e
x=e.b.c
w=this.aMe(v)
return new A.cp(w,A.iV(B.G,x>0&&x<=w.length?x:w.length),B.aR)},
aMe(d){var x,w,v,u,t=d.split(" "),s=A.a([],y.h)
for(x=t.length,w=0;w<x;++w){v=t[w]
if(v.length===0){s.push(v)
continue}if(A.a2L(v,"/",0)){u=v.split("/")
if(u.length>=2)s.push(this.Zx(u[0])+"/"+u[1].toUpperCase())
else s.push(this.Zx(v))}else s.push(this.Zx(v))}return B.d.bi(s," ")},
Zx(d){var x,w,v,u,t,s,r,q,p
if(d.length===0)return d
x=A.cT(["do","da","das","dos","de","e","o","a","os","as","em","na","no"],y.g)
if(B.c.p(d,"-")){w=d.split("-")
v=A.a([],y.h)
for(u=w.length,t=0;t<u;++t){s=w[t]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d6(r,1))}else v.push(s)}return B.d.bi(v,"-")}else if(B.c.p(d,"'")){w=d.split("'")
v=A.a([],y.h)
for(q=0;q<w.length;++q){s=w[q]
if(s.length!==0){r=s.toLowerCase()
if(x.p(0,r))v.push(r)
else v.push(r[0].toUpperCase()+B.c.d6(r,1))}else v.push(s)}return B.d.bi(v,"'")}else{p=d.toLowerCase()
if(x.p(0,p))return p
else return p[0].toUpperCase()+B.c.d6(p,1)}}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit
x(D.Aa,A.d1)})()
A.dF(b.typeUniverse,JSON.parse('{"Aa":{"d1":[]}}'))
var y={h:A.X("w<f>"),g:A.X("f")};(function constants(){C.Az=new A.ab(57522,"MaterialIcons",!1)
C.nM=new A.ab(57627,"MaterialIcons",!1)
C.qB=new A.ab(58283,"MaterialIcons",!1)
C.AK=new A.ab(58498,"MaterialIcons",!1)
C.Iw=new A.ab(58636,"MaterialIcons",!1)})()};
(a=>{a["oyjWkklRyRwv/iv2b4MTpOEK1oQ="]=a.current})($__dart_deferred_initializers__);