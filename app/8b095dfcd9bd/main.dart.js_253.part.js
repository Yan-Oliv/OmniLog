((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
a3D(d,e){return B.cgK(d,e)},
cgK(d,e){var x=0,w=A.n(y.a),v,u=2,t=[],s=[],r,q,p,o,n,m,l,k
var $async$a3D=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:l=A.aH("https://api-omnilog.omnyatech.com.br/api/clis/"+e,0,null)
u=4
r=new A.aj(Date.now(),0,!1)
n=y.g
x=7
return A.c(A.dv(l,A.D(["Authorization","Bearer "+d],n,n)),$async$a3D)
case 7:q=g
p=new A.aj(Date.now(),0,!1)
p.bk(r)
if(q.b===200){n=q
o=C.O.f7(0,A.b3(A.b2(n.e)).al(0,n.w),null)
n=y.a
if(n.b(o))if(J.dG(o,"success")&&J.h(J.e(o,"success"),!0))if(J.dG(o,"data")){n=n.a(J.e(o,"data"))
v=n
s=[1]
x=5
break}else{n=A.au('Estrutura de resposta inv\xe1lida: campo "data" n\xe3o encontrado')
throw A.i(n)}else if(J.dG(o,"nome")){v=o
s=[1]
x=5
break}else{n=A.au("Formato de resposta desconhecido")
throw A.i(n)}else{n=A.au("Resposta n\xe3o \xe9 um JSON v\xe1lido")
throw A.i(n)}}else{n=A.au("Erro ao buscar cliente (status: "+q.b+") - "+J.e_(q))
throw A.i(n)}s.push(6)
x=5
break
case 4:u=3
k=t.pop()
throw k
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$a3D,w)}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[34],B)
var z=a.updateTypes([])
var y={a:A.Y("V<f,@>"),g:A.Y("f")}};
(a=>{a["1obvlbg4hiixtWZwTXZGOWMSzGs="]=a.current})($__dart_deferred_initializers__);