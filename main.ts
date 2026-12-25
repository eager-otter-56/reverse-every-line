const fs=require('fs');
const inputDir='/input';
const outputDir='/output';
const files=fs.readdirSync(inputDir);
const inFile=files.find(f=>f.endsWith('.in'));
if(!inFile){process.exit(0);}
const id=inFile.replace(/\.in$/,'');
const inputPath=inputDir+'/'+inFile;
const outputPath=outputDir+'/'+id+'.out';
const buf=fs.readFileSync(inputPath);
if(buf.length===0){fs.writeFileSync(outputPath,Buffer.alloc(0));process.exit(0);}
const str=buf.toString('utf8');
let lines=str.split('\n');
if(str.endsWith('\n')){lines.pop();}
const outBuf=lines.map(l=>{return [...l].reverse().join('')+'\n'}).join('');
fs.writeFileSync(outputPath,outBuf,'utf8');
