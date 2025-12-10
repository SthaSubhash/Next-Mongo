"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const AddTopic = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill all the fields.");
    }

    try {
      const res = await fetch("http://localhost:3000/api/topics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });

      if (res.ok) router.push("/");
      else alert("Something went wrong. Please try again later.");
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Topic Title"
        className="border border=slate-500 px-8 py-2 rounded-2xl"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <input
        type="text"
        placeholder="Topic Description"
        className="border border=slate-500 px-8 py-2 rounded-2xl"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      />
      <button
        type="submit"
        className="bg-slate-500 font-white hover:bg-slate-800 text-white px-6 py-3 w-fit rounded-2xl"
      >
        Add Topic
      </button>
    </form>
  );
};
export default AddTopic;
