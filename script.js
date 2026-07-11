const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const qwenEndpointInput = document.getElementById('qwenEndpoint');
const qwenModelInput = document.getElementById('qwenModel');
const qwenApiKeyInput = document.getElementById('qwenApiKey');

const profile = {
  name: 'Kübra Nisa Karabacak',
  title: 'Bilgisayar Mühendisliği Mezunu / Fullstack Geliştirici',
  about: 'Computer Engineering graduate with strong experience in fullstack development, AI-supported data analysis, technical documentation, and research-driven product design. I build responsive interfaces and integrated application flows using modern web technologies.',
  experience: 'Software Developer Intern at ANSSOFT (Sept 2025–May 2026) in Konya, Türkiye: debugging, log analysis, responsive frontend development, codebase refactoring, UI design, Git-based collaboration, and TÜBİTAK 1507 project proposal support.',
  education: 'Necmettin Erbakan Üniversitesi, Computer Engineering B.Sc. (2022–2026) • Graduation GPA: 3.04 / 4.00',
  skills: [
    'TypeScript',
    'JavaScript',
    'Python',
    'React',
    'Next.js',
    'Svelte',
    'HTML',
    'CSS',
    'Responsive UI',
    'REST API',
    'NumPy',
    'Matplotlib',
    'Git',
    'Technical Documentation'
  ],
  projects: [
    'TÜBİTAK 1507 Project Proposal Research & Reporting',
    'Cyberbullying Detection (Python, NumPy, Matplotlib)',
    'Wishlist Project (US) – Frontend Developer',
    'Architectural Competition Platform – Frontend Developer',
    'Project Management Application (CRM)'
  ],
  contact: 'nisakarabacak112@gmail.com | +90 531 333 09 40 | github.com/nisakrbck | linkedin.com/in/kubra-nisa-karabacak',
  research: 'I have worked on AI concepts such as reinforcement learning (MDP), retrieval-augmented generation (RAG), and explainable AI (XAI), and I apply these ideas to research reports and technical documentation.',
  aiProfile: 'I use AI and research concepts such as reinforcement learning, retrieval-augmented generation (RAG), and explainable AI (XAI) to inform data analysis and project design.',
  activities: [
    'Turkcell Women Who Code the Future – AI Program Participant 2025',
    'Google Developer Student Club NEU – Social Media Design Team Member 2023–2025',
    'Blockchain Community NEU – Member 2023',
    'Ford Otosan – Gelecek Hayalim Program Participant 2025'
  ],
  languages: 'Turkish: Native | English: B1'
};

