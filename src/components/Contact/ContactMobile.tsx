"use client";

import React, { useState } from "react";
import { CiInstagram } from "react-icons/ci";

function ContactMobile() {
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
    <div className="min-h-screen w-full flex flex-col">
      <p className="text-5xl pt-8 text-pebble self-end pr-3">CONTACT</p>
      <p className="text-cloud text-2xl/tight font-light px-3 pt-10 pb-10">
        Curious about a project or have questions about how we work? Get in
        touch to schedule a call and discuss your vision.
      </p>

      <div className="space-y-4 px-4">
        <div>
          <label htmlFor="name" className="block text-cloud text-lg">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-1 border-b border-cloud focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-cloud text-lg">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-1 border-b border-cloud bg-transparent focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-cloud text-lg">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-1 border-b border-cloud focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
          />
        </div>
        <div>
          <label htmlFor="Subject" className="block text-cloud text-lg">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-1 border-b border-cloud focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-cloud mb-2 text-lg">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-2 py- border border-cloud focus:outline-cloud focus:ring-2 focus:ring-cloud focus:border-transparent resize-none rounded text-cloud"
          />
        </div>

        <div className="flex w-full justify-end pb-6">
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-6/12 bg-pebble text-black font-semibold py-3 rounded-lg hover:opacity-75 transition-all"
          >
            Send
          </button>
        </div>
        {status && (
          <div
            className={`mt-2 mb-2 text-center transition-all duration-500 ease-in-out ${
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
      <div className="flex flex-col grow justify-around text-cloud space-y-3 px-1">
        <div></div>
        <div className="text-lg">
          <p className="pl-">Grand Rapids, MI</p>
          <p className="pl-">dwellingsdesignstaging@gmail.com</p>
        </div>
        <div className="text-xl">
          <h3 className="text-xl">Follow on Instagram</h3>
          <a
            href="https://www.instagram.com/dwellingsdesignstaging/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="">@dwellingsdesignstaging</p>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactMobile;
