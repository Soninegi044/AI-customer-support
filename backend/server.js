const express = require("express");
const cors = require("cors");
require("dotenv").config();

const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "AI Customer Support Backend is running!",
  });
});

app.post("/api/chat", (req, res) => {
  const { userName, message } = req.body;

  const text = message.toLowerCase();

  let aiResponse;

  if (text.includes("order")) {
    aiResponse = "Sure! I can help you with your order. Please share your order number so I can assist you further.";
  } else if (text.includes("refund")) {
    aiResponse = "I can help you with your refund. Please provide your order number and I will guide you through the refund process.";
  } else if (text.includes("payment")) {
    aiResponse = "I can help with payment issues. Please tell me what problem you are facing with your payment.";
  } else if (text.includes("hello") || text.includes("hi")) {
    aiResponse = "Hello " + userName + "! How can I help you today?";
  } else if (text.includes("password") || text.includes("login")) {
    aiResponse = "I can help you with login or password issues. Please tell me what problem you are experiencing.";
  } else {
    aiResponse = "Thanks for contacting customer support, " + userName + ". Please provide a few more details about your problem so I can help you.";
  }

  res.json({
    success: true,
    data: {
      response: aiResponse,
    },
  });
});
const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on http://localhost:5000");
});