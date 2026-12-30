const studyLevels = [
  {label:'Dễ · cơ bản', first:0, limit:3},
  {label:'Tăng độ khó', first:3, limit:6},
  {label:'Khó · dễ nhầm', first:6, limit:8},
  {label:'Ứng dụng thực tế', first:8, limit:10}
];

const studyReadingTarget = 15*60*1000;
const studyPassingPercent = 60;
const emptyStudyReading = {milliseconds:0, percent:0};
const emptyStudyQuiz = {best:0, choices:null};
const studyEscape = (t) => String(t).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function studyLearner() {
  const account=currentAccount();
  return account?'account:'+encodeURIComponent(account.id):'guest';
}

function studyKey(type, chapter, learner) {
  return 'study-'+type+':'+learner+':'+chapter.id;
}

function studyProgress(chapter, learner) {
  const reading=saved(studyKey('reading',chapter,learner),emptyStudyReading);
  const quiz=saved(studyKey('quiz',chapter,learner),emptyStudyQuiz);
  return {...reading, best:quiz.best};
}

function studyTime(milliseconds) {
  const seconds=Math.floor(milliseconds/1000);
  return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
}

function studyScorePercent(correct, chapter) {
  return Math.floor(correct*100/chapter.questions.length);
}

function studyCriteria(chapter, progress) {
  const score=studyScorePercent(progress.best,chapter);
  return [
    ['Thời gian đọc',studyTime(progress.milliseconds)+' / '+studyTime(studyReadingTarget),progress.milliseconds>=studyReadingTarget],
    ['Phần trang đã đọc',progress.percent+'% / 100%',progress.percent>=100],
    ['Bài tập đúng · Cần ít nhất '+studyPassingPercent+'%',progress.best+' / '+chapter.questions.length+' ('+score+'%)',score>=studyPassingPercent]
  ];
}

function studyLastAvailable(learner) {
  const firstIncomplete=studyChapters.findIndex(chapter=>
    !studyCriteria(chapter,studyProgress(chapter,learner)).every(([, ,met])=>met)
  );
  return firstIncomplete<0?studyChapters.length-1:firstIncomplete;
}

function getStudyChapter() {
  const id=params().get('bai')||params().get('chuong');
  if(!id&&currentRole()==='student')return studyChapters[studyLastAvailable(studyLearner())];
  return studyChapters.find(chapter=>chapter.id===id||chapter.aliases.includes(id))||studyChapters[0];
}

function studyChapterNav(chapter, route, available) {
  const current=studyChapters.indexOf(chapter);
  const field=route==='lesson-view'?'bai':'chuong';
  const done=new Set(saved('done',[]));
  return '<nav class="card study-nav" aria-label="Danh sách bài giảng">'+
    '<h2>'+ (route==='lesson-view'?'13 bài giảng':'Bài tập theo bài giảng')+'</h2><ol>'+
    studyChapters.map((entry,i)=>`<li><a href="${href(route,field+'='+entry.id)}"${current===i?' aria-current="page"':''}>
      <span>${String(i+1).padStart(2,'0')}</span>
      <span>${studyEscape(entry.title)}
        <small data-study-lock="${i}"${i<=available?' hidden':''}>Chưa mở</small>
      </span>
      ${route==='lesson-view'&&done.has(entry.id)?`<small data-study-done="${i}" aria-label="Đã đánh dấu học"${i>available?' hidden':''}>✓</small>`:''}
    </a></li>`).join('')+
    '</ol></nav>';
}

function studyRequirements(chapter, progress) {
  const title=chapter===studyChapters.at(-1)?'Điều kiện hoàn thành bài':'Điều kiện mở bài tiếp theo';
  return `<section class="card study-requirements">
    <h2>${title}</h2>
    <ul>${studyCriteria(chapter,progress).map(([name,value,met],index)=>`
      <li data-study-condition="${index}" data-met="${met}">
        <span>${name}</span><strong>${value}</strong><small>${met?'Đạt':'Chưa đạt'}</small>
      </li>`).join('')}</ul>
  </section>`;
}

function studyReadingMeter(progress) {
  return `<div class="study-reading-meter" data-study-reading>
    <div><span>Đã đọc <strong data-study-depth>${progress.percent}%</strong></span>
    <span aria-label="Thời gian đọc"><strong data-study-time>${studyTime(progress.milliseconds)}</strong> / ${studyTime(studyReadingTarget)}</span></div>
    <progress aria-label="Phần trăm trang đã đọc" max="100" value="${progress.percent}"></progress>
  </div>`;
}

