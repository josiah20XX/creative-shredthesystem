import { useEffect, useState } from 'react';

type IconName = 'arrow' | 'bag' | 'close' | 'plus' | 'globe';
function Icon({ name = 'arrow', className = '' }: { name?: IconName; className?: string }) {
  return (
    <svg className={`h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {name === 'arrow' ? <path d="m9 5 7 7-7 7" /> : name === 'bag' ? <><path d="M5 7h14l1 14H4L5 7Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></> : name === 'close' ? <path d="m6 6 12 12M6 18 18 6" /> : name === 'plus' ? <path d="M12 4v16M4 12h16" /> : <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>}
    </svg>
  );
}

const products = [
  { name: 'Orbiter', terrain: 'All-mountain', price: 549, color: '#b9bdab', ink: '#343e31', number: '01', size: '156', tag: 'The all-round original', description: 'One board. Every possibility. A directional twin with a responsive wood core and confident edge hold. Equally at home on familiar trails and entirely unfamiliar terrain.' },
  { name: 'Void Walker', terrain: 'Freestyle', price: 499, color: '#c8c0d5', ink: '#4c435d', number: '02', size: '153', tag: 'A little more air', description: 'A playful true twin with a forgiving flex. Balanced, lightweight, and ready for side hits, park laps, and those moments when everything feels weightless.' },
  { name: 'Dust Devil', terrain: 'Freeride', price: 629, color: '#d5a28c', ink: '#674234', number: '03', size: '159', tag: 'Made for the untouched', description: 'A tapered profile, floating nose, and carbon-reinforced core. Effortless in deep powder. Precise when it matters. Built for the line you have been thinking about all season.' },
  { name: 'Phase Shift', terrain: 'All-mountain', price: 579, color: '#a8bec9', ink: '#2f4a58', number: '04', size: '155', tag: 'Find your flow', description: 'Balanced camber meets a featherweight core. Smooth transitions and intuitive control come together in a board that feels like an extension of you.' },
];
type Product = typeof products[number];
const destinations = [
  { name: 'Enceladus', planet: 'Saturn', terrain: 'Endless ice. Extraordinary perspective.', gravity: '0.011 g', temperature: '−198°C', surface: 'Water-ice crust', surfaceDetail: 'Bright H₂O ice, fractured ridges, and fine ice grains deposited by south-polar plumes.', temperatureNote: 'Approximate global surface average.', color: '#293a48' },
  { name: 'Olympus Mons', planet: 'Mars', terrain: 'A new kind of big mountain.', gravity: '0.38 g', temperature: '−63°C', surface: 'Basaltic rock & dust', surfaceDetail: 'Volcanic lava flows and iron-rich regolith. Not a permanent CO₂-ice slope; dry ice is mainly seasonal and polar on Mars.', temperatureNote: 'Mars-wide average; local conditions vary.', color: '#694b40' },
  { name: 'Europa', planet: 'Jupiter', terrain: 'Quiet horizons. Uncharted lines.', gravity: '0.13 g', temperature: '−160°C', surface: 'Fractured water ice', surfaceDetail: 'A hard H₂O-ice shell with ridges, cracks, and darker non-ice material, including salts.', temperatureNote: 'Approximate equatorial daytime surface value.', color: '#34474c' },
];
const heroScenes = [
  { image: '/images/lunar-session.png', location: 'Enceladus, Saturn', caption: 'A different kind of backcountry.', alt: 'Snowboarder descending bright ice slopes beneath Saturn’s rings', color: '#293a48' },
  { image: '/images/europa-session.png', location: 'Europa, Jupiter', caption: 'A little closer to the extraordinary.', alt: 'Snowboarder carving Europa’s blue-white ice with enormous Jupiter on the horizon', color: '#34474c' },
  { image: '/images/mars-session.png', location: 'Olympus Mons, Mars', caption: 'A new perspective on the descent.', alt: 'Snowboarder descending copper-colored Martian dust above volcanic mountains', color: '#694b40' },
];
const missionScenes = [
  { image: '/images/orbital-drop.png', location: 'The orbital drop', caption: 'A new point of departure.', alt: 'Astronaut snowboarder launching from an open orbital dropship ramp above a curved ice-covered planet', color: '#152b3e' },
  { ...heroScenes[1], location: 'The Europa descent', caption: 'From the unknown. Into your element.' },
  { ...heroScenes[2], location: 'The Martian approach', caption: 'Every great line starts with a leap.' },
];
const focus = 'min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4';

function HeroScene({ scene, active }: { scene: typeof heroScenes[number]; active: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div aria-hidden={!active} className={`absolute inset-0 -z-20 transition-opacity duration-[2000ms] ease-in-out motion-reduce:transition-none ${active ? 'opacity-100' : 'opacity-0'}`}>
      {!failed ? <img src={scene.image} alt={scene.alt} onError={() => setFailed(true)} className="h-full w-full object-cover object-[65%_75%]" /> : (
        <svg viewBox="0 0 1400 900" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={scene.alt}>
          <rect width="1400" height="900" fill={scene.color} /><circle cx="1090" cy="210" r="160" fill="#c3b7a4" />
          <ellipse cx="1090" cy="210" rx="280" ry="32" stroke="#b2b6ba" fill="none" transform="rotate(-25 1090 210)" />
          <path d="m0 900 400-410 210 200 390-230 400 290v150Z" fill="#c4cbd0" />
        </svg>
      )}
    </div>
  );
}

function MissionCarousel({ reducedMotion }: { reducedMotion: boolean }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (!playing || reducedMotion || hovered || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % missionScenes.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion, hovered, focused, index]);
  return (
    <section id="mission" aria-label="Made for the ride. Orbital drop and planetary descent gallery" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}
      className="relative isolate scroll-mt-8 overflow-hidden bg-[#080d14] px-6 pb-8 pt-16 text-white md:px-12 md:pt-24">
      {missionScenes.map((scene, i) => <HeroScene key={scene.image} scene={scene} active={i === index} />)}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050a12]/95 via-[#050a12]/65 to-[#050a12]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050a12] via-transparent to-transparent" />
      <div className="mx-auto max-w-[1224px]">
        <div className="max-w-[550px]">
          <Icon name="globe" className="h-9 w-9 text-[#e1e5e9]" />
          <p className="mt-6 text-sm font-medium text-[#e1e5e9]">A different perspective. By design.</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-[-.045em] md:text-6xl">Made for the ride.<br /><span className="text-[#c4d2df]">Not the ordinary.</span></h2>
          <p className="mt-7 max-w-[465px] text-base leading-7 text-[#e1e5e9]">We believe the best experiences begin with a little curiosity. So we build thoughtfully, ride independently, and find inspiration beyond the expected. On this planet. And in our imagination, the next.</p>
        </div>
        <div className="mt-44 grid gap-6 border-t border-white/25 pt-7 sm:grid-cols-3 md:mt-36 md:gap-12">
          {[['Independent by nature', 'Rider-owned. Always.'], ['Considered in every detail', 'Purpose in every curve.'], ['A lighter footprint', 'Respect for every terrain.']].map(([title, body]) => (
            <div key={title}><h3 className="text-sm font-semibold">{title}</h3><p className="mt-2 text-sm text-[#d5dce4]">{body}</p></div>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <p aria-live={playing && !reducedMotion ? 'off' : 'polite'} className="text-xs leading-5 text-[#d5dce4]">{missionScenes[index].location} <span className="mx-2">·</span> Artist’s impression <span className="mx-2">·</span> {index + 1} of {missionScenes.length}</p>
          <div className="flex items-center rounded-full bg-black/65 px-2 backdrop-blur-md" aria-label="Orbital gallery controls">
            {missionScenes.map((scene, i) => <button key={scene.image} onClick={() => { setIndex(i); setPlaying(false); }} aria-label={`Show ${scene.location.toLowerCase()}`} aria-pressed={i === index} className={`${focus} flex w-11 items-center justify-center rounded-full`}><span className={`h-1.5 rounded-full bg-white transition-[width] duration-500 motion-reduce:transition-none ${i === index ? 'w-6' : 'w-1.5'}`} /></button>)}
            {!reducedMotion && <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause orbital gallery' : 'Play orbital gallery'} aria-pressed={playing} className={`${focus} ml-1 rounded-full border-l border-white/25 px-3 text-xs`}>{playing ? 'Pause' : 'Play'}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Board({ product }: { product: Product }) {
  return (
    <svg viewBox="0 0 130 360" className="h-[300px] w-auto drop-shadow-[10px_14px_8px_#00000018] transition-transform duration-500 group-hover:-translate-y-2" role="img" aria-label={`${product.name} snowboard with planetary graphics`}>
      <defs><clipPath id={`board-${product.number}`}><path d="M65 5C20 5 27 54 31 96c5 66 5 104 0 168-4 43-11 91 34 91s38-48 34-91c-5-64-5-102 0-168 4-42 11-91-34-91Z" /></clipPath></defs>
      <g clipPath={`url(#board-${product.number})`}>
        <path fill={product.color} d="M0 0h130v360H0z" />
        {product.number === '01' && <g fill="none" stroke={product.ink} strokeWidth="1">{Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx="65" cy={80 + i * 10} rx={20 + i * 3} ry={15 + i * 2} transform={`rotate(-28 65 ${80 + i * 10})`} />)}</g>}
        {product.number === '02' && <><circle cx="65" cy="108" r="37" fill={product.ink} /><ellipse cx="65" cy="108" rx="61" ry="12" transform="rotate(-30 65 108)" fill="none" stroke={product.ink} strokeWidth="3" /><path d="m0 230 130 75v45L0 275Z" fill={product.ink} /></>}
        {product.number === '03' && <><circle cx="65" cy="105" r="45" fill={product.ink} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${165 + i * 10}q40 -35 80 0t80 0`} stroke={product.ink} fill="none" />)}</>}
        {product.number === '04' && <g stroke={product.ink} fill="none">{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 15 - 10} 0 80 170 ${i * 15 - 10} 360`} />)}<circle cx="65" cy="110" r="33" fill={product.ink} /></g>}
        <text x="65" y="39" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill={product.ink}>sts.</text>
        <rect x="42" y="177" width="46" height="52" fill={product.color} />
        <text x="65" y="199" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill={product.ink}>SHRED</text>
        <text x="65" y="214" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill={product.ink}>SYSTEM</text>
        <text x="65" y="325" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill={product.ink}>{product.size}</text>
      </g>
    </svg>
  );
}

