"use client";

import { useState } from "react";

interface Props {
  title: string;
  children: React.ReactNode;
}

export default function JobAccordion({
  title,
  children,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-purple-600">
      <button
        onClick={() => setOpen(!open)}
        className="
        w-full
        flex
        justify-between
        items-center
        py-8
        text-left
        cursor-pointer
        group
        "
      >
        <h2
          className="
          text-3xl
          font-bold
          group-hover:text-purple-400
          transition
          "
        >
          {title}
        </h2>

        <span className="text-4xl">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="pb-8 text-gray-300 leading-8">
          {children}
        </div>
      )}
    </div>
  );
}