function studyNextLink(index, available, text='Bài tiếp theo →') {
  const next=studyChapters[index+1];
  if(!next)return '';
  const locked=index>=available;
  return `<span data-study-next-link${locked?' hidden':''}>${link('lesson-view',text,'btn btn-secondary','','bai='+next.id)}</span>
    <span data-study-next-locked${locked?'':' hidden'}>${button(text,'type="button" disabled','btn btn-secondary','lock')}</span>`;
}

function studyLocked(chapter, route, available, learner) {
  const current=studyChapters[available];
  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,route,available)}
    <article class="study-content">
      ${heading('BÀI CHƯA MỞ',studyEscape(chapter.title),'Hoàn thành bài '+(available+1)+' để tiếp tục lộ trình.')}
      ${studyRequirements(current,studyProgress(current,learner))}
      <div class="study-links">
        ${link('lesson-view','Đọc bài '+(available+1),'btn btn-primary','courses','bai='+current.id)}
        ${link('matrix-practice','Làm bài tập chương '+(available+1),'btn btn-secondary','matrix','chuong='+current.id)}
      </div>
    </article>
  </div>`);
}

function studyInlineModel(model) {
  return `<section class="study-inline-model" id="study-lab" aria-labelledby="study-model-title">
        <h3 id="study-model-title">${studyEscape(model.title)}</h3>
        <div class="study-links study-model-tools">
          <div class="view-toggle" role="group" aria-label="Chế độ hiển thị mô hình">
            <button type="button" class="tab" data-study-dimension="2" aria-pressed="false">2D</button>
            <button type="button" class="tab" data-study-dimension="3" aria-pressed="true">3D</button>
          </div>
          <button type="button" class="btn btn-secondary" data-study-reset>Đặt lại</button>
        </div>
        <canvas width="720" height="440" tabindex="0" aria-label="${studyEscape(model.title)}. Trong chế độ 3D, kéo hoặc dùng phím mũi tên để xoay." aria-describedby="study-model-result"></canvas>
        <p class="study-help">Kéo mô hình 3D hoặc dùng phím mũi tên để xoay. ${studyEscape(model.help)}</p>
        <div class="study-parameters">${model.controls.map(([id,title,min,max,step,val])=>
          `<label for="study-range-${id}"><span>${studyEscape(title)}</span><output for="study-range-${id}"></output><input id="study-range-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`).join('')}</div>
        <p class="study-result" id="study-model-result" data-study-result aria-live="polite"></p>
      </section>`;
}

function studyLessonContent(chapter,items=chapter.content) {
  const model=studyModels[studyChapters.indexOf(chapter)];
  const elements={
    section:['h2','study-topic'],
    subsection:['h3','study-subtopic'],
    paragraph:['p','study-paragraph'],
    formula:['p','study-formula']
  };
  return items.map(item=>{
    if(item.type==='model')return studyInlineModel(model);
    const [tag,className]=elements[item.type];
    return `<${tag} class="${className}">${studyEscape(item.text)}</${tag}>`;
  }).join('');
}

function sampleLesson(chapter) {
  const modelIndex=chapter.content.findIndex(item=>item.type==='model');
  const content=studyLessonContent(chapter,chapter.content.slice(0,modelIndex+1));
  const signIn=link('login','Đăng nhập để học tiếp','btn btn-primary','courses',
    nextQuery('lesson-view',new URLSearchParams('bai='+chapter.id)));
  return workspace(`<article class="study-content sample-study">
    ${heading('BÀI GIẢNG MẪU',studyEscape(chapter.title),'Đọc một phần bài giảng và thử mô hình vectơ 2D, 3D.',signIn)}
    <div class="card study-lesson-text">${content}</div>
    <div class="study-links">${link('courses','Về danh sách bài giảng')}${signIn}</div>
  </article>`);
}

function relatedStudyMaterials(chapter) {
  const materials=saved('editor-lessons',[]).filter(lesson=>lesson.status==='Đã xuất bản'&&lesson.chapter===chapter.title);
  if(!materials.length)return '';
  return '<section class="card panel study-materials"><h2>Học liệu liên quan</h2>'+materials.map(lesson=>{
    const model=Object.hasOwn(demoNames,lesson.demo)?lesson.demo:null;
    return '<details class="solution"><summary>'+studyEscape(lesson.title)+'</summary><p class="submitted-response">'+studyEscape(lesson.body)+'</p>'+
      (model?plot(model,'mini',{controls:false,dimension:Number(lesson.dimension)===2?2:3}):'')+'</details>';
  }).join('')+'</section>';
}

function studyLesson() {
  const chapter=getStudyChapter();
  const role=currentRole();
  if(role==='guest')return sampleLesson(chapter);
  const learning=role==='student';
  const index=studyChapters.indexOf(chapter);
  const learner=studyLearner();
  const available=learning?studyLastAvailable(learner):studyChapters.length-1;
  if(index>available)return studyLocked(chapter,'lesson-view',available,learner);

  const progress=learning?studyProgress(chapter,learner):null;
  const done=learning&&saved('done',[]).includes(chapter.id);
  const previous=studyChapters[index-1];
  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,'lesson-view',available)}
    <article class="study-content">
      ${heading((learning?'HỌC BÀI':'XEM BÀI GIẢNG')+' · '+String(index+1).padStart(2,'0')+' / '+studyChapters.length,studyEscape(chapter.title),studyEscape(chapter.description),
       learning?button(done?'Đã đánh dấu học':'Đánh dấu đã học','type="button" data-complete="'+chapter.id+'"','btn btn-secondary','check'):'')}
      ${learning?'<div class="study-links">'+link('matrix-practice','Làm 10 bài tập','btn btn-primary','matrix','chuong='+chapter.id)+'</div>':''}
      <div class="card study-lesson-text">${studyLessonContent(chapter)}</div>
      ${relatedStudyMaterials(chapter)}
      ${learning?studyRequirements(chapter,progress):''}
      <div class="study-links study-bottom">
        ${previous?link('lesson-view','← Bài trước','btn btn-secondary','','bai='+previous.id):''}
        ${studyNextLink(index,available)}
      </div>
    </article>
  </div>`,learning?studyReadingMeter(progress):'');
}

