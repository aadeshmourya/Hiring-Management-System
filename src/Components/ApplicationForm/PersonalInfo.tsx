"use client";

import { useState, useEffect } from "react";
import { User } from "lucide-react";

interface PersonalInfoProps {
  resetTrigger?: number;
}

export default function PersonalInfo({
  resetTrigger = 0,
}: PersonalInfoProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setEmail("");
    setPhone("");
  }, [resetTrigger]);

  const emailValid =
    email === "" ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const phoneValid =
    phone === "" ||
    /^[0-9]{10}$/.test(phone);

  return (
    <section className="mb-12">

      <div
        className="
        bg-[#1e293b]
        border
        border-purple-500/20
        rounded-2xl
        p-6
        hover:border-purple-500
        transition-all
        "
      >

        <div className="flex items-center gap-3 mb-6">

          <User
            size={28}
            className="text-purple-400"
          />

          <h2 className="text-3xl font-bold text-purple-400">
            Personal Information
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2">
              First Name *
            </label>

            <input
              type="text"
              required
              placeholder="Enter First Name"
              className="inputStyle"
            />
          </div>

          <div>
            <label className="block mb-2">
              Last Name *
            </label>

            <input
              type="text"
              required
              placeholder="Enter Last Name"
              className="inputStyle"
            />
          </div>

          <div>
            <label className="block mb-2">
              Gender *
            </label>

            <select
              required
              className="inputStyle"
            >
              <option value="">
                Select Gender
              </option>

              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Email Address *
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter Email"
              className={`
                inputStyle
                ${
                  !emailValid
                    ? "border-red-500"
                    : ""
                }
              `}
            />

            {!emailValid && (
              <p className="text-red-400 text-sm mt-1">
                Please enter a valid email
                address
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2">
              Phone Number *
            </label>

            <input
              type="tel"
              required
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Enter Phone Number"
              className={`
                inputStyle
                ${
                  !phoneValid
                    ? "border-red-500"
                    : ""
                }
              `}
            />

            {!phoneValid && (
              <p className="text-red-400 text-sm mt-1">
                Phone number must contain
                exactly 10 digits
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2">
              Date of Birth *
            </label>

            <input
              type="date"
              required
              className="inputStyle"
            />
          </div>

          <div>
            <label className="block mb-2">
              LinkedIn Profile
            </label>

            <input
              type="url"
              placeholder="https://linkedin.com/in/your-profile"
              className="inputStyle"
            />
          </div>

          <div>
            <label className="block mb-2">
              Portfolio / GitHub
            </label>

            <input
              type="url"
              placeholder="https://github.com/your-profile"
              className="inputStyle"
            />
          </div>

        </div>

      </div>

    </section>
  );
}