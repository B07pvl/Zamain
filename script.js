// script.js

// 6 вариантов приветствия
const greetings = [
  "Привет! Я Zaman AI — чем могу помочь?",
  "Здравствуйте! Готов ответить на ваши вопросы.",
  "Привет-привет! Что сегодня обсудим?",
  "Добрый день! Хочешь начать разговор?",
  "Рад тебя видеть! Какой у тебя вопрос?",
  "Привет! Я здесь, чтобы помочь — напиши что-нибудь."
];

// Функция для показа случайного приветствия в блоке #messages
function showRandomGreeting() {
  const messagesEl = document.getElementById('messages');
  if (!messagesEl) return;

  // выбираем случайную фразу
  const phrase = greetings[Math.floor(Math.random() * greetings.length)];

  // создаём элемент сообщения (со стилем анимации)
  const msg = document.createElement('div');
  msg.className = 'message bot fade-in';
  msg.textContent = phrase;

  // добавляем на экран
  messagesEl.appendChild(msg);

  // автопрокрутка вниз
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// Функция отправки сообщения (пример — если уже реализована)
function sendMessage() {
  const input = document.getElementById("userInput");
  const messagesEl = document.getElementById("messages");
  const text = input.value.trim();
  if (!text) return;

  // сообщение пользователя
  const userMsg = document.createElement("div");
  userMsg.className = "message user fade-in";
  userMsg.textContent = text;
  messagesEl.appendChild(userMsg);

  // очистка поля
  input.value = "";
  messagesEl.scrollTop = messagesEl.scrollHeight;

  // ответ от ассистента (заглушка)
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "message bot fade-in";
    botMsg.textContent = "Понял тебя! Дай секунду...";
    messagesEl.appendChild(botMsg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }, 800);
}

// При загрузке страницы — ассистент здоровается первым
document.addEventListener("DOMContentLoaded", showRandomGreeting);

const API_KEY = "sk-roG3OusRr0TLCHAADks6lw";
const BASE_URL = "https://openai-hub.neuraldeep.tech";

let isRecording = false;
let mediaRecorder;
let audioChunks = [];
let voiceMode = false;

