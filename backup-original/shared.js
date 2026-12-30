const sharedPages=[
 ['login','Đăng nhập'],['register','Đăng ký'],['forgot-password','Quên mật khẩu'],
 ['profile','Hồ sơ'],['settings','Cài đặt'],['notifications','Thông báo'],
 ['403','Không có quyền truy cập'],['404','Không tìm thấy trang']
];

const roleNames={guest:'Khách',student:'Sinh viên',teacher:'Giảng viên',admin:'Quản trị viên'};
const accountRoles=[roleNames.student,roleNames.teacher,roleNames.admin];
const accountStatuses=['Chờ duyệt','Hoạt động','Vô hiệu hóa','Từ chối'];
const demoPassword='VectorSpace123';
const initialUsers=[
 {id:'minhanh@example.com',name:'Nguyễn Minh Anh',email:'minhanh@example.com',role:roleNames.student,status:'Hoạt động'},
 {id:'giahuy@example.com',name:'Trần Gia Huy',email:'giahuy@example.com',role:roleNames.student,status:'Chờ duyệt'},
 {id:'thaovy@example.com',name:'Lê Thảo Vy',email:'thaovy@example.com',role:roleNames.teacher,status:'Hoạt động'},
 {id:'hoangnam@example.com',name:'Phạm Hoàng Nam',email:'hoangnam@example.com',role:roleNames.student,status:'Vô hiệu hóa'},
 {id:'baolinh@example.com',name:'Vũ Bảo Linh',email:'baolinh@example.com',role:roleNames.teacher,status:'Chờ duyệt'},
 {id:'admin@example.com',name:'Quản trị VectorSpace',email:'admin@example.com',role:roleNames.admin,status:'Hoạt động'}
];

const publicPages=new Set(['index','courses','vector-visual','login','register','forgot-password','403','404']);
const pageRoles={
 'lesson-view':['student','teacher','admin'],
 'matrix-practice':['student'],'exam-taking':['student'],'my-progress':['student'],'flashcards':['student'],
 'lesson-editor':['teacher','admin'],'assignment-manager':['teacher','admin'],
 'grading':['teacher'],'class-stats':['teacher'],
 'admin-users':['admin'],'admin-courses':['admin'],'admin-dashboard':['admin'],
 'profile':['student','teacher','admin'],'settings':['student','teacher','admin'],'notifications':['student','teacher','admin']
};

const developerPreviewEnabled=true;
let previewRole=null;
const personalRecords=new Set(['profile','done','course-exercises','results','known-cards','notifications-read']);
const sessionKey='vs-auth-session';
const previewKey='vs-preview-role';
const sessionDuration=12*60*60*1000;

function readBrowser(temporary,key,fallback){
 try{
  return JSON.parse((temporary?sessionStorage:localStorage).getItem(key))??fallback;
 }catch{return fallback;}
}
function writeBrowser(temporary,key,value){
 try{
  const area=temporary?sessionStorage:localStorage;
  if(value===undefined)area.removeItem(key);
  else area.setItem(key,JSON.stringify(value));
  return true;
 }catch{return false;}
}
function temporaryData(key){return previewRole!==null&&key!=='theme';}
function storageKey(key){
 const owner=personalRecords.has(key)?':'+encodeURIComponent(currentAccount()?.id??'guest'):'';
 return (temporaryData(key)?'vs-preview-':'vs-')+key+owner;
}
function saved(key,fallback){return readBrowser(temporaryData(key),storageKey(key),fallback);}
function store(key,value){return writeBrowser(temporaryData(key),storageKey(key),value);}
const normalizeEmail=email=>String(email??'').trim().toLowerCase();
const newAccountId=()=>globalThis.crypto?.randomUUID?.()??'user-'+Date.now()+'-'+Math.random().toString(36).slice(2);

