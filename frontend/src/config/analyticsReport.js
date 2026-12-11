// Report graphics are self-contained SVG: no tiles, remote fonts or account identities.
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = value => value == null ? 'Unavailable' : Number(value).toLocaleString('en-ZA');
const count = value => Math.max(0, Number(value) || 0);
const short = (value, limit = 60) => String(value ?? 'Unknown / local').length > limit ? String(value).slice(0, limit - 1) + '…' : String(value ?? 'Unknown / local');
const text = (x, y, value, size = 20, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" ${extra}>${escapeHtml(value)}</text>`;
const colour = '#17594b';
export function countryName(code) {
  if (!code) return 'Unknown / local';
  try { return new Intl.DisplayNames(['en'], {type:'region'}).of(code); } catch { return String(code); }
}
function frame(report, title, subtitle, body, note = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img" aria-label="${escapeHtml(title)}"><title>${escapeHtml(title)}</title><desc>${escapeHtml(subtitle + '. ' + note)}</desc><rect width="1200" height="750" fill="white"/><g font-family="Arial, Helvetica, sans-serif" fill="#173c34">${text(48,40,'SARVA · PLATFORM ANALYTICS',17,'letter-spacing="2"')}${text(48,83,title,32,'font-weight="700"')}${text(48,117,subtitle,18)}${body}<path d="M48 678H1152" stroke="#cddbd6"/>${text(48,704,`${report.from} – ${report.to} inclusive · SAST (UTC+02:00)`,16)}${text(48,733,note || 'Tracked activity; events and network identifiers are not unique people.',15)}</g></svg>`;
}
function emptyBody(rows) {
  return rows == null ? 'Data unavailable — not counted as zero.' : 'No recorded activity in this period.';
}
export function barGraphic(report, title, subtitle, rows, field, note) {
  if (!rows?.length) return frame(report,title,subtitle,text(48,250,emptyBody(rows),24),note);
  const list = [...rows].sort((a,b) => count(b[field]) - count(a[field])).slice(0,10);
  const max = Math.max(1,...list.map(r => count(r[field])));
  const step = 48, left = 445, width = 595;
  const body = list.map((r,i) => {
    const y = 157 + i * step, value = count(r[field]);
    return `<g><title>${escapeHtml(r.label)}: ${value}</title>${text(48,y+24,short(r.label,47),18)}<rect x="${left}" y="${y}" width="${value/max*width}" height="32" rx="4" fill="${colour}"/>${text(left+value/max*width+10,y+24,num(value),18)}</g>`;
  }).join('');
  return frame(report,title,subtitle,body,note);
}
export function dailyGraphic(report) {
  const rows = report.data.daily;
  if (!rows?.length) return frame(report,'Daily page views','Page-view events per South African calendar day',text(48,250,emptyBody(rows),24));
  const top = Math.max(1,...rows.map(r => count(r.count))), x0=110,y0=160,w=1000,h=420;
  const xy = rows.map((r,i) => [x0+(rows.length===1?w/2:i*w/(rows.length-1)), y0+h-count(r.count)/top*h]);
  let body = '';
  for (let i=0;i<=4;i++) {
    const y=y0+h-i*h/4;
    body+=`<path d="M${x0} ${y}H${x0+w}" stroke="#e3ebe7"/>`+text(92,y+6,Math.round(top*i/4).toLocaleString('en-ZA'),17,'text-anchor="end"');
  }
  body+=`<path d="M${xy.map(p=>p.join(',')).join(' L')}" fill="none" stroke="${colour}" stroke-width="4" stroke-linejoin="round"/>`;
  if(rows.length<=31) body+=xy.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${colour}"/>`).join('');
  const indexes = [...new Set(Array.from({length:Math.min(7,rows.length)},(_,i)=>Math.round(i*(rows.length-1)/Math.max(1,Math.min(7,rows.length)-1))))];
  body+=indexes.map(i=>text(xy[i][0],620,rows[i].label.slice(5),17,'text-anchor="middle"')).join('');
  return frame(report,'Daily page views','Page-view events per South African calendar day',body,'Zero days are included. The current day may be incomplete; unavailable data is not zero.');
}
export function globalGraphic(report, landPath = '') {
  const rows=report.data.globalViews, totals=report.data.geoTotals?.[0];
  let body=`<rect x="100" y="145" width="1000" height="500" rx="8" fill="#edf4f6"/>`;
  for(let lon=-120;lon<=120;lon+=60) body+=`<path d="M${100+(lon+180)/360*1000} 145V645" stroke="#d9e6e7"/>`;
  for(let lat=-60;lat<=60;lat+=30) body+=`<path d="M100 ${145+(90-lat)/180*500}H1100" stroke="#d9e6e7"/>`;
  if(landPath) body+=`<path d="${landPath}" transform="translate(100 145)" fill="#d8e3dc" stroke="#9eb7a9" stroke-width="0.65" fill-rule="evenodd"/>`;
  const valid=(rows||[]).filter(r=>r.latitude!=null&&r.longitude!=null&&Number.isFinite(Number(r.latitude))&&Number.isFinite(Number(r.longitude))&&Math.abs(Number(r.latitude))<=90&&Math.abs(Number(r.longitude))<=180&&count(r.views)>0);
  const max=Math.max(1,...valid.map(r=>count(r.views)));
  // Largest circles first so a smaller nearby group remains visible.
  body+=valid.sort((a,b)=>count(b.views)-count(a.views)).map(r=>{
    const x=100+(Number(r.longitude)+180)/360*1000,y=145+(90-Number(r.latitude))/180*500,radius=Math.max(2,22*Math.sqrt(count(r.views)/max));
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#197565" fill-opacity="0.60" stroke="white" stroke-width="1.2"><title>${escapeHtml(countryName(r.country))}: ${count(r.views)} page views (approximate location)</title></circle>`;
  }).join('');
  body+=text(110,171,`Mapped views: ${num(totals?.mapped)} · Unmapped views: ${num(totals?.unmapped)}`,16);
  if(rows==null||!valid.length) body+=text(600,400,emptyBody(rows),23,'text-anchor="middle"');
  body+=text(1080,637,`Largest circle: ${num(valid.length?max:0)} views`,15,'text-anchor="end"');
  return frame(report,'Global page-view reach','Approximate IP-based locations · circles scale with views (minimum visible size)',body,`Natural Earth land · Locations are approximate; VPNs affect geography.${report.limits?.globalViewsTruncated?' Top 1,000 location groups only.':''}`);
}
export function stakeholderFigures(report, landPath='') {
  const d=report.data;
  const countries=d.countries?.map(r=>({...r,label:countryName(r.label)}));
  return [
    {id:'daily-page-views',title:'Daily page views',svg:dailyGraphic(report)},
    {id:'top-pages',title:'Top pages',svg:barGraphic(report,'Top pages','Most-viewed paths · top 10',d.pages,'count','Counts are page-view events, not unique visitors.')},
    {id:'top-referrers',title:'Top referrers',svg:barGraphic(report,'Top referring sources','First recorded entry per browser-tab session in this period · top 10',d.referrals,'entries','Direct / internal / unavailable combines missing and internal arrival sources.')},
    {id:'global-views',title:'Global views map',svg:globalGraphic(report,landPath)},
    {id:'countries',title:'Countries',svg:barGraphic(report,'Page views by country','Top 10, including unknown / local where recorded',countries,'views','Approximate IP-based geography; country views do not count individual people.')},
    {id:'maps-resources',title:'Maps and resources',svg:barGraphic(report,'Most-used maps and resources','Recorded selections / opens · top 10 of up to 20 ranked rows',d.mapResources?.map(r=>({...r,label:`${r.label} · ${r.action}`})),'events','Interaction events, not unique users. Distinct accounts must not be summed across groups.')},
    {id:'devices',title:'Devices',svg:barGraphic(report,'Page views by device','Device categories inferred from the browser user agent',d.devices?.reduce((a,r)=>{const row=a.find(x=>x.label===r.device);if(row)row.views+=count(r.views);else a.push({label:r.device,views:count(r.views)});return a;},[]),'views','Inferred categories can include automated or unknown traffic.')},
  ];
}
export function stakeholderMetrics(report) {
  const d=report.data,u=d.usage?.[0];
  return [['Page views (events)',u?.views],['Browser-tab sessions',u?.sessions],['Active signed-in accounts',u?.active_accounts],['New registrations',d.registrations?.[0]?.count],['Unique IP identifiers',u?.unique_ips],['Countries with views',d.countries==null?null:d.countries.filter(r=>r.label&&count(r.views)>0).length],['Catalogue searches',d.searches?.[0]?.total],['Download-link clicks',u?.downloads]];
}
export function aggregateReport(report) {
  // Explicit allowlist: never export user names, user IDs, event histories or search text.
  const keys=['usage','registrations','daily','pages','referrals','countries','globalViews','geoTotals','mapResources','devices','searches'];
  return {...report,data:Object.fromEntries(keys.map(k=>[k,report.data[k]??null]))};
}
export function stakeholderHtml(report, figures) {
  const safe=aggregateReport(report), e=escapeHtml;
  const metrics=stakeholderMetrics(report).map(([label,value])=>`<div><span>${e(label)}</span><strong>${e(num(value))}</strong></div>`).join('');
  const tables=Object.entries(safe.data).filter(([,rows])=>Array.isArray(rows)&&rows.length).map(([key,rows])=>{
    const fields=Object.keys(rows[0]);
    return `<section class="data"><h2>${e(key)}</h2><table><thead><tr>${fields.map(f=>`<th>${e(f)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${fields.map(f=>`<td>${e(r[f]??'Unavailable')}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;
  }).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>SARVA stakeholder report ${e(report.from)} to ${e(report.to)}</title><style>body{font:15px Arial,sans-serif;color:#173c34;max-width:1200px;margin:32px auto;padding:0 24px}h1{font-size:34px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.metrics div{padding:18px;background:#eef5f0;border:1px solid #d1ded6}.metrics strong{display:block;font-size:30px;margin-top:8px}p{line-height:1.6}.figure{break-inside:avoid;margin:32px 0}.figure svg{width:100%;height:auto}table{width:100%;border-collapse:collapse;font-size:12px}td,th{padding:8px;border:1px solid #d5e2da;text-align:left;overflow-wrap:anywhere}.data{break-inside:auto}thead{display:table-header-group}@media(max-width:650px){.metrics{grid-template-columns:1fr 1fr}}@media print{@page{size:A4 landscape;margin:12mm}body{margin:0;padding:0}.figure{break-before:page}.figure svg{max-height:175mm}tr{break-inside:avoid}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style></head><body><h1>SARVA stakeholder activity report</h1><p>${e(report.from)} through ${e(report.to)}, inclusive · SAST (UTC+02:00)<br>Generated ${e(report.generatedAt)}</p><div class="metrics">${metrics}</div><p>This report uses aggregate tracked activity for the applied dates. Audience-explorer filters do not apply. No account names or individual activity histories are included.</p><p><strong>Interpretation:</strong> Page views and interaction counts are events. Sessions identify browser-tab visits; IP hashes identify network addresses; neither measures unique people. Active accounts are distinct tracked signed-in accounts, excluding anonymous and untracked use. Downloads are link clicks, not completed transfers. Privacy settings, automated traffic and missing referrers affect coverage. The current day may be incomplete. Geographic locations are approximate and unknown/local views remain in totals. Ranked figures show their limits; the tables retain the available ranked rows.</p><p>Unavailable datasets: ${e(report.unavailable?.join(', ')||'None reported')}. Location groups: ${report.limits?.globalViewsTruncated?'top 1,000 (truncated)':'up to 1,000'}. Missing data is unavailable, not zero.</p>${figures.map(f=>`<section class="figure">${f.svg}</section>`).join('')}<h1>Supporting aggregate tables</h1>${tables}</body></html>`;
}
export function downloadBlob(blob, name) {
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export async function pngBlob(svg, width=3600) {
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  try {
    const img=new Image();img.decoding='async';await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Could not render graphic'));img.src=url;});
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*750/1200);
    const context=canvas.getContext('2d');if(!context)throw Error('PNG export is unavailable in this browser');
    context.fillStyle='white';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(img,0,0,canvas.width,canvas.height);
    return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG export failed')),'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
// Store-only ZIP avoids a large runtime dependency. Files are small UTF-8 SVG/HTML/CSV.
export function zipFiles(files) {
  const encoder=new TextEncoder(),parts=[],central=[];let offset=0;
  const crc=bytes=>{let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;};
  for(const [name,content] of files) {
    const n=encoder.encode(name),b=encoder.encode(content),sum=crc(b),header=new Uint8Array(30+n.length),v=new DataView(header.buffer);
    v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,sum,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);header.set(n,30);
    const c=new Uint8Array(46+n.length),cv=new DataView(c.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,sum,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);c.set(n,46);
    parts.push(header,b);central.push(c);offset+=header.length+b.length;
  }
  const size=central.reduce((s,b)=>s+b.length,0),end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);
  return new Blob([...parts,...central,end],{type:'application/zip'});
}
