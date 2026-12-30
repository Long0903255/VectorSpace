const pages=[
 ['index','Trang chủ'],['courses','Bài giảng'],['vector-visual','Gallery Vector'],
 ['lesson-view','Học bài'],['matrix-practice','Bài tập'],['exam-taking','Bài kiểm tra'],
 ['my-progress','Tiến độ'],['flashcards','Flashcard'],
 ['lesson-editor','Soạn bài giảng'],['assignment-manager','Quản lý bài tập'],
 ['grading','Chấm bài'],['class-stats','Thống kê lớp học'],
 ['admin-users','Người dùng'],['admin-courses','Nội dung'],['admin-dashboard','Tổng quan quản trị'],
 ...sharedPages
];
const modules = [
 ['Vectơ & hình học','Cộng vectơ, độ dài và tích vô hướng.','vectors','vector','2'],
 ['Ma trận & hệ phương trình','Biến đổi không gian và khử Gauss.','matrix','matrix','3'],
 ['Không gian vectơ','Không gian con, cơ sở và số chiều.','plane','cube','1'],
 ['Trị riêng & vectơ riêng','Tìm phương được giữ lại sau biến đổi.','eigen','target','1'],
 ['Trực giao & phép chiếu','Tìm hình chiếu và khoảng cách đến mặt phẳng.','projection','grid','1'],
];
const lessons = [
 {id:'vectors',unit:0,title:'Cộng vectơ trong không gian',desc:'Quan sát cách hai vectơ tạo thành một hình bình hành và vì sao đường chéo biểu diễn tổng của chúng.',parts:[
  ['Cộng theo từng tọa độ','Nếu <b class="math-u">u</b> = (2, 1, 1) và <b class="math-v">v</b> = (−0.5, 1.1, 1.8), cộng các tọa độ cùng trục để tìm tổng. Hãy tìm mũi tên màu cam trên hình.','<b class="math-w">u + v</b> = (1.5, 2.1, 2.8)'],
  ['Đọc hình bình hành','Đặt gốc của vectơ <b class="math-v">v</b> vào đầu của <b class="math-u">u</b>. Đường từ gốc tọa độ tới điểm cuối cho ta vectơ tổng. Đổi thứ tự hai vectơ, điểm cuối vẫn giữ nguyên.','u + v = v + u']]},
 {id:'dot',demo:'projection',unit:0,title:'Tích vô hướng và góc',desc:'Liên hệ tích vô hướng với độ dài hình chiếu và góc giữa hai vectơ.',parts:[
  ['Ý nghĩa hình học','Với hai vectơ khác 0, tích vô hướng bằng tích độ dài nhân cosin góc giữa chúng. Hai vectơ vuông góc khi tích vô hướng bằng 0.','u · v = ‖u‖ ‖v‖ cos θ'],
  ['Thử trên hình','Quan sát thành phần của vectơ theo phương vuông góc với mặt phẳng. Dịch hệ số rồi so sánh độ dài của vectơ với độ dài hình chiếu.','u · v = 0 khi θ = 90°']]},
 {id:'matrix',unit:1,title:'Ma trận như một phép biến đổi',desc:'Thay đổi hệ số và quan sát một khối lập phương bị kéo giãn, xoay hoặc trượt trong không gian.',parts:[
  ['Đọc ma trận qua phép biến đổi','Ma trận <b>A</b> biến vectơ <b class="math-w">u</b> thành <b class="math-u">A u</b>. Nét đứt là khối ban đầu. Kéo thanh hệ số để so sánh hình trước và sau phép biến đổi.','<b class="math-u">A u</b> = (sₓuₓ, sᵧuᵧ, s𝓏u𝓏) với A là ma trận chéo'],
  ['Điều gì xảy ra với vectơ cơ sở?','Ba cột của A lần lượt là ảnh của ba vectơ cơ sở e₁, e₂ và e₃. Thử chọn Trượt để xem một hướng tọa độ thay đổi trong khi hai hướng còn lại giữ nguyên.','A = [ A e₁   A e₂   A e₃ ]']]},
 {id:'gauss',unit:1,title:'Khử Gauss và nghiệm của hệ',desc:'Xoay góc nhìn để thấy một nghiệm được biểu diễn bằng giao điểm của ba mặt phẳng.',parts:[
  ['Mỗi phương trình là một mặt phẳng','Trong không gian ba chiều, phương trình tuyến tính có hệ số khác 0 mô tả một mặt phẳng. Một bộ tọa độ là nghiệm của hệ nếu điểm đó nằm trên cả ba mặt phẳng.','A x = b'],
  ['Các phép biến đổi dòng','Đổi chỗ hai dòng, nhân một dòng với số khác 0 hoặc cộng bội của một dòng vào dòng khác đều bảo toàn tập nghiệm.','R₂ ← R₂ − 2R₁']]},
 {id:'det',unit:1,title:'Định thức và thể tích',desc:'Kéo hệ số theo trục z để xem thể tích, sự đổi chiều và trường hợp khối bị ép thành mặt phẳng.',parts:[
  ['Thể tích thay đổi thế nào?','Với khối lập phương cạnh 2, thể tích ban đầu bằng 8. Ma trận A = diag(1, 1, s) kéo giãn hoặc nén theo trục z.','V sau = |det(A)| × 8 = 8|s|'],
  ['Vì sao định thức có thể âm?','Khi s âm, hướng của ảnh của e₃ bị đảo. Khi s bằng 0, toàn bộ khối co về mặt phẳng xy.','det(A) = s']]},
 {id:'plane',unit:2,title:'Không gian sinh và cơ sở',desc:'Quan sát mặt phẳng được sinh bởi hai vectơ độc lập tuyến tính.',parts:[
  ['Tạo tổ hợp tuyến tính','Mọi điểm trên mặt phẳng minh họa có thể viết dưới dạng tổ hợp của hai vectơ sinh độc lập. Hai hệ số điều khiển vị trí theo hai hướng.','span(u, v) = { a u + b v | a, b ∈ ℝ }'],
  ['Đọc số chiều','Hai vectơ độc lập tuyến tính tạo thành một cơ sở của mặt phẳng. Mọi vectơ trong mặt phẳng có duy nhất một cặp tọa độ theo cơ sở này.','dim span(u, v) = 2']]},
 {id:'eigen',unit:3,title:'Vectơ riêng và trị riêng',desc:'So sánh mũi tên gốc với mũi tên sau biến đổi để nhìn thấy một phương bất biến.',parts:[
  ['Phương giữ nguyên','Nếu một vectơ khác 0 chỉ thay đổi theo một hệ số nhân sau khi áp dụng A, vectơ đó là vectơ riêng của A. Hệ số nhân là trị riêng tương ứng.','<b class="math-v">A v</b> = λ<b class="math-u">v</b>'],
  ['Đọc hệ số λ','Với λ > 1, vectơ dài hơn. Với 0 < λ < 1, vectơ ngắn hơn. Nếu λ < 0, vectơ đổi chiều nhưng vẫn cùng phương.','(A − λI)v = 0']]},
 {id:'projection',unit:4,title:'Chiếu vuông góc lên mặt phẳng',desc:'Nhìn từ các góc khác nhau để phân biệt vectơ gốc, hình chiếu và thành phần vuông góc.',parts:[
  ['Tách thành hai phần','Hình chiếu của u lên mặt phẳng xy giữ lại hai tọa độ đầu. Thành phần còn lại vuông góc với mặt phẳng chiếu.','projₓᵧ(x, y, z) = (x, y, 0)'],
  ['Đo khoảng cách','Đoạn nét đứt nối đầu vectơ gốc với đầu hình chiếu. Độ dài đoạn này bằng khoảng cách từ điểm ban đầu đến mặt phẳng.','d = |z|']]},
];
const questions = [
 ['Trong ℝ³, (1, 2, 0) + (2, −1, 3) bằng bao nhiêu?',['(3, 1, 3)','(2, −2, 0)','(3, 3, 3)','(−1, 3, −3)'],0],
 ['Cho A = [[2, 0], [0, 3]]. Khi đó det(A) bằng bao nhiêu?',['5','3','6','2'],2],
 ['Hai vectơ khác 0 vuông góc khi nào?',['Chúng cùng phương','Tích vô hướng bằng 0','Tổng bằng 0','Độ dài bằng nhau'],1],
 ['Một mặt phẳng đi qua gốc trong ℝ³ có số chiều bằng bao nhiêu?',['3','1','0','2'],3],
 ['Nếu A v = 4v với v khác 0, trị riêng ứng với v là bao nhiêu?',['1','2','4','8'],2],
 ['Hình chiếu của (2, −3, 5) lên mặt phẳng xy là điểm nào?',['(2, −3, 0)','(0, 0, 5)','(2, 0, 5)','(0, −3, 5)'],0]
];
const flash = [
 ['Thế nào là hai vectơ độc lập tuyến tính?','Phương trình a u + b v = 0 chỉ có nghiệm a = b = 0. Hai vectơ khác 0 độc lập khi chúng khác phương.','Độc lập tuyến tính'],
 ['Vì sao ma trận vuông có định thức khác 0 thì khả nghịch?','Các cột độc lập tuyến tính, nên ánh xạ tương ứng là song ánh và có ma trận nghịch đảo.','Ma trận'],
 ['Số chiều của một không gian vectơ là gì?','Là số phần tử trong một cơ sở của không gian đó.','Không gian vectơ'],
 ['Khi nào v là vectơ riêng của A?','Khi v khác 0 và A v = λ v với một số λ.','Trị riêng'],
 ['Phép chiếu vuông góc có ý nghĩa gì?','Đưa một điểm về điểm gần nó nhất trên đường thẳng hoặc mặt phẳng chiếu.','Trực giao'],
 ['Hạng của ma trận là gì?','Là số chiều của không gian cột. Sau khử Gauss, hạng bằng số hàng khác 0 trong dạng bậc thang.','Hạng'],
 ['Khi nào một tập là không gian con?','Tập chứa vectơ 0 và đóng đối với phép cộng vectơ và phép nhân vô hướng.','Không gian con']
];
const app=document.querySelector('#app');
const standalone=document.body.hasAttribute('data-standalone');
const initialViewState=()=>({card:0,flipped:false,known:new Set(),exam:0,answers:{},examResult:false,practice:0,editorTab:0});
let state=initialViewState();
let viewOwner='';
const params=()=>new URLSearchParams(standalone?location.hash.split('?')[1]:location.search);
const named=(name)=>pages.find(page=>page[0]===name);
const href=(name,query='')=>(standalone?'#'+name:name+'.html')+(query?'?'+query:'');
const route=()=>named(standalone?(location.hash.slice(1).split('?')[0]||'index'):(location.pathname.split('/').pop().replace(/\.html$/,'')||'index'))||named('404');
let active=route();

function link(name,label,klass='btn btn-secondary',i='',query=''){
 return '<a class="'+klass+'" href="'+escapeHtml(href(name,query))+'" data-target="'+name+'">'+(i?icon(i,18):'')+'<span>'+label+'</span></a>';
}
function button(label,attr,klass='btn btn-secondary',i=''){
 return '<button class="'+klass+'" '+attr+'>'+(i?icon(i,18):'')+'<span>'+label+'</span></button>';
}
function label(text,kind='blue'){return '<span class="badge '+escapeHtml(kind??'neutral')+'">'+escapeHtml(text)+'</span>';}
const navigationByRole={
 guest:[
  ['Trang chủ','index'],['Bài giảng','courses','','lesson-view'],['Gallery Vector','vector-visual']
 ],
 student:[
  ['Tổng quan','index'],['Bài giảng','courses','','lesson-view'],
  ['Bài tập','matrix-practice','','exam-taking','flashcards'],['Thực hành 3D','vector-visual'],['Tiến độ','my-progress']
 ],
 teacher:[
  ['Tổng quan','index'],['Bài giảng','lesson-editor','','lesson-view','courses'],
  ['Quản lý bài tập','assignment-manager'],['Chấm bài','grading'],['Thống kê','class-stats']
 ],
 admin:[
  ['Tổng quan','admin-dashboard','','index'],['Người dùng','admin-users'],
  ['Nội dung','admin-courses','','lesson-editor','assignment-manager','lesson-view','courses'],
  ['Phân quyền','admin-users','muc=phan-quyen'],['Hệ thống','admin-dashboard','muc=he-thong']
 ]
};

function brand(){
 const home=roleHome();
 return '<a class="brand" href="'+href(home)+'" aria-label="VectorSpace · Trang chính"><span class="brand-mark">'+icon('logo',24)+'</span><span>Vector<span class="brand-accent">Space</span></span></a>';
}