function accounts(temporary=previewRole!==null){
 const raw=readBrowser(temporary,temporary?'vs-preview-users':'vs-users',initialUsers);
 const ids=new Set();
 const users=(Array.isArray(raw)?raw:initialUsers).map((user,index)=>{
  let id=user.id??normalizeEmail(user.email);
  if(ids.has(id))id+='-'+index;
  ids.add(id);
  return {id,name:user.name,email:normalizeEmail(user.email),role:user.role,status:user.status};
 });
 if(!users.some(user=>user.role===roleNames.admin&&user.status==='Hoạt động')){
  const sample=initialUsers.at(-1);
  let email=sample.email;
  for(let suffix=1;users.some(user=>user.email===email||user.id===email);suffix++){
   email='admin-demo-'+suffix+'@example.com';
  }
  users.push({...sample,id:email,email});
 }
 return users;
}
function actualAccount(){
 const session=readBrowser(false,sessionKey,null);
 if(!session||typeof session.id!=='string'||!Number.isFinite(session.expiresAt)||session.expiresAt<=Date.now())return null;
 return accounts(false).find(user=>user.id===session.id&&user.status==='Hoạt động'&&accountRoles.includes(user.role))??null;
}
function currentAccount(){
 if(previewRole===null)return actualAccount();
 return initialUsers.find(user=>user.role===roleNames[previewRole]&&user.status==='Hoạt động')??null;
}
function currentRole(){
 const name=currentAccount()?.role;
 return Object.keys(roleNames).find(role=>roleNames[role]===name)??'guest';
}
function roleHome(role=currentRole()){return role==='admin'?'admin-dashboard':'index';}
function isLessonSample(page,query){
 return page==='lesson-view'&&query.get('mau')==='1'&&query.get('bai')==='course-1';
}
function canVisit(page,role,query){
 return publicPages.has(page)||(role==='guest'&&isLessonSample(page,query))||Boolean(pageRoles[page]?.includes(role));
}
function nextQuery(page,query){
 const next=page+(query.size?'?'+query.toString():'');
 return 'tiep='+encodeURIComponent(next);
}
function destination(role){
 const next=params().get('tiep')??'';
 const separator=next.indexOf('?');
 const page=separator<0?next:next.slice(0,separator);
 const query=new URLSearchParams(separator<0?'':next.slice(separator+1));
 query.delete('preview');
 if(named(page)&&!['login','register','forgot-password','403','404'].includes(page)&&canVisit(page,role,query)){
  return href(page,query.toString());
 }
 return href(roleHome(role));
}

function configurePreview(){
 const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 if(!developerPreviewEnabled||!local)return;
 const savedRole=readBrowser(true,previewKey,null);
 previewRole=Object.hasOwn(roleNames,savedRole)?savedRole:null;
 const query=params();
 if(query.get('preview')!=='1')return;
 previewRole=previewRole??'guest';
 writeBrowser(true,previewKey,previewRole);
 query.delete('preview');
 history.replaceState(null,'',href(route()[0],query.toString()));
}
function switchPreview(role){
 if(previewRole===null||!Object.hasOwn(roleNames,role))return;
 stopStudyView();
 previewRole=role;
 writeBrowser(true,previewKey,role);
 location.replace(href(roleHome(role)));
}
function exitPreview(){
 if(previewRole===null)return;
 stopStudyView();
 previewRole=null;
 writeBrowser(true,previewKey,undefined);
 location.replace(href(roleHome()));
}
function activity(message,actor=currentAccount()?.name??'Khách'){
 const log=saved('activity',[]);
 store('activity',[{message,actor,date:new Date().toISOString()},...log].slice(0,30));
}
function systemSettings(){return {name:'VectorSpace',registration:true,...saved('settings',{})};}

function migratePersonalData(account){
 const previous=readBrowser(false,'vs-profile',{});
 const previousId=normalizeEmail(readBrowser(false,'vs-study-account',previous.email));
 if(previousId!==account.id)return;
 for(const key of personalRecords){
  if(saved(key,null)!==null)continue;
  const value=readBrowser(false,'vs-'+key,null);
  if(value!==null)store(key,value);
 }
}
function startSession(account){
 const role=Object.keys(roleNames).find(key=>roleNames[key]===account.role);
 if(previewRole!==null){
  previewRole=role;
  writeBrowser(true,previewKey,role);
 }else{
  if(!writeBrowser(false,sessionKey,{id:account.id,expiresAt:Date.now()+sessionDuration}))return false;
  migratePersonalData(account);
  writeBrowser(false,'vs-session',undefined);
 }
 activity('Đăng nhập',account.name);
 location.replace(destination(role));
 return true;
}
function logout(){
 activity('Đăng xuất');
 if(previewRole!==null){switchPreview('guest');return;}
 stopStudyView();
 writeBrowser(false,sessionKey,undefined);
 location.replace(href('index'));
}

function profileData(){
 const account=currentAccount();
 if(!account)return {};
 return saved('profile',{name:account.name,email:account.email});
}

