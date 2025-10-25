document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active-tab'));
      contents.forEach(c => c.classList.add('hidden'));
      btn.classList.add('active-tab');
      document.getElementById(btn.dataset.tab).classList.remove('hidden');
    });
  });

  // Ocean Data Mock
  fetch('mock/floats.json')
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById('floatCards');
      data.forEach(f => {
        const card = document.createElement('div');
        card.className = 'bg-white p-4 rounded-lg shadow-md';
        card.innerHTML = `<h3 class='font-bold text-blue-700'>${f.name}</h3>
                          <p>🌍 Location: ${f.location}</p>
                          <p>🌡️ Temp: ${f.temperature}°C</p>
                          <p>🧂 Salinity: ${f.salinity}</p>
                          <p>📏 Depth: ${f.depth}m</p>`;
        container.appendChild(card);
      });
    });

  // Mock chat
  const sendBtn = document.getElementById('sendBtn');
  const input = document.getElementById('userInput');
  const chatBox = document.getElementById('chatBox');

  sendBtn.addEventListener('click', async () => {
    const userMsg = input.value.trim();
    if (!userMsg) return;
    appendMessage('user', userMsg);
    input.value = '';

    appendTyping();
    const res = await fetch('mock/chat.json');
    const data = await res.json();
    const reply = data.responses[Math.floor(Math.random() * data.responses.length)];
    removeTyping();
    appendMessage('ai', reply);
  });

  function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.className = `chat-bubble ${sender === 'user' ? 'chat-user ml-auto' : 'chat-ai mr-auto'}`;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function appendTyping() {
    const typing = document.createElement('div');
    typing.id = 'typing';
    typing.className = 'chat-bubble chat-ai mr-auto italic text-gray-500';
    typing.textContent = 'Typing...';
    chatBox.appendChild(typing);
  }

  function removeTyping() {
    const typing = document.getElementById('typing');
    if (typing) typing.remove();
  }
});