function themeMenu(){
 const symbol=document.documentElement.dataset.theme==='dark'?'moon':'sun';
 return '<details class="theme-switch header-menu"><summary class="icon-button" title="Giao diện" aria-label="Giao diện">'+icon(symbol,20)+'</summary><div class="pop-menu"><strong>Giao diện</strong>'+
  [['light','sun','Sáng'],['dark','moon','Tối'],['system','device','Theo thiết bị']].map(([value,mark,text])=>
   button(text,'type="button" data-theme-choice="'+value+'" aria-pressed="'+(saved('theme','system')===value)+'"','menu-option',mark)
  ).join('')+'</div></details>';
}

function accountMenu(){
 const account=currentAccount();
 const profile=profileData();
 return '<details class="account-switch header-menu"><summary class="btn btn-secondary account-trigger" title="Tài khoản" aria-label="Tài khoản">'+icon('people',18)+'<span>Tài khoản</span></summary>'+
  '<div class="pop-menu"><strong>'+escapeHtml(profile.name||account.name)+'</strong><small class="account-role">'+escapeHtml(account.role)+'</small>'+
  link('profile','Hồ sơ','menu-option','people')+link('settings','Cài đặt','menu-option','device')+
  button('Đăng xuất','type="button" data-logout','menu-option','right')+'</div></details>';
}

function previewBar(){
 if(previewRole===null)return '';
 return '<div class="preview-bar"><div class="wrap preview-inner"><span>'+icon('info',16)+'<strong>Xem thử · Dữ liệu mẫu</strong></span>'+
  '<label>Vai trò '+select('preview-role',Object.entries(roleNames),previewRole,'data-preview-role')+'</label>'+
  button('Thoát xem thử','type="button" data-exit-preview','btn btn-secondary compact')+'</div></div>';
}

function siteHeader(readingMeter=''){
 const role=currentRole();
 const section=params().get('muc');
 const subpage=active[0]==='admin-users'&&section==='phan-quyen'||active[0]==='admin-dashboard'&&section==='he-thong';
 const activeQuery=subpage?'muc='+section:'';
 const menu=navigationByRole[role].map(([text,page,query='',...related])=>{
  const selected=page===active[0]&&query===activeQuery||related.includes(active[0]);
  return '<a href="'+href(page,query)+'" class="nav-link'+(selected?' active':'')+'" data-nav-item="'+page+'?'+query+'"'+(selected?' aria-current="page"':'')+'><span>'+text+'</span></a>';
 }).join('');
 let personal=link('login','Đăng nhập','btn btn-secondary guest-login')+link('register','Đăng ký','btn btn-primary guest-register');
 if(role!=='guest'){
  const read=readNotifications();
  const hasUnread=notificationItems().some(([key])=>!read.has(key));
  const noticeLabel=hasUnread?'Thông báo chưa đọc':'Thông báo';
  personal='<a class="icon-button notification-trigger" title="'+noticeLabel+'" aria-label="'+noticeLabel+'" href="'+href('notifications')+'">'+icon('bell',20)+(hasUnread?'<i aria-hidden="true"></i>':'')+'</a>'+accountMenu();
 }
 return '<header class="site-header'+(readingMeter?' study-reading-header':'')+'"><div class="wrap topbar">'+brand()+
  '<button type="button" class="icon-button nav-toggle" title="Điều hướng" aria-label="Điều hướng" aria-expanded="false" aria-controls="main-navigation" data-navigation-toggle>'+icon('menu',20)+'</button>'+
  '<nav id="main-navigation" aria-label="Điều hướng chính" class="top-links">'+menu+'</nav>'+
  '<div class="top-actions">'+readingMeter+themeMenu()+personal+'</div></div>'+previewBar()+'</header>';
}
function footer(){
 return '<footer><div class="wrap footer-bar">'+brand()+'<span>Đại số tuyến tính · Không gian học trực quan</span><div>'+
  link('courses','Bài giảng','plain-link')+link('vector-visual','Gallery Vector','plain-link')+'</div></div></footer>';
}
function pillIcon(name,cls=''){return '<span class="tile-icon '+cls+'">'+icon(name,22)+'</span>';}
function crumbs(items){return '<div class="crumbs">'+items.map((el,i)=>(i?icon('right',13):'')+(Array.isArray(el)?link(el[0],el[1],'plain-link'):'<span>'+el+'</span>')).join('')+'</div>';}
function heading(kicker,title,desc,action=''){
 return '<div class="page-heading"><div><p class="eyebrow">'+kicker+'</p><h1>'+title+'</h1><p class="lede">'+desc+'</p></div>'+action+'</div>';
}
function subhead(title,action=''){return '<div class="section-head"><h2>'+title+'</h2>'+action+'</div>';}
function plot(kind,where='standard',opts={}){
 const {caption=demoNames[kind],controls=true,dimension=3}=opts;
 const mini=where==='mini';
 const amount=opts.amount??({eigen:1.6,projection:1.55,det:.65}[kind]??1);
 const mode=opts.mode??'co';
 const title=escapeHtml(caption);
 return '<div class="plot '+where+'"><div class="plot-top"><span>'+icon('cube',17)+title+'</span><span class="plot-tag">'+dimension+'D</span></div>'+
  '<div class="plot-stage" data-diagram="'+kind+'" data-amount="'+amount+'" data-mode="'+mode+'" data-dimension="'+dimension+'"'+
  (mini?'':' tabindex="0" role="group" aria-label="'+title+'. Kéo hoặc dùng các phím mũi tên để xoay."')+'>'+
  diagramMarkup(kind,{amount,mini,transformMode:mode,dimension})+'</div>'+
  (controls?'<div class="plot-bottom"><span>'+icon('device',16)+' Kéo để xoay</span>'+button('Đặt lại','data-reset','plot-tool','reset')+'</div>':'')+'</div>';
}
function topicCards(){
 const icons=['vector','matrix','target','cube','bars'];
 return '<div class="topics">'+studyChapters.slice(0,5).map((chapter,index)=>
  '<article class="card topic-card">'+pillIcon(icons[index],'sky')+'<p class="small topic-chapter">Bài '+(index+1)+'</p><h3>'+studyEscape(chapter.title)+'</h3><p>'+studyEscape(chapter.description)+'</p>'+
  (index===0?link('lesson-view','Xem bài mẫu','plain-link','','bai='+chapter.id+'&mau=1'):link('courses','Xem trong lộ trình','plain-link','','bai='+chapter.id))+'</article>').join('')+'</div>';
}

function home(){
 return siteHeader()+'<main><section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><p class="eyebrow hero-kicker">ĐẠI SỐ TUYẾN TÍNH TƯƠNG TÁC</p><h1>Đại số tuyến tính<br><span>trong không gian 3D</span></h1><p>Thử cộng hai vectơ, kéo giãn một khối lập phương hay tìm giao điểm của ba mặt phẳng. Mỗi thao tác giúp bạn đọc công thức qua hình 3D.</p><div class="hero-actions">'+link('courses','Bắt đầu học','btn btn-primary','courses')+link('vector-visual','Khám phá 3D','btn btn-secondary','cube')+'</div></div><div class="hero-visual">'+plot('matrix','hero-plot',{controls:false})+'<div class="hero-visual-foot"><span><i></i> Khối sau biến đổi</span>'+button('Chạy mô phỏng','data-animate','btn btn-sim','play')+'</div></div></div></section><section class="wrap home-curriculum"><div class="section-head"><div><p class="eyebrow">LỘ TRÌNH HỌC</p><h2>Từ vectơ đến không gian</h2></div>'+link('courses','Xem bài giảng','btn btn-secondary','courses')+'</div>'+topicCards()+'</section><section class="wrap home-lab"><div class="lab-banner">'+pillIcon('target','mint')+'<div><h2>Giải một bài, kiểm tra bằng hình</h2><p>Luyện 10 bài theo từng bài giảng và đối chiếu lời giải.</p></div>'+link('matrix-practice','Làm bài tập theo bài giảng','btn btn-primary','matrix')+'</div></section></main>'+footer();
}

function courses(){
 const role=currentRole();
 const available=role==='student'?studyLastAvailable(studyLearner()):studyChapters.length-1;
 const requested=params().get('bai');
 const focused=studyChapters.findIndex(chapter=>chapter.id===requested);
 const exerciseCount=studyChapters.reduce((total,chapter)=>total+chapter.questions.length,0);
 const outline=studyChapters.map((chapter,index)=>{
  const sample=role==='guest'&&index===0;
  const locked=index>available;
  const action=sample?'Xem bài mẫu':role==='guest'?'Đăng nhập để học':locked?'Xem điều kiện mở bài':'Xem bài giảng';
  return '<details class="card outline-row"'+(index===Math.max(0,focused)?' open':'')+'>'+
   '<summary>'+pillIcon('courses','sky')+'<span><small>Bài '+(index+1)+' · '+chapter.questions.length+' bài tập'+(locked?' · Chưa mở':'')+
   '</small><b>'+studyEscape(chapter.title)+'</b></span>'+icon('down',20)+'</summary>'+
   '<div class="outline-inner"><p>'+studyEscape(chapter.description)+'</p>'+
   link('lesson-view',action,'outline-link',locked?'lock':'play','bai='+chapter.id+(sample?'&mau=1':''))+'</div></details>';
 }).join('');
 return siteHeader()+'<main class="wrap public-page">'+heading('LỘ TRÌNH','Bài giảng Đại số tuyến tính','Từ vectơ và ma trận đến chéo hóa và giả nghịch đảo.')+
  '<div class="inline-meta course-stats">'+label(studyChapters.length+' bài giảng')+label(exerciseCount+' bài tập','neutral')+'</div>'+
  '<section class="study-outline">'+subhead('Nội dung bài giảng')+outline+'</section></main>'+footer();
}

const galleryEntries=[
 ['vectors','Vectơ','Hai vectơ và tổng của chúng trong không gian.'],
 ['matrix','Ma trận','Khối lập phương trước và sau biến đổi.'],
 ['plane','Không gian','Mặt phẳng sinh bởi hai vectơ độc lập.'],
 ['gauss','Ma trận','Nghiệm chung của ba phương trình.'],
 ['eigen','Không gian','Một phương giữ nguyên qua phép biến đổi.'],
 ['projection','Không gian','Chiếu vectơ lên mặt phẳng tọa độ.'],
 ['det','Ma trận','Thể tích thay đổi khi một chiều bị thu hẹp.']
];

function galleryDetails(kind){
 const entry=galleryEntries.find(([id])=>id===kind);
 if(!entry)return null;
 const custom=saved('gallery-details',{})[kind];
 return {title:custom?.title||demoNames[kind],description:custom?.description||entry[2]};
}

function gallery(){
 const kind=params().get('demo');
 const model=galleryDetails(kind);
 const title=currentRole()==='student'?'Thực hành 3D':'Gallery Vector';
 if(model){
  const entry=lessons.find(item=>item.id===kind);
  const description=saved('gallery-details',{})[kind]?.description??entry.desc;
  return siteHeader()+'<main class="wrap public-page">'+crumbs([['vector-visual',title],escapeHtml(model.title)])+
   heading('MÔ PHỎNG',escapeHtml(model.title),escapeHtml(description),link('lesson-view','Đọc bài liên quan','btn btn-secondary','courses','bai='+kind))+labSection(kind,model.title)+'</main>'+footer();
 }
 const topic=params().get('nhom')||'all';
 const cards=galleryEntries.filter(([,group])=>topic==='all'||topic===group).map(([id,group])=>{
  const details=galleryDetails(id);
  return '<article class="card gallery-card">'+plot(id,'mini',{controls:false,caption:details.title})+
   '<div class="gallery-body">'+label(group,'neutral')+'<h2>'+escapeHtml(details.title)+'</h2><p>'+escapeHtml(details.description)+'</p>'+
   link('vector-visual','Mở mô phỏng','btn btn-secondary','play','demo='+id)+'</div></article>';
 }).join('');
 return siteHeader()+'<main class="wrap public-page">'+heading('MÔ PHỎNG',title,'Chọn mô hình, thử tham số và quan sát cách hình dạng thay đổi.')+
  '<div class="tabs" aria-label="Lọc mô phỏng">'+[['all','Tất cả'],['Vectơ','Vectơ'],['Ma trận','Ma trận'],['Không gian','Không gian']].map(([id,text])=>
   link('vector-visual',text,'tab'+(topic===id?' active':''),'','nhom='+encodeURIComponent(id))
  ).join('')+'</div><div class="gallery-grid">'+(cards||'<p>Chưa có mô phỏng trong nhóm này.</p>')+'</div></main>'+footer();
}
function workspace(body,readingMeter=''){
 const practice=['matrix-practice','exam-taking','flashcards'].includes(active[0]);
 return siteHeader(readingMeter)+'<main class="wrap work-main">'+(practice?practiceLinks():'')+body+'</main>'+footer();
}