function notificationItems(){
 const role=currentRole();
 if(role==='student')return [
  ['0','Kết quả luyện tập','Xem điểm và tiến độ học của bạn.','my-progress'],
  ['1','Học liệu theo chương','Mỗi bài giảng có mô hình minh họa và 10 bài tập.','courses']
 ];
 if(role==='teacher')return [
  ['submissions','Bài nộp của lớp','Xem các bài nộp mẫu và cập nhật điểm, nhận xét.','grading'],
  ['lessons','Học liệu giảng dạy','Danh sách bài giảng và các bản soạn nằm trong mục Bài giảng.','lesson-editor']
 ];
 if(role==='admin'){
  const pending=accounts().filter(user=>user.status==='Chờ duyệt').length;
  return [
   ['requests','Yêu cầu tạo tài khoản',pending+' yêu cầu đang chờ duyệt.','admin-users'],
   ['system','Nhật ký hệ thống','Xem hoạt động gần đây và cấu hình hệ thống.','admin-dashboard','muc=he-thong']
  ];
 }
 return [];
}
function readNotifications(){return new Set(saved('notifications-read',[]).map(String));}
function markNotification(id){
 if(!notificationItems().some(([key])=>key===id))return;
 const read=readNotifications();
 read.add(id);
 store('notifications-read',Array.from(read));
 afterRender();
 app.querySelector('[data-read-note="'+id+'"]')?.closest('article')?.querySelector('a')?.focus({preventScroll:true});
}

function sharedShell(kicker,title,description,content,auth=false){
 return siteHeader()+'<main class="wrap shared-wrap'+(auth?' auth-wrap':'')+'">'+(auth?'<section class="auth-preview"><div><p class="eyebrow">KHÔNG GIAN HỌC</p><h2>Đại số tuyến tính</h2><p>Xem một ma trận thay đổi hình dạng trong không gian.</p></div>'+plot('matrix','mini',{controls:false})+link('vector-visual','Thử Gallery Vector →','plain-link')+'</section>':'')+'<section class="card panel shared-card">'+heading(kicker,title,description)+content+'</section></main>'+footer();
}
function sharedScreen(){
 const id=active[0];
 const email=(value,caption='Email')=>field(caption,input('email','ban@example.com',value??'','email','required autocomplete="email"'));
 const name=value=>field('Họ và tên',input('name','Nhập họ và tên',value??'','text','required maxlength="70" autocomplete="name"'));
 const password=field('Mật khẩu mẫu',input('password','Nhập mật khẩu mẫu','','password','required autocomplete="current-password"'));
 const form=(fields,cta)=>'<form id="shared-form" data-screen="'+id+'">'+fields+'<p class="feedback" id="shared-feedback" role="status" hidden></p>'+button(cta,'type="submit"','btn btn-primary shared-submit')+'</form>';
 const intent=params().get('tiep');
 const backQuery=intent?'tiep='+encodeURIComponent(intent):'';
 if(id==='login'){
  const samples=accounts().filter(user=>user.status==='Hoạt động'&&(initialUsers.some(sample=>sample.id===user.id)||user.email.startsWith('admin-demo-')));
  return sharedShell('TÀI KHOẢN','Đăng nhập','Dùng tài khoản mẫu để mở không gian theo vai trò.',form(email()+password,'Đăng nhập')+
   '<div class="shared-links">'+link('forgot-password','Quên mật khẩu?','plain-link')+link('register','Tạo tài khoản','plain-link','',backQuery)+'</div>'+
   '<details class="sample-accounts"><summary>Tài khoản trình diễn</summary><p>Mật khẩu mẫu <b>'+demoPassword+'</b></p><ul>'+samples.map(user=>'<li><b>'+escapeHtml(user.role)+'</b> '+escapeHtml(user.email)+'</li>').join('')+'</ul></details>',true);
 }
 if(id==='register'){
  const done=saved('register-done',false)&&params().get('trang-thai')==='cho-duyet';
  const allowed=systemSettings().registration;
  const content=done?label('Yêu cầu đã gửi','orange')+'<div class="toolbar">'+link('courses','Xem bài giảng','btn btn-primary')+link('login','Đăng nhập','btn btn-secondary','',backQuery)+'</div>':
   !allowed?link('login','Về đăng nhập','btn btn-secondary','',backQuery):
   form(name()+email(),'Gửi yêu cầu')+'<div class="shared-links">'+link('login','Đã có tài khoản? Đăng nhập','plain-link','',backQuery)+'</div>';
  const description=done?'Quản trị viên sẽ xem yêu cầu của bạn. Hãy dùng mật khẩu mẫu sau khi được duyệt.':
   allowed?'Gửi yêu cầu tạo tài khoản sinh viên. Sau khi được duyệt, dùng mật khẩu mẫu trên trang đăng nhập.':'Hệ thống đang tạm dừng nhận đăng ký mới.';
  return sharedShell('TÀI KHOẢN',done?'Đang chờ duyệt':'Tạo tài khoản',description,content,true);
 }
 if(id==='forgot-password')return sharedShell('TÀI KHOẢN','Đặt lại mật khẩu','Gửi yêu cầu khôi phục mô phỏng.',form(email(),'Gửi yêu cầu')+'<div class="shared-links">'+link('login','← Quay lại đăng nhập','plain-link')+'</div>',true);
 if(id==='profile'){
  const info=profileData();
  return sharedShell('TÀI KHOẢN','Hồ sơ của tôi','Cập nhật họ tên hiển thị và email liên hệ.',form(name(info.name)+email(info.email,'Email liên hệ'),'Lưu hồ sơ')+'<div class="shared-links">'+link('settings','Cài đặt','plain-link')+'</div>');
 }
 if(id==='settings')return sharedShell('TÀI KHOẢN','Cài đặt','Chọn giao diện phù hợp với lúc học.',form(field('Chế độ hiển thị',select('theme',[['system','Theo thiết bị'],['light','Sáng'],['dark','Tối']],saved('theme','system'))),'Lưu cài đặt')+'<div class="shared-links">'+link('profile','← Hồ sơ','plain-link')+'</div>');
 if(id==='notifications'){
  const read=readNotifications();
  return sharedShell('TÀI KHOẢN','Thông báo','Xem các cập nhật dành cho '+roleNames[currentRole()].toLocaleLowerCase('vi')+'.',notificationItems().map(([key,title,description,page,query=''])=>
   '<article class="notification-row"><div><h2>'+escapeHtml(title)+'</h2><p>'+escapeHtml(description)+'</p>'+link(page,'Mở nội dung','plain-link','',query)+'</div>'+button(read.has(key)?'Đã đọc':'Đánh dấu đã đọc','data-read-note="'+key+'" '+(read.has(key)?'disabled':''))+'</article>'
  ).join('')||'<p>Chưa có thông báo.</p>');
 }
 const denied=id==='403';
 return sharedShell(id,active[1],denied?'Tài khoản hiện tại chưa được cấp quyền cho trang này.':'Đường dẫn có thể đã thay đổi.',
  '<div class="toolbar">'+link(roleHome(),'Về trang chính','btn btn-primary','grid')+link('courses','Xem bài giảng')+'</div>');
}

