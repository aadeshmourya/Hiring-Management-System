"use client";

import { useState, useEffect } from "react";
import {
  FileText,
  ImageIcon,
  CheckCircle2,
  Upload,
} from "lucide-react";

interface UploadResumeProps {
  resetTrigger: number;
}

export default function UploadResume({
  resetTrigger,
}: UploadResumeProps) {
  const [resumeName, setResumeName] = useState("");
  const [photoName, setPhotoName] = useState("");

  useEffect(() => {
    setResumeName("");
    setPhotoName("");
  }, [resetTrigger]);

  return (
    <section className="mt-10">

      <div className="flex items-center gap-3 mb-6">
        <Upload
          className="text-purple-400"
          size={24}
        />

        <h2 className="text-2xl font-bold text-purple-400">
          Documents
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {/* Resume Upload */}

        <div
          className="
          bg-[#1e293b]
          border
          border-purple-500/20
          rounded-xl
          p-4
          hover:border-purple-500
          transition-all
          "
        >
          <label className="block text-lg font-medium mb-3">
            Resume *
          </label>

          <input
            type="file"
            id="resume"
            required
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setResumeName(
                  e.target.files[0].name
                );
              }
            }}
          />

          <label
            htmlFor="resume"
            className="
            flex
            flex-col
            items-center
            justify-center
            h-28
            border
            border-dashed
            border-purple-500/50
            rounded-lg
            cursor-pointer
            hover:border-purple-400
            hover:bg-purple-500/5
            transition-all
            duration-300
            "
          >
            {resumeName ? (
              <>
                <FileText
                  size={32}
                  className="
                  text-green-400
                  mb-2
                  "
                />

                <CheckCircle2
                  size={18}
                  className="
                  text-green-400
                  mb-1
                  "
                />

                <p
                  className="
                  text-green-400
                  text-sm
                  font-medium
                  "
                >
                  Uploaded Successfully
                </p>

                <p
                  className="
                  text-xs
                  text-gray-300
                  mt-1
                  truncate
                  max-w-[220px]
                  "
                >
                  {resumeName}
                </p>

                <span
                  className="
                  text-purple-400
                  text-xs
                  mt-2
                  "
                >
                  Change File
                </span>
              </>
            ) : (
              <>
                <Upload
                  size={28}
                  className="
                  text-purple-400
                  mb-2
                  "
                />

                <p className="font-medium text-sm">
                  Upload Resume
                </p>

                <p
                  className="
                  text-xs
                  text-gray-400
                  mt-1
                  "
                >
                  PDF, DOC, DOCX
                </p>
              </>
            )}
          </label>
        </div>

        {/* Photo Upload */}

        <div
          className="
          bg-[#1e293b]
          border
          border-purple-500/20
          rounded-xl
          p-4
          hover:border-purple-500
          transition-all
          "
        >
          <label className="block text-lg font-medium mb-3">
            Profile Photo
          </label>

          <input
            type="file"
            id="photo"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setPhotoName(
                  e.target.files[0].name
                );
              }
            }}
          />

          <label
            htmlFor="photo"
            className="
            flex
            flex-col
            items-center
            justify-center
            h-28
            border
            border-dashed
            border-purple-500/50
            rounded-lg
            cursor-pointer
            hover:border-purple-400
            hover:bg-purple-500/5
            transition-all
            duration-300
            "
          >
            {photoName ? (
              <>
                <ImageIcon
                  size={32}
                  className="
                  text-green-400
                  mb-2
                  "
                />

                <CheckCircle2
                  size={18}
                  className="
                  text-green-400
                  mb-1
                  "
                />

                <p
                  className="
                  text-green-400
                  text-sm
                  font-medium
                  "
                >
                  Uploaded Successfully
                </p>

                <p
                  className="
                  text-xs
                  text-gray-300
                  mt-1
                  truncate
                  max-w-[220px]
                  "
                >
                  {photoName}
                </p>

                <span
                  className="
                  text-purple-400
                  text-xs
                  mt-2
                  "
                >
                  Change Photo
                </span>
              </>
            ) : (
              <>
                <Upload
                  size={28}
                  className="
                  text-purple-400
                  mb-2
                  "
                />

                <p className="font-medium text-sm">
                  Upload Photo
                </p>

                <p
                  className="
                  text-xs
                  text-gray-400
                  mt-1
                  "
                >
                  JPG, PNG, JPEG
                </p>
              </>
            )}
          </label>
        </div>

      </div>
    </section>
  );
}