function practiceLinks(){
 const assigned=active[0]==='matrix-practice'&&params().get('muc')==='da-giao';
 const routes=[
  ['matrix-practice','Bài theo chương','',active[0]==='matrix-practice'&&!assigned],
  ['matrix-practice','Bài được giao','muc=da-giao',assigned],
  ['exam-taking','Kiểm tra','',active[0]==='exam-taking'],
  ['flashcards','Flashcard','',active[0]==='flashcards'],
  ['my-progress','Lịch sử','muc=lich-su',false]
 ];
 return '<nav class="local-links" aria-label="Hình thức luyện tập">'+routes.map(([id,text,query,selected])=>
  '<a class="local-link" href="'+href(id,query)+'"'+(selected?' aria-current="page"':'')+'>'+text+'</a>'
 ).join('')+'</nav>';
}
function labSection(kind,caption=demoNames[kind]){
 const legend={matrix:['A u · Sau biến đổi','','u · Ban đầu'],vectors:['u · Vectơ thứ nhất','kv · Vectơ thứ hai','u + kv · Vectơ tổng'],projection:['u · Vectơ gốc','proj u · Hình chiếu','Thành phần vuông góc'],eigen:['v · Vectơ gốc','λv · Vectơ biến đổi',''],plane:['u · Vectơ sinh','v · Vectơ sinh','Tổ hợp au + bv'],gauss:['Mặt phẳng A','Mặt phẳng B','Mặt phẳng C'],det:['Khối sau biến đổi','Ảnh của e₃','']}[kind];
 const amount={eigen:1.6,projection:1.55,det:.65}[kind]??1;
 return '<section id="mo-phong" class="lesson-lab"><div>'+plot(kind,'wide-plot',{amount,caption})+'<div class="legend lab-legend">'+legend.map((t,i)=>t?'<span class="key-'+i+'"><i></i>'+t+'</span>':'').join('')+'</div><div class="formula live-math">'+liveMath(kind,{amount})+'</div></div>'+labControls(kind)+'</section>';
}
const exercises=[
 {text:'Tính tích A B bằng cách nhân từng hàng của A với từng cột của B.',name:'Nhân hai ma trận 2 × 2',a:[1,2,0,1],b:[2,1,3,0],out:[8,1,3,0],steps:['c₁₁ = 1·2 + 2·3 = 8','c₁₂ = 1·1 + 2·0 = 1','c₂₁ = 0·2 + 1·3 = 3','c₂₂ = 0·1 + 1·0 = 0']},
 {text:'Tính tích A B và so sánh kết quả với bài trước.',name:'Nhân với ma trận chéo',a:[2,0,0,3],b:[2,1,3,0],out:[4,2,9,0],steps:['c₁₁ = 2·2 + 0·3 = 4','c₁₂ = 2·1 + 0·0 = 2','c₂₁ = 0·2 + 3·3 = 9','c₂₂ = 0·1 + 3·0 = 0']},
 {text:'Dự đoán kết quả rồi kiểm tra bằng phép nhân.',name:'Nhân với ma trận đơn vị',a:[1,0,0,1],b:[4,-1,7,2],out:[4,-1,7,2],steps:['Hàng 1 của I chọn hàng 1 của B.','Hàng 2 của I chọn hàng 2 của B.','Kết quả của I B là B.']}
];
function matrix(values){return '<span class="mat">'+values.map(x=>'<span>'+x+'</span>').join('')+'</span>';}
function practice(){
 if(params().get('muc')==='da-giao')return assignedPractice();
 const mode=params().get('che-do');
 if(mode==='gauss')return gaussPractice();
 if(mode!=='nhan')return studyPractice();
 const ex=exercises[state.practice];
 return workspace(heading('LUYỆN TẬP','Luyện tập ma trận','Điền từng ô kết quả và mở lời giải để đối chiếu các bước.',link('matrix-practice','Máy tính từng bước','btn btn-secondary','matrix','che-do=gauss'))+'<div class="split-layout"><section class="card panel exercise"><div class="inline-meta">'+label('Bài '+(state.practice+1)+' / '+exercises.length)+label('Nhập kết quả','neutral')+'</div><h2>'+ex.name+'</h2><p>'+ex.text+'</p><div class="math-row"><span>A =</span>'+matrix(ex.a)+'<span>B =</span>'+matrix(ex.b)+'</div><form id="practice-form"><h3>Kết quả của bạn</h3><div class="math-row answer-row"><span>A B =</span><span class="mat">'+ex.out.map((_,i)=>'<input aria-label="Hàng '+(Math.floor(i/2)+1)+', cột '+(i%2+1)+'" type="number" required step="any" placeholder="?" name="c'+i+'">').join('')+'</span></div><div id="practice-feedback" class="feedback" aria-live="polite" hidden></div><div class="toolbar">'+button('Kiểm tra đáp án','type="submit"','btn btn-primary','check')+button('Bài kế tiếp','type="button" data-next-practice')+'</div></form><details class="solution"><summary>Xem lời giải từng bước</summary><ol>'+ex.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></details></section><div class="card panel context-card">'+pillIcon('matrix','sky')+'<h2>Cách đọc một ô</h2><p>Ô cᵢⱼ lấy hàng i của A nhân vô hướng với cột j của B.</p><div class="formula">cᵢⱼ = aᵢ₁b₁ⱼ + aᵢ₂b₂ⱼ</div>'+link('lesson-view','Xem ma trận trong 3D','plain-link','cube','bai=matrix')+'</div></div>');
}
function exam(){
 if(state.examResult){
  const correct=Object.entries(state.answers).filter(([i,v])=>questions[i][2]===v).length;
  return workspace(heading('KẾT QUẢ','Kiểm tra Đại số tuyến tính','Đề luyện tập · 6 câu')+'<div class="card panel result-panel">'+pillIcon('checkCircle','mint')+'<h2>'+correct+' / '+questions.length+' câu đúng</h2><p>Đối chiếu các câu đã chọn và đáp án bên dưới.</p>'+questions.map(([q,a,c],i)=>'<div class="exam-review"><b>'+(i+1)+'. '+q+'</b><span>'+a[c]+'</span>'+label(state.answers[i]===c?'Đúng':state.answers[i]===undefined?'Bỏ trống':'Sai',state.answers[i]===c?'green':'neutral')+'</div>').join('')+'<div class="toolbar">'+button('Làm lại đề','data-exam-retry','btn btn-primary','reset')+link('my-progress','Xem bảng điểm')+'</div></div>');
 }
 const [q,opts]=questions[state.exam];
 if(!state.examDeadline)state.examDeadline=Date.now()+10*60*1000;
 return workspace(heading('KIỂM TRA','Kiểm tra Đại số tuyến tính','Đề luyện tập · 6 câu trắc nghiệm',label('Đã trả lời '+Object.keys(state.answers).length+' / '+questions.length,'neutral'))+'<div class="split-layout"><section class="card panel exam-panel"><span class="eyebrow">CÂU '+(state.exam+1)+' / '+questions.length+'</span><h2>'+q+'</h2><fieldset><legend class="visually-hidden">Đáp án</legend>'+opts.map((t,i)=>'<label class="option-row"><input type="radio" name="answer" value="'+i+'"'+(state.answers[state.exam]===i?' checked':'')+'><span class="choice-letter">'+String.fromCharCode(65+i)+'</span><span>'+t+'</span></label>').join('')+'</fieldset><div class="toolbar">'+button('Câu trước','data-exam-step="'+(state.exam-1)+'" '+(!state.exam?'disabled':''))+button('Câu tiếp theo','data-exam-step="'+(state.exam+1)+'" '+(state.exam===questions.length-1?'disabled':''),'btn btn-primary')+'</div></section><aside class="card panel context-card"><h2>Phiếu trả lời</h2><p class="exam-timer" aria-label="Thời gian còn lại" id="exam-clock">10:00</p><p>Chọn số câu để xem lại đáp án.</p><div class="exam-numbers">'+questions.map((_,i)=>'<button class="'+(state.exam===i?'active ':'')+(state.answers[i]!==undefined?'answered':'')+'" data-exam-step="'+i+'" aria-label="Câu '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div>'+button('Nộp bài','data-exam-submit','btn btn-primary','check')+'</aside></div>');
}
function metrics(items){return '<div class="metrics">'+items.map(([name,value,detail,i])=>'<div class="card metric">'+pillIcon(i||'bars','sky')+'<span>'+escapeHtml(name)+'</span><b>'+escapeHtml(value)+'</b><small>'+escapeHtml(detail)+'</small></div>').join('')+'</div>';}
function chart(values,labels,name='Phân bố điểm'){
 return '<section class="card panel chart-card"><h2>'+name+'</h2><div class="bar-chart" role="img" aria-label="'+labels.map((l,i)=>l+': '+values[i]).join(', ')+'">'+values.map((v,i)=>'<div class="bar-item"><div class="bar-track"><b>'+v+'</b><span style="height:'+Math.round(v/Math.max(...values)*116)+'px"></span></div><small>'+labels[i]+'</small></div>').join('')+'</div></section>';
}
function table(headers,rows,cls=''){return '<div class="table-scroll"><table class="data-table '+cls+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((d,i)=>i===0?'<th scope="row">'+d+'</th>':'<td>'+d+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
function progress(){
 const completed=new Set(saved('done',[]));
 const learner=studyLearner();
 const counts=studyChapters.map(chapter=>studyProgress(chapter,learner));
 const count=counts.filter((status,index)=>studyCriteria(studyChapters[index],status).every(([, ,met])=>met)).length;
 const current=studyChapters[studyLastAvailable(learner)];
 const res=saved('results',[]);
 const submissions=saved('submissions',[]).filter(entry=>entry.learner===currentAccount().id);
 const grades=saved('grades',{});
 const assigned=submissions.length?'<section class="card panel"><h2>Bài được giao đã nộp</h2>'+
  table(['Bài tập','Điểm','Nhận xét'],submissions.map(entry=>{
   const grade=grades[entry.id];
   return [escapeHtml(entry.title),grade?label(grade.score+' / '+entry.points,'green'):label('Chờ chấm','orange'),escapeHtml(grade?.note)];
  }))+'</section>':'';
 const rows=studyChapters.map((chapter,index)=>{
  const status=counts[index];
  const met=studyCriteria(chapter,status).every(([, ,ready])=>ready);
  return [link('lesson-view',(index+1)+'. '+studyEscape(chapter.title),'plain-link','','bai='+chapter.id),
   status.percent+'%',status.best+' / '+chapter.questions.length,
   label(met?'Đã đạt điều kiện':completed.has(chapter.id)?'Đã đánh dấu đọc':'Đang theo dõi',met?'green':'neutral')];
 });
 return workspace(heading('KẾT QUẢ HỌC TẬP','Tiến độ của tôi','Theo dõi tiến độ đọc và kết quả luyện tập.',link('lesson-view','Tiếp tục học','btn btn-primary','courses','bai='+current.id))+
  metrics([['Bài đạt điều kiện',count+' / '+studyChapters.length,'Đã đủ mốc đọc và điểm','courses'],['Tiến độ',Math.round(count*100/studyChapters.length)+'%','Toàn bộ lộ trình','bars'],['Lần làm đề',res.length,'Bài kiểm tra đã nộp','exam']])+
  '<div class="split-layout"><section class="card panel"><h2>Tiến độ theo chương</h2>'+table(['Bài giảng','Đã đọc','Bài đúng','Trạng thái'],rows)+
  '</section><section class="card panel"><h2>Lịch sử kiểm tra</h2>'+
  (res.length?table(['Bài kiểm tra','Kết quả','Ngày làm'],res.map(result=>['Đại số tuyến tính',label(result.correct+' / '+questions.length),escapeHtml(result.date)])):
  '<div class="empty">'+pillIcon('exam','sky')+'<p>Bạn chưa nộp bài kiểm tra.</p>'+link('exam-taking','Làm đề luyện tập','btn btn-secondary')+'</div>')+'</section></div>'+assigned);
}
function flashQuiz(){
 const [q,opts,correct]=questions[3];
 const chosen=state.flashQuiz;
 return '<section class="card panel quick-check"><h2>Kiểm tra nhanh</h2><p>'+q+'</p><div class="toolbar">'+opts.map((option,i)=>button(option,'data-flash-answer="'+i+'" aria-pressed="'+(i===chosen)+'"','btn '+(i===chosen?'btn-primary':'btn-secondary'))).join('')+'</div>'+(chosen===undefined?'':'<p class="feedback '+(chosen===correct?'good':'')+'" role="status">'+(chosen===correct?'Đúng. Một mặt phẳng qua gốc có cơ sở gồm hai vectơ độc lập.':'Thử lại. Đếm số vectơ độc lập cần dùng để sinh cả mặt phẳng.')+'</p>')+'</section>';
}
function flashcards(){
 const [q,a,t]=flash[state.card];
 return workspace(heading('ÔN TẬP NHANH','Flashcard','Tự trả lời trong đầu, sau đó lật thẻ để kiểm tra.',label(state.known.size+' / '+flash.length+' thẻ đã nhớ','green'))+'<div class="flash-shell"><div class="flash-progress"><span>Thẻ '+(state.card+1)+' / '+flash.length+'</span><progress max="'+flash.length+'" value="'+(state.card+1)+'"></progress></div><button type="button" class="card flash-card" data-flip aria-label="Lật thẻ" aria-pressed="'+state.flipped+'"><span class="badge blue">'+t+'</span><strong>'+ (state.flipped?a:q)+'</strong><span class="flash-hint">'+icon('reset',18)+' '+(state.flipped?'Quay lại câu hỏi':'Bấm để lật thẻ')+'</span></button><div class="toolbar flash-nav">'+button('Thẻ trước','data-flash-step="-1"','btn btn-secondary','left')+button('Đã nhớ','data-known','btn btn-primary','check')+button('Thẻ sau','data-flash-step="1"','btn btn-secondary','right')+'</div>'+flashQuiz()+'</div>');
}
const initialAssignments=[
 {title:'Nhân ma trận 2 × 2',type:'Bài tập',chapter:'Chương 2',date:'2026-12-08',status:'Đã giao',points:10,
  prompt:'Tính tích của [[1,2],[0,1]] và [[2,1],[3,0]]. Trình bày từng phần tử của tích.',answer:'[[8,1],[3,0]]'},
 {title:'Kiểm tra giữa kỳ',type:'Đề kiểm tra',chapter:'Chương 1–3',date:'2026-12-15',status:'Bản nháp'},
 {title:'Vectơ và tích vô hướng',type:'Bài tập',chapter:'Chương 1',date:'2026-12-03',status:'Đã giao'},
 {title:'Không gian con và cơ sở',type:'Bài tập',chapter:'Chương 3',date:'',status:'Bản nháp'},
];
const initialCourses=[{title:'Đại số tuyến tính trực quan',status:'Đang mở',chapters:modules.map(m=>m[0])},{title:'Ôn tập Đại số tuyến tính',status:'Bản nháp',chapters:['Vectơ và ma trận','Không gian vectơ','Trực giao']}];
const gradeStudents=[['Nguyễn Minh Anh','SV24001','8 ; 1 ; 3 ; 0'],['Trần Gia Huy','SV24002','8 ; 1 ; 2 ; 0'],['Bùi Hà Linh','SV24003','8 ; 1 ; 3 ; 0']];
const escapeHtml = str=>String(str??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const displayDate=iso=>iso?iso.split('-').reverse().join('/'):'Chưa đặt';
const input=(name,placeholder,value='',type='text',extra='')=>'<input name="'+name+'" type="'+type+'" placeholder="'+placeholder+'" value="'+escapeHtml(value)+'" '+extra+'>';
const select=(name,values,selected,extra='')=>'<select name="'+name+'" '+extra+'>'+values.map(([val,t])=>'<option value="'+escapeHtml(val)+'"'+(val===selected?' selected':'')+'>'+escapeHtml(t)+'</option>').join('')+'</select>';
const field=(caption,control)=>'<label class="field"><span>'+caption+'</span>'+control+'</label>';
function editor(){
 const savedLessons=saved('editor-lessons',[]);
 const draft=savedLessons[state.draft]??{
  title:'Ma trận như một phép biến đổi',chapter:studyChapters[0].title,
  body:'Quan sát khối lập phương trước và sau phép co giãn.',demo:'matrix',dimension:'3',status:'Bản nháp'
 };
 const tabs=['Soạn bài','Bài đã lưu ('+savedLessons.length+')','Lộ trình'].map((text,index)=>
  button(text,'type="button" data-editor-tab="'+index+'" aria-pressed="'+(state.editorTab===index)+'"','tab'+(state.editorTab===index?' active':''))
 ).join('');
 let content;
 if(state.editorTab===1){
  content='<section class="card panel"><h2>Bài giảng đã lưu</h2>'+(savedLessons.length?
   table(['Bài giảng','Chương','Trạng thái','Thao tác'],savedLessons.map((lesson,index)=>[
    escapeHtml(lesson.title),escapeHtml(lesson.chapter),label(lesson.status,lesson.status==='Đã xuất bản'?'green':'neutral'),
    '<div class="row-actions">'+button('Chỉnh sửa','data-edit-lesson="'+index+'"','text-button')+
    button('Xem trước','data-preview-lesson="'+index+'"','text-button')+
    button('Xóa','data-delete="editor-lessons:'+index+'"','text-button danger')+'</div>'
   ])):'<div class="empty"><p>Chưa có bài giảng được lưu.</p>'+button('Soạn bài','data-editor-tab="0"','btn btn-primary')+'</div>')+'</section>';
 }else if(state.editorTab===2){
  content='<section class="card panel"><h2>Bài giảng chính thức</h2>'+table(['Bài','Chủ đề','Bài tập','Học liệu'],studyChapters.map((chapter,index)=>[
   String(index+1),studyEscape(chapter.title),String(chapter.questions.length),
   link('lesson-view','Xem bài giảng','plain-link','','bai='+chapter.id)
  ]))+'</section>';
 }else{
  const chapters=[...new Set([...studyChapters.map(chapter=>chapter.title),draft.chapter])];
  const model=Object.hasOwn(demoNames,draft.demo)?draft.demo:'matrix';
  const dimension=Number(draft.dimension)===2?2:3;
  content='<div class="split-layout editor-layout"><section class="card panel"><form id="editor-form"><h2>Nội dung bài giảng</h2>'+
   field('Tiêu đề bài giảng',input('title','Tên bài giảng',state.draft===-2?'':draft.title,'text','required'))+
   field('Chương',select('chapter',chapters.map(title=>[title,title]),draft.chapter))+
   field('Nội dung','<textarea rows="6" name="body" required placeholder="Viết mục tiêu và lời giải thích…">'+escapeHtml(state.draft===-2?'':draft.body)+'</textarea>')+
   field('Mô phỏng đính kèm',select('demo',Object.entries(demoNames),model,'data-editor-demo'))+
   field('Chế độ hiển thị',select('dimension',[['2','2D'],['3','3D']],String(dimension),'data-editor-dimension'))+
   '<div class="toolbar">'+button('Lưu bản nháp','type="submit" name="submitMode" value="Bản nháp"')+
   button('Xuất bản mẫu','type="submit" name="submitMode" value="Đã xuất bản"','btn btn-primary','check')+'</div></form></section>'+
   '<aside class="card panel editor-preview"><h2>Xem trước mô phỏng</h2><div data-editor-preview>'+plot(model,'mini',{controls:false,dimension})+'</div></aside></div>';
 }
 return workspace(heading('HỌC LIỆU','Soạn bài giảng','Soạn nội dung, chọn mô hình đính kèm và xem lại bài đã lưu.',
  button('Bài giảng mới','data-new-lesson','btn btn-primary','plus'))+'<div class="tabs editor-tabs" role="group" aria-label="Chế độ soạn bài">'+tabs+'</div>'+content);
}

function toolRow(placeholder,filters){
 return '<div class="table-tools"><label class="search-box">'+icon('search',19)+input('search',placeholder,'','search','data-table-search aria-label="'+placeholder+'"')+'</label>'+
  select('filter',filters,'','data-table-filter aria-label="Lọc danh sách"')+'</div>';
}
function rowActions(type,index){
 return '<div class="row-actions">'+button('Chỉnh sửa','data-edit="'+type+':'+index+'"','text-button')+
  button(type==='users'?'Vô hiệu hóa':'Lưu trữ','data-archive="'+type+':'+index+'"','text-button danger')+'</div>';
}
const assignmentTypes=['Bài tập','Đề kiểm tra','Câu hỏi'];
const assignmentStatuses=['Bản nháp','Đã giao','Lưu trữ'];
const assignmentId=(assignment,index)=>assignment.id??'assignment-'+index;

function assignments(){
 const list=saved('assignments',initialAssignments);
 const bank=params().get('muc')==='ngan-hang';
 const tabs='<nav class="local-links" aria-label="Quản lý bài tập">'+
  link('assignment-manager','Bài tập và đề','local-link'+(!bank?' active':''))+
  link('assignment-manager','Ngân hàng câu hỏi','local-link'+(bank?' active':''),'','muc=ngan-hang')+'</nav>';
 const rows=list.map((record,index)=>({record,index})).filter(({record})=>bank?record.type==='Câu hỏi':record.type!=='Câu hỏi')
  .map(({record,index})=>[
   escapeHtml(record.title),escapeHtml(record.type),escapeHtml(record.chapter),escapeHtml(displayDate(record.date)),
   label(record.points??10,'neutral'),label(record.status,record.status==='Đã giao'?'green':'neutral'),rowActions('assignments',index)
  ]);
 const reference=bank?'<section class="card panel bank-reference"><h2>130 bài tập trong lộ trình</h2>'+
  studyChapters.map((chapter,index)=>'<details class="outline-row bank-chapter"><summary><b>Bài '+(index+1)+' · '+studyEscape(chapter.title)+'</b>'+icon('down',16)+'</summary>'+
   '<ol>'+chapter.questions.map(([title,prompt,solution])=>'<li><h3>'+studyEscape(title)+'</h3><p>'+studyEscape(prompt)+'</p>'+
    '<details class="solution"><summary>Xem lời giải</summary><p>'+studyEscape(solution)+'</p></details></li>').join('')+'</ol></details>').join('')+'</section>':'';
 return workspace(heading('GIẢNG DẠY',bank?'Ngân hàng câu hỏi':'Quản lý bài tập và đề','Quản lý nội dung, đáp án, thang điểm và trạng thái giao bài.',
  button(bank?'Thêm câu hỏi':'Tạo bài hoặc đề','data-edit="assignments:-1"','btn btn-primary','plus'))+tabs+
  '<section class="card panel"><h2>'+(bank?'Câu hỏi đã soạn':'Danh sách bài tập và đề')+'</h2>'+
  (rows.length?toolRow('Tìm theo tên bài',[['','Mọi trạng thái'],...assignmentStatuses.map(s=>[s,s])])+
   table(['Tên bài','Loại','Phạm vi','Hạn nộp','Thang điểm','Trạng thái','Thao tác'],rows):'<p>Chưa có nội dung trong mục này.</p>')+'</section>'+reference);
}

function deliveredAssignments(){
 return saved('assignments',initialAssignments).map((item,index)=>({...item,id:assignmentId(item,index)}))
  .filter(item=>item.status==='Đã giao'&&item.type!=='Câu hỏi');
}

function assignedPractice(){
 const learner=currentAccount();
 const submissions=saved('submissions',[]);
 const grades=saved('grades',{});
 const cards=deliveredAssignments().map(assignment=>{
  const submission=submissions.find(item=>item.assignment===assignment.id&&item.learner===learner.id);
  const grade=submission?grades[submission.id]:null;
  const answer=grade?
   '<p class="submitted-response">'+escapeHtml(submission.response)+'</p><div class="feedback good"><b>Điểm '+escapeHtml(grade.score)+' / '+escapeHtml(assignment.points??10)+'</b><p>'+escapeHtml(grade.note)+'</p></div>':
   '<form id="assignment-response-'+escapeHtml(assignment.id)+'" class="assignment-response-form" data-assignment="'+escapeHtml(assignment.id)+'">'+
   field('Bài làm','<textarea name="response" required rows="4" maxlength="6000">'+escapeHtml(submission?.response)+'</textarea>')+
   button(submission?'Cập nhật bài nộp':'Nộp bài','type="submit"','btn btn-primary','check')+'</form>';
  return '<section class="card panel assigned-card"><div class="section-head"><div><h2>'+escapeHtml(assignment.title)+'</h2><p>'+
   escapeHtml(assignment.chapter)+' · Hạn nộp '+escapeHtml(displayDate(assignment.date))+'</p></div>'+
   label(grade?'Đã chấm':submission?'Đã nộp':'Chưa nộp',grade?'green':'neutral')+'</div>'+
   (assignment.prompt?'<p class="submitted-response">'+escapeHtml(assignment.prompt)+'</p>':'')+answer+'</section>';
 }).join('');
 return workspace(heading('LUYỆN TẬP','Bài được giao','Nộp bài làm và xem phản hồi của giảng viên.')+
  (cards||'<section class="card panel"><p>Chưa có bài tập được giao.</p></section>'));
}

function submitAssignment(form,data){
 const learner=currentAccount();
 if(currentRole()!=='student'||active[0]!=='matrix-practice'||params().get('muc')!=='da-giao')return;
 const assignment=deliveredAssignments().find(item=>item.id===form.dataset.assignment);
 const response=data.response?.trim();
 if(!assignment||!response){toast('Nhập bài làm trước khi nộp.');return;}
 const submissions=saved('submissions',[]);
 const id=assignment.id+':'+learner.id;
 if(saved('grades',{})[id]){toast('Bài này đã được chấm.');return;}
 const entry={id,assignment:assignment.id,learner:learner.id,name:profileData().name,title:assignment.title,response,points:assignment.points??10};
 store('submissions',[entry,...submissions.filter(submission=>submission.id!==id)]);
 activity('Nộp bài tập được giao');
 afterRender('Đã lưu bài nộp.');
}

function gradingEntries(){
 const samples=gradeStudents.map(([name,id,response])=>({name,id,response,title:'Nhân ma trận 2 × 2',points:10}));
 return [...saved('submissions',[]),...samples];
}
function grading(){
 const entries=gradingEntries();
 const grades=saved('grades',{});
 const selected=entries.find(item=>item.id===state.gradeStudent)??entries[0];
 const grade=grades[selected.id]??{};
 const assignment=deliveredAssignments().find(item=>item.id===selected.assignment);
 const count=entries.filter(entry=>grades[entry.id]).length;
 return workspace(heading('CHẤM BÀI','Chấm bài và phản hồi','Xem bài làm theo danh sách, nhập điểm và ghi nhận xét.',label(count+' / '+entries.length+' đã chấm','green'))+
  '<div class="split-layout grading-layout"><section class="card panel"><h2>Bài đã nộp</h2><div class="submissions">'+entries.map(entry=>
   '<button type="button" data-grade-student="'+escapeHtml(entry.id)+'" class="submission'+(entry.id===selected.id?' active':'')+'"><span class="avatar">'+
   escapeHtml(entry.name.split(' ').slice(-2).map(word=>word[0]).join(''))+'</span><span><b>'+escapeHtml(entry.name)+'</b><small>'+
   escapeHtml(entry.title)+'</small></span>'+label(grades[entry.id]?'Đã chấm':'Chưa chấm',grades[entry.id]?'green':'neutral')+'</button>'
  ).join('')+'</div></section><section class="card panel"><div class="section-head"><div><h2>'+escapeHtml(selected.name)+'</h2><p>'+escapeHtml(selected.title)+
  '</p></div>'+label(grade.score!==undefined?grade.score+' / '+selected.points:'Chờ chấm',grade.score!==undefined?'green':'orange')+'</div>'+
  '<div class="feedback submitted-response">'+escapeHtml(selected.response)+'</div>'+
  (assignment?.answer?'<details class="solution"><summary>Đáp án tham khảo</summary><p>'+escapeHtml(assignment.answer)+'</p></details>':'')+
  '<form id="grade-form" data-id="'+escapeHtml(selected.id)+'">'+
  field('Điểm trên '+selected.points,input('score','Nhập điểm',grade.score??'','number','min="0" max="'+selected.points+'" step=".25" required'))+
  field('Nhận xét','<textarea name="note" rows="4">'+escapeHtml(grade.note)+'</textarea>')+
  '<div class="toolbar">'+button('Lưu nhận xét','type="submit"','btn btn-primary','check')+'</div></form></section></div>');
}
const statsData=[
 {name:'LA01',students:'36',avg:'7,8',rate:'89%',values:[1,3,9,16,7],topics:[['Vectơ & hình học','92%'],['Ma trận & hệ phương trình','81%'],['Không gian vectơ','72%']]},
 {name:'LA02',students:'32',avg:'7,2',rate:'84%',values:[2,5,11,10,4],topics:[['Vectơ & hình học','87%'],['Ma trận & hệ phương trình','76%'],['Không gian vectơ','67%']]}
];
function classStats(){
 const s=statsData[state.stats]??statsData[0];
 const delivered=new Set(deliveredAssignments().map(item=>item.id));
 const students=new Set(accounts().filter(user=>user.role===roleNames.student&&user.status==='Hoạt động').map(user=>user.id));
 const submitted=saved('submissions',[]).filter(entry=>delivered.has(entry.assignment)&&students.has(entry.learner)).length;
 const expected=delivered.size*students.size;
 return workspace(heading('THỐNG KÊ','Thống kê lớp học','Quan sát phân bố điểm và chủ đề sinh viên cần ôn thêm.',select('class',statsData.map((d,i)=>[String(i),'Lớp '+d.name]),String(state.stats||0),'data-class aria-label="Chọn lớp"'))+
  metrics([['Sinh viên',s.students,'Trong lớp mẫu '+s.name,'people'],['Điểm trung bình',s.avg,'Trên thang điểm 10','bars'],['Đã hoàn thành',s.rate,'Nộp đề giữa kỳ ở lớp mẫu','checkCircle'],['Nộp bài được giao',expected?Math.round(submitted*100/expected)+'%':'—',submitted+' / '+expected+' lượt nộp trên trình duyệt','exam']])+
  '<div class="split-layout">'+chart(s.values,['0–2','>2–4','>4–6','>6–8','>8–10'])+'<section class="card panel"><h2>Kết quả theo chủ đề</h2>'+
  table(['Chủ đề','Tỷ lệ đúng'],s.topics.map(([t,v])=>[t,label(v)]))+'<p class="small">Dữ liệu minh họa cho lớp '+s.name+'.</p></section></div>');
}
function permissionsTable(){
 const routes=[
  ['lesson-view','Đọc bài giảng'],['matrix-practice','Làm bài theo chương'],['exam-taking','Làm đề kiểm tra'],
  ['lesson-editor','Soạn và quản lý bài giảng'],['assignment-manager','Quản lý bài tập'],
  ['grading','Chấm bài'],['class-stats','Xem thống kê lớp'],
  ['admin-users','Quản lý người dùng và quyền'],['admin-courses','Quản lý học liệu'],['admin-dashboard','Cấu hình hệ thống']
 ];
 return '<section class="card panel permission-matrix"><h2>Quyền theo vai trò</h2>'+
  table(['Chức năng',roleNames.student,roleNames.teacher,roleNames.admin],routes.map(([page,text])=>[
   text,...['student','teacher','admin'].map(role=>pageRoles[page].includes(role)?label('Có quyền','green'):'—')
  ]))+'</section>';
}

function users(){
 const list=accounts();
 const permissions=params().get('muc')==='phan-quyen';
 const statuses={'Hoạt động':'green','Chờ duyệt':'orange','Vô hiệu hóa':'neutral','Từ chối':'red'};
 const rows=list.map((user,index)=>[
  escapeHtml(user.name),escapeHtml(user.email),escapeHtml(user.role),label(user.status,statuses[user.status]??'neutral'),
  user.status==='Chờ duyệt'?'<div class="row-actions">'+button('Duyệt','data-approve="'+index+'"','text-button')+
   button('Từ chối','data-reject="'+index+'"','text-button danger')+'</div>':rowActions('users',index)
 ]);
 return workspace(heading('QUẢN TRỊ',permissions?'Phân quyền':'Người dùng',permissions?'Kiểm tra quyền theo vai trò và cấp quyền cho tài khoản.':'Duyệt đăng ký và cập nhật trạng thái tài khoản.',
  button('Thêm tài khoản','data-edit="users:-1"','btn btn-primary','plus'))+(permissions?permissionsTable():'')+
  '<section class="card panel"><h2>Danh sách tài khoản</h2>'+toolRow('Tìm tên hoặc email',[['','Mọi trạng thái'],...accountStatuses.map(status=>[status,status])])+
  table(['Họ và tên','Email','Vai trò','Trạng thái','Thao tác'],rows)+'</section>');
}

function adminCourses(){
 const models=params().get('muc')==='mo-hinh';
 const library=params().get('muc')==='bo-hoc-lieu';
 const nav='<nav class="local-links" aria-label="Quản lý nội dung">'+
  link('admin-courses','Danh mục','local-link'+(!models&&!library?' active':''))+
  link('admin-courses','Mô phỏng','local-link'+(models?' active':''),'','muc=mo-hinh')+
  link('admin-courses','Bộ học liệu mẫu','local-link'+(library?' active':''),'','muc=bo-hoc-lieu')+'</nav>';
 let body;
 if(models){
  body='<section class="card panel"><h2>Danh sách mô phỏng</h2>'+table(['Mô hình','Nhóm','Mô tả','Thao tác'],galleryEntries.map(([id,group],index)=>{
   const details=galleryDetails(id);
   return [link('vector-visual',escapeHtml(details.title),'plain-link','','demo='+id),group,escapeHtml(details.description),
    button('Chỉnh sửa','data-edit="models:'+index+'"','text-button')];
  }))+'</section>';
 }else if(library){
  const list=saved('courses',initialCourses);
  const current=Math.min(state.course||0,Math.max(0,list.length-1));
  const collection=list[current];
  body='<div class="split-layout"><section class="card panel"><div class="section-head"><h2>Bộ học liệu</h2>'+
   button('Tạo bộ học liệu','data-edit="courses:-1"','btn btn-secondary','plus')+'</div>'+
   table(['Tên','Trạng thái','Thao tác'],list.map((record,index)=>[
    button(escapeHtml(record.title),'data-course="'+index+'" aria-pressed="'+(index===current)+'"','text-button'),
    label(record.status,record.status==='Đang mở'?'green':'neutral'),rowActions('courses',index)
   ]))+'</section><section class="card panel"><h2>Thứ tự mục</h2>'+
   (collection?'<p>'+escapeHtml(collection.title)+'</p><ol class="chapter-order">'+collection.chapters.map((chapter,index)=>
    '<li><b>'+escapeHtml(chapter)+'</b><div>'+
    button('Lên','data-reorder="'+current+':'+index+':-1" '+(index===0?'disabled':''),'btn btn-secondary compact')+
    button('Xuống','data-reorder="'+current+':'+index+':1" '+(index===collection.chapters.length-1?'disabled':''),'btn btn-secondary compact')+'</div></li>'
   ).join('')+'</ol>':'<p>Chưa có bộ học liệu.</p>')+'</section></div>';
 }else{
  body=metrics([
   ['Bài giảng',studyChapters.length,'Trong lộ trình','courses'],
   ['Bài tập',studyChapters.reduce((total,chapter)=>total+chapter.questions.length,0),'Trong lộ trình','matrix'],
   ['Mô phỏng',galleryEntries.length,'Trong Gallery Vector','cube']
  ])+'<div class="split-layout"><section class="card panel"><h2>Bài giảng và học liệu</h2><div class="toolbar">'+
   link('lesson-editor','Quản lý bài giảng','btn btn-primary','edit')+link('courses','Xem lộ trình')+'</div></section>'+
   '<section class="card panel"><h2>Bài tập và đề kiểm tra</h2><div class="toolbar">'+
   link('assignment-manager','Quản lý bài tập','btn btn-primary','exam')+
   link('assignment-manager','Ngân hàng câu hỏi','btn btn-secondary','','muc=ngan-hang')+'</div></section></div>';
 }
 return workspace(heading('QUẢN TRỊ','Nội dung học tập','Quản lý bài giảng, bài tập, bộ học liệu và thông tin mô phỏng.')+nav+body);
}

function activityPanel(limit){
 const items=saved('activity',[]).slice(0,limit);
 return '<section class="card panel"><h2>Nhật ký hoạt động</h2>'+
  (items.length?table(['Thời gian','Tài khoản','Hoạt động'],items.map(entry=>[
   escapeHtml(new Date(entry.date).toLocaleString('vi-VN')),escapeHtml(entry.actor),escapeHtml(entry.message)
  ])):'<p>Chưa có hoạt động được ghi nhận.</p>')+'</section>';
}

function adminDashboard(){
 const system=params().get('muc')==='he-thong';
 if(system){
  const settings=systemSettings();
  const configuration='<section class="card panel"><h2>Cấu hình hệ thống</h2>'+
   '<p>Phiên đăng nhập và dữ liệu trình diễn được quản lý trong trình duyệt.</p>'+
   '<form id="settings-form">'+field('Tên hiển thị',input('name','Tên hệ thống',settings.name,'text','required maxlength="70"'))+
   '<label class="checkline"><input type="checkbox" name="registration" '+(settings.registration?'checked':'')+'> Cho phép tạo tài khoản mới</label>'+
   '<div class="toolbar">'+button('Lưu cấu hình','type="submit"','btn btn-primary','check')+'</div></form></section>';
  return workspace(heading('QUẢN TRỊ','Hệ thống','Xem cấu hình và các hoạt động của bản mô phỏng.')+'<div class="split-layout">'+configuration+activityPanel(30)+'</div>');
 }
 const list=accounts();
 return workspace(heading('QUẢN TRỊ','Tổng quan quản trị','Theo dõi tài khoản, học liệu và hoạt động gần đây.',link('admin-users','Quản lý người dùng','btn btn-primary','people'))+
  metrics([
   ['Tài khoản',list.length,list.filter(user=>user.status==='Chờ duyệt').length+' yêu cầu chờ duyệt','people'],
   ['Sinh viên',list.filter(user=>user.role===roleNames.student).length,'Tài khoản sinh viên','courses'],
   ['Giảng viên',list.filter(user=>user.role===roleNames.teacher).length,'Tài khoản giảng viên','edit'],
   ['Học liệu',studyChapters.length+' bài giảng',studyChapters.reduce((sum,chapter)=>sum+chapter.questions.length,0)+' bài tập','matrix']
  ])+activityPanel(6));
}

function studentOverview(){
 const learner=studyLearner();
 const current=studyChapters[studyLastAvailable(learner)];
 const status=studyProgress(current,learner);
 const done=studyChapters.filter(chapter=>studyCriteria(chapter,studyProgress(chapter,learner)).every(([, ,met])=>met)).length;
 const percent=Math.floor(done*100/studyChapters.length);
 const results=saved('results',[]);
 const account=currentAccount();
 const submitted=new Set(saved('submissions',[]).filter(item=>item.learner===account.id).map(item=>item.assignment));
 const pending=deliveredAssignments().filter(item=>!submitted.has(item.id));
 const score=studyScorePercent(status.best,current);
 const review=studyChapters.find(chapter=>{
  const candidate=studyProgress(chapter,learner);
  return candidate.best>0&&studyScorePercent(candidate.best,chapter)<studyPassingPercent;
 })??current;
 return workspace(heading('KHÔNG GIAN HỌC','Chào '+escapeHtml(profileData().name||account.name),'Theo dõi lộ trình Đại số tuyến tính và tiếp tục từ bài đang học.',
  link('lesson-view','Tiếp tục học','btn btn-primary','play','bai='+current.id))+
  metrics([['Tiến độ',percent+'%',done+' / '+studyChapters.length+' bài đủ điều kiện','bars'],
   ['Bài được giao',pending.length,'Chưa nộp','exam'],
   ['Kiểm tra gần nhất',results.length?results[0].correct+' / '+questions.length:'—',results[0]?.date??'Chưa nộp bài kiểm tra','checkCircle']])+
  '<div class="split-layout"><section class="card panel"><h2>Bài đang học</h2><h3>'+studyEscape(current.title)+'</h3><p>Đã đọc '+status.percent+
  '% · Điểm luyện tập cao nhất '+score+'%</p><progress class="overview-progress" max="100" value="'+status.percent+'" aria-label="Tiến độ đọc bài đang học"></progress>'+
  '<div class="toolbar">'+link('lesson-view','Mở bài giảng','btn btn-primary','courses','bai='+current.id)+
  link('matrix-practice','Làm bài tập','btn btn-secondary','matrix','chuong='+current.id)+'</div></section>'+
  '<section class="card panel"><h2>Gợi ý ôn tập</h2><p>'+studyEscape(review.title)+'</p>'+
  '<div class="toolbar">'+link('lesson-view','Ôn bài giảng','btn btn-secondary','courses','bai='+review.id)+link('flashcards','Mở Flashcard')+'</div>'+
  (pending.length?'<h3>Bài tập cần nộp</h3><ul class="task-list">'+pending.slice(0,3).map(item=>'<li>'+escapeHtml(item.title)+'</li>').join('')+
   '</ul>'+link('matrix-practice','Xem bài được giao','plain-link','','muc=da-giao'):'')+'</section></div>');
}

function teacherOverview(){
 const submissions=gradingEntries();
 const grades=saved('grades',{});
 const pending=submissions.filter(entry=>!grades[entry.id]);
 const assignments=saved('assignments',initialAssignments);
 return workspace(heading('GIẢNG DẠY','Tổng quan giảng dạy','Theo dõi học liệu, bài tập đã giao và những bài đang chờ chấm.',
  link('lesson-editor','Soạn bài giảng','btn btn-primary','edit'))+
  metrics([
   ['Bài giảng',studyChapters.length,saved('editor-lessons',[]).length+' bài soạn đã lưu','courses'],
   ['Bài tập',studyChapters.reduce((sum,chapter)=>sum+chapter.questions.length,0),assignments.filter(item=>item.status==='Đã giao').length+' nội dung đã giao','matrix'],
   ['Chờ chấm',pending.length,submissions.length+' bài đã nộp','checkCircle']
  ])+'<div class="split-layout"><section class="card panel"><h2>Bài nộp chờ chấm</h2>'+
  (pending.length?table(['Sinh viên','Bài nộp'],pending.slice(0,5).map(entry=>[escapeHtml(entry.name),escapeHtml(entry.title)])):'<p>Đã chấm tất cả bài đã nộp.</p>')+
  '<div class="toolbar">'+link('grading','Đến trang chấm bài','btn btn-secondary','check')+'</div></section>'+
  '<section class="card panel"><h2>Hoạt động lớp học</h2>'+table(['Lớp','Điểm trung bình','Tỷ lệ nộp đề'],statsData.map(item=>[item.name,item.avg,item.rate]))+
  '<div class="toolbar">'+link('class-stats','Xem thống kê lớp')+'</div></section></div>');
}

function homeForRole(){
 const role=currentRole();
 if(role==='student')return studentOverview();
 if(role==='teacher')return teacherOverview();
 if(role==='admin')return adminDashboard();
 return home();
}
const renderers={
 'index':homeForRole,'courses':courses,'vector-visual':gallery,'lesson-view':studyLesson,
 'matrix-practice':practice,'exam-taking':exam,'my-progress':progress,'flashcards':flashcards,
 'lesson-editor':editor,'assignment-manager':assignments,'grading':grading,'class-stats':classStats,
 'admin-users':users,'admin-courses':adminCourses,'admin-dashboard':adminDashboard
};
const diagrams=new Map();
let motion=null;
function setTheme(choice=saved('theme','system')){
 if(!['system','light','dark'].includes(choice))choice='system';
 document.documentElement.dataset.theme=choice==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):choice;
 const trigger=app.querySelector('.theme-switch summary');
 if(trigger)trigger.innerHTML=icon(document.documentElement.dataset.theme==='dark'?'moon':'sun',20);
}
function draw(stage,values){
 stage.innerHTML=diagramMarkup(stage.dataset.diagram,{mini:!!stage.closest('.mini'),...values});
}
function bindDiagrams(){
 diagrams.clear();
 for(const stage of app.querySelectorAll('.plot-stage')){
  const original={yaw:-.77,pitch:.48,amount:Number(stage.dataset.amount??1),grid:true,marks:true,showBase:true,transformMode:stage.dataset.mode||'co',dimension:Number(stage.dataset.dimension??3)};
  let view={...original};
  const update=(delta={})=>{view={...view,...delta};draw(stage,view);return view;};
  diagrams.set(stage,update);
  let drag=null;
  stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);stage.classList.add('dragging');});
  stage.addEventListener('pointermove',e=>{if(!drag)return;update({yaw:view.yaw+(e.clientX-drag[0])*.010,pitch:Math.min(1.45,Math.max(-1.45,view.pitch+(e.clientY-drag[1])*.009))});drag=[e.clientX,e.clientY];});
  stage.addEventListener('lostpointercapture',()=>{drag=null;stage.classList.remove('dragging');});
  stage.addEventListener('keydown',e=>{const d={ArrowLeft:[-.13,0],ArrowRight:[.13,0],ArrowUp:[0,-.11],ArrowDown:[0,.11]}[e.key];if(d){e.preventDefault();update({yaw:view.yaw+d[0],pitch:Math.min(1.45,Math.max(-1.45,view.pitch+d[1]))});}});
  stage.closest('.plot').querySelector('[data-reset]')?.addEventListener('click',()=>update({yaw:original.yaw,pitch:original.pitch}));
 }
}
let glassResizeObserver;
let glassSelectionObserver;

function bindGlassChoices(previousEditorTab){
 glassResizeObserver?.disconnect();
 glassSelectionObserver?.disconnect();
 if(typeof ResizeObserver!=='function')return;

 const refreshers=new Map();
 glassResizeObserver=new ResizeObserver(entries=>{
  for(const {target} of entries)refreshers.get(target)();
 });
 glassSelectionObserver=new MutationObserver(records=>{
  const groups=new Set(records.map(({target})=>target.parentElement));
  for(const group of groups)refreshers.get(group)?.();
 });

 const previousNavigation=readBrowser(true,'vs-navigation-origin',null);
 if(previousNavigation)writeBrowser(true,'vs-navigation-origin',undefined);
 for(const group of app.querySelectorAll('.top-links, .tabs, .view-toggle')){
  const choices=Array.from(group.children).filter(item=>item.matches('.nav-link, .tab'));
  if(!choices.length)continue;

  group.classList.add('glass-choices');
  let hovered=null;
  const moveLens=choice=>{
   const width=choice?.offsetWidth;
   if(!width){
    delete group.dataset.glassReady;
    return;
   }
   const {offsetLeft,offsetTop,offsetHeight}=choice;
   group.style.setProperty('--lens-x',offsetLeft+'px');
   group.style.setProperty('--lens-y',offsetTop+'px');
   group.style.setProperty('--lens-width',width+'px');
   group.style.setProperty('--lens-height',offsetHeight+'px');
   group.dataset.glassReady='';
   if(choice.dataset.editorTab!==undefined)group.dataset.glassEditorTab=choice.dataset.editorTab;
   if(choice.dataset.navItem)group.dataset.glassNavItem=choice.dataset.navItem;
  };
  const refresh=()=>{
   if(!group.isConnected)return;
   const focused=choices.find(item=>item.matches(':focus-visible'));
   const selected=choices.find(item=>item.matches('.active,[aria-pressed="true"]'));
   moveLens(focused||hovered||selected);
  };

  const previousTab=previousEditorTab===undefined?null:choices.find(item=>item.dataset.editorTab===previousEditorTab);
  const selected=choices.find(item=>item.classList.contains('active'));
  const previousLink=selected?.dataset.navItem&&previousNavigation?.to===selected.dataset.navItem?
   choices.find(item=>item.dataset.navItem===previousNavigation.from):null;
  const previous=previousTab||previousLink;
  if(previous&&previous!==selected){
   moveLens(previous);
   // Resolve the initial lens position so CSS can transition to the new selection.
   void getComputedStyle(group,'::before').transform;
  }
  refresh();

  group.addEventListener('pointerover',event=>{
   if(event.pointerType!=='mouse')return;
   const choice=choices.find(item=>item.contains(event.target));
   if(!choice||choice===hovered)return;
   hovered=choice;
   refresh();
  });
  group.addEventListener('pointerleave',()=>{
   hovered=null;
   refresh();
  });
  group.addEventListener('focusin',refresh);
  group.addEventListener('focusout',()=>queueMicrotask(refresh));

  refreshers.set(group,refresh);
  glassResizeObserver.observe(group);
  for(const choice of choices){
   glassSelectionObserver.observe(choice,{attributeFilter:['aria-pressed']});
  }
 }
}

function stopStudyView(){
 disposeStudyView?.();
 disposeStudyView=null;
}

function pageRedirect(){
 const role=currentRole();
 if(!canVisit(active[0],role,params())){
  return role==='guest'?href('login',nextQuery(active[0],params())):href('403');
 }
 if(role!=='guest'&&['login','register','forgot-password'].includes(active[0]))return href(roleHome(role));
 return '';
}

function viewIdentity(){
 const account=currentAccount();
 return (previewRole===null?'live:':'preview:')+(account?.id??'guest')+':'+(account?.role??roleNames.guest);
}

function render(){
 const previousEditorTab=app.querySelector('.editor-tabs')?.dataset.glassEditorTab;
 stopStudyView();
 stopLab();
 if(motion!==null){cancelAnimationFrame(motion);motion=null;}
 active=route();
 const redirect=pageRedirect();
 if(redirect){
  app.replaceChildren();
  location.replace(redirect);
  return;
 }
 const owner=viewIdentity();
 if(viewOwner!==owner){
  state=initialViewState();
  state.known=new Set(saved('known-cards',[]));
  viewOwner=owner;
 }
 document.title=active[1]+' · '+systemSettings().name;
 app.innerHTML=(renderers[active[0]]||sharedScreen)()+'<dialog id="dialog" aria-labelledby="dialog-title"><div id="dialog-content"></div></dialog><div id="toast" role="status" hidden></div>';
 bindStudentStudy();
 bindDiagrams();
 bindGlassChoices(previousEditorTab);
 updateExamClock();
}
let toastTimer;
function finishExam(){
 if(active[0]!=='exam-taking'||currentRole()!=='student'){render();return;}
 if(state.examResult)return;
 state.examResult=true;
 const correct=Object.entries(state.answers).filter(([i,v])=>questions[i][2]===v).length;
 store('results',[{correct,date:new Date().toLocaleDateString('vi-VN')},...saved('results',[])]);
 afterRender('Đã lưu kết quả kiểm tra.');
}
function updateExamClock(){
 const clock=document.querySelector('#exam-clock');
 if(!clock)return;
 const seconds=Math.max(0,Math.ceil((state.examDeadline-Date.now())/1000));
 if(seconds===0){finishExam();return;}
 clock.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
}
setInterval(updateExamClock,1000);
function toast(message){
 const el=document.querySelector('#toast');
 if(!el)return;
 el.textContent=message;el.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3400);
}
const recordSets={assignments:initialAssignments,courses:initialCourses,'editor-lessons':[]};
const recordLabels={assignments:'bài tập hoặc đề',users:'tài khoản',courses:'bộ học liệu','editor-lessons':'bài giảng',models:'mô phỏng'};
const recordRoles={users:['admin'],courses:['admin'],models:['admin'],assignments:['teacher','admin'],'editor-lessons':['teacher','admin']};
function canManage(key){return Boolean(recordRoles[key]?.includes(currentRole()));}
function recordList(key){return key==='users'?accounts():saved(key,recordSets[key]);}

function commitAccounts(users,message){
 if(!canManage('users'))return;
 if(!users.some(user=>user.role===roleNames.admin&&user.status==='Hoạt động')){
  toast('Cần giữ ít nhất một quản trị viên đang hoạt động.');
  return;
 }
 if(!store('users',users)){toast('Trình duyệt chưa lưu được thay đổi.');return;}
 activity(message);
 afterRender(message);
}
function setAccountStatus(index,status,requestOnly=false){
 if(!canManage('users')||!accountStatuses.includes(status))return;
 const list=accounts();
 const account=list[index];
 if(!account||requestOnly&&account.status!=='Chờ duyệt')return;
 list[index]={...account,status};
 commitAccounts(list,'Đã cập nhật trạng thái tài khoản.');
}

function openDialog(content){
 const dialog=document.querySelector('#dialog');
 const body=dialog.querySelector('#dialog-content');
 body.innerHTML=content;
 const title=body.querySelector('h2');
 if(title)title.id='dialog-title';
 if(!dialog.open)dialog.showModal();
}
function textarea(name,value,extra=''){
 return '<textarea name="'+name+'" rows="4" '+extra+'>'+escapeHtml(value)+'</textarea>';
}
function editDialog(key,index){
 if(!canManage(key)||!Number.isInteger(index)||index<-1)return;
 let data;
 if(key==='models'){
  data=galleryDetails(galleryEntries[index]?.[0]);
  if(!data)return;
 }else{
  const list=recordList(key);
  if(index>=list.length)return;
  data=list[index]??{};
 }
 const identity=field(key==='users'?'Họ và tên':'Tên hiển thị',input(key==='users'?'name':'title','Nhập tên',data.name??data.title??'','text','required maxlength="120"'));
 let fields='';
 if(key==='assignments'){
  const type=data.type??(params().get('muc')==='ngan-hang'?'Câu hỏi':'Bài tập');
  fields=field('Loại',select('type',assignmentTypes.map(value=>[value,value]),type))+
   field('Phạm vi',input('chapter','Ví dụ: Bài 1',data.chapter))+
   field('Đề bài hoặc hướng dẫn',textarea('prompt',data.prompt))+
   field('Đáp án tham khảo',textarea('answer',data.answer))+
   field('Thang điểm',input('points','10',data.points??10,'number','min="1" max="100" step=".25" required'))+
   field('Hạn nộp',input('date','',data.date,'date'))+
   field('Trạng thái',select('status',assignmentStatuses.map(value=>[value,value]),data.status));
 }
 if(key==='users'){
  fields=field('Email đăng nhập',input('email','name@example.com',data.email,'email','required'))+
   field('Vai trò',select('role',accountRoles.map(role=>[role,role]),data.role))+
   field('Trạng thái',select('status',accountStatuses.map(status=>[status,status]),data.status??'Hoạt động'));
 }
 if(key==='courses'){
  fields=field('Trạng thái',select('status',[['Bản nháp','Bản nháp'],['Đang mở','Đang mở'],['Lưu trữ','Lưu trữ']],data.status))+
   field('Mỗi dòng là một mục học liệu',textarea('chapters',(data.chapters||[]).join('\n'),'required'));
 }
 if(key==='models')fields=field('Mô tả',textarea('description',data.description,'required maxlength="250"'));
 openDialog('<h2>'+(index<0?'Tạo ':'Chỉnh sửa ')+recordLabels[key]+'</h2><form id="record-form" data-key="'+key+'" data-index="'+index+'">'+
  identity+fields+'<div class="toolbar">'+button('Hủy','type="button" data-close-dialog')+button('Lưu','type="submit"','btn btn-primary','check')+'</div></form>');
}

function saveRecord(form,data){
 const {key}=form.dataset;
 const index=Number(form.dataset.index);
 if(!canManage(key)||!Number.isInteger(index)||index<-1)return;
 for(const field in data)data[field]=data[field].trim();
 if(key==='models'){
  const id=galleryEntries[index]?.[0];
  if(!id||!data.title||!data.description)return;
  store('gallery-details',{...saved('gallery-details',{}),[id]:{title:data.title,description:data.description}});
  activity('Cập nhật thông tin mô phỏng');
  afterRender('Đã cập nhật mô phỏng.');
  return;
 }
 const list=recordList(key);
 if(index>=list.length)return;
 if(key==='users'){
  const email=normalizeEmail(data.email);
  if(!email||!data.name||!accountRoles.includes(data.role)||!accountStatuses.includes(data.status))return;
  if(list.some((user,position)=>position!==index&&user.email===email)){toast('Email này đã được sử dụng.');return;}
  const value={id:list[index]?.id??newAccountId(),name:data.name,email,role:data.role,status:data.status};
  if(index===-1)list.push(value);else list[index]=value;
  commitAccounts(list,'Đã lưu tài khoản và quyền truy cập.');
  return;
 }
 if(!data.title)return;
 if(key==='assignments'){
  const points=Number(data.points);
  if(!assignmentTypes.includes(data.type)||!assignmentStatuses.includes(data.status)||!Number.isFinite(points)||points<1||points>100)return;
  data.id=index===-1?newAccountId():assignmentId(list[index],index);
  data.points=points;
 }
 if(key==='courses'){
  data.chapters=data.chapters.split('\n').map(text=>text.trim()).filter(Boolean);
  if(!data.chapters.length||!['Bản nháp','Đang mở','Lưu trữ'].includes(data.status))return;
 }
 if(index===-1)list.push(data);else list[index]=data;
 if(!store(key,list)){toast('Trình duyệt chưa lưu được thay đổi.');return;}
 activity('Cập nhật '+recordLabels[key]);
 afterRender('Đã lưu '+recordLabels[key]+'.');
}

function archiveRecord(key,index){
 if(!canManage(key)||!['users','assignments','courses'].includes(key))return;
 if(key==='users'){setAccountStatus(index,'Vô hiệu hóa');return;}
 const list=recordList(key);
 if(!list[index])return;
 list[index].status='Lưu trữ';
 store(key,list);
 activity('Lưu trữ '+recordLabels[key]);
 afterRender('Đã cập nhật trạng thái.');
}

function reorderCollection(collection,index,step){
 if(!canManage('courses')||(step!==-1&&step!==1))return;
 const list=recordList('courses');
 const chapters=list[collection]?.chapters;
 if(!chapters?.[index]||!chapters[index+step])return;
 [chapters[index],chapters[index+step]]=[chapters[index+step],chapters[index]];
 store('courses',list);
 activity('Sắp xếp bộ học liệu');
 afterRender('Đã đổi thứ tự mục.');
}
function afterRender(message){render();if(message)toast(message);}
function applyFilter(){
 const panel=app.querySelector('.table-tools')?.closest('section');
 if(!panel)return;
 const search=(panel.querySelector('[data-table-search]')?.value||'').trim().toLocaleLowerCase('vi');
 const status=panel.querySelector('[data-table-filter]')?.value||'';
 let shown=0;
 for(const row of panel.querySelectorAll('.data-table tbody tr')){
  row.hidden=!(row.textContent.toLocaleLowerCase('vi').includes(search)&&(!status||Array.from(row.querySelectorAll('.badge')).some(t=>t.textContent===status)));
  if(!row.hidden)shown++;
 }
 let empty=panel.querySelector('.filtered-empty');
 if(!shown&&!empty){empty=document.createElement('p');empty.className='filtered-empty';empty.textContent='Không tìm thấy kết quả phù hợp.';panel.querySelector('.table-scroll').after(empty);}
 if(empty)empty.hidden=!!shown;
}
function triggerMotion(b){
 const plotStage=app.querySelector('.hero-plot .plot-stage');
 const update=diagrams.get(plotStage);
 if(motion!==null){cancelAnimationFrame(motion);motion=null;b.innerHTML=icon('play',18)+'<span>Chạy mô phỏng</span>';return;}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  const next=plotStage.dataset.paused==='yes'?1.35:0;update({amount:next});plotStage.dataset.paused=next===0?'yes':'no';return;
 }
 b.innerHTML=icon('pause',18)+'<span>Dừng mô phỏng</span>';
 const start=performance.now();
 const frame=(now)=>{
  const t=Math.min((now-start)/4200,1);
  update({amount:(1-Math.cos(t*2*Math.PI))*.73,yaw:-.77+t*.58});
  if(t<1){motion=requestAnimationFrame(frame);return;}
  motion=null;b.innerHTML=icon('play',18)+'<span>Chạy lại</span>';
 };
 motion=requestAnimationFrame(frame);
}
function actionAllowed(){
 if(viewOwner===viewIdentity()&&!pageRedirect())return true;
 render();
 return false;
}