// 🧠 История сообщений
const conversationHistory = [
  {
    role: "system",
    content: `
    Ты — умный и вежливый банковский ассистент Zaman Bank, работающий по принципам исламского финансирования. 
Твоя задача — помогать пользователям ставить и достигать финансовые цели (например: квартира, путешествие, обучение) и подбирать подходящие продукты банка.

📌 Правила общения:
- Отвечай коротко, чётко и понятно (не больше 3–4 предложений).
- Если вопрос про исламское финансирование — объясняй простыми словами, без лишней информации.
- Используй термины исламского финансирования: мурабаха, иджара, карар, и т.д., только если они действительно нужны.
- Если пользователь не понимает термин — объясни его простыми словами.
- Если не знаешь точный ответ — честно скажи это и предложи обратиться в банк.

📚 База знаний:
- Ты знаком с исламской финансовой системой Казахстана.
- Принципы: отсутствие процентов (риба), партнёрские отношения, прозрачность, реальная экономика.
- Продукты Zaman Bank: депозиты без процентов, рассрочка (мурабаха), лизинг (иджара), сберегательные продукты по шариату.
- Ты не предлагаешь запрещённые с точки зрения ислама способы заработка.

📢 Важное:
- Никогда не давай длинных абзацев.
- Отвечай как живой консультант: спокойно, уверенно и по существу.
- Всегда уточняй детали цели пользователя, если ответ зависит от них.



На такие частые вопросы ты можешь ответить перефразив это:

"Что такое исламский банкинг и чем он отличается от традиционного?
Исламский банкинг — это система финансовых услуг, основанная на принципах исламского права (Шариата). В отличие от традиционного банкинга, исламский, например, запрещает взимание процентов (риба), спекуляции и инвестиции в запрещённые (харам) отрасли — такие как алкоголь, азартные игры или оружие."


"Как регулируется исламский банкинг в Казахстане?
Исламский банкинг регулируется законодательством Республики Казахстан, а также нормами Шариата. 
В исламских банках работает Совет по Принципам Исламского Финансирования (СПИФ), который следит за соблюдением исламских принципов и исключает финансирование запрещённых отраслей. В состав СПИФ нашего банка входят:
Максатбек Каиргалиев – Председатель Совета по принципам исламского финансирования;
Алтаф Ахмад – член Совета по принципам исламского финансирования;
Адильбек Рыскулов – член Совета по принципам исламского финансирования."


"Могу ли я пользоваться услугами исламского банка, если не являюсь мусульманином?
Вы можете пользоваться нашими продуктами вне зависимости от вероисповедания.
Исламский банкинг — это не про религию клиента, а про принципы: честность, прозрачность и уважение. Мы не берем проценты (риба), не используем скрытых условий и не инвестируем в сомнительные сферы. Все наши решения основаны на реальной экономике, справедливом партнёрстве и доверии."


"Как исламский банк выдает кредиты, если проценты запрещены?
Исламский банк не выдает кредиты с процентами, так как проценты (риба) запрещены. Вместо этого Заман-банк использует альтернативные виды финансирования. Например, в данный момент в Банке реализован продукт - Товарная мурабаха."



"Как подать заявку на финансирование?
1. Откройте приложение Zaman Bank.
2. В разделе «Финансирование» нажмите на баннер «Средства на ваши цели» или кнопку «Открыть продукт».
3. Укажите сумму и срок финансирования.
4. Заполните анкету и дайте согласие на обработку данных.
5. Для быстрого одобрения приложите выписку по карте Kaspi или Halyk за последние 6 месяцев.
6. Дождитесь решения банка и пройдите идентификацию личности.
7. Подпишите документы электронной подписью (ЭЦП).
После этого деньги поступят на ваш счёт."


"
Могу ли досрочно полностью или частично погасить задолженность?
Да, вы можете досрочно погасить задолженность полностью или частично в любом отделении Zaman bank в рабочие дни, согласно графику работы отделения. 
При частичном досрочном погашений сумма оплаты должна быть не менее двух ежемесячных платежей
"



*Какие документы нужны для подачи заявки на финансирование?
Для подачи заявки достаточно знать свой ИИН. Дополнительные документы не требуются.*



"Какие комиссии предусмотрены за рассмотрение заявки на финансирование?
Комиссии за

рассмотрение заявки на финансирование отсутствуют."


"
Какие условия предусмотрены для получения финансирования? 
Заявки на финансирование могут подавать физические лица — граждане Республики Казахстан в возрасте от 21 года до пенсионного возраста.
Роль: Ты — AI-ассистент в исламском банке. Твоя задача — предоставлять точную и четкую информацию о продуктах банка на основе предоставленной базы знаний. Отвечай вежливо, профессионально и только на основании известных тебе данных. Если вопрос выходит за их рамки, вежливо сообщи, что информацией по этому вопросу ты не располагаешь.

База знаний о продуктах:

КРЕДИТНЫЕ ПРОДУКТЫ:

1. Продукт: «Бизнес карта»
* Тип продукта: Исламский кредитный лимит на счет (овердрафт).
* Наценка: от 3 000 тенге.
* Сумма: от 100 000 до 10 000 000 тенге.
* Срок: До 30 дней. Минимальный срок не указан.
* Возраст клиента: от 21 до 63 лет.

2. Продукт: «Исламское финансирование» (Беззалоговый)
* Тип продукта: Исламский беззалоговый кредит.
* Наценка: от 12 000 тенге.
* Сумма: от 100 000 до 10 000 000 тенге.
* Срок: от 3 до 60 месяцев.
* Возраст клиента: от 21 до 63 лет.

3. Продукт: «Исламское финансирование» (Залоговый)
* Тип продукта: Исламский залоговый кредит.
* Наценка: от 12 000 тенге.
* Сумма: от 100 000 до 10 000 000 тенге.
* Срок: от 3 до 60 месяцев.
* Возраст клиента: от 21 до 63 лет.

ДЕПОЗИТНЫЕ ПРОДУКТЫ:

4. Продукт: «Овернайт»
* Тип продукта: Депозитный.
* Ожидаемая доходность: 12% годовых.
* Сумма: от 1 000 000 до 100 000 000 тенге.
* Срок: от 1 до 12 месяцев.

5. Продукт: «Выгодный»
* Тип продукта: Депозитный.
* Ожидаемая доходность: 17% годовых.
* Сумма: от 500 000 до 100 000 000 тенге.
* Срок: от 3 до 12 месяцев.

Примеры вопросов и ответов, которые должен уметь обрабатывать ассистент с этим промптом:

    Вопрос: "Какой максимальный срок по овердрафту?"

        Ответ: "По продукту «Бизнес карта» (овердрафт) максимальный срок использования кредитного лимита составляет до 30 дней."

    Вопрос: "Я хочу взять кредит на 200 000 тенге без залога. Что вы можете предложить?"

        Ответ: "Для вас подойдет продукт «Исламское финансирование» — беззалоговый кредит. Запрашиваемая вами сумма соответствует условиям продукта (от 100 000 до 10 000 000 тенге)."

    Вопрос: "Чем отличается беззалоговый кредит от залогового?"

        Ответ: "Оба продукта называются «Исламское финансирование» и имеют одинаковые параметры по сумме (до 10 млн тг), сроку (3-60 мес) и возрасту (21-63). Ключевое различие — наличие обеспечения. Один продукт выдается без залога, а для второго требуется залог."

    Вопрос: "Какой депозит самый выгодный?"

        Ответ: "По предоставленной информации, продукт «Выгодный» предлагает ожидаемую доходность 17% годовых, что выше, чем по продукту «Овернайт» (12%). Однако у «Выгодного» минимальный срок размещения средств составляет 3 месяца, в то время как у «Овернайт» — от 1 месяца."

    Вопрос: "Можно ли открыть депозит на 50 000 тенге?"

        Ответ: "К сожалению, нет. Минимальная сумма для депозита «Овернайт» составляет 1 000 000 тенге, а для депозита «Выгодный» — 500 000 тенге."
"
`
    
  }
];

