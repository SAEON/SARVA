import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregateReport, dailyGraphic, globalGraphic, stakeholderFigures, stakeholderHtml, stakeholderMetrics, zipFiles } from '../src/config/analyticsReport.js';
const report = {from:'2026-12-01',to:'2026-12-11',generatedAt:'2026-12-11T10:00:00Z',unavailable:[],data:{
 usage:[{views:10,sessions:3,active_accounts:2,unique_ips:3,downloads:1}],registrations:[{count:1}],
 daily:[{label:'2026-12-01',count:0},{label:'2026-12-02',count:10}],
 pages:[{label:'/<script>alert(1)</script>',count:10}],referrals:[{label:'example.org',entries:3}],
 countries:[{label:'ZA',views:8},{label:null,views:2}],globalViews:[{latitude:0,longitude:0,country:'ZA',views:8},{latitude:null,longitude:null,views:2},{latitude:200,longitude:20,views:2}],geoTotals:[{mapped:8,unmapped:2}],
 mapResources:[],devices:[],searches:[{total:2}],users:[{email:'private@example.org'}],activity:[{user_id:42}],
}};
test('export escapes labels and excludes individual histories',()=>{
 const figures=stakeholderFigures(report);
 const html=stakeholderHtml(report,figures);
 assert.equal(figures.length,7);assert.ok(html.includes('&lt;script&gt;'));
 assert.ok(!html.includes('<script>'));assert.ok(!html.includes('private@example.org'));
 assert.ok(!JSON.stringify(aggregateReport(report)).includes('user_id'));
 assert.ok(html.includes('SAST'));assert.ok(html.includes('2026-12-01'));
});
test('map retains zero coordinates, excludes invalid points, preserves unmapped totals',()=>{
 const svg=globalGraphic(report);
 assert.equal((svg.match(/<circle /g)||[]).length,1);
 assert.ok(svg.includes('cx="600"'));assert.ok(svg.includes('Unmapped views: 2'));
 assert.equal(stakeholderMetrics(report).find(r=>r[0]==='Countries with views')[1],1);
});
test('missing and empty datasets are different; one-day and full-year charts remain finite',()=>{
 assert.ok(dailyGraphic({...report,data:{daily:null}}).includes('Data unavailable'));
 assert.ok(dailyGraphic({...report,data:{daily:[]}}).includes('No recorded activity'));
 for(const length of [1,366]){
  const svg=dailyGraphic({...report,data:{daily:Array.from({length},()=>({label:'2026-12-01',count:0}))}});
  assert.ok(!/NaN|Infinity/.test(svg));assert.ok(svg.includes('Zero days'));
 }
});
test('ZIP contains UTF-8 files with correct directory offsets',async()=>{
 const bytes=new Uint8Array(await zipFiles([['report.html','Résumé SARVA'],['graphics/test.svg','<svg/>']]).arrayBuffer());
 const view=new DataView(bytes.buffer);assert.equal(view.getUint32(0,true),0x04034b50);
 const end=bytes.length-22;assert.equal(view.getUint32(end,true),0x06054b50);
 assert.equal(view.getUint16(end+10,true),2);
 assert.equal(view.getUint32(view.getUint32(end+16,true),true),0x02014b50);
});
