import {frame} from './geometry.js'

export function setPiece(batch,base,env,t){
  const {put,link}=batch
  const ball=(...args)=>put('ball',...args)
  const box=(...args)=>put('box',...args)
  const pot=(m,x,h,z,r,col)=>put('drum',m,x,h,z,r,h,r,col)
  const wood='985934',edge='d49152',deep='55312b',gold='f6be59',teal='387579'
  if(['courtyard','lane','veranda'].includes(env)){
    const m=frame(base,0,.39,0,0,0,Math.PI)
    put('bell',m,0,0,0,.465,.384,.465,'ba5939')
    put('drum',base,0,.74,0,.502,.095,.502,'df8453')
    put('drum',base,0,.84,0,.45,.01,.45,'563529')
    put('ring',base,0,.58,0,.45,.36,.45,gold)
    for(let i=0;i<13;i++){
      const a=i*2.4,r=.36+(i%3)*.124,h=1.22+(i%5)*.18
      const v=[Math.sin(a)*r+.036*Math.sin(t+i),h,Math.cos(a)*r]
      link(base,[0,.82,0],v,.019,'446438')
      for(let j=0;j<2;j++){
        const f=.48+j*.32
        ball(base,v[0]*f,.8+(h-.8)*f,v[2]*f,.104,.291,.055,j?'688d41':'365e39',a,-.79,.41)
      }
      if(i%2===0){
        for(let k=0;k<6;k++){
          const angle=k*Math.PI/3
          ball(base,v[0]+.094*Math.cos(angle),h+.09*Math.sin(angle),v[2],.078,.079,.065,
            env==='veranda'?'fff3be':env==='lane'?'dc5140':'ff9e19')
        }
        ball(base,v[0],h,v[2]+.048,.081,.088,.074,gold)
      }
    }
    return
  }
  if(env==='washroom'){
    put('bell',base,0,.45,0,.56,.45,.56,'508c9a',.17,0,0,Math.PI)
    put('ring',base,0,.9,0,.56,.56,.56,'b7dacf')
    put('drum',base,0,.898,0,.533,.012,.533,'234c60')
    for(let i=0;i<16;i++){
      const v=k=>[.573*Math.cos(k*Math.PI/16),.86+.59*Math.sin(k*Math.PI/16),0]
      link(base,v(i),v(i+1),.017,'c3cac4',.33)
    }
    return
  }
  for(const x of [-.68,.68])for(const z of [-.355,.355])
    box(base,x,.55,z,.062,.55,.068,deep)
  box(base,0,.98,0,.75,.124,.41,wood)
  box(base,0,1.134,0,.83,.061,.485,edge)
  if(env==='shop'){
    for(let i=-1;i<=1;i++){
      const m=frame(base,.493*i,1.2,0)
      const h=.31+i*.054
      pot(m,0,h,0,.207,[teal,'c57835','b44b42'][i+1])
      put('drum',m,0,2*h,0,.222,.052,.222,gold,.22)
      box(m,0,h,.201,.121,.099,.009,'ffeab4')
      ball(m,0,h,.219,.061,.054,.014,wood)
    }
    return
  }
  for(let i=0;i<3;i++){
    const m=frame(base,-.269,1.26+i*.124,0,i*.135)
    box(m,0,0,0,.369,.052,.279,'fff0c9')
    for(const s of [-1,1])box(m,0,s*.052,0,.38,.011,.291,[teal,'b34938','344665'][i])
  }
  const m=frame(base,.466,1.193,.06)
  pot(m,0,.204,0,.16,teal)
  for(let i=-1;i<=1;i++){
    link(m,[0,.19,0],[i*.19,.814+i*.058,i*.065],.029,[gold,'df5540','68b39c'][i+1])
    ball(m,i*.19,.827+i*.058,i*.065,.028,.055,.028,deep)
  }
}
