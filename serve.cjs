// Anteprima locale. GitHub Pages pubblica soltanto dist/.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {execFile} = require('node:child_process');
const root = fs.realpathSync(path.join(__dirname,'dist'));
const host = '127.0.0.1';
const port = 4173;
const address = 'http://' + host + ':' + port;
const types = {
  html:'text/html; charset=utf-8', js:'text/javascript; charset=utf-8', css:'text/css; charset=utf-8',
  png:'image/png', jpg:'image/jpeg', webp:'image/webp', svg:'image/svg+xml', pdf:'application/pdf',
  woff:'font/woff', woff2:'font/woff2', ttf:'font/ttf'
};
const server = http.createServer((req,res)=>{
  if(req.headers.host !== host+':'+port || !['GET','HEAD'].includes(req.method)){
    res.writeHead(403).end();
    return;
  }
  try {
    const name = decodeURIComponent(new URL(req.url,address).pathname).slice(1) || 'index.html';
    if(name.includes(':'))throw Error();
    const file = fs.realpathSync(path.resolve(root,name));
    const type = types[path.extname(file).slice(1).toLowerCase()];
    if(!file.startsWith(root+path.sep) || !type || !fs.statSync(file).isFile())throw Error();
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache',
      'Referrer-Policy':'strict-origin-when-cross-origin','X-Cataclysm':'preview'});
    if(req.method==='HEAD')return res.end();
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
});
function openQuiz(){
  const url = address+'/#esercizi/mondiali-2024';
  console.log(url);
  if(process.argv.includes('--open'))execFile('explorer.exe',[url]);
}
server.on('error',err=>{
  if(err.code!=='EADDRINUSE')throw err;
  http.get(address,res=>{
    res.resume();
    if(res.headers['x-cataclysm']==='preview')return openQuiz();
    console.error('La porta 4173 è già in uso da un’altra applicazione.');
    process.exitCode=1;
  });
});
server.listen(port,host,()=>{
  console.log('Lascia aperta questa finestra durante gli esercizi. Per terminare premi Ctrl+C.');
  openQuiz();
});
