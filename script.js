const questions = [
  {q:"Puberty is defined as the period of life during which physical and sexual development occurs.", a:true},
  {q:"The leading mechanism for puberty involves hypothalamic maturation with decreased estrogen negative feedback, leading to increased GnRH, FSH/LH, and estrogen.", a:true},
  {q:"GnRH secretion increases abruptly at a single moment during puberty.", a:false},
  {q:"During late childhood (7–8 years), GnRH pulses begin but are irregular with low amplitude and frequency.", a:true},
  {q:"Early menstrual cycles after menarche are commonly ovulatory and regular.", a:false},
  {q:"The transition to regular ovulatory cycles usually occurs 3–5 years after menarche.", a:true},
  {q:"Changes in neurotransmitters such as dopamine may influence GnRH secretion and onset of puberty.", a:true},
  {q:"According to nutritional theory, about 17% body fat is required for menstruation and 22% for ovulation.", a:true},
  {q:"Thelarche is usually the first sign of puberty and occurs under estrogen influence.", a:true},
  {q:"Adrenarche refers to pubic and axillary hair development under adrenal androgen influence.", a:true},
  {q:"Menarche typically occurs around 11.5–12.5 years of age.", a:true},
  {q:"The pubertal growth spurt is driven only by thyroid hormone.", a:false},
  {q:"Deposition of subcutaneous fat during puberty contributes to the female body contour.", a:true},
  {q:"At puberty, uterine body to cervix ratio changes from 1:1 to about 2:1.", a:true},
  {q:"The number of primary ovarian follicles increases from birth to puberty.", a:false},
  {q:"Menopause and climacteric are synonymous and interchangeable.", a:false},
  {q:"Perimenopause is defined as the period two years before and two years after menopause.", a:true},
  {q:"Natural menopause usually occurs between 45 and 50 years of age.", a:true},
  {q:"Premature menopause occurs before age 40 and may be due to genetic or autoimmune causes.", a:true},
  {q:"Iatrogenic menopause may result from oophorectomy, radiotherapy, or chemotherapy.", a:true},
  {q:"Around 10 years before menopause, ovarian follicles show resistance to gonadotropins with slight rise in FSH and LH.", a:true},
  {q:"As menopause approaches, unopposed estrogen may lead to endometrial hyperplasia.", a:true},
  {q:"At full ovarian failure, FSH levels fall below normal (<10 mIU/ml).", a:false},
  {q:"Postmenopausal androgens originate solely from the adrenal cortex.", a:false},
  {q:"Peripheral conversion of androgens to estrone in adipose tissue is a major estrogen source after menopause.", a:true},
  {q:"Vasomotor symptoms (hot flushes) are common and may last from 1–30 minutes.", a:true},
  {q:"Hot flushes occur in about 80–90% of menopausal women and may be associated with headache and palpitations.", a:true},
  {q:"End-organ atrophy due to estrogen deficiency includes vaginal dryness and thinning of epithelium.", a:true},
  {q:"Menopausal urethral and pelvic floor changes do not contribute to urinary symptoms or prolapse.", a:false},
  {q:"Postmenopausal breast changes include loss of subcutaneous fat, decreased firmness, and reduced size.", a:true},
  {q:"Psychological effects of menopause may include depression, insomnia, and reduced libido.", a:true},
  {q:"Cardiovascular risk increases after menopause due to loss of estrogen protection.", a:true},
  {q:"Osteoporosis risk increases after menopause and common fracture sites include Colles fracture, thoracic vertebrae, and femoral neck.", a:true},
  {q:"Management of menopause includes reassurance, psychotherapy, sedation, vitamin D and calcium.", a:true},
  {q:"Hormone replacement therapy (HRT) is indicated for menopausal syndrome in suitable patients.", a:true},
  {q:"Active thromboembolism is a contraindication to estrogen therapy.", a:true},
  {q:"History of estrogen-dependent tumors is not a contraindication to HRT.", a:false},
  {q:"Chronic liver disease is a contraindication to HRT.", a:true},
  {q:"Migraine and diabetes mellitus are contraindications to HRT.", a:true},
  {q:"Estrogen alone increases the risk of endometrial hyperplasia, carcinoma, and thromboembolism.", a:true},
  {q:"Progesterone alone has no side effects and combined therapy is unnecessary.", a:false},
  {q:"Combined estrogen–progesterone therapy is recommended to reduce endometrial risk.", a:true},
  {q:"Increased fracture risk after menopause is unrelated to estrogen deficiency.", a:false},
  {q:"Common menopausal complaints include decreased skin turgor, less firm breasts, vaginal dryness, weight gain, and increased fracture risk.", a:true},
  {q:"Delayed menopause after age 55 requires no evaluation and is not associated with abnormal bleeding.", a:false}
];

let index=0;
let answered=false;
let results=[];

const qText=document.getElementById("questionText");
const counter=document.getElementById("counter");
const trueBtn=document.getElementById("trueBtn");
const falseBtn=document.getElementById("falseBtn");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qList=document.getElementById("questionsList");

function toggleMenu(){
  const m=document.getElementById("sideMenu");
  const o=document.getElementById("overlay");
  if(m.style.right==="0px"){m.style.right="-250px";o.style.display="none";}
  else{m.style.right="0";o.style.display="block";}
}

function startQuiz(){
  shuffle();
  index=0;
  results=Array(questions.length).fill(null);
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="block";
  document.querySelector(".options").style.display="flex";
  document.getElementById("questionsBtn").style.display="block";
  retryBtn.style.display="none";
  loadQuestion();
}

function loadQuestion(){
  answered=false;
  trueBtn.style.background="#3498db";
  falseBtn.style.background="#3498db";
  nextBtn.style.display="none";
  counter.innerText=`Question ${index+1} / ${questions.length}`;
  qText.innerText=questions[index].q;
}

function answer(val){
  if(answered) return;
  answered=true;
  const correct=questions[index].a;
  results[index]=(val===correct);

  if(val===correct){
    (val?trueBtn:falseBtn).style.background="#27ae60";
  }else{
    (val?trueBtn:falseBtn).style.background="#e74c3c";
    (correct?trueBtn:falseBtn).style.background="#27ae60";
  }

  if(results.every(r=>r!==null)){
    finishQuiz();
  }else{
    nextBtn.style.display="inline-block";
  }
}

function nextQuestion(){
  index = results.findIndex((r,i)=>r===null && i>index);
  if(index===-1){
    index = results.findIndex(r=>r===null);
  }
  loadQuestion();
}

function finishQuiz(){
  qText.innerText=`✅ Finished — Score: ${results.filter(r=>r).length} / ${questions.length}`;
  document.querySelector(".options").style.display="none";
  document.getElementById("questionsBtn").style.display="none";
  nextBtn.style.display="none";
  retryBtn.style.display="inline-block";
}

function retryQuiz(){
  startQuiz();
}

function toggleQuestions(){
  qList.innerHTML="";
  qList.style.display=qList.style.display==="block"?"none":"block";
  results.forEach((r,i)=>{
    const d=document.createElement("div");
    d.className="q-item "+(r===true?"correct":r===false?"wrong":"unanswered");
    d.innerText=i+1;
    d.onclick=()=>{
      index=i;
      loadQuestion();
      qList.style.display="none";
    };
    qList.appendChild(d);
  });
}

function shuffle(){
  questions.sort(()=>Math.random()-0.5);
}