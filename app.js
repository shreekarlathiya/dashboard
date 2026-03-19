/* PortfolioOS — Investment Terminal
 * app.js
 * Portfolio data, chart rendering, screener, dividends, live fetch
 */

// ── YOUR ACTUAL PORTFOLIO (aggregated from all 4 CSVs) ──────────
const PORTFOLIO = [
  {symbol:"RELIANCE",  raw:"RELIANCE.NS", market:"India",value:108500.7,invested:103886.6,perf:4.4,  qty:77, avgBuy:1349.18,curPrice:1409.1},
  {symbol:"HDFCBANK",  raw:"HDFCBANK.NS", market:"India",value:85695.0, invested:77120.36,perf:11.1, qty:100,avgBuy:771.2,  curPrice:856.95},
  {symbol:"VBL",       raw:"VBL.NS",      market:"India",value:73406.4, invested:52989.34,perf:38.5, qty:164,avgBuy:323.11, curPrice:447.6},
  {symbol:"VEDL",      raw:"VEDL.NS",     market:"India",value:72550.0, invested:25911.0, perf:180.0,qty:100,avgBuy:259.11, curPrice:725.5},
  {symbol:"TATATECH",  raw:"TATATECH.NS", market:"India",value:51979.5, invested:65946.9, perf:-21.2,qty:90, avgBuy:732.74, curPrice:577.55},
  {symbol:"DMART",     raw:"DMART.NS",    market:"India",value:46044.0, invested:45520.0, perf:1.2,  qty:12, avgBuy:3793.33,curPrice:3837.0},
  {symbol:"INFY",      raw:"INFY.NS",     market:"India",value:45724.0, invested:51502.0, perf:-11.2,qty:35, avgBuy:1471.49,curPrice:1306.4},
  {symbol:"TITAN",     raw:"TITAN.NS",    market:"India",value:42638.0, invested:23983.2, perf:77.8, qty:10, avgBuy:2398.32,curPrice:4263.8},
  {symbol:"ICICIBANK", raw:"ICICIBANK.NS",market:"India",value:39531.0, invested:25450.0, perf:55.3, qty:30, avgBuy:848.33, curPrice:1317.7},
  {symbol:"BRITANNIA", raw:"BRITANNIA.NS",market:"India",value:35961.0, invested:27912.0, perf:28.8, qty:6,  avgBuy:4652.0, curPrice:5993.5},
  {symbol:"LICI",      raw:"LICI.NS",     market:"India",value:33040.0, invested:29878.0, perf:10.6, qty:40, avgBuy:746.95, curPrice:826.0},
  {symbol:"WIPRO",     raw:"WIPRO.NS",    market:"India",value:32185.0, invested:37244.28,perf:-13.6,qty:164,avgBuy:227.1,  curPrice:196.25},
  {symbol:"NYKAA",     raw:"NYKAA.NS",    market:"India",value:29566.5, invested:23785.5, perf:24.3, qty:115,avgBuy:206.83, curPrice:257.1},
  {symbol:"KOTAKBANK", raw:"KOTAKBANK.NS",market:"India",value:28161.0, invested:25659.9, perf:9.7,  qty:70, avgBuy:366.57, curPrice:402.3},
  {symbol:"TATACONSUM",raw:"TATACONSUM.NS",market:"India",value:28155.0,invested:19560.95,perf:43.9, qty:25, avgBuy:782.44, curPrice:1126.2},
  {symbol:"NESTLEIND", raw:"NESTLEIND.NS",market:"India",value:25212.0, invested:22146.0, perf:13.8, qty:20, avgBuy:1107.3, curPrice:1260.6},
  {symbol:"TATASTEEL", raw:"TATASTEEL.NS",market:"India",value:24525.66,invested:12614.65,perf:94.4, qty:122,avgBuy:103.4,  curPrice:201.03},
  {symbol:"SBIN",      raw:"SBIN.NS",     market:"India",value:23072.0, invested:10560.0, perf:118.5,qty:20, avgBuy:528.0,  curPrice:1153.6},
  {symbol:"ASIANPAINT",raw:"ASIANPAINT.NS",market:"India",value:22951.0,invested:27972.4, perf:-18.0,qty:10, avgBuy:2797.24,curPrice:2295.1},
  {symbol:"TATAELXSI", raw:"TATAELXSI.NS",market:"India",value:21714.0, invested:36742.0, perf:-40.9,qty:5,  avgBuy:7348.4, curPrice:4342.8},
  {symbol:"HINDZINC",  raw:"HINDZINC.NS", market:"India",value:17725.5, invested:9480.0,  perf:87.0, qty:30, avgBuy:316.0,  curPrice:590.85},
  {symbol:"TECHM",     raw:"TECHM.NS",    market:"India",value:15967.2, invested:13584.0, perf:17.5, qty:12, avgBuy:1132.0, curPrice:1330.6},
  {symbol:"IRCTC",     raw:"IRCTC.NS",    market:"India",value:13372.8, invested:17348.0, perf:-22.9,qty:24, avgBuy:722.83, curPrice:557.2},
  {symbol:"TCS",       raw:"TCS.NS",      market:"India",value:12823.0, invested:16894.0, perf:-24.1,qty:5,  avgBuy:3378.8, curPrice:2564.6},
  {symbol:"SANSERA",   raw:"SANSERA.NS",  market:"India",value:11077.5, invested:7858.0,  perf:41.0, qty:5,  avgBuy:1571.6, curPrice:2215.5},
  {symbol:"HINDUNILVR",raw:"HINDUNILVR.NS",market:"India",value:8900.0, invested:8724.0,  perf:2.0,  qty:4,  avgBuy:2181.0, curPrice:2225.0},
  {symbol:"LTM",       raw:"LTM.NS",      market:"India",value:8596.0,  invested:10474.0, perf:-17.9,qty:2,  avgBuy:5237.0, curPrice:4298.0},
  {symbol:"BAJAJHFL",  raw:"BAJAJHFL.NS", market:"India",value:8469.0,  invested:9839.9,  perf:-13.9,qty:100,avgBuy:98.4,   curPrice:84.69},
  {symbol:"ITC",       raw:"ITC.NS",      market:"India",value:8060.0,  invested:5512.0,  perf:46.2, qty:26, avgBuy:212.0,  curPrice:310.0},
  {symbol:"ITCHOTELS", raw:"ITCHOTELS.NS",market:"India",value:6620.8,  invested:9236.82, perf:-28.3,qty:40, avgBuy:230.92, curPrice:165.52},
  {symbol:"IEX",       raw:"IEX.NS",      market:"India",value:4886.8,  invested:6400.0,  perf:-23.6,qty:40, avgBuy:160.0,  curPrice:122.17},
  {symbol:"TATAPOWER", raw:"TATAPOWER.NS",market:"India",value:4531.8,  invested:2674.2,  perf:69.5, qty:12, avgBuy:222.85, curPrice:377.65},
  {symbol:"INDHOTEL",  raw:"INDHOTEL.NS", market:"India",value:3115.0,  invested:875.0,   perf:256.0,qty:5,  avgBuy:175.0,  curPrice:623.0},
  {symbol:"WMT",       raw:"WMT",         market:"US",   value:2959.44, invested:1244.16, perf:137.9,qty:24, avgBuy:51.84,  curPrice:123.31},
  {symbol:"AAPL",      raw:"AAPL",        market:"US",   value:2602.9,  invested:1194.96, perf:117.8,qty:10, avgBuy:119.5,  curPrice:260.29},
  {symbol:"ETERNAL",   raw:"ETERNAL.NS",  market:"India",value:2349.1,  invested:2120.0,  perf:10.8, qty:10, avgBuy:212.0,  curPrice:234.91},
  {symbol:"TMCV",      raw:"TMCV.NS",     market:"India",value:1453.8,  invested:285.03,  perf:410.1,qty:3,  avgBuy:95.01,  curPrice:484.6},
  {symbol:"ARVIND",    raw:"ARVIND.NS",   market:"India",value:1382.2,  invested:1493.0,  perf:-7.4, qty:4,  avgBuy:373.25, curPrice:345.55},
  {symbol:"CDSL",      raw:"CDSL.NS",     market:"India",value:1227.7,  invested:1565.0,  perf:-21.6,qty:1,  avgBuy:1565.0, curPrice:1227.7},
  {symbol:"TMPV",      raw:"TMPV.NS",     market:"India",value:1056.9,  invested:629.97,  perf:67.8, qty:3,  avgBuy:209.99, curPrice:352.3},
  {symbol:"NATCOPHARM",raw:"NATCOPHARM.NS",market:"India",value:1020.7, invested:1429.0,  perf:-28.6,qty:1,  avgBuy:1429.0, curPrice:1020.7},
  {symbol:"KO",        raw:"KO",          market:"US",   value:385.15,  invested:285.12,  perf:35.1, qty:5,  avgBuy:57.02,  curPrice:77.03},
  {symbol:"AXP",       raw:"AXP",         market:"US",   value:307.21,  invested:162.78,  perf:88.7, qty:1,  avgBuy:162.78, curPrice:307.21},
  {symbol:"GOOGL",     raw:"GOOGL",       market:"US",   value:300.88,  invested:176.0,   perf:71.0, qty:1,  avgBuy:176.0,  curPrice:300.88},
  {symbol:"IBM",       raw:"IBM",         market:"US",   value:256.55,  invested:117.5,   perf:118.3,qty:1,  avgBuy:117.5,  curPrice:256.55},
  {symbol:"HBM",       raw:"HBM",         market:"US",   value:230.4,   invested:65.0,    perf:254.5,qty:10, avgBuy:6.5,    curPrice:23.04},
  {symbol:"XERS",      raw:"XERS",        market:"US",   value:114.76,  invested:44.84,   perf:155.9,qty:19, avgBuy:2.36,   curPrice:6.04},
  {symbol:"CPSEETF",   raw:"CPSEETF.NS",  market:"India",value:104.37,  invested:30.99,   perf:236.8,qty:1,  avgBuy:30.99,  curPrice:104.37},
  {symbol:"HUT",       raw:"HUT",         market:"US",   value:102.72,  invested:69.99,   perf:46.8, qty:2,  avgBuy:34.99,  curPrice:51.36},
  {symbol:"T",         raw:"T",           market:"US",   value:28.97,   invested:23.0,    perf:26.0, qty:1,  avgBuy:23.0,   curPrice:28.97},
];