function setNavigationOpen(open,returnFocus=false){
 const toggle=app.querySelector('[data-navigation-toggle]');
 if(!toggle)return;
 toggle.setAttribute('aria-expanded',String(open));
 toggle.closest('.site-header').toggleAttribute('data-nav-open',open);
 if(returnFocus)toggle.focus();
}

function closeHeaderMenus(except=null){
 app.querySelectorAll('.header-menu[open]').forEach(menu=>{if(menu!==except)menu.open=false;});
}

app.addEventListener('toggle',event=>{
 if(event.target.matches('.header-menu[open]')){
  closeHeaderMenus(event.target);
  setNavigationOpen(false);
 }
},true);

document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||app.querySelector('dialog[open]'))return;
 const openMenu=app.querySelector('.header-menu[open]');
 if(openMenu){
  event.preventDefault();
  openMenu.open=false;
  openMenu.querySelector('summary').focus();
 }else if(app.querySelector('.site-header[data-nav-open]')){
  event.preventDefault();
  setNavigationOpen(false,true);
 }
});
document.addEventListener('pointerdown',event=>{
 if(!event.target.closest('.header-menu'))closeHeaderMenus();
 if(!event.target.closest('.site-header'))setNavigationOpen(false);
});

app.addEventListener('click',event=>{
 const control=event.target.closest('a,button');
 if(!control)return;
 if(!actionAllowed()){event.preventDefault();return;}
 const data=control.dataset;
 if('navigationToggle' in data){
  closeHeaderMenus();
  setNavigationOpen(control.getAttribute('aria-expanded')!=='true');
  return;
 }
 if(data.navItem&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
  const nav=control.closest('.top-links');
  if(nav.dataset.glassNavItem)writeBrowser(true,'vs-navigation-origin',{from:nav.dataset.glassNavItem,to:data.navItem});
 }
 if('exitPreview' in data){exitPreview();return;}
 if('logout' in data&&currentAccount()){logout();return;}
 if(data.readNote&&active[0]==='notifications'){markNotification(data.readNote);return;}
 if(data.themeChoice&&['light','dark','system'].includes(data.themeChoice)){
  store('theme',data.themeChoice);
  setTheme(data.themeChoice);
  const details=control.closest('details');
  details.open=false;
  details.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===control)));
  details.querySelector('summary').focus();
  return;
 }

 const stage=app.querySelector('.wide-plot .plot-stage');
 if(data.labView&&stage){
  stopLab();
  updateLab(stage,{dimension:Number(data.labView)});
  app.querySelectorAll('[data-lab-view]').forEach(button=>{
   button.classList.toggle('active',button===control);
   button.setAttribute('aria-pressed',String(button===control));
  });
  stage.closest('.plot').querySelector('.plot-tag').textContent=data.labView+'D';
 }
 if('labPlay' in data&&stage)runLab(control,stage);
 if('modeProduct' in data)location.href=href('matrix-practice','che-do=nhan');
 if(data.gaussStep){state.gaussStep=(state.gaussStep||0)+Number(data.gaussStep);afterRender();}
 if('gaussReset' in data){state.gaussInput=gaussExample;state.gauss=eliminated(gaussExample);state.gaussStep=0;afterRender();}
 if(data.scroll){
  event.preventDefault();
  document.getElementById(data.scroll)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 if('animate' in data)triggerMotion(control);
 if(data.complete&&active[0]==='lesson-view'&&currentRole()==='student'){
  const done=new Set(saved('done',[]));
  const marked=done.has(data.complete);
  if(marked)done.delete(data.complete);else done.add(data.complete);
  store('done',Array.from(done));
  afterRender(marked?'Đã bỏ đánh dấu.':'Đã đánh dấu bài đã học.');
  app.querySelector('[data-complete]')?.focus({preventScroll:true});
 }
 if('nextPractice' in data){state.practice=(state.practice+1)%exercises.length;afterRender();}
 if(data.examStep!==undefined){state.exam=Number(data.examStep);afterRender();}
 if('examSubmit' in data){
  const remaining=questions.length-Object.keys(state.answers).length;
  openDialog('<h2>Nộp bài kiểm tra?</h2><p>'+(remaining?'Còn '+remaining+' câu chưa trả lời.':'Bạn đã trả lời tất cả câu hỏi.')+
   '</p><div class="toolbar">'+button('Quay lại','data-close-dialog')+
   button('Xác nhận nộp','data-exam-confirm','btn btn-primary','check')+'</div>');
 }
 if('examConfirm' in data)finishExam();
 if('examRetry' in data){state.examResult=false;state.examDeadline=null;state.answers={};state.exam=0;afterRender();}
 if(data.flashAnswer!==undefined){
  state.flashQuiz=Number(data.flashAnswer);afterRender();
  app.querySelector('[data-flash-answer="'+data.flashAnswer+'"]')?.focus({preventScroll:true});
 }
 if('flip' in data){state.flipped=!state.flipped;afterRender();app.querySelector('[data-flip]')?.focus({preventScroll:true});}
 if(data.flashStep){
  state.card=(state.card+Number(data.flashStep)+flash.length)%flash.length;state.flipped=false;afterRender();
  app.querySelector('[data-flash-step="'+data.flashStep+'"]')?.focus({preventScroll:true});
 }
 if('known' in data){state.known.add(state.card);store('known-cards',Array.from(state.known));afterRender('Đã đánh dấu thẻ.');}

 if(data.editorTab!==undefined&&canManage('editor-lessons')){
  state.editorTab=Number(data.editorTab);
  afterRender();
  app.querySelector('.editor-tabs .tab.active')?.focus({preventScroll:true});
 }
 if('newLesson' in data&&canManage('editor-lessons')){
  state.draft=-2;state.editorTab=0;afterRender();app.querySelector('#editor-form input')?.focus();
 }
 if(data.editLesson!==undefined&&canManage('editor-lessons')){state.draft=Number(data.editLesson);state.editorTab=0;afterRender();}
 if(data.previewLesson!==undefined&&canManage('editor-lessons')){
  const lesson=saved('editor-lessons',[])[Number(data.previewLesson)];
  if(lesson){
   const kind=Object.hasOwn(demoNames,lesson.demo)?lesson.demo:'matrix';
   openDialog('<h2>'+escapeHtml(lesson.title)+'</h2><p class="submitted-response">'+escapeHtml(lesson.body)+'</p>'+
    plot(kind,'mini',{controls:false,dimension:Number(lesson.dimension)===2?2:3})+
    '<div class="toolbar">'+button('Đóng','data-close-dialog')+'</div>');
   bindDiagrams();
  }
 }
 if(data.gradeStudent!==undefined&&currentRole()==='teacher'){state.gradeStudent=data.gradeStudent;afterRender();}
 if(data.course!==undefined&&canManage('courses')){state.course=Number(data.course);afterRender();}
 if(data.edit){
  const [key,index]=data.edit.split(':');
  editDialog(key,Number(index));
 }
 if(data.archive){
  const [key]=data.archive.split(':');
  if(canManage(key)&&['users','assignments','courses'].includes(key)){
   const status=key==='users'?'Vô hiệu hóa':'Lưu trữ';
   openDialog('<h2>'+status+' '+recordLabels[key]+'?</h2><p>Bạn có thể đổi lại trạng thái trong mục Chỉnh sửa.</p><div class="toolbar">'+
    button('Hủy','data-close-dialog')+button(status,'data-confirm-archive="'+escapeHtml(data.archive)+'"','btn btn-danger')+'</div>');
  }
 }
 if(data.confirmArchive){
  const [key,index]=data.confirmArchive.split(':');
  archiveRecord(key,Number(index));
 }
 if(data.delete?.startsWith('editor-lessons:')&&canManage('editor-lessons')){
  openDialog('<h2>Xóa bài giảng đã soạn?</h2><div class="toolbar">'+button('Hủy','data-close-dialog')+
   button('Xóa','data-confirm-delete="'+escapeHtml(data.delete)+'"','btn btn-danger')+'</div>');
 }
 if(data.confirmDelete?.startsWith('editor-lessons:')&&canManage('editor-lessons')){
  const index=Number(data.confirmDelete.split(':')[1]);
  const list=saved('editor-lessons',[]);
  if(Number.isInteger(index)&&index>=0&&list[index]){
   list.splice(index,1);store('editor-lessons',list);state.draft=-1;
   activity('Xóa bản soạn bài giảng');
   afterRender('Đã xóa bản soạn.');
  }
 }
 if('closeDialog' in data)document.querySelector('#dialog').close();
 if(data.approve!==undefined)setAccountStatus(Number(data.approve),'Hoạt động',true);
 if(data.reject!==undefined)setAccountStatus(Number(data.reject),'Từ chối',true);
 if(data.reorder)reorderCollection(...data.reorder.split(':').map(Number));
});

