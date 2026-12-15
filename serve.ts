import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./game/',import.meta.url));
const mime:Record<string,string>={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
createServer(async(req,res)=>{try{const path=normalize(decodeURIComponent(new URL(req.url||'/', 'http://localhost').pathname)).replace(/^[/\\]+/,'');const file=join(root,path||'index.html');if(!file.startsWith(root))throw Error('bad path');res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file))}catch{res.statusCode=404;res.end('Not found')}}).listen(8080);
