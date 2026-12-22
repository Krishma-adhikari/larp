import React from 'react'

export default function Snack({index}){
  return <svg width="64" height="64" viewBox="0 0 72 72" aria-hidden="true" style={{display:'block',margin:'auto',maxWidth:'100%'}}>
    <ellipse cx="36" cy="63" rx="23" ry="4" fill="#582f35" opacity=".17"/>
    <g stroke="#683f36" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" transform="rotate(12 36 36)">
      {index===0&&<>
        <rect x="18" y="8" width="36" height="53" rx="3" fill="#69392b"/>
        {[20,37].map(x=>[10,24].map(y=><rect key={x+y} x={x} y={y} width="14" height="12" rx="2" fill="#a55c42"/>))}
        <path d="M16 27l12 5 9-6 19 4v32H16Z" fill="#ba4946"/>
        <path d="M16 27l12 5 9-6 19 4-9 7-15-3-7 5Z" fill="#ffecbc"/>
        <path d="M31 46q3-7 6-2 7-5 6 2l-6 7Z" fill="#ffd795"/>
      </>}
      {index===1&&[0,1].map(n=><g key={n} transform={'translate('+(-6+n*12)+' '+(9-n*16)+')'}>
        <rect x="14" y="18" width="43" height="34" rx="9" fill="#c87f40"/>
        <rect x="14" y="15" width="43" height="34" rx="9" fill="#f1ba68"/>
        <rect x="18" y="19" width="35" height="26" rx="6" fill="none" stroke="#cf8745" strokeDasharray="2 3"/>
        {[25,35,45].map(x=><path key={x} d={'M'+x+' 27v1m0 8v1'} strokeWidth="3"/>)}
      </g>)}
      {index===2&&<>
        <path d="M46 10l8-3 2 11C72 42 41 70 11 56L8 50Q46 46 46 20Z" fill="#f6ba38"/>
        <path d="M48 22Q55 49 14 53Q45 58 54 32" fill="#ffeb8b" stroke="#db902e"/>
        <path d="M46 10l8-3 2 8-9 2Z" fill="#7e994a"/>
      </>}
      {index===3&&<>
        <path d="M20 26l7-12h23l5 12v35H20Z" fill="#f4a244"/>
        <path d="M20 26h35l-5-12H27Z" fill="#ffeaa4"/>
        <path d="M35 20V6H22" fill="none" stroke="#448881" strokeWidth="4"/>
        <ellipse cx="37" cy="44" rx="11" ry="12" fill="#ffe58a"/>
        <path d="M34 36q-10-1-8-8 10 0 8 8" fill="#5a9773"/>
      </>}
      {index===4&&<>
        <path d="M29 14v5l-7 9v30q0 6 14 5t14-5V28l-7-9v-5Z" fill="#c4dfdf"/>
        <rect x="28" y="8" width="16" height="8" rx="2" fill="#478598"/>
        <path d="M22 33h28v18H22Z" fill="#488e92"/>
        <path d="M36 35q-11 14 0 13 10 0 0-13" fill="#fff5d8" stroke="none"/>
        <path d="M28 30l5-8m-5 32v4" stroke="#fff" strokeWidth="3"/>
      </>}
    </g>
  </svg>
}
