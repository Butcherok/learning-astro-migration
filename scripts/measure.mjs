import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'fs';
const [,, base, out] = process.argv;
const pages = ['index.html','services.html','pricing.html','about.html','contact.html'];
const chrome = await chromeLauncher.launch({chromePath:'/opt/pw-browsers/chromium',chromeFlags:['--headless','--no-sandbox']});
const res = {};
for (const form of ['mobile','desktop']) {
  res[form] = {};
  for (const p of pages) {
    const runs = [];
    for (let i=0;i<3;i++){
      const r = await lighthouse(base+'/'+(p==='index.html'&&process.env.ROOT?'':p), {port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo'],...(form==='desktop'?{formFactor:'desktop',screenEmulation:{mobile:false,width:1350,height:940,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1}}:{})});
      const l=r.lhr, a=l.audits;
      runs.push({perf:Math.round(l.categories.performance.score*100),a11y:Math.round(l.categories.accessibility.score*100),bp:Math.round(l.categories['best-practices'].score*100),seo:Math.round(l.categories.seo.score*100),
        lcp:a['largest-contentful-paint'].numericValue,cls:a['cumulative-layout-shift'].numericValue,tbt:a['total-blocking-time'].numericValue,
        bytes:a['total-byte-weight'].numericValue,reqs:a['network-requests'].details.items.length});
    }
    runs.sort((x,y)=>x.perf-y.perf); res[form][p]=runs[1]; // median by perf
    console.error(form,p,JSON.stringify(runs[1]));
  }
}
fs.writeFileSync(out,JSON.stringify(res,null,1));
await chrome.kill();
