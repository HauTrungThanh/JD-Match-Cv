/** Render the illustrative async-report workflow with unmodified official AWS SVGs.
 * Requires Node.js and sharp. Run with sharp on the Node module path.
 * Icon provenance and hashes are recorded in aws-icons-source.json.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = __dirname;
const W = 1920, H = 1080;
const ink = '#232f3e', muted = '#526172', blue = '#147eba';
const parts = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="2160" viewBox="0 0 ${W} ${H}">`,
  '<title>Luồng xuất báo cáo bất đồng bộ trên AWS</title>',
  '<desc>API Gateway gọi Lambda API, ghi job vào DynamoDB. Streams qua Lambda publisher phát sang SQS. Lambda worker ghi file S3 rồi cập nhật job. GSI phục vụ danh sách, bảng gốc phục vụ đọc trạng thái. CloudWatch theo dõi toàn luồng. Sơ đồ thiết kế minh họa.</desc>',
  '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#232f3e"/></marker><marker id="async" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#147eba"/></marker></defs>',
  '<rect width="1920" height="1080" fill="white"/>'
];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function text(x, y, s, size=22, bold=false, color=ink, anchor='middle') {
  parts.push(`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${bold?700:400}" fill="${color}" text-anchor="${anchor}" dominant-baseline="central">${esc(s)}</text>`);
}
function rect(x,y,w,h,stroke=muted,fill='white',dash=false) {
  parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash?' stroke-dasharray="9 7"':''}/>`);
}
function line(points,{color=ink,dash=false,arrow=true,both=false}={}) {
  const coords=points.map(p=>p.join(',')).join(' ');
  const marker=color===blue?'async':'arrow';
  parts.push(`<polyline points="${coords}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linejoin="round"${dash?' stroke-dasharray="8 6"':''}${arrow?` marker-end="url(#${marker})"`:''}${both?' marker-start="url(#arrow)"':''}/>`);
}
function icon(name,x,y,size=80) {
  const b64=fs.readFileSync(path.join(root,'aws-icons',name)).toString('base64');
  parts.push(`<image x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" href="data:image/svg+xml;base64,${b64}"/>`);
}
function label(x,y,title,sub='') {
  text(x,y,title,23,true);
  if(sub) text(x,y+31,sub,19,false,muted);
}

text(60,62,'API trả 202. Công việc cần một đường đi đến hoàn tất.',36,true,ink,'start');
text(60,116,'Kiến trúc minh họa · Xuất báo cáo bất đồng bộ · Theo dõi trạng thái và phục hồi khi gián đoạn',23,false,muted,'start');

rect(350,180,1510,725,'#7b8795');
icon('AWS-Cloud-logo_32.svg',380,210,32);
text(409,210,'AWS Cloud',23,true,ink,'start');
rect(380,245,1450,630,blue,'white',true);
icon('Region_32.svg',407,273,25);
text(433,273,'Một AWS Region',21,false,blue,'start');

// Table, stream and GSI are resources of the same DynamoDB service.
rect(895,320,345,505,'#8797aa','#fafcff');
icon('Arch_Amazon-DynamoDB_64.svg',930,351,40);
text(963,351,'Amazon DynamoDB',23,true,ink,'start');

// Client and the synchronous API path.
rect(70,398,170,119,ink);
line([[70,423],[240,423]],{arrow:false});
line([[90,447],[217,447]],{arrow:false,color:muted});
line([[90,468],[190,468]],{arrow:false,color:muted});
label(155,567,'Trình duyệt','Tạo job / xem trạng thái');
text(155,632,'202 + jobId',23,true,blue);
text(155,665,'Chưa phải đã hoàn tất',19,false,muted);

line([[247,450],[422,450]],{both:true});
text(334,413,'HTTPS',20);
icon('Arch_Amazon-API-Gateway_64.svg',470,450,80);
label(470,520,'API Gateway');
line([[518,450],[667,450]],{both:true});
text(593,412,'Gọi API',20);
icon('Arch_AWS-Lambda_64.svg',715,450,80);
label(715,520,'Lambda API');
line([[763,450],[929,450]]);
text(844,399,'PutItem / GetItem',18);
text(844,425,'Job / trạng thái',18,false,muted);
icon('Res_Amazon-DynamoDB_Table_48.svg',970,450,64);
label(970,512,'Bảng Jobs');

// Persisted changes dispatched only for inserted job records.
line([[1008,450],[1112,450]]);
text(1060,415,'CDC',19);
icon('Res_Amazon-DynamoDB_Stream_48.svg',1150,450,58);
label(1150,512,'Streams');
line([[1186,450],[1347,450]]);
text(1267,414,'INSERT job',19);
icon('Arch_AWS-Lambda_64.svg',1395,450,80);
label(1395,512,'Lambda publisher');
line([[1443,450],[1572,450]]);
text(1508,414,'SendMessage',18);
icon('Arch_Amazon-Simple-Queue-Service_64.svg',1620,450,80);
label(1620,512,'SQS Standard');

// SQS polling, worker execution and a redrive destination.
line([[1620,548],[1620,655]]);
text(1666,595,'Poll',19,false,muted,'start');
line([[1668,450],[1770,450],[1770,529]],{dash:true});
text(1770,412,'Redrive policy',17,false,muted);
icon('Arch_Amazon-Simple-Queue-Service_64.svg',1770,565,56);
label(1770,615,'DLQ');
icon('Arch_AWS-Lambda_64.svg',1620,705,80);
label(1620,770,'Lambda worker');
text(1620,803,'Lease + mã lần xử lý',18,false,muted);
line([[1572,705],[1443,705]]);
text(1507,746,'PutObject',18);
icon('Arch_Amazon-Simple-Storage-Service_64.svg',1395,705,80);
label(1395,770,'Amazon S3','File báo cáo private');

// Record completion only after a successful upload, with a guarded update.
line([[1572,680],[1542,680],[1542,572],[1053,572],[1053,479],[1007,479]]);
text(1280,554,'Sau khi lưu file → cập nhật job có điều kiện',18);

// GSI is asynchronous. Primary-key reads and list queries differ.
line([[970,552],[970,650]],{color:blue,dash:true});
text(1084,603,'Cập nhật GSI',18,false,blue);
text(1084,629,'bất đồng bộ',18,false,blue);
icon('Res_Amazon-DynamoDB_Global-secondary-index_48.svg',970,705,64);
label(970,770,'GSI theo user','Eventually consistent');
line([[715,550],[715,705],[929,705]]);
text(813,681,'Query danh sách',18);
text(813,741,'Hợp nhất theo phiên bản',16,false,muted);

// Monitoring is a cross-cutting concern, not a business-data hop.
icon('Arch_Amazon-CloudWatch_64.svg',470,705,70);
label(470,770,'CloudWatch');
text(470,801,'Logs · metrics · alarms',17,false,muted);
text(470,835,'jobId xuyên suốt luồng',17,false,muted);
text(1510,844,'Tải file qua presigned URL sau khi API kiểm tra quyền',17,false,muted);

const cards=[
  [60,560,'01  Tiếp nhận bền vững','Job đã lưu → 202 + jobId'],
  [650,610,'02  Phục hồi có kiểm soát','Streams retry · worker lease · DLQ'],
  [1290,570,'03  Đọc đúng nguồn','Trạng thái → bảng gốc · lịch sử → GSI']
];
for (const [x,w,title,sub] of cards) {
  rect(x,940,w,82,'#dbe2ea','#f7f9fc');
  text(x+20,963,title,22,true,ink,'start');
  text(x+20,997,sub,19,false,muted,'start');
}
text(60,1055,'Icon AWS chính thức · Bản phát hành 31/07/2026 · Sơ đồ đề xuất, chưa triển khai thực nghiệm',18,false,muted,'start');
parts.push('</svg>');
const svg=parts.join('\n');
const output=path.join(root,'serverless-async-report-architecture');
fs.writeFileSync(output+'.svg',svg);
sharp(Buffer.from(svg)).png().toFile(output+'.png').then(info=>{
  console.log(`Rendered ${info.width} × ${info.height} PNG and self-contained SVG.`);
}).catch(error=>{ console.error(error); process.exitCode=1; });