const DIV_DATA = {
  "VEDL":    {yield:9.5, freq:"Quarterly",       annual:68.8},
  "HINDZINC":{yield:8.5, freq:"Interim+Final",   annual:43.0},
  "T":       {yield:6.5, freq:"Quarterly",       annual:1.11},
  "TECHM":   {yield:4.5, freq:"Annual",          annual:58.0},
  "INFY":    {yield:3.2, freq:"Interim+Final",   annual:42.0},
  "IBM":     {yield:3.2, freq:"Quarterly",       annual:6.68},
  "KO":      {yield:3.2, freq:"Quarterly",       annual:1.94},
  "ITC":     {yield:3.5, freq:"Annual",          annual:10.85},
  "TCS":     {yield:2.8, freq:"Quarterly",       annual:114.0},
  "NESTLEIND":{yield:2.0,freq:"Annual",          annual:290.0},
  "TATASTEEL":{yield:2.0,freq:"Annual",          annual:3.6},
  "SBIN":    {yield:2.0, freq:"Annual",          annual:13.7},
  "HINDUNILVR":{yield:1.5,freq:"Interim+Final",  annual:48.0},
  "BRITANNIA":{yield:1.5,freq:"Annual",          annual:100.0},
  "RELIANCE":{yield:0.5, freq:"Annual",          annual:10.0},
  "HDFCBANK":{yield:1.2, freq:"Annual",          annual:19.5},
  "AXP":     {yield:1.1, freq:"Quarterly",       annual:2.80},
  "TATACONSUM":{yield:1.0,freq:"Annual",         annual:8.25},
  "TATAPOWER":{yield:0.8,freq:"Annual",          annual:3.25},
  "ICICIBANK":{yield:0.8,freq:"Annual",          annual:8.0},
  "WMT":     {yield:1.0, freq:"Quarterly",       annual:0.83},
  "AAPL":    {yield:0.5, freq:"Quarterly",       annual:1.00},
  "LICI":    {yield:0.5, freq:"Annual",          annual:6.0},
  "TITAN":   {yield:0.5, freq:"Annual",          annual:22.5},
  "KOTAKBANK":{yield:0.1,freq:"Annual",          annual:2.0},
  "WIPRO":   {yield:0.2, freq:"Annual",          annual:1.0},
};