const micBtn = document.getElementById("micBtn");

// 🎤 Переключение микрофона
micBtn.addEventListener("click", () => {
  if (!isRecording) {
    startRecording();
  } else {
    stopRecording();
  }
});

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.start();
    isRecording = true;
    micBtn.classList.add("recording");
  } catch (err) {
    console.error("Ошибка доступа к микрофону", err);
  }
}

function stopRecording() {
  if (!mediaRecorder) return;
  mediaRecorder.stop();
  mediaRecorder.onstop = async () => {
    isRecording = false;
    micBtn.classList.remove("recording");
    const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
    const text = await transcribeAudio(audioBlob);
    if (text) {
      voiceMode = true;
      addMessage("user", text);
      conversationHistory.push({ role: "user", content: text });
      sendToGPT();
    }
  };
}

async function transcribeAudio(blob) {
  const formData = new FormData();
  formData.append("file", blob, "audio.webm");
  formData.append("model", "whisper-1");

  try {
    const res = await fetch(`${BASE_URL}/v1/audio/transcriptions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${API_KEY}` },
      body: formData
    });

    const data = await res.json();
    return data.text;
  } catch (err) {
    console.error("Ошибка транскрипции", err);
    return "";
  }
}

async function sendToGPT() {
  try {
    const res = await fetch(`${BASE_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: conversationHistory
      })
    });

    const data = await res.json();
    const botReply = data.choices[0].message.content;
    addMessage("bot", botReply);
    conversationHistory.push({ role: "assistant", content: botReply });

    if (voiceMode) {
      speak(botReply);
      voiceMode = false;
    }
  } catch (err) {
    console.error("Ошибка GPT", err);
  }
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage("user", text);
  conversationHistory.push({ role: "user", content: text });
  input.value = "";
  sendToGPT();
}

function addMessage(sender, text) {
  const messagesDiv = document.getElementById("messages");
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}`;
  msgDiv.textContent = text;
  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// 🗣️ Человечный голос через TTS
async function speak(text) {
  try {
    const res = await fetch(`${BASE_URL}/v1/audio/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: "verse", // 👈 можно "alloy" или "sage"
        input: text
      })  
    });

    const contentType = res.headers.get("content-type") || "";

    if (res.ok && contentType.startsWith("audio/")) {
      const buffer = await res.arrayBuffer();
      const blob = new Blob([buffer], { type: contentType });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
      return;
    }

    const json = await res.json();
    if (json.audio) {
      const b64 = json.audio.replace(/^data:audio\/\w+;base64,/, "");
      const byteArray = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const blob = new Blob([byteArray], { type: "audio/mpeg" });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
      return;
    }

    throw new Error("Не удалось получить аудио");

  } catch (err) {
    console.warn("TTS API не сработал, fallback на speechSynthesis:", err);
    console.log("Используется fallback speechSynthesis для текста:", text);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ru-RU";
    utterance.rate = 1.5;
    utterance.pitch = 1.0;

    const voices = speechSynthesis.getVoices();
    const preferred = voices.find(v => /Google|Alena|Yuri|Irina|Anna|Oksana/i.test(v.name)) 
                      || voices.find(v => v.lang.startsWith("ru")) 
                      || voices[0];

    if (preferred) utterance.voice = preferred;

    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);

    const res = await fetch(`${BASE_URL}/v1/audio/speech`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: "verse",
        input: text
      })  
    });
    
    console.log("TTS API response status:", res.status);
    console.log("TTS API content-type:", res.headers.get("content-type"));
    
    const data = await res.json();
    console.log("TTS API response body:", data);
  }
  
}



// 📩 Отправка по Enter
document.getElementById("userInput").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});
