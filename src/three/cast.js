import {frame} from './geometry.js'

const palette={
  home:['d99b72','30202a','e97d62','fff0cf','247b7c'],
  school:['d99b72','30202a','92cbe5','344775','273866'],
  ananya:['dfab82','37232a','99cce3','384a79','e9ab38'],
  riya:['e3a578','281c24','ffc087','735b98','d95041'],
  shalini:['cd9167','291e26','5f9985','416f60','ffd77d'],
  dadi:['ce9672','ddd6cb','fff0ce','ecdbbf','b84c36'],
  shopkeeper:['bf835f','392a29','e0e8dc','526479','89543d']
}
const ink='321e28',gold='ffc663',cream='ffefd4'
const sides=[-1,1]
export function figure(batch,base,id,pose){
  const {put,link}=batch
  const {time:t,step,lift,look,expression,blink,focus}=pose
  const [skin,hair,top,bottom,trim]=palette[id]||palette.school
  const sari=id==='dadi'||id==='shalini',male=id==='shopkeeper'
  const student=id==='school'||id==='ananya'
  const yukta=id==='home'||id==='school'
  const worried=expression==='worried',smile=['warm','smiling','relieved'].includes(expression)
  const breath=Math.sin(t*1.64)
  const body=frame(base,0,.015*breath+.038*Math.abs(step),0,0,.012*breath+.025*step)
  const b=(...a)=>put('ball',...a)
  const dress=(...a)=>put('bell',...a)
  for(const s of sides){
    const z=s*step*.19
    const leg=frame(base,.162*s,1.46,0,0,0,s*step*.14)
    const foot=Math.max(0,lift*s)*.095
    if(!sari){
      const legColor=male?bottom:id==='home'?'ffe8c0':skin
      put('drum',leg,0,-.63+foot/2,0,.108,.65-foot/2,.113,legColor)
      if(student){
        put('drum',leg,0,-1+foot/2,0,.115,.24-foot/2,.119,cream)
        put('drum',leg,0,-.8,0,.117,.022,.121,trim)
      }
    }
    b(base,.165*s,.105+foot,.073-z,.148,.106,.234,male?'593832':'322738',.24)
    b(base,.165*s,.051+foot,.075-z,.15,.045,.235,'211926')
    if(student)b(base,.165*s,.176+foot,.147-z,.136,.036,.045,'574258')
  }
  if(!male){
    const hem=sari?.155:id==='home'?.97:.85
    const skirt=frame(body,0,(1.88+hem)/2,0,.025*step)
    dress(skirt,0,0,0,.53,(1.88-hem)/2,.39,sari?top:bottom)
    dress(skirt,0,-(1.88-hem)/2+.07,0,.527,.035,.389,sari?trim:id==='home'?'e2b573':'536696')
    for(let i=-3;i<=3;i++){
      const a=i*.34
      const p=[Math.sin(a)*.50,-(1.88-hem)/2+.12,Math.cos(a)*.374]
      const q=[Math.sin(a)*.396,1.455-(1.88+hem)/2,Math.cos(a)*.285]
      link(skirt,p,q,.015,sari?bottom:id==='home'?'efcfaa':'415581')
    }
  }
  dress(body,0,1.98,0,.43,.52,.337,top)
  if(!sari)put('drum',body,0,1.484,0,.436,.044,.343,student?trim:top)
  b(body,0,2.38,0,.432,.234,.29,top)
  put('drum',body,0,2.62,0,.165,.25,.165,skin)
  for(const s of sides){
    const arm=frame(body,.381*s,2.37,0,0,.126*s,-s*step*.30)
    const cuff=male||sari?-.35:-.49
    link(arm,[0,0,0],[0,cuff,0],.128,top)
    put('drum',arm,0,cuff,0,.133,.032,.133,student?cream:trim)
    const hand=[-s*(.165+focus*.055),-.91+focus*.12,.152+focus*.16]
    link(arm,[0,cuff-.04,.01],hand,.092,skin)
    b(arm,...hand,.108,.142,.115,skin)
    b(arm,hand[0]-s*.083,hand[1]+.02,hand[2]+.052,.052,.079,.056,skin)
    if(!male)put('ring',arm,hand[0]*.75,hand[1]+.13,hand[2]*.75,.108,.22,.108,gold,.35)
    if(student){
      link(body,[0,2.26,.298],[s*.273,2.5,.195],.06,'fff8e9')
      if(s===1)b(body,.236,2.209,.218,.047,.052,.023,gold)
    }
  }
  if(student){
    dress(body,0,2.13,.296,.068,.165,.026,'2b3960')
    b(body,0,2.29,.32,.061,.061,.04,trim)
  }else if(sari){
    const sash=frame(body,0,2.056,.307,0,-.61)
    b(sash,0,0,0,.166,.661,.066,bottom)
    link(sash,[-.099,-.50,.049],[-.099,.53,.049],.024,trim)
    b(sash,0,.374,.076,.048,.048,.02,gold,.45)
  }else if(!male){
    for(let i=-5;i<5;i++){
      const v=n=>[n*.059,2.298+n*n*.007,.304-n*n*.004]
      link(body,v(i),v(i+1),.05,trim)
    }
    for(let i=0;i<3;i++)b(body,0,2.13-.18*i,.30,.026,.026,.018,gold)
  }else for(let i=0;i<4;i++)b(body,0,2.35-i*.21,.30,.023,.023,.016,trim)

  // A single neck joint carries all facial details and the hairstyle.
  const head=frame(body,0,3.31+breath*.009,0,look,.028*Math.sin(t*.88)+(worried?.07:0),worried?.08:-.018*focus)
  b(head,0,.085,-.107,.694,.725,.642,hair,.15)
  b(head,0,-.038,0,.634,.669,.617,skin)
  b(head,0,.472,-.026,.636,male?.266:.322,.578,hair,.19)
  for(const s of sides){
    b(head,s*.604,-.084,0,.108,.146,.091,skin)
    if(!male)b(head,s*.637,-.216,.048,.048,.058,.045,gold,.42)
    b(head,s*.55,.174,.225,.103,.314,.16,hair,.12,0,-s*.223)
    const fringe=frame(head,s*.266,.411,.403,0,-s*.414)
    b(fringe,0,0,0,.37,male?.11:.189,.139,hair,.16)
    if(!male)b(fringe,0,.06,.128,.165,.013,.012,id==='dadi'?'f9eee0':'493337',.10)
    if(id==='riya'){
      b(head,s*.67,-.013,-.17,.205,.249,.204,hair)
      b(head,s*.604,.108,.004,.08,.079,.066,trim)
    }
    const eye=frame(head,s*.238,-.089,.568,s*.35)
    const open=Math.max(.055,1-blink)
    const lid=expression==='surprised'?1.14:1
    b(eye,0,0,0,.119,.136*open*lid,.046,cream)
    b(eye,-s*.012+look*.031,0,.034,.09,.123*open*lid,.031,'583129')
    b(eye,-s*.012+look*.031,.01*open,.054,.072,.102*open*lid,.026,'241823')
    if(open>.34){
      b(eye,-.026,.055*open,.083,.027,.028,.009,'ffffff')
      b(eye,.032,-.037*open,.079,.012,.012,.009,cream)
    }
    b(eye,0,.123*open*lid,.019,.109,.017,.026,ink)
    b(eye,0,worried?.237:.211,-.042,.119,.024,.034,id==='dadi'?'83675e':hair,.06,0,s*(worried?-.29:.078))
    b(eye,s*.092,-.161,-.044,.089,.04,.024,'df886e')
    if(sari){
      put('ring',eye,0,0,.111,.188,.192,.19,'603831',.23,0,0,Math.PI/2)
      link(head,[0,-.09,.688],[s*.066,-.09,.689],.014,'673f33')
    }
  }
  b(head,0,-.222,.597,.053,.048,.05,skin)
  if(sari||yukta)b(head,0,.129,.601,.026,.029,.016,'a93c37')
  if(male){
    for(const s of sides)b(head,.095*s,-.292,.569,.113,.049,.047,hair,.08,0,-s*.23)
    b(head,-.145,.458,.416,.422,.139,.129,hair,.16,0,.14)
  }
  for(let i=-4;i<4;i++){
    const lip=n=>[n*.031,(male?-.41:-.375)+(smile?.0036:worried?-.0018:.0014)*n*n, (male?.516:.54)-n*n*.0007]
    link(head,lip(i),lip(i+1),.014,'813a39')
  }
  if(sari)b(head,0,.576,-.465,.366,.352,.352,hair)
  if(yukta||id==='ananya'){
    const side=yukta?-1:1
    const braid=frame(head,side*.545,-.146,-.209,0,.047*Math.sin(t*1.64)+step*.081)
    for(let i=0;i<7;i++){
      const r=.148-i*.008
      b(braid,side*(.044*Math.sin(i*.59)+.02*(i%2)), -i*.172,.027*i,r,.187,r,hair,.14)
    }
    const ribbon=yukta?'e7584b':'f9b442'
    for(const s of sides)b(braid,s*.081,-1.13,.18,.098,.063,.074,ribbon,.1,0,s*.42)
    b(head,.422,.356,.523,.114,.031,.029,ribbon,.25,0,-.36)
  }
}