function sharedFeedback(message){
 const feedback=document.querySelector('#shared-feedback');
 if(!feedback)return;
 feedback.textContent=message;
 feedback.hidden=false;
}
function sharedSubmit(form,data){
 const page=form.dataset.screen;
 if(page!==active[0]||!canVisit(page,currentRole(),params()))return;
 if(page==='login'){
  if(currentAccount())return;
  const email=normalizeEmail(data.email);
  const matches=accounts().filter(user=>user.email===email);
  const account=matches.length===1?matches[0]:null;
  if(!account||data.password!==demoPassword){sharedFeedback('Email hoặc mật khẩu mẫu không đúng.');return;}
  if(account.status!=='Hoạt động'){
   sharedFeedback(account.status==='Chờ duyệt'?'Tài khoản đang chờ quản trị viên duyệt.':'Tài khoản chưa được phép đăng nhập.');
   return;
  }
  if(!accountRoles.includes(account.role)||!startSession(account))sharedFeedback('Không thể mở phiên mô phỏng. Kiểm tra quyền lưu dữ liệu của trình duyệt.');
  return;
 }
 if(page==='register'){
  if(currentAccount()||!systemSettings().registration){sharedFeedback('Hệ thống đang tạm dừng nhận đăng ký mới.');return;}
  const email=normalizeEmail(data.email);
  const name=data.name.trim();
  if(!name||!email){sharedFeedback('Nhập họ tên và email để gửi yêu cầu.');return;}
  const users=accounts();
  if(users.some(user=>user.email===email)){sharedFeedback('Email này đã có trong danh sách.');return;}
  if(!store('users',[...users,{id:newAccountId(),name,email,role:roleNames.student,status:'Chờ duyệt'}])){
   sharedFeedback('Trình duyệt chưa cho phép lưu yêu cầu.');return;
  }
  activity('Gửi yêu cầu tạo tài khoản sinh viên',name);
  store('register-done',true);
  const intent=params().get('tiep');
  location.replace(href('register','trang-thai=cho-duyet'+(intent?'&tiep='+encodeURIComponent(intent):'')));
  return;
 }
 if(page==='forgot-password')sharedFeedback('Đã ghi nhận yêu cầu mô phỏng. Tài khoản trình diễn dùng cùng mật khẩu mẫu.');
 if(page==='profile'){
  const name=data.name.trim();
  if(!name){sharedFeedback('Nhập họ tên để lưu hồ sơ.');return;}
  store('profile',{name,email:normalizeEmail(data.email)});
  afterRender('Đã cập nhật hồ sơ.');
 }
 if(page==='settings'&&['system','light','dark'].includes(data.theme)){
  store('theme',data.theme);
  setTheme(data.theme);
  afterRender('Đã lưu cài đặt giao diện.');
 }
}