const TICKER_STATIC = [
  {lbl:"NIFTY 50",val:"24,141",chg:"+0.47%",pos:true},
  {lbl:"S&P 500",val:"5,308",chg:"-0.35%",pos:false},
  {lbl:"NASDAQ",val:"18,671",chg:"+0.23%",pos:true},
  {lbl:"GOLD",val:"$2,314",chg:"+0.82%",pos:true},
  {lbl:"USD/INR",val:"₹83.41",chg:"+0.02%",pos:true},
  {lbl:"CRUDE OIL",val:"$78.42",chg:"+1.12%",pos:true},
  {lbl:"SENSEX",val:"79,986",chg:"+0.42%",pos:true},
  {lbl:"SILVER",val:"$29.14",chg:"-0.23%",pos:false},
  {lbl:"EUR/USD",val:"1.0812",chg:"-0.08%",pos:false},
  {lbl:"BTC/USD",val:"$67,840",chg:"+2.41%",pos:true},
];

const INDICES_D = [
  {name:"NIFTY 50",mkt:"NSE",val:"24,141",chg:"+112",pct:"+0.47%",pos:true},
  {name:"S&P 500",mkt:"NYSE",val:"5,308",chg:"-18",pct:"-0.35%",pos:false},
  {name:"NASDAQ",mkt:"NASDAQ",val:"18,671",chg:"+43",pct:"+0.23%",pos:true},
  {name:"SENSEX",mkt:"BSE",val:"79,986",chg:"+332",pct:"+0.42%",pos:true},
  {name:"DOW JONES",mkt:"NYSE",val:"39,112",chg:"-89",pct:"-0.23%",pos:false},
  {name:"BANK NIFTY",mkt:"NSE",val:"51,342",chg:"+208",pct:"+0.41%",pos:true},
];
const COMM_D = [
  {name:"Gold",val:"$2,314.20",chg:"+0.82%",pos:true},
  {name:"Silver",val:"$29.14",chg:"-0.23%",pos:false},
  {name:"Crude Oil",val:"$78.42",chg:"+1.12%",pos:true},
  {name:"USD/INR",val:"₹83.41",chg:"+0.02%",pos:true},
  {name:"EUR/USD",val:"1.0812",chg:"-0.08%",pos:false},
];

