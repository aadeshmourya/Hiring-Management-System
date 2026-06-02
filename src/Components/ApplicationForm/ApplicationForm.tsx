"use client";

import { useState } from "react";

import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Experience from "./Experience";
import UploadResume from "./UploadResume";
import SubmitButton from "./SubmitButton";

export default function ApplicationForm() {
  const [resetTrigger, setResetTrigger] = useState(0);

  const resetForm = () => {
    const form = document.getElementById(
      "applicationForm"
    ) as HTMLFormElement;

    form?.reset();

    setResetTrigger((prev) => prev + 1);
  };

  return (
    <form
      id="applicationForm"
      className="
      max-w-5xl
      mx-auto
      bg-[#111827]
      p-8
      rounded-xl
      shadow-lg
      mt-10
      "
    >
      <PersonalInfo
        resetTrigger={resetTrigger}
      />

      <Education resetTrigger={resetTrigger} />

      <Experience resetTrigger={resetTrigger} />

      <UploadResume resetTrigger={resetTrigger} />

      <SubmitButton resetForm={resetForm} />
    </form>
  );
}