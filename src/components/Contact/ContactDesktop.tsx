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

    // Check if email is filled
    if (!formData.email || !formData.email.trim()) {
      setStatus("Please enter your email address.");
      setTimeout(() => setStatus(""), 4000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus("Please enter a valid email address.");
      setTimeout(() => setStatus(""), 4000);
      return;
    }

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
    <div>
      <div className="min-h-screen md:grid md:grid-cols-2">
        <div className="flex flex-col min-h-full justify-between">
          <p className="w-11/12 text-3xl/tight font-light text-cloud pt-20 pl-4">
            Curious about a project or have questions about how we work? Get in
            touch to schedule a call and discuss your vision.
          </p>
          <div className="flex flex-col place-content-end text-pebble text-xl font-semibold gap-y-3 pl-6 pb-6">
            <div className="">
              <p className="">Grand Rapids, MI</p>
              <p className="">dwellingsdesignstaging@gmail.com</p>
            </div>
            <div>
              <p className="">Follow on Instagram</p>
              <a
                href="https://www.instagram.com/dwellingsdesignstaging/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-fit"
              >
                <p className="text-5xl0">@dwellingsdesignstaging</p>
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-6xl pt-6 pr-6 text-pebble self-end">CONTACT</p>
          <div className="px-2 flex justify-center flex-col h-full">
            <div className="w-full flex flex-col max-w-2xl">
              {/* FORM  */}
              <div className="space-y-7 pr-4">
                <div>
                  <label htmlFor="name" className="block text-cloud text-2xl">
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
                  <label htmlFor="email" className="block text-cloud text-2xl">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 text-cloud text-2xl py-1 border-b bg-transparent border-pebble focus:ring-2 focus:ring-pebble focus:border-transparent focus:outline-pebble"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-cloud text-2xl">
                    Phone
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
                  <label
                    htmlFor="subject"
                    className="block text-cloud text-2xl"
                  >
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
                    className="block text-cloud mb-2 text-2xl"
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
                    className="w-1/2 bg-pebble text-black font-semibold py-2 rounded-[30] hover:opacity-75 transition-all text-xl"
                  >
                    Send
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
                          : status.includes("Failed") ||
                              status.includes("error")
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
      <div className="border-b border-cloud mx-6 mt-auto pt-16"></div>
    </div>
  );
}

export default ContactDesktop;
