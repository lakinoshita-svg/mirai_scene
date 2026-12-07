import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

// 写真は拡大表示の読める画質を残す。上限を超えた素材だけ、用途と圧縮設定を見直す。
const maximumBytes = 400 * 1024;
const directory = path.resolve('public/assets');
const entries = [];
for (const entry of fs.readdirSync(directory, {recursive:true, withFileTypes:true})) {
  if (!entry.isFile() || !/\.(?:png|jpe?g|webp|svg)$/i.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const metadata = await sharp(file).metadata();
  const bytes = fs.statSync(file).size;
  entries.push({path:path.relative(path.resolve('public'),file).split(path.sep).join('/'),bytes,width:metadata.width,height:metadata.height,format:metadata.format});
}
const oversized = entries.filter(entry=>entry.bytes>maximumBytes);
const report = {maximumBytes,assetCount:entries.length,totalBytes:entries.reduce((sum,entry)=>sum+entry.bytes,0),oversized,entries:entries.sort((a,b)=>b.bytes-a.bytes)};
fs.mkdirSync('outputs/operations',{recursive:true});
fs.writeFileSync('outputs/operations/imageDelivery.json',JSON.stringify(report,null,2)+'\n');
console.log(`画像${report.assetCount}点・合計${(report.totalBytes/1048576).toFixed(2)}MiB・1点の上限400KiB。`);
if (oversized.length) {
  for (const entry of oversized) console.error(`${entry.path}: ${(entry.bytes/1024).toFixed(0)}KiB`);
  process.exitCode = 1;
}
