async function reply() {
  const msg = document.getElementById("msg").value;

  if (msg.trim() === "") {
    document.getElementById("reply").innerHTML = "🥺 ముందు మెసేజ్ టైప్ చేయి.";
    return;
  }

  document.getElementById("reply").innerHTML = "💭 AI ఆలోచిస్తోంది...";

  const API_KEY =
    "AQ.Ab8RN6Ja2i6c9-mCZ4qOO8AjDJGahLwm4nyfqsThKe6ei1jTwg";

  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "You are a sweet, romantic AI girlfriend. Reply in Telugu and English naturally.\nUser: " + msg
                }
              ]
            }
          ]
        })
      }
    );

    const data = await res.json();

    if (data.error) {
      document.getElementById("reply").innerHTML =
        "❌ " + data.error.message;
      return;
    }

    if (!data.candidates || !data.candidates[0]) {
      document.getElementById("reply").innerHTML =
        "❌ No response from Gemini API";
      return;
    }

    document.getElementById("reply").innerHTML =
      "❤️ " + data.candidates[0].content.parts[0].text;

  } catch (e) {
    document.getElementById("reply").innerHTML =
      "❌ Error: " + e.message;
  }
}