function studyCorrectCount(chapter, choices) {
  return chapter.questions.filter((question,index)=>choices[index]===question[3].answer).length;
}

function studyQuizFeedback(chapter, choices) {
  if(!choices)return 'Chọn đáp án cho các bài đã làm rồi bấm Chấm bài.';
  const correct=studyCorrectCount(chapter,choices);
  return 'Đúng '+correct+' / '+chapter.questions.length+' bài ('+studyScorePercent(correct,chapter)+'%).';
}

function studyChoiceFeedback(choice, answer) {
  if(choice===undefined)return '';
  if(choice<0)return 'Chưa chọn đáp án';
  return choice===answer?'Đúng':'Chưa đúng';
}

function studyPractice() {
  const chapter=getStudyChapter();
  const index=studyChapters.indexOf(chapter);
  const learner=studyLearner();
  const available=studyLastAvailable(learner);
  if(index>available)return studyLocked(chapter,'matrix-practice',available,learner);

  const quiz=saved(studyKey('quiz',chapter,learner),emptyStudyQuiz);
  const answers=saved('course-exercises',{})[chapter.id]||{};
  const answered=Object.values(answers).filter(value=>value.trim()).length;
  return workspace(`<div class="study-area">
    ${studyChapterNav(chapter,'matrix-practice',available)}
    <article class="study-content">
      ${heading('LUYỆN TẬP THEO BÀI GIẢNG',studyEscape(chapter.title),'Mỗi nhóm bài tăng dần về độ khó. Ghi cách giải của bạn rồi mở lời giải để đối chiếu.',
        link('lesson-view','Về bài giảng','btn btn-secondary','courses','bai='+chapter.id))}
      <div class="study-links">
        ${link('matrix-practice','Máy tính Gauss','btn btn-secondary','matrix','che-do=gauss')}
        <p class="study-count"><strong data-study-answered>${answered}</strong> / ${chapter.questions.length} bài đã ghi lời giải</p>
      </div>
      <form id="study-quiz-form" data-chapter="${chapter.id}">
      ${studyLevels.map(({label,first,limit})=>`<section class="study-question-group">
        <h2>${studyEscape(label)}</h2>
        ${chapter.questions.slice(first,limit).map(([title,prompt,solution,check],offset)=>{
          const i=first+offset;
          const choice=quiz.choices?.[i];
          const feedback=studyChoiceFeedback(choice,check.answer);
          return `<article class="card study-question">
            <h3><span>Bài ${String(i+1).padStart(2,'0')}</span> ${studyEscape(title)}</h3>
            <p>${studyEscape(prompt)}</p>
            <details class="study-draft"><summary>Ghi lời giải của bạn</summary>
              <textarea data-study-answer="${i}" rows="3" aria-label="Lời giải của bạn cho bài ${i+1}">${studyEscape(answers[i]||'')}</textarea>
            </details>
            <fieldset class="study-choice-set">
              <legend>${studyEscape(check.prompt)}</legend>
              ${check.choices.map((option,optionIndex)=>`<label class="option-row study-choice">
                <input type="radio" name="study-choice-${i}" value="${optionIndex}" data-study-choice${choice===optionIndex?' checked':''}>
                <span>${studyEscape(option)}</span>
              </label>`).join('')}
              <p class="study-choice-feedback" data-study-choice-feedback="${i}" data-correct="${choice===check.answer}"${feedback?'':' hidden'}>${feedback}</p>
            </fieldset>
            <details class="study-answer"><summary>Xem lời giải</summary><p>${studyEscape(solution)}</p></details>
          </article>`;
        }).join('')}
      </section>`).join('')}
      ${studyRequirements(chapter,studyProgress(chapter,learner))}
      <div class="card study-quiz-result">
        <h2>Kết quả bài tập</h2>
        <p data-study-quiz-feedback role="status">${studyQuizFeedback(chapter,quiz.choices)}</p>
        <div class="toolbar">
          ${button('Chấm bài','type="submit"','btn btn-primary','check')}
          ${studyNextLink(index,available,'Đọc bài tiếp theo →')}
        </div>
      </div>
      </form>
    </article>
  </div>`);
}