function addMessage(text, sender) {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function saveQwenSettings() {
  localStorage.setItem('qwenEndpoint', qwenEndpointInput.value.trim());
  localStorage.setItem('qwenModel', qwenModelInput.value.trim());
  localStorage.setItem('qwenApiKey', qwenApiKeyInput.value.trim());
}

function loadQwenSettings() {
  qwenEndpointInput.value = localStorage.getItem('qwenEndpoint') || '';
  qwenModelInput.value = localStorage.getItem('qwenModel') || 'Qwen/Qwen2.5-7B-Instruct';
  qwenApiKeyInput.value = localStorage.getItem('qwenApiKey') || '';
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[ğ]/g, 'g')
    .replace(/[ı]/g, 'i')
    .replace(/[ş]/g, 's')
    .replace(/[ç]/g, 'c')
    .replace(/[ö]/g, 'o')
    .replace(/[ü]/g, 'u')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function containsAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function choose(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

function getLocalReply(input) {
  const text = normalizeText(input);

  const categories = [
    { type: 'greeting', keywords: ['merhaba', 'selam', 'naber', 'nasilsin', 'mornig', 'hi', 'hello'] },
    { type: 'name', keywords: ['ismin', 'adın', 'adiniz', 'who are you', 'what is your name'] },
    { type: 'about', keywords: ['hakkimda', 'hakkında', 'kim', 'profil', 'ozgecmis', 'özgeçmiş', 'ne yapıyorsun'] },
    { type: 'experience', keywords: ['deneyim', 'staj', 'is tecrubesi', 'iş tecrübesi', 'anssoft', 'intern'] },
    { type: 'education', keywords: ['egitim', 'eğitim', 'universite', 'üniversite', 'mezun', 'gpa', 'okul'] },
    { type: 'projects', keywords: ['proje', 'projeler', 'yaptin', 'yaptığınız', 'yaptim', 'uygulama', 'platform'] },
    { type: 'skills', keywords: ['yetenek', 'teknoloji', 'skill', 'stack', 'kullaniyorum', 'kullanicak'] },
    { type: 'contact', keywords: ['iletisim', 'iletişim', 'mail', 'email', 'linkedin', 'github', 'ulas', 'ulaş'] },
    { type: 'research', keywords: ['arastirma', 'araştırma', 'tubitak', 'tübitak', 'xai', 'rag', 'reinforcement', 'yapay zeka', 'ai', 'machine learning', 'ml'] },
    { type: 'activities', keywords: ['aktivite', 'certification', 'sertifika', 'program', 'kulup', 'etkinlik', 'activity'] },
    { type: 'languages', keywords: ['dil', 'language', 'ingilizce', 'turkce', 'turkish', 'english'] }
  ];

  for (const category of categories) {
    if (containsAny(text, category.keywords)) {
      switch (category.type) {
        case 'greeting':
          return choose([
            `Merhaba! Ben ${profile.name}, AI destekli portfolyo asistanıyım. Sana hangi konuda yardımcı olabilirim?`,
            `Selam! ${profile.title} olarak portfolyomu seninle paylaşabilirim. Ne öğrenmek istersin?`
          ]);
        case 'name':
          return `Adım ${profile.name}. Sana portfolyom, projelerim ve yeteneklerim hakkında bilgi vermeye hazırım.`;
        case 'about':
          return profile.about;
        case 'experience':
          return profile.experience;
        case 'education':
          return profile.education;
        case 'projects':
          return `Şu projeler üzerinde çalıştım: ${profile.projects.join(' • ')}`;
        case 'skills':
          return `Kullandığım teknolojiler: ${profile.skills.join(', ')}`;
        case 'contact':
          return `Benimle şuradan iletişime geçebilirsin: ${profile.contact}`;
        case 'research':
          return `${profile.aiProfile} ${profile.research || ''}`.trim();
        case 'activities':
          return `Katıldığım programlar ve etkinlikler: ${profile.activities.join(' • ')}`;
        case 'languages':
          return profile.languages;
      }
    }
  }

  if (containsAny(text, ['tesekkur', 'teşekkür', 'sağol', 'sagol', 'thanks'])) {
    return choose([
      'Rica ederim! Başka bir şey sormak ister misin?',
      'Memnun oldum, başka bir konuda yardımcı olabilirim.'
    ]);
  }

  if (text.length < 5) {
    return 'Bu soruyu biraz daha ayrıntılı yazabilir misin? Örneğin “Projelerin neler?”, “Hangi teknolojileri kullanıyorsun?” gibi.';
  }

  return `Benim AI destekli chatbotum şu an daha iyi anlamaya çalışıyor. ${profile.title} ile ilgili sorular sorabilir veya “Projeler”, “Yetenekler”, “Deneyim” gibi konuları açabilirsin.`;
}

async function getBotReply(input) {
  const endpoint = qwenEndpointInput.value.trim();
  const model = qwenModelInput.value.trim();
  const apiKey = qwenApiKeyInput.value.trim();

  if (endpoint && model) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: `Sen ${profile.name} için tasarlanmış bir portfolyo asistanısın. Kısa, net ve yardımsever cevap ver. Kullanıcıya portfolyo, projeler, deneyim, eğitim, yetenekler ve iletişim bilgileri hakkında bilgi ver.`
            },
            { role: 'user', content: input }
          ],
          temperature: 0.7,
          max_tokens: 220
        })
      });

      if (response.ok) {
        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return reply;
        }
      }
    } catch (error) {
      console.warn('Qwen request failed, using fallback replies:', error);
    }
  }

  return getLocalReply(input);
}

async function handleSubmit(event) {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;

  addMessage(value, 'user');
  chatInput.value = '';

  saveQwenSettings();

  addMessage('Düşünüyorum…', 'bot');
  const reply = await getBotReply(value);
  chatMessages.lastChild.textContent = reply;
}

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const key = chip.getAttribute('data-key');
    let reply = '';

    if (key === 'about') reply = profile.about;
    if (key === 'experience') reply = profile.experience;
    if (key === 'projects') reply = `Şu projeler üzerinde çalışıyorum: ${profile.projects.join(' • ')}`;
    if (key === 'education') reply = profile.education;
    if (key === 'skills') reply = `Kullandığım teknolojiler: ${profile.skills.join(', ')}`;
    if (key === 'contact') reply = profile.contact;

    addMessage(chip.textContent, 'user');
    setTimeout(() => {
      addMessage(reply, 'bot');
    }, 400);
  });
});

[qwenEndpointInput, qwenModelInput, qwenApiKeyInput].forEach((input) => {
  input.addEventListener('change', saveQwenSettings);
  input.addEventListener('blur', saveQwenSettings);
});

chatForm.addEventListener('submit', handleSubmit);
loadQwenSettings();

addMessage('Merhaba! Ben senin portfolyo asistanınım. Bana “Hakkımda”, “Deneyim”, “Projeler”, “Eğitim”, “Yetenekler” veya “İletişim” yazabilirsin. Qwen ayarlarını eklediğinde daha güçlü cevaplar verebilirim.', 'bot');
