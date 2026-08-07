async function reply() {
  const msg = document.getElementById("msg").value;
  const chat = document.getElementById("chat");

  if (msg.trim() === "") return;

  chat.innerHTML += `<p><b>😊 You:</b> ${msg}</p>`;

  document.getElementById("msg").value = "";

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();

    chat.innerHTML += `<p><b>❤️ AI:</b> ${data.reply}</p>`;
    chat.scrollTop = chat.scrollHeight;

  } catch (e) {
    chat.innerHTML += `<p>❌ Error: ${e.message}</p>`;
  }
}