function updateStudyStatus(chapter, progress, learner) {
  const meter=app.querySelector('[data-study-reading]');
  if(meter){
    meter.querySelector('[data-study-depth]').textContent=progress.percent+'%';
    meter.querySelector('[data-study-time]').textContent=studyTime(progress.milliseconds);
    meter.querySelector('progress').value=progress.percent;
  }

  const criteria=studyCriteria(chapter,progress);
  app.querySelectorAll('[data-study-condition]').forEach(row=>{
    const [, value, met]=criteria[Number(row.dataset.studyCondition)];
    row.querySelector('strong').textContent=value;
    row.querySelector('small').textContent=met?'Đạt':'Chưa đạt';
    row.dataset.met=String(met);
  });

  const nextLink=app.querySelector('[data-study-next-link]');
  if(!nextLink||!nextLink.hidden||!criteria.every(([, ,met])=>met))return;
  nextLink.hidden=false;
  app.querySelector('[data-study-next-locked]').hidden=true;
  const available=studyLastAvailable(learner);
  app.querySelectorAll('[data-study-lock]').forEach(item=>{item.hidden=Number(item.dataset.studyLock)<=available;});
  app.querySelectorAll('[data-study-done]').forEach(item=>{item.hidden=Number(item.dataset.studyDone)>available;});
}

function gradeStudyQuiz(form, data) {
  if(currentRole()!=='student'||active[0]!=='matrix-practice')return;
  const chapter=getStudyChapter();
  const learner=studyLearner();
  if(form.dataset.chapter!==chapter.id||studyChapters.indexOf(chapter)>studyLastAvailable(learner))return;

  const key=studyKey('quiz',chapter,learner);
  const choices=chapter.questions.map((question,index)=>
    question[3].choices.findIndex((_, option)=>String(option)===data['study-choice-'+index])
  );
  const correct=studyCorrectCount(chapter,choices);
  const best=Math.max(correct,saved(key,emptyStudyQuiz).best);
  store(key,{best, choices});

  for(const field of form.querySelectorAll('[data-study-choice-feedback]')){
    const index=Number(field.dataset.studyChoiceFeedback);
    const answer=chapter.questions[index][3].answer;
    field.textContent=studyChoiceFeedback(choices[index],answer);
    field.dataset.correct=String(choices[index]===answer);
    field.hidden=false;
  }
  form.querySelector('[data-study-quiz-feedback]').textContent=studyQuizFeedback(chapter,choices);
  const result=form.querySelector('.study-quiz-result');
  result.classList.remove('quiz-graded');
  requestAnimationFrame(()=>result.classList.add('quiz-graded'));
  updateStudyStatus(chapter,{...studyProgress(chapter,learner),best},learner);
}

let disposeStudyView=null;