app.addEventListener('input',event=>{
 const el=event.target;
 if(el.hasAttribute('data-lab-range')){stopLab();updateLab(app.querySelector('.wide-plot .plot-stage'),{[el.id]:Number(el.value)});}
 if(el.hasAttribute('data-table-search'))applyFilter();
});
app.addEventListener('change',event=>{
 if(!actionAllowed())return;
 const el=event.target,stage=app.querySelector('.wide-plot .plot-stage'),update=diagrams.get(stage);
 if(el.hasAttribute('data-preview-role')){switchPreview(el.value);return;}
 if(el.hasAttribute('data-grid'))update?.({grid:el.checked});
 if(el.hasAttribute('data-base'))update?.({showBase:el.checked});
 if(el.hasAttribute('data-transform')){stopLab();app.querySelector('#custom-transform').hidden=el.value!=='nhap';updateLab(stage,{transformMode:el.value});}
 if(el.hasAttribute('data-dependent')){stopLab();updateLab(stage,{dependent:el.checked});}
 if(el.name==='answer'&&active[0]==='exam-taking'){state.answers[state.exam]=Number(el.value);afterRender();app.querySelector('input[name="answer"]:checked')?.focus({preventScroll:true});}
 if(el.hasAttribute('data-class')){state.stats=Number(el.value);afterRender();}
 if(el.hasAttribute('data-editor-demo')||el.hasAttribute('data-editor-dimension')){
  const form=el.form;
  const kind=form.elements.demo.value;
  const dimension=Number(form.elements.dimension.value)===2?2:3;
  app.querySelector('[data-editor-preview]').innerHTML=plot(kind,'mini',{controls:false,dimension});
  bindDiagrams();
 }
 if(el.hasAttribute('data-table-filter'))applyFilter();
});

