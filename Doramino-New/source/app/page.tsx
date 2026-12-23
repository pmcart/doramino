"use client";
import {useState,useRef, FormEvent} from 'react'
import {Menu,X,Play,ScanFace,AudioLines,CalendarClock,Plus,Check,FileText,Download,ScanSearch,UsersRound,ShieldCheck, CircleCheck} from 'lucide-react'
import {Logo,Channels,HeroArt} from './visuals'
const cases=[
 {tab:"Deepfake ads",icon:ScanFace, image:"ad",alt:"A woman promoting a bottle of supplements",client:"Mara Vale",source:"YouTube",date:"12 Oct 2026",signal:"98.6% face match",title:"A product she never endorsed.",reason:"A video appears to show Mara recommending a supplement. Her manager has no record of the deal, and the lip movements don’t match the audio.",item:"youtube.com/watch?v=demo-mara-1", action:"Preview takedown request",subject:"Takedown request",body:"We represent Mara Vale. This video appears to use a digitally altered likeness of our client to imply she endorses a supplement. Mara has confirmed she did not authorise this promotion. Please review the video under your impersonation policy and remove it if it violates that policy."},
 {tab:"Voice cloning",icon:AudioLines,image:"voice",alt:"A recording of a male podcast host speaking into a microphone",client:"Leon Avery",source:"TikTok",date:"14 Oct 2026",signal:"94.2% voice match",title:"His voice. Someone else’s script.",reason:"A clip uses what sounds like Leon’s voice to promote an investment scheme. Those lines are missing from the original podcast recording.",item:"tiktok.com/@demo/video/0000000",action:"Preview impersonation report",subject:"Impersonation report",body:"We represent Leon Avery. A promotional clip appears to imitate his voice to solicit investments. We compared the clip with his original podcast and found that the promotion does not appear in the recording. Please investigate possible impersonation and restrict the clip if it breaches your rules."},
 {tab:"Expired rights",icon:CalendarClock,image:"run",alt:"An athlete wearing a yellow running jacket in an advertising campaign",client:"Lina Park",source:"Instagram",date:"18 Oct 2026",signal:"Licence expired 30 Sep",title:"The campaign ended. The ads didn’t.",reason:"Lina’s six-month advertising licence ended on 30 September. The brand is still running a sponsored post using the original campaign footage.",item:"instagram.com/p/demo-run-3",action:"Preview cease and desist",subject:"Cease and desist draft",body:"We represent Lina Park. Our records show that the paid social licence for this campaign expired on 30 September 2026. Please pause any further paid use of Lina’s campaign footage and confirm once the ads are offline. If you hold an extension, please provide a copy for review."}
]
const faq=[
 ["Who is Doramino for?","Doramino is being built for talent agencies, artist managers and in-house teams representing actors, creators, athletes, presenters and voice artists. An agent can review incidents across the roster while keeping each client’s permissions separate."],
 ["What does a match mean?","A match is a lead for your team to check. A high face or voice similarity score doesn’t prove something is AI-generated or unauthorised. Your team compares the source with the original content and any agreements before acting."],
 ["Can Doramino monitor the entire internet?","No. The plan is to check accessible public posts, videos, websites and ad libraries, and let your team submit links. Coverage will depend on platform access. Private messages, closed groups and every repost can’t be covered."],
 ["Will anything be sent automatically?","Your team decides what to report. Doramino will prepare evidence and draft platform requests for approval. A cease and desist should go through your legal adviser. The platform or publisher makes the removal decision."],
 ["How do we get started?","Request early access with your agency name and work email. We’ll use those details to contact you about the pilot. Please leave client images, voice samples and contracts out of the form."]
]
const nav=[['Product demo','#demo'],['How it works','#workflow'],['FAQ','#faq']]
// Early-access requests go to this Formspree form, which emails each one to the team.
const FORMSPREE='https://formspree.io/f/xdekpbyk'
export default function Page(){
 const [active,select]=useState(0),[menu,setMenu]=useState(false),[modal,show]=useState<'access'|'draft'>('access')
 const [state,status]=useState<'ready'|'busy'|'success'|'error'|'invalid'>('ready')
 const dialog=useRef<HTMLDialogElement>(null)
 const current=cases[active]
 function open(kind:'access'|'draft'){
   setMenu(false);show(kind);dialog.current?.showModal()
 }
 function demo(){
   select(0);document.getElementById('demo')?.scrollIntoView()
 }
 async function request(event:FormEvent<HTMLFormElement>){
   event.preventDefault()
   const data=new FormData(event.currentTarget)
   status('busy')
   try{const response=await fetch(FORMSPREE,{method:'POST',headers:{Accept:'application/json'},body:data})
     if(response.status===422)status('invalid')
     else if(response.ok && (await response.json() as {ok?:boolean}).ok)status('success')
     else status('error')
   }catch{status('error')}
 }
 const report=['Doramino • Fictional case for demonstration only',current.subject,'Client — '+current.client,'Observed — '+current.date,'Source — '+current.source+' / '+current.item,'Signal — '+current.signal,current.reason,'Draft for review',current.body,'No notice has been sent.'].join('\n\n')
 return <>
 <header id="home"><div className="inner bar"><Logo/>
 <nav className={menu?'open':''} id="mainnav" aria-label="Primary">{nav.map(([title,url])=><a key={url} href={url} onClick={()=>setMenu(false)}>{title}</a>)}</nav>
 <div className="barEnd"><button className="outline" onClick={()=>open('access')}>Get early access</button>
 <button className="menu" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="mainnav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 </div></header>
 <main onClick={()=>menu&&setMenu(false)}>
 <section className="hero">
 <div className="inner stage">
 <div className="copy">
 <p className="eyebrow mono">Likeness protection for agencies</p>
 <h1>Talent is a gift.<br/> <em>Protect it.</em></h1>
 <p className="lede">Find deepfakes, voice clones and unauthorised ads across the web. Review the evidence and request takedowns for every client you represent.</p>
 <div className="actions"><button className="primary" onClick={()=>open('access')}>Get early access</button>
 <a href="#demo" className="outline"><Play size={16} fill="currentColor" strokeWidth={1.5}/>See it in action</a></div>
 </div>
 <HeroArt open={demo}/>
 </div></section>
 <Channels/>
 <section id="demo" className="inner section">
 <div className="demoTitle">
 <p className="eyebrow mono">Interactive demo</p>
 <h2>What would you <em>flag?</em></h2>
 <p>Explore three fictional alerts and see how your agency could respond.</p>
 </div>
 <div className="tabs" role="group" aria-label="Choose an example">
 {cases.map(({tab,icon:Icon},i)=><button key={tab} onClick={()=>select(i)} aria-pressed={i===active}><Icon size={19}/>{tab}</button>)}
 </div>
 <div className="incident" key={active}>
 <div className="still"><img src={'/'+current.image+'.webp'} loading="lazy" alt={current.alt}/><span className="mono source">{current.source} &nbsp; / &nbsp; {current.date}</span><div className="identity"><span>{current.client}</span><small>{current.signal}</small></div></div>
 <div className="evidence" aria-live="polite">
 <span className="mono pending"><i/>Needs review</span>
 <h3>{current.title}</h3>
 <p>{current.reason}</p>
 <button className="outline" onClick={()=>open('draft')}><FileText size={17}/>{current.action}</button>
 </div></div>
 </section>
 <section className="flow" id="workflow"><div className="inner section">
 <p className="eyebrow mono">How it works</p>
 <h2>From first match to <em>action.</em></h2>
 <div className="steps">{[
 [UsersRound,'Add your roster','With each client’s permission, add reference photos, voice samples and agreements. Record which brands can use their likeness and for how long.'],
 [ScanSearch,'Check each match','See flagged posts, ads and videos alongside the sources and dates. Compare a possible misuse with an approved campaign or original recording.'],
 [ShieldCheck,'Choose a response','Clear legitimate uses, prepare a platform report or pass a draft to your solicitor. Track the response and watch for the same clip appearing again.']
 ].map(([Icon,title,body])=>{const Symbol=Icon as typeof ScanFace;return <article key={String(title)}><Symbol size={31} strokeWidth={1.5}/><h3>{String(title)}</h3><p>{String(body)}</p></article>})}</div>
 </div></section>
 <section className="inner section faq" id="faq">
 <div><p className="eyebrow mono">FAQ</p><h2>Good to <em>know.</em></h2></div>
 <div>{faq.map(([q,a])=><details key={q}><summary>{q}<Plus size={21}/></summary><p>{a}</p></details>)}</div>
 </section>
 <section className="end"><div className="inner"><h2>Protect your <em>roster.</em></h2><button className="primary" onClick={()=>open('access')}>Get early access</button></div></section>
 </main>
 <footer className="inner"><Logo/><span>© 2026 Doramino</span><a href="/guides/remove-deepfake-ads-talent-agencies/">Guide: removing deepfake ads</a><a href="#home">Back to top</a></footer>
 <dialog ref={dialog} aria-labelledby="modalHeading" onClick={(event)=>{if(event.target===event.currentTarget)dialog.current?.close()}}>
 <div className="modal"><button className="close" aria-label="Close dialog" onClick={()=>dialog.current?.close()}><X size={21}/></button>
 {modal==='access'?state==='success'?<div role="status"><CircleCheck size={38} color="var(--green)"/><h3 id="modalHeading">You’re on the list.</h3><p>We’ve saved your request. We’ll be in touch when we open early access for agencies.</p><button className="primary" onClick={()=>dialog.current?.close()}>Done</button></div>:
 <><p className="eyebrow mono">Agency pilot</p><h3 id="modalHeading">Get early access</h3>
 <p>Join the waiting list for Doramino. We’ll contact you about access for your team.</p>
 <form onSubmit={request}>
 <label>Work email<input type="email" autoComplete="email" name="email" placeholder="you@agency.com" maxLength={254} required/></label>
 <label>Agency or company<input name="agency" autoComplete="organization" placeholder="Agency name" required maxLength={130} pattern=".*\S.*"/></label>
 <input type="hidden" name="_subject" value="Doramino early access request"/>
 <input name="_gotcha" hidden tabIndex={-1} autoComplete="off"/>
 <small>We’ll store these details only to follow up about early access. Please don’t include client information.</small>
 {['invalid','error'].includes(state)&&<p className="failure" role="alert">{state==='invalid'?'Check your agency name and work email.':'We couldn’t save your request. Please try again.'}</p>}
 <button type="submit" className="primary" disabled={state==='busy'}>{state==='busy'?'Saving…':'Join the waiting list'}</button>
 </form></>:
 <><p className="eyebrow mono">Demo · for review</p><h3 id="modalHeading">{current.subject}</h3>
 <p className="draftinfo">{current.client} · {current.date} · {current.source}<br/>{current.item}</p>
 <blockquote>{current.body}</blockquote>
 <p className="hint"><Check size={16}/>Fictional example. Nothing has been sent.</p>
 <a href={'data:text/plain;charset=utf-8,'+encodeURIComponent(report)} download={'Doramino-'+current.image+'-sample.txt'} className="primary"><Download size={18}/>Save sample report</a></>}
 </div></dialog>
 </>
}
