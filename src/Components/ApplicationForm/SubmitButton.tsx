"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface SubmitButtonProps {
  resetForm: () => void;
}

export default function SubmitButton({
  resetForm,
}: SubmitButtonProps) {
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    setLoading(true);

    setTimeout(() => {
      resetForm();

      setLoading(false);

      setShowSuccess(true);
    }, 2000);
  };

  return (
    <>
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="
          w-full
          md:w-96
          py-4
          rounded-xl
          text-lg
          font-semibold
          bg-gradient-to-r
          from-purple-600
          to-fuchsia-500
          hover:scale-105
          transition-all
          duration-300
          shadow-lg
          hover:shadow-purple-500/40
          disabled:opacity-70
          disabled:cursor-not-allowed
          flex
          items-center
          justify-center
          gap-2
          mx-auto
          "
        >
          {loading ? (
            <>
              <Loader2
                size={20}
                className="animate-spin"
              />
              Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </button>
      </div>

      {showSuccess && (
        <div
          className="
          fixed
          inset-0
          bg-black/70
          backdrop-blur-sm
          flex
          items-center
          justify-center
          z-50
          "
        >
          <div
            className="
            bg-[#111827]
            border
            border-purple-500/40
            rounded-2xl
            p-8
            w-[400px]
            text-center
            shadow-2xl
            "
          >
            <CheckCircle2
              size={70}
              className="
              text-green-400
              mx-auto
              mb-4
              "
            />

            <h2 className="text-3xl font-bold mb-3">
              Success!
            </h2>

            <p className="text-gray-400 mb-6">
              Your application has been submitted
              successfully.
            </p>

            <button
              onClick={() =>
                setShowSuccess(false)
              }
              className="
              bg-gradient-to-r
              from-purple-600
              to-pink-500
              px-6
              py-3
              rounded-lg
              hover:scale-105
              transition-all
              "
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}