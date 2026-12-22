// Right-handed, +Y up. Each instance stores an affine frame and a material.
const I=[1,0,0,0,1,0,0,0,1,0,0,0]
export function frame(m,x,y,z,ry=0,rz=0,rx=0){
  const c=Math.cos(ry),s=Math.sin(ry),a=Math.cos(rz),b=Math.sin(rz),e=Math.cos(rx),f=Math.sin(rx)
  const r=[c*a,b,-s*a,-c*b*e+s*f,a*e,s*b*e+c*f,c*b*f+s*e,-a*f,-s*b*f+c*e,x,y,z]
  for(let i=0;i<12;i+=3){
    const u=r[i],v=r[i+1],w=r[i+2]
    for(let j=0;j<3;j++)r[i+j]=m[j]*u+m[j+3]*v+m[j+6]*w+(i===9?m[j+9]:0)
  }
  return r
}
export function mesh(kind){
  const vertices=[],indices=[]
  const slices=kind==='ring'?32:24
  // Each row is radius, height and normal in the radial/vertical plane.
  const rows=[]
  if(kind==='box'){
    for(let side=0;side<6;side++){
      const m=frame(I,0,0,0,side<4?side*Math.PI/2:0,0,side<4?0:side===4?Math.PI/2:-Math.PI/2)
      const i=vertices.length/6
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])
        vertices.push(...frame(m,x,y,1).slice(9),...m.slice(6,9))
      indices.push(i,i+1,i+2,i,i+2,i+3)
    }
  }else if(kind==='bell'||kind==='drum'){
    const top=kind==='bell'?.64:1
    rows.push([0,-1,0,-1],[.93,-1,0,-1],[1,-.94,1,-.25],[top,.93,1,.18],[top-.05,1,.3,1],[0,1,0,1])
  }else{
    const ring=kind==='ring'
    for(let i=0;i<=16;i++){
      const t=ring?i*Math.PI/8:i*Math.PI/16-Math.PI/2
      const c=Math.cos(t),s=Math.sin(t)
      rows.push([ring?1+c*.075:c,ring?s*.075:s,c,s])
    }
  }
  rows.forEach(([r,y,n,h],j)=>{
    for(let i=0;i<=slices;i++){
      const t=i*Math.PI*2/slices,c=Math.cos(t),s=Math.sin(t)
      const k=vertices.length/6
      vertices.push(r*c,y,r*s,n*c,h,n*s)
      if(i*j)indices.push(k-1,k,k-slices-2,k,k-slices-1,k-slices-2)
    }
  })
  return {vertices:new Float32Array(vertices),indices:new Uint16Array(indices)}
}
export const kinds=['ball','bell','drum','ring','box','shadow']
export function createBatch(){
  const groups=Object.fromEntries(kinds.map(k=>[k,[]]))
  const colors=new Map()
  function put(kind,m,x,y,z,w,h,d,color,shine=.08,ry=0,rz=0,rx=0){
    const a=frame(m,x,y,z,ry,rz,rx)
    if(!colors.has(color)){
      const rgb=parseInt(color,16)
      colors.set(color,[(rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255])
    }
    groups[kind].push(a[0]*w,a[1]*w,a[2]*w,a[3]*h,a[4]*h,a[5]*h,a[6]*d,a[7]*d,a[8]*d,
      a[9],a[10],a[11],...colors.get(color),shine)
  }
  function link(m,p,q,r,color,shine=.08){
    const [x,y,z]=p,dx=q[0]-x,dy=q[1]-y,dz=q[2]-z
    const len=Math.hypot(dx,dy,dz)
    const basis=frame(m,x+dx/2,y+dy/2,z+dz/2,Math.atan2(-dz,dx),-Math.atan2(Math.hypot(dx,dz),dy))
    put('drum',basis,0,0,0,r,len/2+.001,r,color,shine)
    for(const v of [p,q])put('ball',m,...v,r,r,r,color,shine)
  }
  return {groups,put,link,reset(){for(const k of kinds)groups[k].length=0}}
}
export function root(x,y,z,size,yaw=0){
  const a=frame(I,x,y,z,yaw)
  for(let i=0;i<9;i++)a[i]*=size
  return a
}
