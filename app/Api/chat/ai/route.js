export const maxDuration = 60;

import OpenAI from "openai";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Chat from "../../../models/Chat";
import connectDB from "../../../config/db";

const openai = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    //Extract chatId and prompt from req body
    const { chatId, prompt } = await req.json();
    if (!userId) {
      return NextResponse.json({
        success: false,
        message: "User Not Authenticated",
      });
    }

    //Find chat in db based on userId and chatId
    await connectDB();
    const data = await Chat.findOne({ userId, _id: chatId });

    //create a user message object
    const userPrompt = { role: "user", content: prompt, timestamp: Date.now() };

    data.messages.push(userPrompt);

    //call the deepseek api to get chat completion
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "deepseek-flash",
      store: true,
      thinking: { type: "enabled" },
      reasoning_effort: "high",
      stream: false,
    });

    const message = completion.choices[0].message;
    message.timestamp = Date.now();
    data.messages.push(message);
    await data.save();

    return NextResponse.json({ success: true, data: message });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}
