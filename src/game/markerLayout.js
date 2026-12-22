// Find the closest free position to the painted object. Faces have priority
// over other obstacles on very small screens.
export function placeMarker(width,height,x,y,w,h,faces,obstacles){
  const dx=w/2+9,dy=h/2+9
  const blocks=[...faces,...obstacles]
  const xs=[x,dx,width-dx],ys=[y,dy,height-dy]
  for(const b of blocks){
    xs.push(b.left-dx,b.right+dx)
    ys.push(b.top-dy,b.bottom+dy)
  }
  let best=Infinity,position
  for(const px of xs)for(const py of ys){
    if(px<dx||px>width-dx||py<dy||py>height-dy)continue
    let score=Math.hypot(px-x,py-y)
    const penalty=width+height
    blocks.forEach((b,i)=>{
      if(px+w/2>b.left && px-w/2<b.right && py+h/2>b.top && py-h/2<b.bottom)
        score+=penalty*(i<faces.length?blocks.length+1:1)
    })
    if(score<best){
      best=score
      position={x:px,y:py}
    }
  }
  return position||{x,y}
}
