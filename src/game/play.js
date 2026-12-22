export const goods = [
  ['🍫',10,14,'Chocolate','चॉकलेट','चकलेट','I like letting it melt slowly.','मुझे इसे धीरे-धीरे पिघलने देना पसंद है।','मलाई बिस्तारै पगालेर खान मन पर्छ।'],
  ['🍪',5,9,'Biscuits','बिस्कुट','बिस्कुट','That crunch!','वाह, कितने कुरकुरे!','कति कुरकुरे!'],
  ['🍌',6,16,'Banana','केला','केरा','Just ripe enough.','बिल्कुल सही पका है।','ठीक्क पाकेको रहेछ।'],
  ['🧃',15,18,'Juice','जूस','जुस','Mmm, mango!','वाह, आम!','आहा, आँप!'],
  ['💧',5,5,'Water','पानी','पानी','A cool sip. Lovely.','ठंडा पानी, कितना अच्छा!','चिसो पानी, कति मिठो!']
]

export function play(state,{action,index,points,design}) {
  const {resources,inventory,energy}=state
  if(action==='finish'){
    if(!Number.isInteger(points)||points<0)return state
    return {...state,score:state.score+points,design:design??state.design,
      rounds:{...state.rounds,[index]:(state.rounds[index]||0)+1}}
  }
  const item=goods[index]
  if(!item)return state
  const [,price,gain]=item
  const count=inventory[index]||0
  if(action==='buy' && resources.money>=price)
    return {...state,resources:{...resources,money:resources.money-price},
      inventory:{...inventory,[index]:count+1},lastDelta:null}
  if(action==='use' && count && energy<100)
    return {...state,energy:Math.min(100,energy+gain),inventory:{...inventory,[index]:count-1}}
  return state
}

const labels={
  bag:['School bag','स्कूल बैग','स्कुल झोला'],
  shop:['Corner shop','पास की दुकान','नजिकको पसल'],
  rest:['Take a break','थोड़ा आराम','एकछिन आराम'],
  score:['Score','अंक','अङ्क'],
  energy:['Energy','ऊर्जा','ऊर्जा'],
  buy:['Buy','खरीदें','किन्नुहोस्'],
  use:['Enjoy','खाएँ / पिएँ','खानुहोस्'],
  empty:['My snack pocket is empty.','मेरी नाश्ते की जेब खाली है।','मेरो खाजाको खल्ती खाली छ।'],
  full:['Energy full • save for later','ऊर्जा पूरी है • बाद के लिए रखें','ऊर्जा पूरा छ • पछि खान राख्नुहोस्'],
  back:['Return to story','कहानी में लौटें','कथामा फर्कनुहोस्'],
  next:['Choose what happens next','अगला कदम चुनें','अब के गर्ने छान्नुहोस्'],
  explore:['Explore','खोजें','खोज्नुहोस्'],
  listen:['Read the dialogue','संवाद पढ़ें','संवाद पढ्नुहोस्'],
  pause:['A quiet moment. Play if you like, or just rest.','थोड़ा सुकून। मन हो तो खेलें या बस आराम करें।','एकछिन फुर्सद। मन लागे खेल्नुहोस् वा आराम गर्नुहोस्।'],
  memory:['Memory Match','जोड़ी मिलाएँ','जोडी मिलाउनुहोस्'],
  rangoli:['Rangoli','रंगोली','रङ्गोली'],
  garden:['Garden Catch','फूल पकड़ें','फूल समात्नुहोस्'],
  memoryTip:['Turn over two cards. Find all the pairs in as few turns as you can.','दो पत्ते पलटें। कम से कम चालों में सभी जोड़ियाँ ढूँढें।','दुई पत्ती पल्टाउनुहोस्। सकेसम्म कम चालमा सबै जोडी खोज्नुहोस्।'],
  rangoliTip:['Pick a colour and motif. Tap six different dots to make rings of petals.','रंग और आकृति चुनें। फूल बनाने के लिए छह अलग बिंदु छुएँ।','रङ र आकार छान्नुहोस्। फूल बनाउन छ वटा फरक बिन्दु छुनुहोस्।'],
  gardenTip:['Move with your finger, mouse or ← →. Catch blossoms in 20 seconds.','उँगली, माउस या ← → से टोकरी चलाएँ। 20 सेकंड में फूल पकड़ें।','औँला, माउस वा ← → ले टोकरी सार्नुहोस्। 20 सेकेन्डमा फूल समात्नुहोस्।'],
  start:['Start','शुरू करें','सुरु गर्नुहोस्'],
  again:['Play again','फिर खेलें','फेरि खेल्नुहोस्'],
  done:['Finish','पूरा करें','सक्नुहोस्'],
  undo:['Undo','पीछे जाएँ','पूर्ववत्'],
  pairs:['pairs','जोड़ियाँ','जोडी'],
  turns:['Turns','चालें','चाल'],
  found:['Found','मिला','भेटियो'],
  note:['A spare pencil! I can mark the things our school needs.','एक और पेंसिल! स्कूल की ज़रूरतें लिख सकती हूँ।','एउटा थप पेन्सिल! स्कुलका आवश्यकता टिप्न सक्छु।'],
  list:['My notes for the school','स्कूल के लिए मेरे नोट्स','स्कुलका लागि मेरा टिपोट'],
  saved:['In my bag','बैग में','झोलामा'],
  games:['Games','खेल','खेल'],
  card:['Card','पत्ता','पत्ती'],
  colour:['Colour','रंग','रङ'],
  match:['Round complete','खेल पूरा हुआ','खेल सकियो']
}
export const local=lang=>key=>labels[key][{en:0,hi:1,ne:2}[lang]]
