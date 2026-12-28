import Image from 'next/image'
import './home.css'

const links = [['about','關於我們'],['founder','創辦人'],['services','專業服務'],['projects','精選實績'],['stream-ecology','溪流生態'],['animal-monitoring','動物監測'],['field','工作紀錄'],['contact','聯絡我們']]
const press = [
{
href: 'https://becomingaces.com/ace/yamakawanatural',
image: '/images/founder-blue.jpg',
label: '人物介紹',
title: '陳映均｜山川自然生活有限公司',
},
{
href: 'https://becomingaces.com/article/483',
image: '/images/founder-interview.webp',
label: '人物專訪',
title: '在工程與自然之間，為野生動植物留一條回家的路',
},
]
const services = [
{ title: '生態檢核服務', desc: '工程各階段的生態檢核與保育對策' },
{ title: '生態調查與監測', desc: '專業的生態系統調查與持續監測' },
{ title: '環境影響評估', desc: '開發計畫的環境影響評估與分析' },
{ title: '自然環境教育', desc: '推廣生態知識與環境保育觀念' }
]
const phases = [
{
title: '工程提報階段',
desc: '針對工程計畫範圍進行生態資料蒐集與生態調查，確認工程範圍圖、生態環境現況、保育對象與課題'
},
{
title: '設計階段',
desc: '根據生態調查結果，提出生態保育對策，並整合工程設計與生態保育對策，確保工程設計符合生態保育原則'
},
{
title: '施工階段',
desc: '落實生態保育對策，監測施工過程對生態環境的影響，適時調整保育措施，確保生態保育成效'
},
{
title: '維護管理階段',
desc: '定期監測評估生態環境恢復情況，進行生態環境維護管理，確保工程完工後的生態永續'
}
]
const fish = [
{ src: '/images/P8263277.JPG', name: '黑鰭枝牙鰕虎' },
{ src: '/images/P8263444.JPG', name: '環帶黃瓜鰕虎' },
{ src: '/images/P9034744.JPG', name: '黑紫枝牙鰕虎' },
{ src: '/images/P9034895.JPG', name: '日本飄鰭蝦虎' },
]
const photos = [
{ src: '/images/field-survey.jpg', alt: '兩位調查人員在溪床邊查看採樣容器' },
{ src: '/images/field-camera.jpg', alt: '調查人員檢查樹幹上的自動相機' },
{ src: '/images/field-stream.jpg', alt: '調查人員站在溪流中拍攝河道' },
{ src: '/images/field-forest.jpg', alt: '調查人員在林地坡面觀察地表' },
{ src: '/images/field-measure.jpg', alt: '調查人員在溪流落差處以量尺測量' },
{ src: '/images/field-bank.jpg', alt: '調查人員坐在溪畔岩石上進行紀錄' },
{ src: '/images/work-7.JPG', alt: '山川自然現場工作紀錄 7' },
{ src: '/images/work-8.JPG', alt: '山川自然現場工作紀錄 8' },
]
const reaches = [
 ['DJI_0735.jpg.JPG','上游 · 山林溪谷','山區溪流水量豐沛，完整的兩岸林相為野生動物提供棲息環境。'],
 ['IMG_1374.jpg.JPG','中游 · 卵石河床','溪水在中游逐漸趨緩，河床上的卵石為水生生物提供多樣的棲地。'],
 ['DJI_0516.jpg.JPG','下游 · 平原聚落','溪流從山區進入平原，與農田和聚落交織成河谷地景。']
]
const animals = [
["臺灣水鹿","台灣最大的原生鹿種，棲息於中高海拔山區","/videos/animal1.mp4"],
["臺灣野山羊","台灣特有亞種，主要分布於中低海拔山區","/videos/animal2_new.mp4","/videos/animal2.MP4"],
["黃喉貂","台灣特有亞種，分布於全島各海拔山區","/videos/animal3_new.mp4","/videos/animal3.MP4"],
["食蟹獴","台灣特有亞種，棲息於中低海拔森林","/videos/animal4.mp4"],
["藍腹鷴","台灣特有種，分布於中高海拔山區","/videos/animal5.MP4"],
["臺灣野豬","台灣特有亞種，分布於全島各海拔山區","/videos/animal6.mp4"]
]
function Head({en,title}:{en:string,title:string}) {
 return <div className="heading"><small>{en}</small><h2>{title}</h2></div>
}
function Photo({src,alt,cols=3}:{src:string,alt:string,cols?:number}){
 return <div className="shot"><Image fill src={src} alt={alt} sizes={`(max-width: 700px) ${cols===4?46:92}vw, (max-width: 1024px) 48vw, ${Math.ceil(1200/cols)}px`}/></div>
}
export default function V2(){
 return <main className="yama" id="top">
 <header><div className="bound bar">
 <a className="brand" href="#top"><Image src="/images/logo-transparent.png.png" alt="" width={52} height={40}/>山川自然</a>
 <nav>{links.map(([id,name])=><a key={id} href={'#'+id}>{name}</a>)}</nav>
 <details><summary>選單 ☰</summary><div>{links.map(([id,name])=><a key={id} href={'#'+id}>{name}</a>)}</div></details>
 </div></header>
 <div className="vista">
 <Image src="/images/DJI_0516.jpg.JPG" alt="山間溪流蜿蜒穿過農田與聚落" fill priority sizes="100vw"/>
 <div className="bound"><small>YAMAKAWA NATURAL LIFE</small>
 <h1>山川自然</h1><p>生態調查與環境監測</p>
 <a href="#services">探索專業服務　↓</a></div>
 <span>山川自然生活有限公司</span>
 </div>
 <section id="about"><div className="bound split"><Head en="About us" title="關於山川自然"/><div>
 <p>本公司秉持對大自然的熱愛而設立，因夥伴們皆偏好棲息在鄉村野外的自然生活，又像山林中悠游的川流各有其性，卻能匯流聚合，奔向大海，故取名為山川自然生活有限公司。希望夥伴們能夠適性發展，共同合作為我們所棲息的環境盡一份心力。</p>
 <ul>
<li>維護自然生態系統的完整性</li>
<li>推動永續發展的環境政策</li>
<li>平衡發展與保育的需求</li>
<li>提供專業的環境顧問服務</li>
 </ul></div></div></section>
 <section id="founder"><div className="bound"><Head en="Founder" title="創辦人介紹"/>
 <p className="founder-note">山川自然創辦人陳映均獲選為 2025 年第 9 屆「未來大人物」。這項由關鍵評論網媒體集團共同主辦的徵選，肯定以行動推動永續發展的個人與團隊。陳映均也接受公視台語台《青春！咱的夢》專訪，分享生態調查員如何在工程與自然之間尋找平衡。</p>
 <div className="tiles pair">{press.map(x=><a href={x.href} key={x.href} target="_blank" rel="noopener noreferrer">
 <Photo src={x.image} alt="" cols={2}/><small>未來大人物 · {x.label} ↗</small><h3>{x.title}</h3></a>)}
 <a href="https://www.youtube.com/watch?v=flmJzqh5jg0" target="_blank" rel="noopener noreferrer">
   <div className="shot episode"><Image src="https://i.ytimg.com/vi/flmJzqh5jg0/hqdefault.jpg" alt="" fill unoptimized/><span aria-hidden="true">▶</span></div>
   <small>公視台語台《青春！咱的夢》EP.333 ↗</small>
   <h3>我們是生態調查員，在工程與生態中找尋平衡！</h3>
 </a></div></div></section>
 <section id="services"><div className="bound"><Head en="Our services" title="專業服務"/>
 <div className="tiles four">{services.map((x,i)=><article key={x.title}>
 <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={['M7 3h18v26H7z M11 10h10M11 18l4 4 7-8','M13 23a10 10 0 1 0 0-20 10 10 0 1 0 0 20M20 20l9 9M8 14l3-3 3 4 4-6','M2 23L12 6l6 10 4-6 8 13zM3 27h26','M5 26Q0 6 28 4Q28 30 5 26M3 29L22 10M12 20v-8M12 20h9'][i]}/></svg>
 <h3>{x.title}</h3><p>{x.desc}</p></article>)}</div>
 <h3 className="sub">生態檢核流程</h3><div className="tiles four steps">{phases.map((x,i)=><article key={x.title}><b>0{i+1}</b><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div>
 </div></section>
  <section id="projects">
   <div className="bound">
     <div className="heading">
       <small>Selected projects</small>
       <div className="project-heading">
         <h2>精選實績</h2>
         <p>100＋ 件工程生態檢核及相關調查經驗</p>
       </div>
     </div>
     <div className="tiles four cases">
       {[
         ['野溪治理','創辦人經歷','加都魯溪支流整流工程','受漢林生態顧問有限公司委託參與生態檢核。'],
         ['農田水利','2024–2025','成功鎮叭嗡嗡灌區灌溉系統改善工程','環境生態調查及生態檢核'],
         ['海岸工程','2024–2025','臺東加路蘭遊憩區海崖侵蝕防治改善工程','設計及施工階段生態檢核'],
         ['港口碼頭','2025–2026','琉球鄉白沙交通港區優化工程','設計／施工階段生態檢核工作'],
         ['自然公園','2024','半屏山地區周邊環境改善計畫','設計及施工階段生態檢核'],
         ['道路工程','2024–2025','新化工務段台 86 線生態調查','公路沿線生態調查'],
         ['綠能開發','2025','台糖農科園區水面型光電案場','施工前鳥類及水域環境監測'],
         ['人文生態','2024–2025','沙里仙溪流域布農族石板屋教育館興建工程','施工階段生態檢核'],
       ].map(([kind,year,title,scope])=>(
         <article key={kind}>
           <div className="case-meta"><span>{kind}</span><span>{year}</span></div>
           <div className="case-title">
             <h3>{title}</h3>
             {kind === '野溪治理' && <a className="award-link" href="https://kmweb.moa.gov.tw/knowledgebase.php?id=423419" target="_blank" rel="noopener noreferrer" title="112 年度優良農業建設工程獎｜治山防災類優等" aria-label="112 年度優良農業建設工程獎，治山防災類優等，查看農業部名單">優良農建優等 ↗</a>}
           </div>
           <p>{scope}</p>
         </article>
       ))}
     </div>
     <div className="case-end"><p>想了解類似工程的執行經驗，歡迎與我們聯繫。</p><a href="#contact">洽詢合作　→</a></div>
   </div>
 </section>
 <section id="stream-ecology"><div className="bound"><Head en="River habitats" title="天然溪流生態棲地"/>
 <div className="tiles">{reaches.map(([f,title,desc])=><article key={f}><Photo src={'/images/'+f} alt={title}/><h3>{title}</h3><p>{desc}</p></article>)}</div>
 <h3 className="sub">溪流魚類生態</h3><div className="tiles four gallery">{fish.map(x=><figure key={x.src}><Photo src={x.src} alt={x.name} cols={4}/><figcaption>{x.name}</figcaption></figure>)}</div>
 </div></section>
 <section id="animal-monitoring"><div className="bound"><Head en="Wildlife monitoring" title="動物監測"/>
 <div className="tiles films">{animals.map(([name,desc,...files])=><article key={name}><video controls playsInline preload="metadata" aria-label={name}>{files.map(f=><source key={f} src={f} type="video/mp4"/>)}</video><h3>{name}</h3><p>{desc}</p></article>)}</div>
 </div></section>
 <section id="field"><div className="bound"><Head en="Fieldwork" title="山川自然介紹影片"/>
 <iframe id="intro" loading="lazy" src="https://www.youtube.com/embed/aPu5xehJEp4" title="山川自然生活介紹影片" allowFullScreen/>
 <h3 className="sub">工作剪影</h3><div className="tiles four gallery jobs">{photos.map(x=><Photo key={x.src} src={x.src} alt={x.alt} cols={4}/>)}</div></div></section>
 <footer id="contact"><div className="bound"><Head en="Contact" title="聯絡我們"/>
 <div className="tiles"><div><h3>山川自然生活有限公司</h3>Yamakawa Natural Life Ltd.<br/>833 高雄市鳥松區文海街12號7樓之4</div>
 <div><a href="tel:+88673230917">07-323-0917</a><br/><a href="mailto:chla189.tw1@gmail.com">chla189.tw1@gmail.com</a><br/><a href="https://www.facebook.com/profile.php?id=61555458103174" target="_blank" rel="noopener noreferrer">Facebook ↗</a></div>
 <div>週一至週五　09:00 – 18:00<br/>週六、週日　依約定時間<br/>實地考察請提前預約</div></div>
 <div className="end">© 山川自然生活有限公司<a href="#top">回到頂端 ↑</a></div></div></footer>
 </main>
}
