import React, { cache } from "react";
import RemoveBtn from "@/components/RemoveBtn";
import Link from "next/link";
import { HiPencilAlt } from "react-icons/hi";

const getTopics = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/topics", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch data");
    return res.json();
  } catch (e) {
    console.log("Error fetching data: ", e);
  }
};

const TopicsList = async () => {
  const topics = await getTopics();
  return (
    <>
      {topics.map((t) => (
        <div
          className="p-4 border border-slate-300 my-3 flex justify-between gap-5 items-start rounded-2xl"
          key={t._id}
        >
          <div>
            <h2 className="font-bold text-2xl">{t.title}</h2>
            <p>{t.description}</p>
          </div>
          <div className="flex gap-2">
            <Link href={`/editTopic/${t._id}`}>
              <HiPencilAlt size={24} />
            </Link>
            <RemoveBtn id={t._id} />
          </div>
        </div>
      ))}
    </>
  );
};
export default TopicsList;