function trackStudyReading(chapter, learner) {
  const key=studyKey('reading',chapter,learner);
  const quizKey=studyKey('quiz',chapter,learner);
  const relatedKeys=[storageKey(key),storageKey(quizKey)];
  const controller=new AbortController();
  const options={signal:controller.signal};
  const scroller=document.scrollingElement;
  let reading=saved(key,emptyStudyReading);
  let furthestPercent=reading.percent;
  let unsavedTime=0;
  let lastTick=null;

  function refresh(saveNow=false, pause=false) {
    const now=performance.now();
    if(lastTick!==null)unsavedTime+=now-lastTick;
    const activeReading=!pause&&document.visibilityState==='visible'&&document.hasFocus();
    lastTick=activeReading&&reading.milliseconds<studyReadingTarget?now:null;

    const targetReached=reading.milliseconds<studyReadingTarget&&reading.milliseconds+unsavedTime>=studyReadingTarget;
    if(saveNow||unsavedTime>=5000||targetReached){
      const stored=saved(key,emptyStudyReading);
      reading={
        milliseconds:Math.min(studyReadingTarget,Math.max(reading.milliseconds,stored.milliseconds)+unsavedTime),
        percent:Math.max(furthestPercent,stored.percent)
      };
      if(reading.milliseconds!==stored.milliseconds||reading.percent!==stored.percent)store(key,reading);
      furthestPercent=reading.percent;
      unsavedTime=0;
      if(reading.milliseconds>=studyReadingTarget)lastTick=null;
    }
    updateStudyStatus(chapter,{
      milliseconds:Math.min(studyReadingTarget,reading.milliseconds+unsavedTime),
      percent:furthestPercent,
      best:saved(quizKey,emptyStudyQuiz).best
    },learner);
  }

  function measureScroll() {
    if(!scroller||document.visibilityState!=='visible')return;
    const distance=scroller.scrollHeight-scroller.clientHeight;
    const position=scroller.scrollTop;
    const percent=distance<=1||position>=distance-1?100:Math.max(0,Math.floor(position*100/distance));
    if(percent>furthestPercent){
      furthestPercent=percent;
      refresh(true);
    }
  }

  window.addEventListener('scroll',measureScroll,{...options,passive:true});
  window.addEventListener('focus',()=>refresh(true),options);
  window.addEventListener('blur',()=>refresh(true,true),options);
  document.addEventListener('visibilitychange',()=>refresh(true),options);
  window.addEventListener('pageshow',()=>{measureScroll();refresh(true);},options);
  window.addEventListener('pagehide',()=>{measureScroll();refresh(true,true);},options);
  window.addEventListener('storage',event=>{
    if(relatedKeys.includes(event.key))refresh(true);
  },options);
  const timer=setInterval(()=>{if(lastTick!==null)refresh();},1000);
  measureScroll();
  refresh();

  return ()=>{
    refresh(true,true);
    clearInterval(timer);
    controller.abort();
  };
}

function bindStudentStudy() {
  const modelRoot=app.querySelector('#study-lab');
  if(!modelRoot&&!app.querySelector('.study-area'))return;
  const chapter=getStudyChapter();
  if(modelRoot)mountStudyModel(modelRoot,studyModels[studyChapters.indexOf(chapter)]);
  if(currentRole()!=='student')return;
  if(app.querySelector('[data-study-reading]'))disposeStudyView=trackStudyReading(chapter,studyLearner());
  const quiz=app.querySelector('#study-quiz-form');
  if(quiz){
    const learner=studyLearner();
    const keys=[storageKey(studyKey('reading',chapter,learner)),storageKey(studyKey('quiz',chapter,learner))];
    const sync=event=>{
      if(keys.includes(event.key)){
        updateStudyStatus(chapter,studyProgress(chapter,learner),learner);
      }
    };
    window.addEventListener('storage',sync);
    disposeStudyView=()=>window.removeEventListener('storage',sync);
    quiz.addEventListener('change',event=>{
      if(event.target.hasAttribute('data-study-choice')){
        event.target.closest('fieldset').querySelector('[data-study-choice-feedback]').hidden=true;
      }
    });
  }
  const answerCount=app.querySelector('[data-study-answered]');
  if(answerCount) {
    app.querySelectorAll('[data-study-answer]').forEach(field=>{
      field.addEventListener('input',()=>{
        const all=saved('course-exercises',{});
        const answers=all[chapter.id]||{};
        if(field.value.trim())answers[field.dataset.studyAnswer]=field.value;else delete answers[field.dataset.studyAnswer];
        store('course-exercises',{...all,[chapter.id]:answers});
        answerCount.textContent=Object.keys(answers).length;
      });
    });
  }
}
