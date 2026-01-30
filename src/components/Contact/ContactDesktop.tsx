"use client";
import React, { useState } from "react";

import { CiInstagram } from "react-icons/ci";

function ContactDesktop() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Message sent!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setStatus(""), 4000);
      } else {
        setStatus("Failed to send. Please try again.");
        setTimeout(() => setStatus(""), 4000);
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("An error occurred. Please try again.");
      setTimeout(() => setStatus(""), 4000);
    }
  };

  return (
    <div className="min-h-full md:grid md:grid-cols-2 pt-4 border-b border-cloud">
      <div className="flex flex-col h-full">
        <div className="h-2/3">
          <p className="text-8xl font-thin pt-2 pl-3 text-cloud">
            Get In Touch
          </p>
          <div className="flex flex-col justify-center h-1/3 text-cloud text-3xl font-light gap-y-12 pl-2">
            <div className="">
              <p className="">Grand Rapids, MI</p>
              <p className="">dwellingsdesignstaging@gmail.com</p>
            </div>
            <div>
              <p className="text-5xl0">Follow</p>
              <a
                href="https://www.instagram.com/dwellingsdesignstaging/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit"
              >
                {/* <CiInstagram
              size={55}
              className="transition-transform duration-300 hover:scale-110"
            /> */}
                <p className="">Instagram</p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex justify-center items-center px-2">
          <div className="w-full max-w-2xl p-8">
            <p className="w-10/12 text-5xl font-light text-cloud">
              Interested in using my services? Dont hesitate to reach out or
              schedule a call.
            </p>

            <div className="space-y-6 pt-12">
              <div>
                <label htmlFor="name" className="block text-cloud text-3xl">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 text-cloud text-2xl py-1 border-b border-pebble focus:ring-2 focus:ring-pebble focus:border-transparent focus:outline-pebble"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-cloud text-3xl">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 text-cloud text-2xl py-1 border-b  border-pebble focus:ring-2 focus:ring-pebble focus:border-transparent focus:outline-pebble"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-cloud text-3xl">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full text-cloud text-2xl px-4 py-1 border-b border-pebble focus:ring-2 focus:ring-pebble focus:border-transparent focus:outline-pebble"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-cloud text-3xl">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full text-2xl text-cloud px-4 py-1 border-b border-pebble focus:ring-2 focus:ring-pebble focus:border-pebble focus:outline-pebble"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-cloud mb-2 text-3xl"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="text-cloud text-2xl w-full px-2 py-1 border border-pebble focus:outline-pebble focus:ring-2 focus:ring-pebble focus:border-transparent resize-y rounded h-[20vh]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="w-1/2 bg-pebble text-black font-semibold py-3 rounded-lg hover:opacity-75 transition-all text-2xl"
                >
                  Send Message
                </button>
              </div>

              {status && (
                <div
                  className={`mt-4 text-center transition-all duration-500 ease-in-out ${
                    status === "Sending..." ? "opacity-70" : "opacity-100"
                  }`}
                >
                  <p
                    className={`text-2xl font-light ${
                      status.includes("success")
                        ? "text-pebble"
                        : status.includes("Failed") || status.includes("error")
                          ? "text-pebble"
                          : "text-cloud"
                    }`}
                  >
                    {status}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactDesktop;
