import connectDb from "@/config/db";
import Chat from "@/models/Chat";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ success: false, message: "User Not Authenticated" });
    }

    const chatData = {
      userId: user.id,
      messages: [],
      name: "New Chat",
    };

    await connectDb();
    await Chat.create(chatData);

    return NextResponse.json({ success: true, message: "Chat created" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
