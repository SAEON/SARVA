import { useMemo, useState } from 'react';
import world from '../config/analyticsWorld.json';
import { reportCsv } from '../config/analyticsCsv';
import { reportText } from '../config/analyticsText';
import { aggregateReport, downloadBlob, pngBlob, stakeholderFigures, stakeholderHtml, stakeholderMetrics, zipFiles } from '../config/analyticsReport';

export default function AnalyticsReport({ report }) {
  const figures = useMemo(() => stakeholderFigures(report, world.path), [report]);
  const [selected, setSelected] = useState(0);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const stem = `sarva-analytics-${report.from}-${report.to}`;
  const html = () => stakeholderHtml(report, figures);
  function print() {
    const iframe = document.createElement('iframe');
    iframe.title = 'Printable stakeholder report';
    iframe.style.cssText = 'position:fixed;width:1px;height:1px;left:-10000px;border:0';
    iframe.onload = () => {
      iframe.contentWindow.addEventListener('afterprint', () => iframe.remove(), { once: true });
      iframe.contentWindow.focus(); iframe.contentWindow.print();
    };
    iframe.srcdoc = html(); document.body.appendChild(iframe);
  }
  function pack() {
    const safe = aggregateReport(report);
    downloadBlob(zipFiles([
      ['report.html', html()], ['aggregate-data.csv', reportCsv(safe)],
      ['summary.txt', reportText(safe)], ...figures.map(f => [`graphics/${f.id}.svg`, f.svg]),
    ]), `${stem}.zip`);
    setStatus('Report pack downloaded. Open report.html to print or save as PDF.');
  }
  async function png() {
    setBusy(true); setStatus('Rendering high-resolution PNG…');
    try { downloadBlob(await pngBlob(figures[selected].svg), `${stem}-${figures[selected].id}.png`); setStatus('PNG downloaded at 3600 × 2250 pixels.'); }
    catch (error) { setStatus(error.message); }
    finally { setBusy(false); }
  }
  return <section className="analytics-panel analytics-stakeholder">
    <h2>Download analytics for your report</h2>
    <p>Stakeholder-ready charts and aggregate tables for {report.from} through {report.to}, inclusive, in SAST. The audience explorer’s separate filters do not apply.</p>
    <div className="analytics-report-actions">
      <button className="analytics-export-primary" onClick={pack}>Download report pack (.zip)</button>
      <button onClick={print}>Print / save stakeholder PDF</button>
      <button onClick={() => downloadBlob(new Blob([html()], { type: 'text/html;charset=utf-8' }), `${stem}.html`)}>Download printable report / PDF source</button>
    </div>
    <p className="analytics-meta">Open the downloaded HTML report and use Print → Save as PDF. The pack includes editable SVG graphics, CSV tables and a text summary; no account names or individual histories.</p>
    <div className="analytics-export-metrics">{stakeholderMetrics(report).slice(0, 6).map(([label, value]) => <div key={label}><span>{label}</span><strong>{value == null ? 'Unavailable' : Number(value).toLocaleString('en-ZA')}</strong></div>)}</div>
    <label>Preview a report graphic<select value={selected} onChange={e => setSelected(Number(e.target.value))}>{figures.map((f, i) => <option key={f.id} value={i}>{f.title}</option>)}</select></label>
    <div className="analytics-export-preview" dangerouslySetInnerHTML={{ __html: figures[selected].svg }} />
    <div className="analytics-report-actions"><button disabled={busy} onClick={png}>Download high-resolution PNG</button><button onClick={() => downloadBlob(new Blob([figures[selected].svg], { type: 'image/svg+xml;charset=utf-8' }), `${stem}-${figures[selected].id}.svg`)}>Download editable SVG</button></div>
    <p className="analytics-meta">Views and interactions count events. Sessions and IP identifiers are not unique people. Geographic locations are approximate; unknown locations stay in totals. Missing data is marked unavailable. Today may be incomplete.</p>
    <p role="status">{status}</p>
  </section>;
}
