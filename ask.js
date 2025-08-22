export default async function handler(req, res) {
  const { question, context } = req.body;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'Odgovarjaj kot strokovnjak za procesno tehnologijo brizganja.' },
        { role: 'user', content: `${context}

Vprašanje: ${question}` }
      ]
    })
  });
  const data = await response.json();
  res.status(200).json({ answer: data.choices[0].message.content });
}