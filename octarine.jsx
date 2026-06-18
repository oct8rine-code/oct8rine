import { useState } from "react";

const PYTHAGOREAN_FA = {'ا':1,'ب':2,'پ':8,'ت':4,'ث':3,'ج':1,'چ':3,'ح':5,'خ':6,'د':4,'ذ':4,'ر':2,'ز':7,'ژ':7,'س':3,'ش':3,'ص':3,'ض':4,'ط':9,'ظ':9,'ع':5,'غ':6,'ف':8,'ق':1,'ک':2,'گ':3,'ل':3,'م':4,'ن':5,'و':6,'ه':5,'ی':1,'آ':1,'ء':5,'ة':5,'ئ':1,'أ':1,'إ':1};
const PYTHAGOREAN_EN = {A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8};
const KABBALAH_FA = {'ا':1,'ب':2,'پ':3,'ت':4,'ث':5,'ج':3,'چ':8,'ح':8,'خ':6,'د':4,'ذ':4,'ر':2,'ز':7,'ژ':7,'س':3,'ش':2,'ص':6,'ض':3,'ط':9,'ظ':9,'ع':7,'غ':3,'ف':8,'ق':1,'ک':2,'گ':3,'ل':3,'م':4,'ن':5,'و':6,'ه':5,'ی':1,'آ':1,'ء':5,'ة':5,'ئ':1,'أ':1,'إ':1};
const KABBALAH_EN = {A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:7,P:8,Q:1,R:2,S:3,T:4,U:6,V:6,W:6,X:5,Y:1,Z:7};
const PHILLIPS_FA = {'ا':1,'ب':2,'پ':3,'ت':4,'ث':5,'ج':6,'چ':7,'ح':8,'خ':9,'د':4,'ذ':4,'ر':2,'ز':7,'ژ':7,'س':3,'ش':3,'ص':3,'ض':4,'ط':2,'ظ':2,'ع':1,'غ':3,'ف':8,'ق':1,'ک':2,'گ':2,'ل':3,'م':4,'ن':5,'و':6,'ه':5,'ی':1,'آ':1,'ء':5,'ة':5,'ئ':1,'أ':1,'إ':1};
const PHILLIPS_EN = {A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:6,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:3,T:4,U:5,V:4,W:7,X:6,Y:7,Z:8};
const VOWELS_EN = new Set(['A','E','I','O','U']);
const VOWELS_FA = new Set(['ا','آ','و','ی','ئ','أ','إ','ء','ع']);