// ── MARKETSTACK API CONFIG ────────────────────────────────────────
// Docs: https://docs.apilayer.com/marketstack/docs/marketstack-api-v2-v-2-0-0
// Auth: ?access_key=KEY | Rate limit: 5 req/sec | Batch all symbols in ONE call
const MS_KEY  = "91c1e764c754af6647615e61a5e677b9";
const MS_BASE = "https://api.marketstack.com/v2";

// Map internal symbols -> Marketstack ticker format
// US: plain. NSE India: SYMBOL.XNSE
const MS_SYMBOL_MAP = {
  "WMT":"WMT","AAPL":"AAPL","KO":"KO","AXP":"AXP","GOOGL":"GOOGL",
  "IBM":"IBM","HBM":"HBM","XERS":"XERS","HUT":"HUT","T":"T",
  "RELIANCE":"RELIANCE.XNSE","HDFCBANK":"HDFCBANK.XNSE","VBL":"VBL.XNSE",
  "VEDL":"VEDL.XNSE","TATATECH":"TATATECH.XNSE","DMART":"DMART.XNSE",
  "INFY":"INFY.XNSE","TITAN":"TITAN.XNSE","ICICIBANK":"ICICIBANK.XNSE",
  "BRITANNIA":"BRITANNIA.XNSE","LICI":"LICI.XNSE","WIPRO":"WIPRO.XNSE",
  "NYKAA":"NYKAA.XNSE","KOTAKBANK":"KOTAKBANK.XNSE","TATACONSUM":"TATACONSUM.XNSE",
  "NESTLEIND":"NESTLEIND.XNSE","TATASTEEL":"TATASTEEL.XNSE","SBIN":"SBIN.XNSE",
  "ASIANPAINT":"ASIANPAINT.XNSE","TATAELXSI":"TATAELXSI.XNSE","HINDZINC":"HINDZINC.XNSE",
  "TECHM":"TECHM.XNSE","IRCTC":"IRCTC.XNSE","TCS":"TCS.XNSE","SANSERA":"SANSERA.XNSE",
  "HINDUNILVR":"HINDUNILVR.XNSE","LTM":"LTM.XNSE","BAJAJHFL":"BAJAJHFL.XNSE",
  "ITC":"ITC.XNSE","ITCHOTELS":"ITCHOTELS.XNSE","IEX":"IEX.XNSE",
  "TATAPOWER":"TATAPOWER.XNSE","INDHOTEL":"INDHOTEL.XNSE","ETERNAL":"ETERNAL.XNSE",
  "TMCV":"TMCV.XNSE","ARVIND":"ARVIND.XNSE","CDSL":"CDSL.XNSE",
  "TMPV":"TMPV.XNSE","NATCOPHARM":"NATCOPHARM.XNSE","CPSEETF":"CPSEETF.XNSE",
};
// Reverse: "RELIANCE.XNSE" -> "RELIANCE"
const MS_REVERSE = Object.fromEntries(Object.entries(MS_SYMBOL_MAP).map(([k,v])=>[v,k]));

let heatChart = null;
let heatMkt   = 'all';

// ── BOOT ──────────────────────────────────────────────────────────
window.onload = () => {
  renderTicker(TICKER_STATIC);
  renderStats();
  renderIndices();
  renderComm();
  buildHeatmap('all');
  renderTable();
  renderDividends();
  updateTs();
};