export default function App() {
  const [filter, setFilter] = useState('All boards');
  const [selected, setSelected] = useState<Product | null>(null);
  const [size, setSize] = useState('156');
  const [bag, setBag] = useState<{ product: Product; size: string }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [heroHovered, setHeroHovered] = useState(false);
  const [heroFocused, setHeroFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [destination, setDestination] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const visible = products.filter(p => filter === 'All boards' || p.terrain === filter);
  const place = destinations[destination];
  const scene = heroScenes[heroIndex];
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!playing || reducedMotion || heroHovered || heroFocused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setHeroIndex(index => (index + 1) % heroScenes.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion, heroHovered, heroFocused, heroIndex]);
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  const showProduct = (product: Product) => {
    setSelected(product);
    setSize(product.size);
    setTimeout(() => jump('product-details'), 30);
  };
  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-[#1d1d1f] selection:bg-blue-100">
      <header className="border-b border-black/10 bg-[#fafafa]">
        <div className="mx-auto flex min-h-[72px] max-w-[1320px] items-center justify-between gap-5 px-6 md:px-12">
          <a href="#" aria-label="Shred the System home" className={`${focus} flex items-center gap-3`}>
            <span className="text-4xl font-semibold tracking-[-.1em]">sts.</span>
            <span className="hidden border-l border-black/15 pl-4 text-sm font-medium tracking-tight sm:block">Shred the System</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            {['Snowboards', 'Destinations', 'Our philosophy'].map((label, i) => <button key={label} onClick={() => jump(['gear', 'destinations', 'mission'][i])} className={`${focus} text-sm text-[#424245] transition-colors hover:text-blue-700`}>{label}</button>)}
          </nav>
          <button className={`${focus} flex min-w-11 items-center justify-center gap-2`} aria-label={`Shopping bag, ${bag.length} items`} aria-expanded={bagOpen} onClick={() => setBagOpen(!bagOpen)}>
            <Icon name="bag" />{bag.length > 0 && <span className="text-sm">{bag.length}</span>}
          </button>
        </div>
      </header>
      {bagOpen && (
        <section className="border-b border-black/10 bg-[#f5f5f7] px-6 py-8" aria-label="Shopping bag">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between"><h2 className="text-2xl font-semibold tracking-tight">Your bag.</h2><button className={`${focus} flex w-11 items-center justify-center`} onClick={() => setBagOpen(false)} aria-label="Close bag"><Icon name="close" /></button></div>
            {bag.length === 0 ? <p className="py-6 text-sm text-[#606067]">Your next adventure starts with a board. Your bag is currently empty.</p> : <>
              <div className="divide-y divide-black/10">{bag.map((item, i) => <div key={i} className="flex items-center justify-between gap-5 py-5"><div><p className="font-medium">{item.product.name}</p><p className="mt-1 text-sm text-[#606067]">{item.size} cm · ${item.product.price}</p></div><button className={`${focus} text-sm text-blue-700`} onClick={() => setBag(bag.filter((_, index) => index !== i))}>Remove</button></div>)}</div>
              <p className="pt-4 text-xl font-semibold">Total ${bag.reduce((sum, item) => sum + item.product.price, 0)}</p>
              <p className="mt-3 text-sm text-[#606067]">Preview bag only. No payment is collected or order placed.</p>
            </>}
          </div>
        </section>
      )}
      <main>
        <div className="bg-[#f5f5f7] px-5 py-3 text-center text-sm text-[#515157]">A new perspective on the ride. <button onClick={() => jump('gear')} className={`${focus} ml-1 inline-flex items-center text-blue-700`}>Explore the collection <Icon className="h-3 w-3" /></button></div>
        <section aria-label="Imagined planetary snowboarding destinations" aria-roledescription="carousel" onMouseEnter={() => setHeroHovered(true)} onMouseLeave={() => setHeroHovered(false)} onFocusCapture={() => setHeroFocused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeroFocused(false); }} className="relative isolate min-h-[800px] overflow-hidden bg-[#080b0d] text-center text-white md:min-h-[820px]">
          {heroScenes.map((item, index) => <HeroScene key={item.image} scene={item} active={index === heroIndex} />)}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/90 via-black/30 to-transparent" />
          <div className="px-6 pt-16 md:pt-20">
            <p className="text-sm font-medium tracking-[.16em] text-[#e5e7eb]">THE 2026 COLLECTION</p>
            <h1 className="mt-5 text-[clamp(52px,6.7vw,96px)] font-semibold leading-[1.02] tracking-[-.06em]">Beyond the ordinary.<br />Beyond this world.</h1>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[#e4e5e8]">Thoughtfully engineered snowboards.<br className="hidden sm:block" /> For wherever your imagination takes you.</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
              <button onClick={() => jump('gear')} className={`${focus} rounded-full bg-[#0071e3] px-7 py-3 text-sm font-medium text-white hover:bg-[#005fbe]`}>Find your board</button>
              <button onClick={() => jump('destinations')} className={`${focus} flex items-center gap-1 text-sm text-white hover:underline`}>Explore new worlds <Icon className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="absolute bottom-7 left-0 flex w-full flex-wrap items-end justify-between gap-4 px-6 text-left md:px-12">
            <p aria-live={playing && !reducedMotion ? 'off' : 'polite'} className="rounded-xl bg-black/75 px-4 py-3 text-xs leading-5 backdrop-blur-md">{scene.caption}<br /><span className="font-medium">{scene.location}</span><br /><span className="text-[#e1e5e9]">Artist’s impression · {heroIndex + 1} of {heroScenes.length}</span></p>
            <div className="flex items-center rounded-full bg-black/75 px-2 backdrop-blur-md" aria-label="Hero carousel controls">
              {heroScenes.map((item, index) => <button key={item.image} className={`${focus} flex w-11 items-center justify-center rounded-full`} onClick={() => { setHeroIndex(index); setPlaying(false); }} aria-label={`Show ${item.location}`} aria-pressed={heroIndex === index}><span className={`h-1.5 rounded-full bg-white transition-[width] duration-500 motion-reduce:transition-none ${heroIndex === index ? 'w-6' : 'w-1.5'}`} /></button>)}
              {!reducedMotion && <button onClick={() => setPlaying(!playing)} className={`${focus} ml-1 rounded-full border-l border-white/25 px-3 text-xs`} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} aria-pressed={playing}>{playing ? 'Pause' : 'Play'}</button>}
            </div>
          </div>
        </section>

        <section id="gear" className="scroll-mt-8 bg-[#f5f5f7] px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1224px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div><p className="text-sm font-medium text-[#626269]">The collection</p><h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-.045em] md:text-5xl">Find your next possibility.</h2></div>
              <p className="max-w-[265px] text-base leading-relaxed text-[#626269]">Four distinct personalities.<br />One extraordinary feeling.</p>
            </div>
            <div className="mb-9 mt-9 flex flex-wrap items-center justify-between gap-4">
              <div className="flex max-w-full flex-wrap gap-1 rounded-full bg-[#e8e8ed] p-1" role="tablist" aria-label="Board terrain">
                {['All boards', 'All-mountain', 'Freestyle', 'Freeride'].map(tab => <button role="tab" aria-selected={filter === tab} key={tab} onClick={() => { setFilter(tab); setSelected(null); }} className={`${focus} rounded-full px-4 text-sm transition-colors ${filter === tab ? 'bg-white font-medium shadow-sm' : 'text-[#57575d] hover:bg-white/60'}`}>{tab}</button>)}
              </div>
              <span className="text-sm text-[#626269]">{visible.length} boards</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map(product => (
                <article key={product.number} className="group min-w-0 rounded-3xl bg-white p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5">
                  <p className="text-xs font-medium text-[#9a4b23]">{product.tag}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</h3>
                  <p className="mt-1 text-sm text-[#626269]">{product.terrain}</p>
                  <button className={`${focus} my-5 flex h-[330px] w-full items-center justify-center rounded-xl`} onClick={() => showProduct(product)} aria-label={`Explore ${product.name}`}><div className="rotate-[8deg]"><Board product={product} /></div></button>
                  <div className="mb-5 flex justify-center"><span style={{ backgroundColor: product.color }} className="h-3 w-3 rounded-full ring-1 ring-black/15 ring-offset-2" aria-label="Board color" /></div>
                  <div className="flex items-center justify-between gap-2 border-t border-black/10 pt-5"><span className="text-sm font-medium">${product.price}</span><button onClick={() => showProduct(product)} className={`${focus} flex items-center gap-1 text-sm text-blue-700`}>Explore <Icon className="h-3 w-3" /></button></div>
                </article>
              ))}
            </div>
            {selected && (
              <section id="product-details" className="mt-6 grid scroll-mt-8 gap-7 rounded-3xl bg-white p-7 md:grid-cols-2 md:p-10" aria-label={`${selected.name} details`}>
                <div><p className="text-sm text-[#626269]">{selected.terrain}</p><h3 className="mt-2 text-3xl font-semibold tracking-tight">{selected.name}</h3><p className="mt-4 max-w-lg text-sm leading-7 text-[#626269]">{selected.description}</p></div>
                <div className="flex flex-col justify-center gap-4">
                  <div className="flex items-center justify-between"><label htmlFor="board-size" className="text-sm font-medium">Choose your length</label><select id="board-size" value={size} onChange={e => setSize(e.target.value)} className={`${focus} rounded-xl border border-black/20 bg-white px-4 text-sm`}>{['150', '153', '155', '156', '159', '162'].map(s => <option key={s} value={s}>{s} cm</option>)}</select></div>
                  <button className={`${focus} rounded-full bg-[#0071e3] px-6 py-3 text-sm font-medium text-white hover:bg-[#005fbe]`} onClick={() => { setBag([...bag, { product: selected, size }]); setBagOpen(true); window.scrollTo({ top: 0, behavior: 'instant' }); }}>Add to bag — ${selected.price}</button>
                  <button className={`${focus} self-end text-sm text-blue-700`} onClick={() => setSelected(null)}>Close details</button>
                </div>
              </section>
            )}
          </div>
        </section>

        <section id="destinations" className="scroll-mt-8 px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1224px]">
            <div className="mb-10 text-center"><p className="text-sm font-medium text-[#626269]">A little further from familiar</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.045em] md:text-5xl">The universe is your playground.</h2><p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#626269]">Imagined destinations. Limitless inspiration.<br />Discover the worlds behind the collection.</p></div>
            <div className="grid overflow-hidden rounded-[28px] bg-[#f5f5f7] md:grid-cols-[1.15fr_1fr]">
              <div className="relative isolate min-h-[440px] overflow-hidden text-white" style={{ background: place.color }}>
                <svg className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 650 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Imagined landscape of ${place.name}`}>
                  <defs><radialGradient id="planet-light"><stop stopColor={destination === 1 ? '#dec0a2' : '#d5dce1'} /><stop offset="1" stopColor={place.color} /></radialGradient></defs>
                  <circle cx="440" cy="150" r="104" fill="url(#planet-light)" />
                  {destination !== 1 && <ellipse cx="440" cy="150" rx="170" ry="22" fill="none" stroke="#c2ccd3" strokeWidth="5" transform="rotate(-28 440 150)" />}
                  <path d="M0 400 130 280l100 85 125-125 140 150 155-100v210H0Z" fill={destination === 1 ? '#927664' : '#a1b3bf'} />
                  <path d="m0 470 180-110 100 70 190-100 180 95v75H0Z" fill={destination === 1 ? '#b49a85' : '#d1dbe0'} />
                </svg>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 to-transparent px-8 pb-8 pt-20"><p className="text-sm text-[#e1e5e9]">{place.planet}</p><h3 className="mt-2 text-4xl font-semibold tracking-tight">{place.name}</h3><p className="mt-3 text-sm text-[#e1e5e9]">{place.terrain}</p></div>
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <p className="text-xs font-medium uppercase tracking-[.15em] text-[#626269]">Beyond the trail map</p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">Fresh lines.<br />A whole new meaning.</h3>
                <dl className="mb-6 mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                  <div><dt className="text-sm text-[#626269]">Surface gravity</dt><dd className="mt-1 text-2xl font-medium tracking-tight">{place.gravity}</dd></div>
                  <div><dt className="text-sm text-[#626269]">Typical temperature</dt><dd className="mt-1 text-2xl font-medium tracking-tight">{place.temperature}</dd></div>
                  <div className="col-span-2 border-t border-black/10 pt-5"><dt className="text-sm text-[#626269]">Primary terrain</dt><dd className="mt-2 text-xl font-medium tracking-tight">{place.surface}</dd><dd className="mt-2 text-sm leading-6 text-[#626269]">{place.surfaceDetail}</dd></div>
                </dl>
                <p className="mb-5 text-xs leading-5 text-[#626269]">{place.temperatureNote} Scenes are imagined, not representations of safe or feasible riding conditions.</p>
                <div className="divide-y divide-black/10">{destinations.map((d, i) => <button key={d.name} aria-pressed={destination === i} onClick={() => setDestination(i)} className={`${focus} flex w-full items-center justify-between gap-3 py-4 text-left text-sm ${destination === i ? 'font-medium text-blue-700' : 'text-[#57575d]'}`}><span>{d.name}<span className="ml-2 text-xs text-[#626269]">{d.planet}</span></span><Icon className="h-4 w-4" /></button>)}</div>
              </div>
            </div>
          </div>
        </section>
        <MissionCarousel reducedMotion={reducedMotion} />
        <section className="px-6 py-16 md:px-12">
          <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div><h2 className="text-2xl font-semibold tracking-tight">A little inspiration in your orbit.</h2><p className="mt-3 text-sm text-[#626269]">New collections, stories, and places worth imagining.</p></div>
            <form className="w-full md:max-w-sm" onSubmit={e => { e.preventDefault(); setSubscribed(true); }}>
              <label htmlFor="email" className="sr-only">Email address</label>
              <div className="flex gap-2"><input id="email" type="email" required placeholder="Your email address" value={email} onChange={e => { setEmail(e.target.value); setSubscribed(false); }} className={`${focus} min-w-0 flex-1 rounded-xl border border-black/25 px-4 py-3 text-sm placeholder:text-[#626269]`} /><button type="submit" className={`${focus} rounded-full bg-[#1d1d1f] px-5 text-sm font-medium text-white hover:bg-[#424245]`}>Join</button></div>
              <p aria-live="polite" className="mt-3 text-xs text-[#626269]">{subscribed ? 'Thank you. This is a preview; no email was submitted.' : 'Only the good things. No unnecessary noise.'}</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="bg-[#f5f5f7] px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-[1224px] flex-wrap items-center justify-between gap-5 text-xs text-[#626269]"><a href="#" className={`${focus} flex items-center gap-3`}><span className="text-2xl font-semibold tracking-[-.1em] text-[#1d1d1f]">sts.</span><span>Shred the System</span></a><span>© 2026 Shred the System. All rights reserved.</span><span>Designed on Earth. Inspired by everywhere.</span></div>
      </footer>
    </div>
  );
}
