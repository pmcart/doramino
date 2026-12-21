import { ScanFace, Play, Globe } from 'lucide-react'
export function Logo(){
 return <a className="logo" href="#home" aria-label="Doramino home"><img alt="" width="43" height="38" src="/favicon.svg"/>Doramino</a>
}

const nodes=[[511,356],[597,347],[675,384],[740,383],[841,339],[967,332],[541,422],[623,443],[678,425],[791,428],[878,426],[969,402],[548,485],[622,506],[700,458],[806,497],[930,518],[1025,464],[669,596],[730,618],[799,600],[588,581],[644,654],[763,665],[880,637],[963,600],[671,704],[761,705],[866,699],[709,763],[798,762],[906,754],[739,849],[833,836],[1015,643],[1057,548],[991,714]];
const lines=[[0,1,2,8,7,6,0],[6,12,13,7],[12,21,13,8,14,2,3,14,9,3,4,5,11,10,9,15,14,13,18,14,20,15,16,10],[11,17,16,25,24,16],[21,22,18,19,20,23,19,22,23,24,20],[18,23],[21,26,22],[22,27,23,28,24],[26,27,28,30,27,29,26,32,29,30,33,32],[17,35,25,34,35],[24,31,25,36,31,28],[31,33,28],[24,34,36],[16,35],[1,7],[3,15],[4,10]];
export function HeroArt({open}:{open:()=>void}){
 return <div className="heroArt">
 <div className="photo">
 <img src="/identity.webp" fetchPriority="high" alt="Fictional performer with facial recognition markers and a digitally fragmented reflection"/>
 <svg viewBox="0 0 1536 1024" fill="none" aria-hidden="true">
 <g stroke="currentColor" strokeWidth="1.25" opacity=".34" className="traces">{lines.map((l,i)=><polyline key={i} points={l.map(v=>nodes[v].join(',')).join(' ')}/>)}</g>
 <g fill="currentColor">{nodes.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%4===0?4.7:3.1} opacity={i%4===0?1:.8}/>)}</g>
 <path d="M474 253v-48h48m537 0h48v48M474 818v48h48m537 0h48v-48" stroke="currentColor" strokeWidth="3.5"/>
 </svg>
 <div className="scan"></div>
 <div className="match mono"><ScanFace size={16}/>98.6% match</div>
 </div>
 <button className="notification" onClick={open} aria-label="Open example alert for a potential deepfake">
 <span className="mini"><img alt="" src="/ad.webp"/><Play size={14} fill="white"/></span>
 <span><span className="smallAlert"><i/>Demo alert</span><strong>Potential deepfake</strong><small>YouTube <b>·</b> 2 min ago</small></span>
 </button>
 </div>
}

export function Channels(){
return <div className="platforms"><div className="inner">
 <p className="mono">Where threats appear</p>
 <div className="brands">
 <span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.6 6.5a3 3 0 00-2.1-2.1C19.6 3.9 12 3.9 12 3.9s-7.6 0-9.5.5A3 3 0 00.4 6.5 31 31 0 000 12a31 31 0 00.4 5.5 3 3 0 002.1 2.1c1.9.5 9.5.5 9.5.5s7.6 0 9.5-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.4-5.5ZM9.6 15.6V8.4l6.3 3.6Z"/></svg><b className="yt">YouTube</b></span>
 <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><rect x="1.6" y="1.6" width="20.8" height="20.8" rx="6.3"/><circle cx="12" cy="12" r="5.05"/><circle cx="18.2" cy="5.9" r="1.38" stroke="none" fill="currentColor"/></svg>Instagram</span>
 <span className="tt"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.3 1h4a5.65 5.65 0 005.4 5.45v4a9.5 9.5 0 01-5.4-1.7v7.35a7.1 7.1 0 11-7.08-7.2l1.11.08v4.1a3.1 3.1 0 101.97 3z"/></svg>TikTok</span>
 <span className="x" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2h3.4l-7.45 8.52L23.6 22h-6.86l-5.37-7.03L5.2 22H1.77l8-9.14L1.4 2h7.04l4.85 6.4zM17.68 20h1.9L7.4 3.9H5.38z"/></svg></span>
 <span className="fb">facebook</span>
 <span><Globe strokeWidth={1.7}/>Open web</span>
 </div></div></div>
}
