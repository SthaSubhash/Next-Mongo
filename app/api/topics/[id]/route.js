import connectMongoDB from "@/lib/mongodb";
import Topic from "@/models/topic";
import { NextResponse } from "next/server";

export async function PUT(request, context) {
  const { id } = await context.params; // ✅ unwrap the promise
  const { newTitle: title, newDesc: description } = await request.json();

  await connectMongoDB();

  const topic = await Topic.findByIdAndUpdate(
    id,
    { title, description },
    { new: true },
  );

  if (!topic) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }

  return NextResponse.json(
    { message: "Topic updated successfully!", topic },
    { status: 200 },
  );
}

export async function GET(request, context) {
  const { id } = await context.params;
  await connectMongoDB();
  const topic = await Topic.findOne({ _id: id });
  return NextResponse.json({ topic }, { status: 200 });
}