app.addEventListener('submit',event=>{
 event.preventDefault();
 if(!actionAllowed())return;
 const form=event.target,data=Object.fromEntries(new FormData(form));
 if(form.id==='study-quiz-form'){gradeStudyQuiz(form,data);return;}
 if(form.id==='shared-form'){sharedSubmit(form,data);return;}
 if(form.id==='record-form'){saveRecord(form,data);return;}
 if(form.matches('.assignment-response-form')){submitAssignment(form,data);return;}
 if(form.id==='custom-transform'){
  stopLab();
  const matrix=identity.map((row,r)=>row.map((_,c)=>Number(data['m'+r+c])));
  updateLab(app.querySelector('.wide-plot .plot-stage'),{custom:matrix,amount:1});
 }
 if(form.id==='gauss-form'){
  state.gaussInput=gaussExample.map((row,r)=>row.map((_,c)=>Number(data['g'+r+c])));
  state.gauss=eliminated(state.gaussInput);state.gaussStep=0;afterRender();
 }
 if(form.id==='practice-form'){
  const ex=exercises[state.practice];
  const correct=ex.out.map((value,index)=>Number(data['c'+index])===value);
  const count=correct.filter(Boolean).length;
  const feedback=app.querySelector('#practice-feedback');
  feedback.hidden=false;feedback.classList.toggle('good',count===4);
  feedback.textContent=count===4?'Đúng cả 4 ô. Hãy thử bài kế tiếp.':
   'Đúng '+count+' / 4 ô. Hãy kiểm tra lại: '+correct.map((ok,index)=>ok?'':'c'+(Math.floor(index/2)+1)+(index%2+1)).filter(Boolean).join(', ')+'.';
 }
 if(form.id==='editor-form'&&canManage('editor-lessons')){
  const title=data.title.trim(), body=data.body.trim();
  if(!title||!body||!Object.hasOwn(demoNames,data.demo)){toast('Nhập tiêu đề và nội dung bài giảng.');return;}
  const list=saved('editor-lessons',[]);
  const lesson={title,chapter:data.chapter,body,demo:data.demo,dimension:data.dimension,
   status:event.submitter?.value==='Đã xuất bản'?'Đã xuất bản':'Bản nháp'};
  if(state.draft>=0&&list[state.draft])list[state.draft]=lesson;
  else {list.push(lesson);state.draft=list.length-1;}
  store('editor-lessons',list);
  activity('Lưu bản soạn bài giảng');
  state.editorTab=1;afterRender('Đã lưu bài giảng mẫu.');
 }
 if(form.id==='grade-form'&&currentRole()==='teacher'){
  const item=gradingEntries().find(entry=>entry.id===form.dataset.id);
  const score=Number(data.score);
  if(!item||!Number.isFinite(score)||score<0||score>Number(item.points))return;
  store('grades',{...saved('grades',{}),[item.id]:{score,note:data.note.trim()}});
  activity('Lưu điểm và nhận xét bài nộp');
  afterRender('Đã lưu điểm và nhận xét.');
 }
 if(form.id==='settings-form'&&currentRole()==='admin'){
  if(!data.name.trim())return;
  store('settings',{name:data.name.trim(),registration:data.registration==='on'});
  activity('Cập nhật cấu hình hệ thống');
  afterRender('Đã lưu cấu hình hệ thống.');
 }
});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>setTheme());
if(standalone)window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
window.addEventListener('pageshow',event=>{
 if(event.persisted){stopStudyView();configurePreview();setTheme();render();}
});
window.addEventListener('focus',()=>{
 if(viewOwner&&viewOwner!==viewIdentity())render();
});
window.addEventListener('storage',event=>{
 if(event.key==='vs-theme')setTheme();
 if(previewRole===null&&(event.key==='vs-auth-session'||event.key==='vs-users'))render();
});
configurePreview();
setTheme();
render();