// ── TICKER ───────────────────────────────────────────────────────
function renderTicker(items) {
  const d = [...items,...items];
  document.getElementById('tickerTrack').innerHTML = d.map(t =>
    `<span class="ti"><span class="ti-l">${t.lbl}</span><span class="ti-v">${t.val}</span><span class="ti-c ${t.pos?'pos':'neg'}">${t.pos?'▲':'▼'}${t.chg}</span></span>`
  ).join('');
}

// ── STATS ────────────────────────────────────────────────────────
function renderStats() {
  const indPF = PORTFOLIO.filter(p=>p.market==='India');
  const usPF  = PORTFOLIO.filter(p=>p.market==='US');
  const totI  = PORTFOLIO.reduce((a,p)=>a+p.invested,0);
  const totV  = PORTFOLIO.reduce((a,p)=>a+p.value,0);
  const totPL = totV - totI;
  const pct   = (totPL/totI*100).toFixed(1);
  const gainer = [...PORTFOLIO].sort((a,b)=>b.perf-a.perf)[0];
  document.getElementById('sTI').textContent    = fmtI(totI);
  document.getElementById('sTIsub').textContent = `${indPF.length} India + ${usPF.length} US`;
  document.getElementById('sCV').textContent    = fmtI(totV);
  const plEl = document.getElementById('sPL');
  plEl.textContent = `${totPL>=0?'+':''}${fmtI(totPL)}`;
  plEl.style.color = totPL>=0?'var(--green)':'var(--red)';
  document.getElementById('sPLsub').textContent = `${pct>=0?'+':''}${pct}% ROI`;
  document.getElementById('sTG').textContent    = gainer.symbol;
  document.getElementById('sTGsub').textContent = `+${gainer.perf}% return`;
  document.getElementById('sHC').textContent    = PORTFOLIO.length;
}

// ── INDICES / COMM ───────────────────────────────────────────────
function renderIndices() {
  document.getElementById('idxGrid').innerHTML = INDICES_D.map(i=>
    `<div class="idx-c"><div><div class="idx-n">${i.name} <span style="color:var(--t2);font-size:7.5px">${i.mkt}</span></div><div class="idx-v">${i.val}</div></div><div style="text-align:right"><div class="idx-cv ${i.pos?'pos':'neg'}">${i.chg}</div><div class="idx-cp ${i.pos?'pos':'neg'}">${i.pct}</div></div></div>`
  ).join('');
}
function renderComm() {
  document.getElementById('commGrid').innerHTML = COMM_D.map(c=>
    `<div class="comm-c"><div class="comm-n">${c.name}</div><div class="comm-v">${c.val}</div><div class="comm-ch ${c.pos?'pos':'neg'}">${c.pos?'▲':'▼'} ${c.chg}</div></div>`
  ).join('');
}

// ── HEATMAP ──────────────────────────────────────────────────────
function hmColor(perf) {
  if(!perf || Math.abs(perf)<0.5) return 'rgba(122,154,184,0.15)';
  return perf>0
    ? `rgba(16,185,129,${Math.min(.1+perf/90,.9)})`
    : `rgba(244,63,94,${Math.min(.1+Math.abs(perf)/90,.9)})`;
}

