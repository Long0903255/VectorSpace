/* Geometric examples that accompany the original lecture slides. */
const studyModels = [
  {
    title: 'Cộng vectơ và nhân với một số',
    controls: [['k', 'Hệ số k của v', -2, 2, 0.1, 1]],
    help: 'Đổi dấu k để đảo chiều vectơ v. So sánh đầu mút u + kv với hình bình hành.',
    scene([k]) {
      const u = [2, 1, 0.7], kv = [k, 1.6*k, -0.4*k], w = studyAdd(u, kv);
      return {vectors: [[u, 'u', 0], [kv, 'kv', 1], [w, 'u + kv', 2]],
        lines: [[u, w, 0, true], [kv, w, 1, true]], result: 'u + kv = '+studyCoord(w)};
    }
  },
  {
    title: 'Giao của hai phương trình tuyến tính',
    controls: [['m', 'Hệ số m', -2, 3, 0.25, 0], ['b', 'Vế phải b', -1, 3, 0.25, 2]],
    help: 'Cho m = 1. Đổi b giữa 1 và 2 để phân biệt hai phương trình trùng nhau và song song.',
    scene([m, b]) {
      const x = Math.abs(m-1)<1e-8 ? null : (b-1)/(m-1);
      const l1 = [[-3,-2,0],[3,4,0]], l2 = [[-3,b-3*m,0],[3,b+3*m,0]];
      const plane = ([a,b]) => [[a[0],a[1],-2],[b[0],b[1],-2],[b[0],b[1],2],[a[0],a[1],2]];
      const line = x === null ? [] : [[[x,x+1,-2],[x,x+1,2],2,false]];
      return {lines: [[...l1,0],[...l2,1],...line], faces: [[plane(l1),0],[plane(l2),1]],
        points: x === null ? [] : [[[x,x+1,0],'P',2]],
        result: 'y = x + 1, y = mx + b. '+(x===null ? (b===1 ? 'Hai phương trình trùng nhau, vô số nghiệm.' : 'Hai đường song song, hệ vô nghiệm.') : 'Nghiệm trong mặt phẳng: '+studyCoord([x,x+1])+'; trong không gian, z tự do.')};
    }
  },
  {
    title: 'Định thức và hệ số diện tích, thể tích',
    controls: [['s', 'Hệ số s trên trục y', -2, 2, 0.1, 1.4]],
    help: 'Thử s = 0 và s < 0. Đọc diện tích hoặc thể tích theo trị tuyệt đối của định thức.',
    scene([s], dimension) {
      return {lines: [...studyCell((p)=>p,dimension,0,true),...studyCell(([x,y,z])=>[x,s*y,z],dimension,1)],
        vectors: [[[0,s,0],'Ae₂',2]],result:'A = diag(1, '+studyNum(s)+(dimension===3?', 1':'')+'). det(A) = '+studyNum(s)+'. Hệ số '+(dimension===3?'thể tích':'diện tích')+' = '+studyNum(Math.abs(s))+'.'};
    }
  },
  {
    title: 'Không gian con và mặt phẳng affine',
    controls: [['h', 'Độ lệch h trong y − x = h', -2, 2, 0.1, 0], ['t', 'Hệ số t', -2, 2, 0.1, 1]],
    help: 'Cho h khác 0, rồi thử t = 2. Tập dịch rời gốc và nhân một vectơ với 2 có thể ra khỏi tập.',
    scene([h,t]) {
      const p = [1,1+h,0.7], scaled = studyScale(p,t);
      return {faces: [[[[-2,h-2,-2],[2,h+2,-2],[2,h+2,2],[-2,h-2,2]],0]],
        lines: [[[-2,h-2,0],[2,h+2,0],0]], vectors: [[p,'v',1],[scaled,'tv',2]],
        result:'y−x của tv = '+studyNum(t*h)+'. '+(Math.abs(h)<1e-8?'Tập chứa gốc và đóng với tổ hợp tuyến tính.':'Tập không chứa gốc; chỉ h = 0 mới cho không gian con.')};
    }
  },
  {
    title: 'Hạng ma trận và chiều hạt nhân',
    controls: [['t', 'Phần tử chéo t', -2, 2, 0.1, 1]],
    help: 'Đưa t về 0 để quan sát ảnh bị ép và đếm số cột trụ còn lại.',
    scene([t], dimension) {
      return {lines:[...studyCell(p=>p,dimension,0,true),...studyCell(([x,y,z])=>[x,t*y,z],dimension,1)],
        vectors: [[[1,0,0],'Ae₁',0],[[0,t,0],'Ae₂',1],...(dimension===3?[[[0,0,1],'Ae₃',2]]:[])],
        result:'rank(A) = '+(dimension-(t===0?1:0))+'. dim ker(A) = '+(t===0?1:0)+(t===0?' với ker(A) = span{e₂}.':'.')};
    }
  },
  {
    title: 'Không gian sinh khi hai vectơ đổi phương',
    controls: [['s', 'Độ lệch phương của v', -2, 2, 0.1, 1], ['a', 'Hệ số a của u', -2, 2, 0.1, 1], ['b','Hệ số b của v',-2,2,0.1,0.8]],
    help: 'Cho s = 0 để hai vectơ cùng phương. Đổi a hoặc b để thấy các tổ hợp lúc này chỉ nằm trên một đường.',
    scene([s,a,b]) {
      const u=[1,0,0],v=[1,s,s*0.7],w=studyAdd(studyScale(u,a),studyScale(v,b));
      const p=(x,y)=>studyAdd(studyScale(u,x),studyScale(v,y));
      return {faces:s===0?[]:[[[p(-2,-2),p(2,-2),p(2,2),p(-2,2)],0]],lines:s===0?[[[-3,0,0],[3,0,0],0,true]]:[],
        vectors:[[u,'u',0],[v,'v',1],[w,'au + bv',2]],result:'au + bv = '+studyCoord(w)+'. dim span{u,v} = '+(s===0?1:2)+'.'};
    }
  },
  {
    title: 'Hướng riêng và dấu của trị riêng',
    controls: [['l', 'Trị riêng λ trên trục x', -2, 2, 0.1, 1.5], ['a','Góc của v trong mặt xy (°)',0,180,5,0]],
    help: 'Thử góc 0° với λ âm, rồi thử góc 45°. Theo dõi xem Av còn cùng phương với v hay không.',
    scene([l,a]) {
      const angle=a*Math.PI/180, v=[1.6*Math.cos(angle),1.6*Math.sin(angle),0], w=[l*v[0],0.6*v[1],0];
      const parallel=Math.abs(v[0]*w[1]-v[1]*w[0])<1e-8;
      return {vectors:[[v,'v',0],[w,'Av',1]],lines:[[[-2.5,0,0],[2.5,0,0],2,true]],
        result:'A = diag('+studyNum(l)+', 0,6, 1). '+(parallel?'v là vectơ riêng theo hướng đang chọn.':'v và Av không cùng phương, nên v không là vectơ riêng.')};
    }
  },
  {
    title: 'Gram–Schmidt và thành phần trực giao',
    controls: [['x','Hoành độ x của v', -2, 2, 0.1, 2], ['z','Độ cao z của v', -2, 2, 0.1, 0.6]],
    help: 'Quan sát q = v − projᵤ(v). Trong 2D, z được đặt về 0 để đọc trực tiếp trên mặt xy.',
    scene([x,z], dimension) {
      const u=[1,1,0],v=[x,0.5,dimension===3?z:0],p=studyScale(u,(x+0.5)/2),q=studySub(v,p);
      return {vectors:[[u,'u',0],[v,'v',1],[q,'q',2]],lines:[[p,v,2,true]],
        result:'q = '+studyCoord(q)+'. u·q = '+studyNum(q[0]+q[1])+'.'};
    }
  },
  {
    title: 'Phép chiếu và tổng bình phương phần dư',
    controls: [['b','Hệ số góc b', -2, 2, 0.025, 0.4], ['a','Hệ số tự do a', -2, 2, 0.025, 0.4]],
    help: 'Đổi đường y = a + bx để làm tổng bình phương phần dư nhỏ nhất. Chế độ 3D thể hiện thêm mặt z = a + bx.',
    scene([b,a],dimension) {
      const pairs=[[-2,-1],[-1,0],[1,0.5],[2,2]];
      const data = pairs.map(([x,y])=>dimension===3?[x,0,y]:[x,y,0]);
      const pred = ([x])=>dimension===3?[x,0,a+b*x]:[x,a+b*x,0];
      const plane=[[-2.5,-1,a-2.5*b],[2.5,-1,a+2.5*b],[2.5,1,a+2.5*b],[-2.5,1,a-2.5*b]];
      const dot=data.map((p,i)=>[p,'P'+(i+1),0]);
      const sse=pairs.reduce((sum,[x,y])=>sum+(y-a-b*x)**2,0);
      return {faces:dimension===3?[[plane,1]]:[],points:dot,lines:[[pred([-2.5]),pred([2.5]),1],...data.map(p=>[p,pred(p),2,true])],
        result:'Tổng bình phương phần dư = '+studyNum(sse)+'. Mức nhỏ nhất tại a = 0,375 và b = 0,65.'};
    }
  },
  {
    title: 'Dạng toàn phương và tính xác định dương',
    controls: [['l','Hệ số λ của y²', -1.5, 2, 0.1, 1]],
    help: 'Đổi dấu λ. Góc nhìn 3D cho thấy bát, máng hoặc yên ngựa. Góc nhìn 2D là lát cắt x = 0 (trục ngang y, trục dọc z).',
    scene([l],dimension) {
      const f=(x,y)=>(x*x+l*y*y)*0.36;
      const lines=[];
      for(let a=-2;a<=2;a+=0.5) for(let b=-2;b<2;b+=0.25){
        if(dimension===3){
          lines.push([[a,b,f(a,b)],[a,b+0.25,f(a,b+0.25)],0]);
          lines.push([[b,a,f(b,a)],[b+0.25,a,f(b+0.25,a)],1]);
        }else if(a===0)lines.push([[b,f(0,b),0],[b+0.25,f(0,b+0.25),0],1]);
      }
      return {lines,axes:dimension===2?['y','z']:null,result:'q(x,y) = x² + '+studyNum(l)+'y². A '+(l>0?'xác định dương.':l===0?'nửa xác định dương.':'không xác định, vì q nhận cả dấu âm và dương.')};
    }
  },
  {
    title: 'SVD biến đường tròn thành elip',
    controls: [['s','Giá trị suy biến σ₂',0,2,0.1,0.6],['a','Góc quay của U (°)',0,180,5,35]],
    help: 'Cho σ₂ = 0 để quan sát ảnh giảm hạng. Khi σ₂ > 0, hai bán trục của elip có độ dài σ₁ và σ₂.',
    scene([s,a]) {
      const angle=a*Math.PI/180, c=Math.cos(angle), t=Math.sin(angle);
      const p=(x,y)=>[c*2*x-t*s*y,t*2*x+c*s*y,0];
      const circle=Array.from({length:49},(_,i)=>[Math.cos(i*Math.PI/24),Math.sin(i*Math.PI/24),0]);
      return {lines:[...circle.slice(1).map((x,i)=>[circle[i],x,0,true]),...circle.slice(1).map((x,i)=>[p(...circle[i]),p(...x),1])],
        vectors:[[p(1,0),'σ₁u₁',1],[p(0,1),'σ₂u₂',2]],result:'A = UΣVᵀ với V = I, Σ = diag(2, '+studyNum(s)+'). rank(A) = '+(s===0?1:2)+'.'};
    }
  },
  {
    title: 'Quay quanh gốc và phép tịnh tiến',
    controls: [['a','Góc quay quanh z (°)',-180,180,5,45],['t','Tịnh tiến trên trục x',-2,2,0.1,0]],
    help: 'Khi t = 0, gốc giữ nguyên và phép quay là tuyến tính. Kéo t khác 0 để kiểm tra T(0).',
    scene([a,t],dimension) {
      const angle=a*Math.PI/180, c=Math.cos(angle),s=Math.sin(angle);
      const p=([x,y,z])=>[c*x-s*y+t,s*x+c*y,z];
      return {lines:[...studyCell(v=>v,dimension,0,true),...studyCell(p,dimension,1)],points:[[p([0,0,0]),'T(0)',2]],
        result:'T(0) = '+studyCoord(p([0,0,0]))+'. '+(t===0?'Phép quay tuyến tính.':'Có tịnh tiến nên đây là phép affine.')};
    }
  },
  {
    title: 'Giả nghịch đảo và nghiệm chuẩn nhỏ nhất',
    controls: [['p','Số đo b₁', -4, 4, 0.2, 2], ['q','Số đo b₂',-3,3,0.2,1.6], ['t','Thử thành phần tự do t',-2,2,0.1,1]],
    help: 'Đổi t để thấy mọi nghiệm bình phương tối thiểu cho cùng ảnh. Khi t = 0, chuẩn của nghiệm đạt nhỏ nhất.',
    scene([p,q,t]) {
      const b=[p,q,0],projection=[p,0,0],solution=[p/2,t,0],minimum=[p/2,0,0];
      return {vectors:[[b,'b',0],[projection,'A x̂',1],[solution,'x(t)',2]],
        lines:[[projection,b,0,true],[minimum,solution,2,true]],points:[[minimum,'A⁺b',1]],
        result:'A = diag(2, 0). A⁺b = '+studyCoord(minimum.slice(0,2))+'. ‖b − Ax‖ = '+studyNum(Math.abs(q))+', ‖x(t)‖ = '+studyNum(Math.hypot(p/2,t))+'.'};
    }
  }
];

