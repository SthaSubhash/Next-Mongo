import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-slate-800 px-8 py-3 rounded-2xl">
      <Link href={"/"} className="text-white font-bold">
        Home
      </Link>
      <Link href={"/addTopic"} className="bg-white p-2 rounded-2xl">
        Add Topic
      </Link>
    </nav>
  );
};
export default Navbar;