const INTERP = {
  1:{title:"پیشگام",short:"رهبری، استقلال، آغازگری",full:"عدد ۱ انرژی آغاز است. این فرد برای رهبری و خودکفایی به دنیا آمده. ذاتاً مستقل، جسور و نوآور است. قدرت تصمیم‌گیری بالایی دارد و در برابر وابستگی مقاومت می‌کند. چالش اصلی‌اش یادگیری همکاری و پذیرش کمک از دیگران است."},
  2:{title:"هماهنگ‌ساز",short:"همکاری، حساسیت، صلح",full:"عدد ۲ انرژی تعادل و رابطه است. این فرد با همدلی عمیق و توانایی دیدن هر دو طرف ماجرا زندگی می‌کند. در پس‌زمینه قدرتمند است. چالشش یادگیری گفتن «نه» و نگه داشتن مرزهاست."},
  3:{title:"بیانگر",short:"خلاقیت، بیان، شادی",full:"عدد ۳ انرژی خلق و بیان است. این فرد با کلمات، هنر یا ارتباط می‌درخشد. ذاتاً خوش‌بین، پرانرژی و جذاب است. خطرش پراکندگی است — وقتی استعدادهای زیادش را بدون تمرکز رها می‌کند."},
  4:{title:"سازنده",short:"نظم، پایداری، کار",full:"عدد ۴ انرژی ساختن است. این فرد با نظم، صداقت و پشتکار زندگی می‌کند. پایه و اساس هر چیزی که دستش می‌رسد را محکم می‌کند. چالشش انعطاف‌پذیری است."},
  5:{title:"آزادخواه",short:"آزادی، تغییر، ماجراجویی",full:"عدد ۵ انرژی حرکت است. این فرد برای تجربه، سفر و تغییر زندگی می‌کند. سرعت یادگیری بالایی دارد. چالشش یافتن ثبات در میان تغییر است."},
  6:{title:"مراقب",short:"مسئولیت، محبت، خدمت",full:"عدد ۶ انرژی مراقبت است. این فرد احساس مسئولیت عمیقی نسبت به خانواده و جامعه دارد. چالشش یادگیری مراقبت از خود در کنار مراقبت از دیگران است."},
  7:{title:"جستجوگر",short:"عمق، تحلیل، معنویت",full:"عدد ۷ انرژی پرسش است. این فرد در لایه‌های پنهان هستی جستجو می‌کند. ذهنی تحلیلگر دارد و به سطح اکتفا نمی‌کند. تنهایی برایش انتخاب است."},
  8:{title:"قدرتمند",short:"قدرت، موفقیت، تسلط",full:"عدد ۸ انرژی تجلی است. این فرد برای ساختن چیزهای بزرگ آمده. رابطه‌ای قوی با قدرت دارد. چالشش استفاده از قدرت بدون سلطه است."},
  9:{title:"بشردوست",short:"خدمت، کمال، رهایی",full:"عدد ۹ انرژی تکمیل است. این فرد روح قدیمی‌ای دارد که برای خدمت آمده. چالشش رها کردن است — هم گذشته، هم کنترل."},
  11:{title:"شهودی",short:"الهام، بینش، روشنایی",full:"عدد ۱۱ یک عدد استاد است. این فرد آنتن حساسی برای دریافت الهام دارد. معمولاً پیام‌آور است. چالشش زمین‌گیر کردن این انرژی بالاست."},
  22:{title:"سازنده استاد",short:"رویا، ساختن، میراث",full:"عدد ۲۲ قدرتمندترین عدد نومرولوژی است. توانایی تبدیل رویاهای بزرگ به واقعیت. چالشش باور کردن به خود است."},
  33:{title:"معلم استاد",short:"محبت، تعلیم، فداکاری",full:"عدد ۳۳ نادرترین عدد استاد است. انرژی خالص محبت و خدمت بی‌قید و شرط. چالشش تفکیک مراقبت از فداکاری مضر است."}
};

const CHALLENGE_INTERP = {
  0:"چالش صفر نادر است — آزادی انتخاب مسیر، اما همین آزادی خود چالش اصلی است.",
  1:"یاد گرفتن که به خود تکیه کنی بدون اینکه دیگران را کنار بزنی.",
  2:"یاد گرفتن که احساساتت را مدیریت کنی بدون اینکه آنها را سرکوب کنی.",
  3:"یاد گرفتن که احساسات و ایده‌هایت را بدون ترس از قضاوت بیان کنی.",
  4:"یاد گرفتن که ساختار ایجاد کنی بدون اینکه در آن گیر کنی.",
  5:"یاد گرفتن که از تغییر نترسی و در عین حال مسئولیت‌پذیر باشی.",
  6:"یاد گرفتن که مراقبت کنی بدون اینکه بار دیگران را به دوش بکشی.",
  7:"یاد گرفتن که به دیگران اعتماد کنی حتی بدون دانستن همه چیز.",
  8:"یاد گرفتن که از قدرت برای خلق استفاده کنی، نه کنترل.",
  9:"یاد گرفتن که بگذاری چیزهایی که دیگر سودی ندارند بروند."
};

const SYSTEMS = [
  {key:'pyth',label:'پیتاگوری',tableFA:PYTHAGOREAN_FA,tableEN:PYTHAGOREAN_EN},
  {key:'kab',label:'کابالا',tableFA:KABBALAH_FA,tableEN:KABBALAH_EN},
  {key:'phil',label:'فیلیپس',tableFA:PHILLIPS_FA,tableEN:PHILLIPS_EN},
];
const NUM_FIELDS = [
  {key:'lp',label:'مسیر زندگی'},
  {key:'nameNum',label:'عدد اسم'},
  {key:'soul',label:'عدد روح'},
  {key:'personality',label:'شخصیت'},
  {key:'py',label:'سال شخصی'},
];

const G = '#b8960c';
const BG = '#0d0a1a';
const T = '#e8d9b5';
const TD = '#c4b08a';
const TF = '#666';
const BD = 'rgba(184,150,12,0.2)';

