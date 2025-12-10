"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const EditTopicForm = ({ id, title, description }) => {
  const [newTitle, setNewTitle] = useState(title);
  const [newDesc, setNewDesc] = useState(description);

  const router = useRouter();

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/api/topics/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ newTitle, newDesc }),
      });
      if (!res.ok) {
        throw new Error("Failed to update topic.");
      }
      router.push("/");
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div>
      <form className="flex flex-col gap-3" onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Topic Title"
          className="border border=slate-500 px-8 py-2 rounded-2xl"
          onChange={(e) => setNewTitle(e.target.value)}
          value={newTitle}
        />
        <input
          type="text"
          placeholder="Topic Description"
          className="border border=slate-500 px-8 py-2 rounded-2xl"
          onChange={(e) => setNewDesc(e.target.value)}
          value={newDesc}
        />
        <button
          className="bg-slate-500 hover:bg-slate-800 font-white text-white px-6 py-3 w-fit rounded-2xl"
          type="submit"
        >
          Update Topic
        </button>
      </form>
    </div>
  );
};
export default EditTopicForm;
