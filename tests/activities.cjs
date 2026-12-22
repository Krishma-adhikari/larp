/* Exercise the actual activity components with a deterministic clock and hook
   state, without requiring DOM or browser dependencies. */
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {transformSync}=require('esbuild')
const React=require('react')
const source=fs.readFileSync('src/components/Activities.jsx','utf8')
const {code}=transformSync(source+'\nexport {Memory,Rangoli,Garden}',{loader:'jsx',format:'cjs'})
let slots,position,clock,frames,timers,listeners,results
const hooks={
  ...React,
  useState(initial){
    const i=position++
    if(!(i in slots))slots[i]=typeof initial==='function'?initial():initial
    return [slots[i],v=>slots[i]=v]
  },
  useRef(initial){return hooks.useState({current:initial??{focus(){},getBoundingClientRect:()=>({left:0,width:100})}})[0]},
  useEffect(fn,deps){
    const i=position++,old=slots[i]
    if(old&&deps.every((v,j)=>old.deps[j]===v))return
    old?.cleanup?.()
    slots[i]={deps,cleanup:fn()}
  }
}
const sound={playInspect(){},playClick(){},playBell(){}}
const mod={exports:{}}
const add=(callback,ms)=>{const key=Symbol();timers.set(key,[callback,clock+ms]);return key}
const win={addEventListener:(k,v)=>listeners.set(k,v),removeEventListener:k=>listeners.delete(k)}
new Function('module','require','performance','setTimeout','clearTimeout','requestAnimationFrame','cancelAnimationFrame','window','setInterval','clearInterval',code)(
 mod,key=>key==='react'?hooks:{audioEngine:sound},{now:()=>clock},add,k=>timers.delete(k),
 fn=>frames.push(fn),()=>frames=[],win,()=>0,()=>{})
function start(name,size){
 slots=[];position=clock=0;frames=[];timers=new Map();listeners=new Map();results=[]
 const draw=()=>{
   position=0
   return mod.exports[name]({l:k=>k,size,finish:(...a)=>results.push(a)})
 }
 return draw
}
function elements(root){
 if(Array.isArray(root))return root.flatMap(elements)
 return root?.props?[root,...elements(root.props.children)]:[]
}
function tick(ms){
 clock+=ms
 for(const [k,[fn,t]] of timers)if(clock>=t){timers.delete(k);fn()}
 frames.splice(0).forEach(fn=>fn(clock))
}
for(const size of [4,6]){
 const draw=start('Memory',size)
 const cards=()=>elements(draw()).filter(n=>n.type==='button')
 const faces=cards().map(c=>elements(c).at(-1).props.children)
 const flip=i=>cards()[i].props.onClick()
 flip(0);flip(faces.findIndex(v=>v!==faces[0]));draw();tick(900)
 assert.ok(cards().every(c=>!c.props.disabled))
 for(const f of new Set(faces)){
   flip(faces.indexOf(f));flip(faces.lastIndexOf(f));draw();tick(450)
 }
 assert.equal(results.length,1)
 assert.equal(results[0][0],size*15+37)
}
const art=start('Rangoli')
const finish=()=>elements(art()).find(n=>n.props.className==='honey')
for(let i=0;i<6;i++){
 assert.ok(finish().props.disabled)
 elements(art()).find(n=>n.props.place).props.place(i)
}
assert.ok(!finish().props.disabled)
finish().props.onClick()
assert.equal(results[0][0],70)
assert.equal(results[0][2].length,6)
const garden=start('Garden')
const field=()=>elements(garden()).find(n=>n.props.className==='garden')
field()
listeners.get('keydown')({key:'ArrowLeft',preventDefault(){}})
tick(50)
assert.ok(parseFloat(elements(field()).at(-1).props.style.left)<50)
listeners.get('keyup')({key:'ArrowLeft'})
for(let i=0;i<405;i++){
 const board=field()
 const flower=elements(board).find(n=>n.type==='span')
 if(flower)board.props.onPointerMove({clientX:parseFloat(flower.props.style.left),currentTarget:{getBoundingClientRect:()=>({left:0,width:100})}})
 tick(50)
}
assert.equal(results.length,1)
assert.ok(results[0][0]>0)
slots.forEach(s=>s?.cleanup?.())
assert.equal(listeners.size,0)
console.log('Passed both memory decks, mismatch recovery, rangoli completion, garden movement, catches, timer and cleanup')