function reduceNum(n) {
  while (n > 9 && n !== 11 && n !== 22 && n !== 33)
    n = String(n).split('').reduce((a,d)=>a+parseInt(d),0);
  return n;
}
function sumLetters(name,table) {
  return [...name.replace(/\s/g,'').toUpperCase()].reduce((a,c)=>a+(table[c]||0),0);
}
function sumVowels(name,table,vs) {
  return [...name.replace(/\s/g,'').toUpperCase()].reduce((a,c)=>vs.has(c)?a+(table[c]||0):a,0);
}
function sumCons(name,table,vs) {
  return [...name.replace(/\s/g,'').toUpperCase()].reduce((a,c)=>(!vs.has(c)&&table[c])?a+(table[c]||0):a,0);
}
function lifePath(d,m,y) {
  return reduceNum((String(d)+String(m)+String(y)).split('').reduce((a,c)=>a+parseInt(c),0));
}
function challenges(d,m,y) {
  const rd=reduceNum(d), rm=reduceNum(m);
  const ry=reduceNum(String(y).split('').reduce((a,c)=>a+parseInt(c),0));
  const c1=Math.abs(rd-rm), c2=Math.abs(rd-ry), c3=Math.abs(c1-c2), c4=Math.abs(rm-ry);
  return [c1,c2,c3,c4].map(x=>reduceNum(x));
}
function personalYear(d,m) {
  const yr = new Date().getFullYear();
  return reduceNum((String(d)+String(m)+String(yr)).split('').reduce((a,c)=>a+parseInt(c),0));
}
function calc(nFA,nEN,d,m,y,tFA,tEN) {
  return {
    lp: lifePath(d,m,y),
    nameNum: reduceNum(sumLetters(nFA,tFA)+sumLetters(nEN,tEN)),
    soul: reduceNum(sumVowels(nFA,tFA,VOWELS_FA)+sumVowels(nEN,tEN,VOWELS_EN)),
    personality: reduceNum(sumCons(nFA,tFA,VOWELS_FA)+sumCons(nEN,tEN,VOWELS_EN)),
    challenges: challenges(d,m,y),
    py: personalYear(d,m)
  };
}

function Btn({children,onClick,style={}}) {
  return <button onClick={onClick} style={{cursor:'pointer',fontFamily:'inherit',...style}}>{children}</button>;
}
function Input({label,value,onChange,placeholder,dir}) {
  return (
    <div>
      <div style={{fontSize:'0.75rem',color:G,marginBottom:'0.4rem',letterSpacing:'0.06em'}}>{label}</div>
      <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} dir={dir}
        style={{width:'100%',padding:'0.6rem 0.75rem',boxSizing:'border-box',background:'rgba(255,255,255,0.04)',
          border:`1px solid ${BD}`,borderRadius:'6px',color:T,fontSize:'0.9rem',outline:'none',fontFamily:'inherit'}}/>
    </div>
  );
}

