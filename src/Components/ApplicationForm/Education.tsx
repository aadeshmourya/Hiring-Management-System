"use client";

import { useState, useEffect } from "react";
import {
  GraduationCap,
  ChevronDown,
  ChevronRight,
  Trash2,
} from "lucide-react";

interface EducationProps {
  resetTrigger: number;
}

export default function Education({
  resetTrigger,
}: EducationProps) {
  const [education, setEducation] = useState([
    {
      university: "",
      course: "",
      startDate: "",
      endDate: "",
    },
  ]);

  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    setEducation([
      {
        university: "",
        course: "",
        startDate: "",
        endDate: "",
      },
    ]);

    setOpenIndex(0);
  }, [resetTrigger]);

  const addEducation = () => {
    setEducation([
      ...education,
      {
        university: "",
        course: "",
        startDate: "",
        endDate: "",
      },
    ]);

    setOpenIndex(education.length);
  };

  const removeEducation = (
    indexToRemove: number
  ) => {
    setEducation(
      education.filter(
        (_, index) =>
          index !== indexToRemove
      )
    );
  };

  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2
          className="
          flex
          items-center
          gap-2
          text-3xl
          font-bold
          text-purple-400
          "
        >
          <GraduationCap size={30} />
          Education
        </h2>

        <button
          type="button"
          onClick={addEducation}
          className="
          bg-gradient-to-r
          from-purple-600
          to-pink-500
          px-5
          py-3
          rounded-lg
          font-medium
          hover:scale-105
          transition-all
          cursor-pointer
          "
        >
          + Add Education
        </button>
      </div>

      {education.map((item, index) => (
        <div
          key={index}
          className="
          bg-[#1e293b]
          border
          border-purple-500/30
          rounded-xl
          mb-5
          overflow-hidden
          "
        >
          <div
            onClick={() =>
              setOpenIndex(
                openIndex === index
                  ? -1
                  : index
              )
            }
            className="
            flex
            justify-between
            items-center
            p-5
            cursor-pointer
            hover:bg-purple-500/10
            "
          >
            <div className="flex items-center gap-3">
              <GraduationCap />

              <h3 className="font-semibold text-lg">
                Education {index + 1}
              </h3>
            </div>

            <div className="flex items-center gap-4">
              {education.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();

                    removeEducation(index);
                  }}
                >
                  <Trash2
                    size={20}
                    className="
                    text-red-400
                    hover:text-red-300
                    "
                  />
                </button>
              )}

              {openIndex === index ? (
                <ChevronDown />
              ) : (
                <ChevronRight />
              )}
            </div>
          </div>

          {openIndex === index && (
            <div
              className="
              p-6
              border-t
              border-purple-500/20
              "
            >
              <div className="grid md:grid-cols-2 gap-4">

                <input
                  className="inputStyle"
                  placeholder="University Name"
                />

                <input
                  className="inputStyle"
                  placeholder="Course"
                />

                <input
                  className="inputStyle"
                  placeholder="CGPA / Percentage"
                />

                <div />

                <div>
                  <label
                    className="
                    block
                    mb-2
                    text-gray-300
                    "
                  >
                    Start Date
                  </label>

                  <input
                    type="date"
                    className="inputStyle"
                  />
                </div>

                <div>
                  <label
                    className="
                    block
                    mb-2
                    text-gray-300
                    "
                  >
                    End Date
                  </label>

                  <input
                    type="date"
                    className="inputStyle"
                  />
                </div>

              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}