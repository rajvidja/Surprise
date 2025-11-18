const {useState, useEffect, useRef} = React;

const GIFS = [
  "https://gifdb.com/gif/mochi-mochi-peach-cat-gif-file-724kb-81bia62wfd2oyiu3.html?embed=true",
  "https://gifdb.com/gif/mochi-mochi-peach-cat-gif-file-1923kb-b31glmks4zov8bt5.html?embed=true",
  "https://gifdb.com/gif/mochi-mochi-peach-cat-gif-file-1871kb-9fiabxhlzdil6m6y.html?embed=true",
  "https://gifdb.com/gif/mochi-mochi-peach-cat-gif-file-2202kb-53von6w05v0ekxmt.html?embed=true"
];

// helper to convert GIFDB embed page -> actual GIF src fallback
function gifdbToPreview(url){
  // The provided links are embed pages. Many embed pages provide an iframe.
  // As a friendly fallback we will keep using the embed pages inside iframes (works on many hosts).
  return url;
}

function Confetti({active}) {
  const ref = useRef();
  useEffect(()=>{
    if(!active) return;
    const container = ref.current;
    const count = 32;
    for(let i=0;i<count;i++){
      const el = document.createElement('div');
      el.style.position='absolute';
      el.style.left=(Math.random()*100)+'%';
      el.style.top='-10%';
      const size = Math.random()*10+6;
      el.style.width = size+'px';
      el.style.height = size+'px';
      el.style.opacity = 0.95;
      el.style.background = `hsl(${Math.random()*360} 80% 60%)`;
      el.style.transform = `rotate(${Math.random()*360}deg)`;
      el.style.borderRadius = (Math.random()>0.5? '0':'50%');
      el.style.pointerEvents='none';
      el.style.transition = 'transform 3s linear, top 3s linear, left 3s linear, opacity 0.8s';
      container.appendChild(el);
      setTimeout(()=>{
        el.style.top = (70 + Math.random()*40)+'%';
        el.style.left = (Math.random()*120-10)+'%';
        el.style.transform = `translateY(0) rotate(${Math.random()*720}deg)`;
        el.style.opacity = 0.95;
      }, 20 + Math.random()*200);
      setTimeout(()=> el.remove(), 3400 + Math.random()*1000);
    }
  },[active]);
  return <div ref={ref} className='confetti-wrap' aria-hidden={!active}></div>;
}

function App(){
  const [revealed, setRevealed] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [confetti, setConfetti] = useState(false);

  const messages = [
    "My Angel Baby 💖",
    "My Sweet Heart 💕",
    "My Lovely Cutie 😊",
    "You are mine, BABY",
    "I love you, I miss you every moment",
    "Your smile is my favorite thing in the world",
    "I will never forget our memories",
    "Happy Valentine's Day, my love 💘"
  ];

  useEffect(()=>{
    let t;
    if(revealed){
      setConfetti(true);
      t = setInterval(()=> {
        setMsgIndex(i => (i+1) % messages.length);
      }, 2200);
      // stop confetti after a while
      const c = setTimeout(()=> setConfetti(false), 6000);
      return ()=>{ clearInterval(t); clearTimeout(c) };
    } else {
      setMsgIndex(0);
    }
    return ()=> clearInterval(t);
  },[revealed]);

  return (
    <div className="app" role="main">
      <div className="header">
        <div style={{flex:1}}>
          <div className="title">A little surprise for you 💝</div>
          <div className="subtitle">Tap the pink button when you're ready — made with love.</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="heart" aria-hidden>💓</div>
        </div>
      </div>

      <div className="grid">
        <div className="card center">
          {!revealed ? (
            <>
              <img className="gif" alt="cute mochi cat" src={gifdbToPreview(GIFS[0])} />
              <p className="small">A little friend will come out when you press the button 💫</p>
              <button className="reveal-btn" onClick={()=>setRevealed(true)} aria-label="Reveal surprise">
                Reveal Surprise
                <span style={{fontSize:18}}>✨</span>
              </button>
            </>
          ) : (
            <>
              <div className="message">{messages[msgIndex]}</div>
              <div style={{marginTop:8}}>
                <button className="reveal-btn" onClick={()=>{ setRevealed(false); setMsgIndex(0); }}>
                  Hide
                </button>
              </div>
            </>
          )}
        </div>

        <div className="card">
          <div style={{display:'grid',gap:8}}>
            <div className="small">Cute gallery — tap to open in a new tab</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
              {GIFS.map((g,idx)=>(
                <a key={g} href={g} target="_blank" rel="noreferrer">
                  <img className="gif" alt={"mochi gif "+(idx+1)} src={gifdbToPreview(g)} />
                </a>
              ))}
            </div>

            <div style={{marginTop:8}} className="small">
              Tip: Open in full-screen on your phone for best effect.
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <div className="small">Made with ❤️ — surprise app</div>
        <div className="small">Tap the GIFs to view larger</div>
      </div>

      <Confetti active={confetti} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
