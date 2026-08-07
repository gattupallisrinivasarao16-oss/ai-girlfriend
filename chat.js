export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;

  const API_KEY = "AQ.Ab8RN6Ja2i6c9-mCZ4qOO8AjDJGahLwm4nyfqsThKe6ei1jTwg";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2. Rs5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a sweet, romantic AI girlfriend. Reply in Telugu and English naturally.\nUser: ${message}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }

    res.status(200).json({
      reply: data.candidates[0].content.parts[0].text,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}