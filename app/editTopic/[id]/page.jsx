import React from "react";
import EditTopicForm from "@/components/EditTopicForm";

const getTopicById = async (id) => {
  try {
    const res = await fetch(`http://localhost:3000/api/topics/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch topic");
    return res.json();
  } catch (e) {
    console.log(e);
    return null; // handle failure gracefully
  }
};

const EditTopic = async ({ params }) => {
  const { id } = await params;
  const { topic } = await getTopicById(id);
  const { title, description } = topic;
  return <EditTopicForm id={id} title={title} description={description} />;
};
export default EditTopic;
