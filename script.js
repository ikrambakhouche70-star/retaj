const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const pick = a => a[Math.random() * a.length | 0];
let timer;

function drop(icons) {
  const s = document.createElement('span');
  s.textContent = pick(icons);
  s.style.cssText = `left:${Math.random()*95}%;font-size:${14+Math.random()*18}px;animation-duration:${4+Math.random()*4}s`;
  s.onanimationend = () => s.remove();
  $('#rain').append(s);
}
const burst = (icons, n = 30) => { for (let i = 0; i < n; i++) setTimeout(drop, i * 80, icons); };

function go(id) {
  all('.page').forEach(p => p.classList.toggle('on', p.id === id));
  scrollTo(0, 0);
  clearInterval(timer);
  if (id === 'final') { burst(['🌸','💗','🌷']); timer = setInterval(drop, 350, ['🌸','💗','🌷','🤍']); }
  if (id === 'hello') burst(['💗','🎀','✨']);
}
all('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

// Password
const errors = ['غلط يا الفاهمة 😂', 'لالا، عاودي خممي 🙈', 'ماشي هو! اقراي التلميح مليح 👀', 'قريب... لا لا راني نكذب 🤭'];
let tries = 0;
function unlock() {
  if ($('#pass').value.trim().toUpperCase() === 'ILYAS') {
    $('#err').textContent = 'صحيتي! 🎉';
    $('#gift').classList.add('open');
    $('#unlock').disabled = true;
    setTimeout(go, 1100, 'hello');
    return;
  }
  $('#err').textContent = errors[tries++ % errors.length];
  const g = $('#gift'); g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake');
}
$('#unlock').onclick = unlock;
$('#pass').onkeydown = e => { if (e.key === 'Enter') unlock(); };

const noTexts = ['متأكدة؟ 🥺', 'راني زعفت 😤', 'ما عندكش الاختيار 😂'];
let n = 0;
$('#no').onclick = e => { if (n < 3) e.target.textContent = noTexts[n++]; else go('menu'); };

// Memory cards
[['🔌\nحرب الشارجور', 'شحال من مرة "غير خمس دقايق" ولات ليلة كاملة 🙄'],
 ['📺\nالتيليكوموند', 'اللي يحكمها هو الحاكم، واللي يخسر يعيط لماما 😂'],
 ['🍫\nآخر طرف', 'قلتي ما كليتيهش... والشوكولا في وجهك 🍫'],
 ['🤫\nأسرارنا', 'اللي بيناتنا يبقى بيناتنا... إلا إذا خلصتيني 😌'],
 ['😆\nضحك بلا سبة', 'ديك الضحكة اللي ما يفهمها حتى واحد غيرنا 💗']
].forEach(([front, back]) => {
  const b = document.createElement('button');
  b.textContent = front;
  b.onclick = () => b.textContent = b.classList.toggle('flip') ? back : front;
  $('#mems').append(b);
});

// Letters
[['كي تكوني مقلقة', 'ريحي، اشربي كاس ما، وتفكري بلي كاين اللي يحبك حتى بوجهك المعبس 🤍'],
 ['كي توحشيني', 'عيطيلي، ولا ابعثيلي ميساج. حتى "واش راك" تكفيني 💗'],
 ['اعتراف خطير', 'نعم، أنا اللي كليتها ديك الحاجة. وما رانيش نادم 😇'],
 ['كي تشكي في روحك', 'راكي قادرة وشاطرة. وإذا طحتي نوضي، وأنا معاك 🌷']
].forEach(([title, text]) => {
  const b = document.createElement('button');
  b.innerHTML = `<b>✉️</b>${title}`;
  b.onclick = () => {
    all('#envs b').forEach(x => x.textContent = '✉️');
    b.firstChild.textContent = '💌';
    const l = $('#letter'); l.hidden = false; l.textContent = text;
    l.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('#envs').append(b);
});

// Jokes
const jokes = [
  ['أنا الأحسن، وانتي... في المرتبة الثانية 😌', 'طيب طيب، انتي. بصح غير اليوم!', 'ماما قالت أنا 💅'],
  ['الرصيد غير كافي 💸', 'عاودي المحاولة بعد ما تغسلي الماعن 🍽️', 'هاك 💵 (تصويرة برك 😂)'],
  ['غدوة تنوضي معطلة ⏰', 'راح تقولي "ما عندي ما نلبس" قدام خزانة معمرة 👗', 'كاين شوكولا في طريقك... وأنا في طريقها 🍫'],
  ['قلنا ما تضغطيش! 🙄', 'راسك خشين كيما ديما 😂', 'مبروك، ربحتي: والو 🎉']
];
all('[data-fun]').forEach(b => b.onclick = () => {
  $('#joke').textContent = pick(jokes[b.dataset.fun].filter(j => j !== $('#joke').textContent));
});

let dodges = 0;
$('#run').onclick = e => {
  if (dodges < 4) {
    dodges++;
    e.target.style.translate = `${dodges % 2 ? 60 : -60}px 0`;
    e.target.textContent = 'ههه ما تقدريش تحكميني 🏃';
  } else {
    e.target.style.translate = '0';
    e.target.textContent = 'ربحتي حضن، ماشي آيفون 🤗';
    burst(['🤗','💗'], 15);
    dodges = 0;
  }
};

$('#hug').onclick = e => { e.target.textContent = 'وصلني الحضن 🥹💗'; burst(['💖','🎀','🌸','⭐'], 50); };
$('#date').textContent = new Date().toLocaleDateString('ar-DZ');