export default function App() {
  const [screen,setScreen] = useState('form'); // form | done | login | admin
  const [nameFA,setNameFA] = useState('');
  const [nameEN,setNameEN] = useState('');
  const [dateType,setDateType] = useState('jalali');
  const [dateStr,setDateStr] = useState('');
  const [results,setResults] = useState(null);
  const [err,setErr] = useState('');
  const [pin,setPin] = useState('');
  const [pinErr,setPinErr] = useState(false);

  function submit() {
    setErr('');
    if(!nameFA&&!nameEN) return setErr('حداقل یک اسم وارد کن');
    if(!dateStr) return setErr('تاریخ لازمه');
    const parts = dateStr.split('/').map(Number);
    if(parts.length!==3||parts.some(isNaN)) return setErr('فرمت: روز/ماه/سال');
    const [d,m,y] = parts;
    const res = {};
    SYSTEMS.forEach(s=>{ res[s.key]=calc(nameFA,nameEN,d,m,y,s.tableFA,s.tableEN); });
    setResults(res);
    setScreen('done');
  }

  function login() {
    if(pin==='6174'){setScreen('admin');setPinErr(false);}
    else{setPinErr(true);setPin('');}
  }

  if(screen==='login') return (
    <div style={{minHeight:'100vh',background:BG,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Georgia',serif"}}>
      <div style={{width:'260px',textAlign:'center'}}>
        <div style={{fontSize:'0.65rem',letterSpacing:'0.35em',color:G,marginBottom:'1.5rem'}}>oct8rine</div>
        <input type="password" value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&login()}
          placeholder="رمز" style={{width:'100%',padding:'0.7rem',textAlign:'center',boxSizing:'border-box',
            background:'rgba(255,255,255,0.04)',border:`1px solid ${pinErr?'#e06060':BD}`,borderRadius:'8px',
            color:T,fontSize:'1.3rem',letterSpacing:'0.4em',outline:'none',fontFamily:'inherit',marginBottom:'0.75rem'}}/>
        {pinErr&&<div style={{color:'#e06060',fontSize:'0.75rem',marginBottom:'0.75rem'}}>اشتباهه</div>}
        <Btn onClick={login} style={{width:'100%',padding:'0.65rem',background:`linear-gradient(135deg,${G},#8a6f09)`,
          border:'none',borderRadius:'7px',color:BG,fontSize:'0.85rem',fontWeight:'bold',marginBottom:'0.75rem'}}>ورود</Btn>
        <Btn onClick={()=>setScreen('done')} style={{background:'transparent',border:'none',color:TF,fontSize:'0.75rem'}}>بازگشت</Btn>
      </div>
    </div>
  );

  if(screen==='admin') return <AdminPanel results={results} nameFA={nameFA} nameEN={nameEN} dateStr={dateStr} dateType={dateType} onBack={()=>setScreen('done')} />;

  return (
    <div style={{minHeight:'100vh',background:BG,fontFamily:"'Georgia',serif",color:T,padding:'2rem 1rem',direction:'rtl'}}>
      <div style={{textAlign:'center',marginBottom:'2rem'}}>
        <div style={{fontSize:'0.68rem',letterSpacing:'0.35em',color:G,marginBottom:'0.4rem'}}>oct8rine</div>
        <h1 style={{fontSize:'1.6rem',fontWeight:'300',color:'#f0e4c0',margin:'0 0 0.5rem',letterSpacing:'0.05em'}}>رنگ هشتم</h1>
        <div style={{width:'50px',height:'1px',background:`linear-gradient(90deg,transparent,${G},transparent)`,margin:'0 auto'}}/>
      </div>

      {screen==='form' ? (
        <div style={{maxWidth:'480px',margin:'0 auto',background:'rgba(255,255,255,0.03)',border:`1px solid ${BD}`,borderRadius:'14px',padding:'1.75rem'}}>
          <div style={{display:'grid',gap:'1.1rem'}}>
            <Input label="اسم فارسی" value={nameFA} onChange={setNameFA} placeholder="علی رضایی" dir="rtl"/>
            <Input label="اسم انگلیسی" value={nameEN} onChange={setNameEN} placeholder="Ali Rezaei" dir="ltr"/>
            <div>
              <div style={{fontSize:'0.75rem',color:G,marginBottom:'0.5rem'}}>نوع تاریخ</div>
              <div style={{display:'flex',gap:'0.75rem'}}>
                {['jalali','gregorian'].map(t=>(
                  <Btn key={t} onClick={()=>setDateType(t)} style={{flex:1,padding:'0.5rem',borderRadius:'7px',
                    background:dateType===t?'rgba(184,150,12,0.15)':'transparent',
                    border:`1px solid ${dateType===t?G:BD}`,color:dateType===t?T:TF,fontSize:'0.85rem'}}>
                    {t==='jalali'?'شمسی':'میلادی'}
                  </Btn>
                ))}
              </div>
            </div>
            <Input label={`تاریخ تولد — ${dateType==='jalali'?'شمسی':'میلادی'} (روز/ماه/سال)`}
              value={dateStr} onChange={setDateStr} placeholder={dateType==='jalali'?'15/6/1380':'15/9/1990'} dir="ltr"/>
            {err&&<div style={{color:'#e06060',fontSize:'0.8rem',textAlign:'center'}}>{err}</div>}
            <Btn onClick={submit} style={{width:'100%',padding:'0.8rem',background:`linear-gradient(135deg,${G},#8a6f09)`,
              border:'none',borderRadius:'8px',color:BG,fontSize:'0.95rem',fontWeight:'bold',letterSpacing:'0.08em'}}>
              👁 کشف رنگ هشتم
            </Btn>
          </div>
        </div>
      ) : (
        <div style={{maxWidth:'480px',margin:'0 auto',textAlign:'center'}}>
          <div style={{background:'rgba(184,150,12,0.05)',border:`1px solid ${BD}`,borderRadius:'14px',padding:'2.5rem 2rem'}}>
            <div style={{fontSize:'2.5rem',marginBottom:'1rem'}}>👁</div>
            <div style={{fontSize:'1.05rem',color:'#f0e4c0',marginBottom:'0.75rem'}}>{nameFA||nameEN}</div>
            <div style={{fontSize:'0.88rem',color:TD,lineHeight:'1.9',marginBottom:'1.5rem'}}>
              پروفایل تو در حال بررسی است.<br/>
              در رنگین‌کمان رنگ هشتمی هست که بسیاری هرگز نمی‌بینند.<br/>
              <span style={{color:G}}>شاید رنگ هشتم، تو باشی.</span>
            </div>
            <div style={{fontSize:'0.7rem',color:'rgba(184,150,12,0.4)',letterSpacing:'0.15em',borderTop:`1px solid ${BD}`,paddingTop:'1rem'}}>
              oct8rine — به زودی پروفایل شخصی‌ات ارسال می‌شود
            </div>
          </div>
          <Btn onClick={()=>setScreen('login')} style={{marginTop:'2rem',background:'transparent',border:'none',color:'rgba(184,150,12,0.2)',fontSize:'0.6rem',letterSpacing:'0.3em'}}>⬡</Btn>
        </div>
      )}
    </div>
  );
}

function AdminPanel({results,nameFA,nameEN,dateStr,dateType,onBack}) {
  const [sys,setSys] = useState('pyth');
  const [copied,setCopied] = useState(false);

  if(!results) return (
    <div style={{minHeight:'100vh',background:BG,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Georgia',serif",color:T,flexDirection:'column',gap:'1rem'}}>
      <div style={{color:TF}}>هنوز پروفایلی محاسبه نشده</div>
      <Btn onClick={onBack} style={{background:'transparent',border:`1px solid ${BD}`,borderRadius:'6px',color:G,padding:'0.5rem 1rem',fontSize:'0.8rem'}}>بازگشت</Btn>
    </div>
  );

  const r = results[sys];

  function copyAll() {
    let t = `━━ پروفایل نومرولوژی اوکتارین ━━\nاسم: ${nameFA} / ${nameEN}\nتاریخ: ${dateStr} (${dateType==='jalali'?'شمسی':'میلادی'})\n\n`;
    SYSTEMS.forEach(s=>{
      const x=results[s.key];
      t+=`▸ ${s.label}\n`;
      NUM_FIELDS.forEach(f=>{
        const i=INTERP[x[f.key]];
        t+=`  ${f.label}: ${x[f.key]}${i?` — ${i.title} (${i.short})`:''}  \n`;
      });
      t+=`  چالش‌ها: ${x.challenges.join(' | ')}\n\n`;
    });
    navigator.clipboard.writeText(t);
    setCopied(true); setTimeout(()=>setCopied(false),2000);
  }

  return (
    <div style={{minHeight:'100vh',background:BG,fontFamily:"'Georgia',serif",color:T,padding:'1.5rem 1rem',direction:'rtl'}}>
      <div style={{maxWidth:'660px',margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.5rem',flexWrap:'wrap',gap:'0.75rem'}}>
          <div>
            <div style={{fontSize:'0.6rem',letterSpacing:'0.25em',color:G}}>OCTARINE — پنل تحلیل</div>
            <div style={{fontSize:'1rem',color:T,marginTop:'0.25rem'}}>{nameFA} {nameEN}</div>
            <div style={{fontSize:'0.72rem',color:TF}}>{dateStr} · {dateType==='jalali'?'شمسی':'میلادی'}</div>
          </div>
          <div style={{display:'flex',gap:'0.5rem'}}>
            <Btn onClick={copyAll} style={{background:'rgba(184,150,12,0.1)',border:`1px solid ${BD}`,borderRadius:'6px',color:G,padding:'0.4rem 0.75rem',fontSize:'0.72rem'}}>{copied?'✓ کپی شد':'کپی کامل'}</Btn>
            <Btn onClick={onBack} style={{background:'transparent',border:`1px solid ${BD}`,borderRadius:'6px',color:TF,padding:'0.4rem 0.75rem',fontSize:'0.72rem'}}>خروج</Btn>
          </div>
        </div>

        <div style={{display:'flex',gap:'0.5rem',marginBottom:'1.25rem'}}>
          {SYSTEMS.map(s=>(
            <Btn key={s.key} onClick={()=>setSys(s.key)} style={{flex:1,padding:'0.5rem',borderRadius:'7px',
              background:sys===s.key?'rgba(184,150,12,0.15)':'transparent',
              border:`1px solid ${sys===s.key?G:BD}`,color:sys===s.key?T:TF,fontSize:'0.82rem'}}>
              {s.label}
            </Btn>
          ))}
        </div>

        <div style={{display:'grid',gap:'0.75rem',marginBottom:'1rem'}}>
          {NUM_FIELDS.map(f=>{
            const val=r[f.key]; const interp=INTERP[val];
            return (
              <div key={f.key} style={{background:'rgba(255,255,255,0.03)',border:`1px solid ${BD}`,borderRadius:'10px',padding:'1rem 1.25rem'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:interp?'0.6rem':0}}>
                  <div>
                    <div style={{fontSize:'0.7rem',color:G,letterSpacing:'0.08em',marginBottom:'0.2rem'}}>{f.label}</div>
                    {interp&&<div style={{fontSize:'0.83rem',color:TD}}>{interp.title} — {interp.short}</div>}
                  </div>
                  <div style={{fontSize:'2rem',color:'#f0e4c0',fontWeight:'300',minWidth:'2.5rem',textAlign:'center',lineHeight:1}}>{val}</div>
                </div>
                {interp&&<div style={{fontSize:'0.77rem',color:TF,lineHeight:'1.75',borderTop:'1px solid rgba(255,255,255,0.05)',paddingTop:'0.6rem'}}>{interp.full}</div>}
              </div>
            );
          })}

          <div style={{background:'rgba(255,255,255,0.03)',border:`1px solid ${BD}`,borderRadius:'10px',padding:'1rem 1.25rem'}}>
            <div style={{fontSize:'0.7rem',color:G,letterSpacing:'0.08em',marginBottom:'0.75rem'}}>چالش‌ها</div>
            <div style={{display:'grid',gap:'0.6rem'}}>
              {r.challenges.map((c,i)=>(
                <div key={i} style={{display:'flex',gap:'0.75rem',alignItems:'flex-start'}}>
                  <span style={{background:'rgba(184,150,12,0.12)',border:`1px solid ${BD}`,borderRadius:'4px',
                    padding:'0.1rem 0.5rem',fontSize:'1rem',color:'#f0e4c0',minWidth:'2rem',textAlign:'center',flexShrink:0}}>{c}</span>
                  <span style={{fontSize:'0.77rem',color:TF,lineHeight:'1.75'}}>{CHALLENGE_INTERP[c]||''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{background:'rgba(255,255,255,0.03)',border:`1px solid ${BD}`,borderRadius:'10px',padding:'1rem 1.25rem',marginBottom:'1.5rem'}}>
          <div style={{fontSize:'0.7rem',color:G,letterSpacing:'0.08em',marginBottom:'0.75rem'}}>مقایسه سه سیستم</div>
          <div style={{overflowX:'auto'}}>
            <table style={{width:'100%',borderCollapse:'collapse',fontSize:'0.78rem'}}>
              <thead>
                <tr>
                  <td style={{padding:'0.3rem 0.5rem',color:TF}}></td>
                  {SYSTEMS.map(s=><td key={s.key} style={{padding:'0.3rem 0.5rem',color:G,textAlign:'center'}}>{s.label}</td>)}
                </tr>
              </thead>
              <tbody>
                {NUM_FIELDS.map(f=>(
                  <tr key={f.key} style={{borderTop:'1px solid rgba(255,255,255,0.04)'}}>
                    <td style={{padding:'0.35rem 0.5rem',color:TD}}>{f.label}</td>
                    {SYSTEMS.map(s=>(
                      <td key={s.key} style={{padding:'0.35rem 0.5rem',textAlign:'center',color:'#f0e4c0',fontWeight:results[s.key][f.key]>=11?'bold':'300'}}>
                        {results[s.key][f.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{textAlign:'center',fontSize:'0.62rem',color:'rgba(184,150,12,0.3)',letterSpacing:'0.2em'}}>oct8rine — آینه‌ای که پنهانت را نشان می‌دهد</div>
      </div>
    </div>
  );
}