function setMkt(m, el) {
  heatMkt = m;
  document.querySelectorAll('.mkt-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  buildHeatmap(m);
}

function buildHeatmap(mkt) {
  const data = mkt==='all' ? PORTFOLIO : PORTFOLIO.filter(p=>p.market===mkt);
  const ctx  = document.getElementById('heatCanvas').getContext('2d');
  if (heatChart) { heatChart.destroy(); heatChart=null; }
  heatChart = new Chart(ctx, {
    type:'treemap',
    data:{datasets:[{
      label:'Portfolio',
      tree:data, key:'value',
      groups: mkt==='all' ? ['market','symbol'] : ['symbol'],
      spacing:3, borderWidth:0, borderRadius:8,
      backgroundColor: c => hmColor(c.dataset.data[c.dataIndex]?._data?.perf),
      labels:{
        display:true,
        color:['rgba(255,255,255,.92)','rgba(255,255,255,.5)'],
        font:[{family:"'Syne',sans-serif",size:13,weight:'700'},{family:"'IBM Plex Mono',monospace",size:9}],
        formatter: c => {
          const d=c.raw._data;
          if(!d?.symbol) return c.raw.g||'';
          return [d.symbol, `${d.perf>=0?'+':''}${d.perf}%`];
        }
      }
    }]},
    options:{
      plugins:{
        legend:{display:false},
        tooltip:{
          backgroundColor:'#0a1625',borderColor:'#1a3050',borderWidth:1,
          titleColor:'#ddeeff',bodyColor:'#7a9ab8',
          titleFont:{family:"'Syne',sans-serif",size:13,weight:'700'},
          bodyFont:{family:"'IBM Plex Mono',monospace",size:11},
          padding:14,
          callbacks:{
            title: items => { const d=items[0]?.raw?._data; return d?.symbol||items[0]?.raw?.g||''; },
            label: item => {
              const d = item.raw._data;
              // Group tiles (India/US headers) have no stock fields — guard all required props
              if (!d?.symbol || d.invested == null || d.value == null) return '';
              const c   = d.market === 'India' ? '₹' : '$';
              const pnl = (d.value || 0) - (d.invested || 0);
              const fmt = n => (n || 0).toLocaleString('en-IN', {maximumFractionDigits: 0});
              return [
                `Market:   ${d.market}`,
                `Value:    ${c}${fmt(d.value)}`,
                `Invested: ${c}${fmt(d.invested)}`,
                `P&L:      ${pnl >= 0 ? '+' : ''}${c}${fmt(Math.abs(pnl))}`,
                `Return:   ${d.perf >= 0 ? '+' : ''}${d.perf ?? 0}%`,
              ];
            }
          }
        }
      },
      maintainAspectRatio:false
    }
  });
}

// ── SCREENER TABLE ────────────────────────────────────────────────
function renderTable() {
  const q   = document.getElementById('searchInput').value.toLowerCase();
  const mf  = document.getElementById('mktFilter').value;
  const pf  = document.getElementById('perfFilter').value;
  const sc  = document.getElementById('sortCol').value;
  let rows  = PORTFOLIO.filter(p=>{
    if(q && !p.symbol.toLowerCase().includes(q)) return false;
    if(mf!=='all' && p.market!==mf) return false;
    if(pf==='gain' && p.perf<=0) return false;
    if(pf==='loss' && p.perf>=0) return false;
    if(pf==='big'  && p.perf<=50) return false;
    if(pf==='bigL' && p.perf>=-20) return false;
    return true;
  }).sort((a,b)=>{
    const av=sc==='pnl'?a.value-a.invested:sc==='perf'?a.perf:sc==='invested'?a.invested:a.value;
    const bv=sc==='pnl'?b.value-b.invested:sc==='perf'?b.perf:sc==='invested'?b.invested:b.value;
    return bv-av;
  });
  document.getElementById('rowCount').textContent = `${rows.length} of ${PORTFOLIO.length} stocks`;
  const maxPerf = Math.max(...PORTFOLIO.map(p=>Math.abs(p.perf)));
  document.getElementById('tblBody').innerHTML = rows.map(p=>{
    const c   = p.market==='India'?'₹':'$';
    const pnl = p.value-p.invested;
    const bW  = Math.min(Math.abs(p.perf)/maxPerf*100,100).toFixed(0);
    return `<tr>
      <td><div class="sym-cell"><strong>${p.symbol}</strong><span class="sym-badge ${p.market==='India'?'sb-in':'sb-us'}">${p.market==='India'?'NSE':'US'}</span></div></td>
      <td style="color:var(--t1)">${p.market}</td>
      <td>${p.qty}</td>
      <td>${c}${p.avgBuy.toLocaleString('en-IN',{maximumFractionDigits:2})}</td>
      <td style="font-weight:600">${c}${p.curPrice.toLocaleString('en-IN',{maximumFractionDigits:2})}</td>
      <td style="color:var(--t1)">${c}${p.invested.toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
      <td style="font-weight:600">${c}${p.value.toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
      <td class="${pnl>=0?'pos':'neg'}" style="font-weight:600">${pnl>=0?'+':''}${c}${Math.abs(pnl).toLocaleString('en-IN',{maximumFractionDigits:0})}</td>
      <td class="${p.perf>=0?'pos':'neg'}" style="font-weight:600">${p.perf>=0?'+':''}${p.perf}%</td>
      <td><div class="perf-bar"><div class="pb-track"><div class="pb-fill" style="width:${bW}%;background:${p.perf>=0?'var(--green)':'var(--red)'}"></div></div><span style="font-size:9px;color:var(--t1)">${bW}%</span></div></td>
    </tr>`;
  }).join('');
}

// ── DIVIDENDS ─────────────────────────────────────────────────────
function renderDividends() {
  const dH = PORTFOLIO.filter(p=>DIV_DATA[p.symbol]);
  const gH = PORTFOLIO.filter(p=>!DIV_DATA[p.symbol]);
  let totInc=0, wtY=0, totV=0;
  const INR_RATE = 83.41;
  dH.forEach(p=>{
    const dd=DIV_DATA[p.symbol];
    const inrFactor = p.market==='US' ? INR_RATE : 1;
    totInc += dd.annual * p.qty * inrFactor;
    wtY    += dd.yield * p.value;
    totV   += p.value;
  });
  const avgY   = (wtY/totV).toFixed(2);
  const bestH  = [...dH].sort((a,b)=>DIV_DATA[b.symbol].yield-DIV_DATA[a.symbol].yield)[0];
  const maxY   = Math.max(...Object.values(DIV_DATA).map(d=>d.yield));

  document.getElementById('dHCount').textContent     = dH.length;
  document.getElementById('dAvgYield').textContent   = avgY+'%';
  document.getElementById('totDivIncome').textContent = '~₹'+Math.round(totInc).toLocaleString('en-IN')+' / yr';
  document.getElementById('dBest').textContent       = bestH.symbol;
  document.getElementById('dBestSub').textContent    = DIV_DATA[bestH.symbol].yield+'% yield';

  const dCard = p => {
    const dd=DIV_DATA[p.symbol];
    const c=p.market==='India'?'₹':'$';
    const pnl=p.value-p.invested;
    const annInc=(dd.annual*p.qty).toFixed(0);
    const bW=(dd.yield/maxY*100).toFixed(0);
    return `<div class="div-c">
      <div class="div-sym">${p.symbol}</div>
      <div class="div-mkt">${p.market==='India'?'NSE':'NYSE'} · ${dd.freq}</div>
      <div class="div-row"><span>Div/Share</span><span class="div-val">${c}${dd.annual}</span></div>
      <div class="div-row"><span>Annual Income</span><span class="div-val pos">${c}${Number(annInc).toLocaleString()}</span></div>
      <div class="div-row"><span>Yield</span><span class="div-val" style="color:var(--amber)">${dd.yield}%</span></div>
      <div class="div-row"><span>Holding Value</span><span class="div-val">${c}${p.value.toLocaleString('en-IN',{maximumFractionDigits:0})}</span></div>
      <div class="div-row"><span>P&L</span><span class="div-val ${pnl>=0?'pos':'neg'}">${pnl>=0?'+':''}${c}${Math.abs(pnl).toLocaleString('en-IN',{maximumFractionDigits:0})}</span></div>
      <div class="div-yield-bar"><div class="div-yield-fill" style="width:${bW}%"></div></div>
    </div>`;
  };
  const gCard = p => {
    const c=p.market==='India'?'₹':'$';
    const pnl=p.value-p.invested;
    return `<div class="div-c" style="">
      <div class="div-sym">${p.symbol}</div>
      <div class="div-mkt">${p.market==='India'?'NSE':'NYSE'} · Growth</div>
      <div class="div-row"><span>Invested</span><span class="div-val">${c}${p.invested.toLocaleString('en-IN',{maximumFractionDigits:0})}</span></div>
      <div class="div-row"><span>Cur Value</span><span class="div-val">${c}${p.value.toLocaleString('en-IN',{maximumFractionDigits:0})}</span></div>
      <div class="div-row"><span>P&L</span><span class="div-val ${pnl>=0?'pos':'neg'}">${pnl>=0?'+':''}${c}${Math.abs(pnl).toLocaleString('en-IN',{maximumFractionDigits:0})}</span></div>
      <div class="div-row"><span>Return</span><span class="div-val ${p.perf>=0?'pos':'neg'}">${p.perf>=0?'+':''}${p.perf}%</span></div>
      <div class="div-yield-bar"><div class="div-yield-fill" style="width:100%;background:linear-gradient(90deg,var(--blue),var(--cyan))"></div></div>
    </div>`;
  };

  document.getElementById('divGrid').innerHTML   = dH.map(dCard).join('');
  document.getElementById('noDivGrid').innerHTML = gH.map(gCard).join('');
}

// ── MARKETSTACK LIVE REFRESH ─────────────────────────────────────
// Single batched request — all symbols in ONE call, no looping delays needed
// EOD Latest endpoint: GET /v2/eod/latest?symbols=A,B,C&access_key=KEY
// Response: { data: [{ symbol, open, close, high, low, date, exchange }] }

function showLoader(msg) {
  const el = document.getElementById('globalLoader');
  document.getElementById('loaderMsg').textContent = msg;
  el.style.display = 'flex';
}
function hideLoader() {
  document.getElementById('globalLoader').style.display = 'none';
}

async function refreshLive() {
  const btn = document.getElementById('refBtn');
  btn.disabled = true;
  btn.textContent = '⟳ LOADING…';
  showLoader('FETCHING ALL HOLDINGS…');

  try {
    // Build comma-separated list of ALL mapped symbols in one shot
    const allMsSymbols = PORTFOLIO
      .map(p => MS_SYMBOL_MAP[p.symbol])
      .filter(Boolean)
      .join(',');

    const url = `${MS_BASE}/eod/latest?access_key=${MS_KEY}&symbols=${allMsSymbols}&limit=100`;
    const r   = await fetch(url);

    // Check HTTP-level errors first (429 quota, 401 bad key, 403 plan restricted)
    if (!r.ok) {
      const errJson = await r.json().catch(()=>({}));
      const errType = errJson?.error?.type || r.status;
      const errMsg  = errJson?.error?.message || r.statusText;
      console.error('Marketstack HTTP error:', r.status, errMsg);

      if (r.status === 429) {
        setBtn('⚠ QUOTA EXCEEDED', 'var(--amber)', 6000);
      } else if (r.status === 401) {
        setBtn('⚠ INVALID API KEY', 'var(--red)', 5000);
      } else if (r.status === 403) {
        setBtn('⚠ PLAN RESTRICTED', 'var(--amber)', 5000);
      } else {
        setBtn(`⚠ ERROR ${r.status}`, 'var(--red)', 4000);
      }
      return;
    }

    const json = await r.json();

    // Validate response shape
    if (!json.data || !Array.isArray(json.data) || json.data.length === 0) {
      console.warn('Marketstack: empty or unexpected response', json);
      setBtn('⚠ NO DATA RETURNED', 'var(--amber)', 4000);
      return;
    }

    // Apply prices to PORTFOLIO
    let updated = 0;
    json.data.forEach(item => {
      const internalSym = MS_REVERSE[item.symbol] || item.symbol.replace('.XNSE','');
      const idx = PORTFOLIO.findIndex(p => p.symbol === internalSym);
      if (idx === -1 || !item.close) return;

      const np = parseFloat(item.close);
      const op = PORTFOLIO[idx].curPrice;
      if (!np || np <= 0) return;

      PORTFOLIO[idx].curPrice = np;
      PORTFOLIO[idx].value    = parseFloat((np * PORTFOLIO[idx].qty).toFixed(2));
      PORTFOLIO[idx].perf     = parseFloat(((np - PORTFOLIO[idx].avgBuy) / PORTFOLIO[idx].avgBuy * 100).toFixed(1));
      if (np !== op) flash(np >= op);
      updated++;
    });

    console.log(`Marketstack: updated ${updated}/${PORTFOLIO.length} holdings`);

    if (updated > 0) {
      renderStats();
      buildHeatmap(heatMkt);
      renderTable();
      renderDividends();
      setBtn(`✓ ${updated} HOLDINGS UPDATED`, 'var(--green)', 4000);
    } else {
      setBtn('⚠ PRICES UNCHANGED', 'var(--amber)', 3000);
    }

  } catch(e) {
    console.error('Marketstack fetch failed:', e);
    setBtn('⚠ NETWORK ERROR', 'var(--red)', 4000);
  } finally {
    hideLoader();
    updateTs();
  }
}

function setBtn(label, color, resetAfter) {
  const btn = document.getElementById('refBtn');
  btn.textContent       = label;
  btn.style.color       = color;
  btn.style.borderColor = color;
  setTimeout(() => {
    btn.textContent       = '⟳ REFRESH LIVE';
    btn.style.color       = '';
    btn.style.borderColor = '';
    btn.disabled          = false;
  }, resetAfter);
}

function flash(pos) {
  const el = document.getElementById('tickerTrack');
  el.classList.remove('fg','fr'); void el.offsetWidth;
  el.classList.add(pos?'fg':'fr');
  setTimeout(()=>el.classList.remove('fg','fr'),600);
}

// ── TABS ──────────────────────────────────────────────────────────
function switchTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id==='tab-'+name));
}

// ── UTILS ─────────────────────────────────────────────────────────
function fmtI(n) {
  const a = Math.abs(n);
  const s = n<0?'-':'';
  if(a>=1e7) return s+'₹'+(a/1e7).toFixed(2)+'Cr';
  if(a>=1e5) return s+'₹'+(a/1e5).toFixed(2)+'L';
  return s+'₹'+a.toLocaleString('en-IN',{maximumFractionDigits:0});
}
function updateTs() {
  document.getElementById('tsLabel').textContent = new Date().toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})+' · ⬤ LIVE';
}

// cosmetic flash ticks
setInterval(()=>{
  const c=[...document.querySelectorAll('.idx-c,.comm-c')];
  if(!c.length) return;
  const el=c[Math.floor(Math.random()*c.length)];
  const cls=Math.random()>.45?'fg':'fr';
  el.classList.add(cls); setTimeout(()=>el.classList.remove(cls),600);
},2800);
setInterval(updateTs,60000);