const studyNum = (n) => Number(n.toFixed(3)).toLocaleString('vi-VN',{maximumFractionDigits:3});
const studyCoord = (p) => '('+p.map(studyNum).join('; ')+')';
const studyAdd = (a,b) => a.map((x,i)=>x+b[i]);
const studySub = (a,b) => a.map((x,i)=>x-b[i]);
const studyScale = (a,s) => a.map(x=>x*s);

function studyCell(transform, dimension, color, faded=false) {
  const vertices = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
  const edges = [[0,1],[1,2],[2,3],[3,0],...(dimension===3?[[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]:[])];
  return edges.map(([a,b])=>[transform(vertices[a]),transform(vertices[b]),color,faded]);
}

function mountStudyModel(root, model) {
  const canvas=root.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  const result=root.querySelector('[data-study-result]');
  const buttons=[...root.querySelectorAll('[data-study-dimension]')];
  const inputs=[...root.querySelectorAll('input[type=range]')];
  let dimension=3, azimuth=-0.7, elevation=0.54, grab=null;
  const origin=[360,220], colors=['#78BCFF','#59E0B5','#FFBB67'];

  function point([x,y,z=0], scale) {
    if(dimension===2)return [origin[0]+x*scale, origin[1]-y*scale];
    const c=Math.cos(azimuth),s=Math.sin(azimuth);
    return [origin[0]+scale*(c*x-s*y),origin[1]-scale*(Math.sin(elevation)*(s*x+c*y)+Math.cos(elevation)*z)];
  }
  function render() {
    const values=inputs.map((input)=>Number(input.value));
    root.querySelectorAll('output').forEach((output,i)=>output.value=studyNum(values[i]));
    const scene=model.scene(values,dimension);
    if(result.textContent!==scene.result)result.textContent=scene.result;
    const faces=dimension===3?(scene.faces||[]):[];
    const coordinates=[...(scene.lines||[]).flatMap(line=>line.slice(0,2)),...faces.flatMap(([points])=>points),...(scene.vectors||[]).map(([v])=>v),...(scene.points||[]).map(([p])=>p)];
    const extent=Math.max(3,...coordinates.flatMap(v=>v.map(Math.abs)));
    const projected=coordinates.map(value=>point(value,1));
    const horizontal=Math.max(1,...projected.map(([x])=>Math.abs(x-origin[0])));
    const vertical=Math.max(1,...projected.map(([,y])=>Math.abs(y-origin[1])));
    const scale=Math.min(57,190/extent,320/horizontal,192/vertical);
    const p=(v)=>point(v,scale);
    function line(a,b,stroke,width=1,dash=false) {
      ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.setLineDash(dash?[6,5]:[]);
      ctx.beginPath();ctx.moveTo(...p(a));ctx.lineTo(...p(b));ctx.stroke();
    }
    function tag(q,label,color) {
      const [x,y]=p(q);
      ctx.font='bold 16px system-ui';
      ctx.fillStyle=color;
      ctx.fillText(label,Math.min(665,Math.max(8,x+8)),Math.min(422,Math.max(18,y-9)));
    }
    ctx.fillStyle='#102039';ctx.fillRect(0,0,720,440);
    for(let i=-3;i<=3;i++){
      line([-3,i,0],[3,i,0],'#2A4666');
      line([i,-3,0],[i,3,0],'#2A4666');
    }
    const axes=scene.axes||['x','y','z'];
    [[3.5,0,0],[0,3.5,0],...(dimension===3?[[0,0,3.5]]:[])].forEach((v,i)=>{
      line(studyScale(v,-0.93),v,'#7894B4',1.25);tag(v,axes[i],'#BFD2EC');
    });
    faces.forEach(([vertices,i])=>{
      ctx.fillStyle=colors[i]+'33';ctx.beginPath();ctx.moveTo(...p(vertices[0]));
      vertices.slice(1).forEach(v=>ctx.lineTo(...p(v)));ctx.closePath();ctx.fill();
      vertices.forEach((v,j)=>line(v,vertices[(j+1)%vertices.length],colors[i]+'A6',1.35));
    });
    (scene.lines||[]).forEach(([a,b,i,faded])=>line(a,b,colors[i]+(faded?'AA':'FF'),faded?1.5:2,faded));
    (scene.vectors||[]).forEach(([v,label,i])=>{
      const [x,y]=p(v), angle=Math.atan2(y-origin[1],x-origin[0]);
      line([0,0,0],v,colors[i],3);
      if(Math.hypot(x-origin[0],y-origin[1])>7){
        ctx.fillStyle=colors[i];ctx.beginPath();ctx.moveTo(x,y);
        ctx.lineTo(x-12*Math.cos(angle-0.48),y-12*Math.sin(angle-0.48));
        ctx.lineTo(x-12*Math.cos(angle+0.48),y-12*Math.sin(angle+0.48));
        ctx.closePath();ctx.fill();
      }
      tag(v,label,colors[i]);
    });
    (scene.points||[]).forEach(([q,label,i])=>{
      ctx.fillStyle=colors[i];ctx.beginPath();ctx.arc(...p(q),5,0,2*Math.PI);ctx.fill();tag(q,label,colors[i]);
    });
  }
  function selectDimension(mode) {
    dimension=mode;
    buttons.forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.studyDimension)===mode));
    canvas.classList.toggle('can-rotate',mode===3);
    render();
  }
  function reset() {
    inputs.forEach((input,i)=>{input.value=model.controls[i][5]});
    azimuth=-0.7;elevation=0.54;render();
  }
  inputs.forEach(input=>input.addEventListener('input',render));
  buttons.forEach(button=>button.addEventListener('click',()=>selectDimension(Number(button.dataset.studyDimension))));
  root.querySelector('[data-study-reset]').addEventListener('click',reset);
  canvas.addEventListener('pointerdown',event=>{
    if(dimension!==3 || !event.isPrimary || event.button!==0)return;
    grab=[event.clientX,event.clientY];canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!grab)return;
    azimuth+=(event.clientX-grab[0])*0.012;
    elevation=Math.max(-1.3,Math.min(1.3,elevation+(event.clientY-grab[1])*0.012));
    grab=[event.clientX,event.clientY];render();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,()=>{grab=null}));
  canvas.addEventListener('keydown',event=>{
    if(dimension!==3 || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();
    if(event.key==='ArrowLeft'||event.key==='ArrowRight')azimuth+=event.key==='ArrowLeft'?-0.12:0.12;
    else elevation=Math.max(-1.3,Math.min(1.3,elevation+(event.key==='ArrowUp'?0.12:-0.12)));
    render();
  });
  selectDimension(3);
}
