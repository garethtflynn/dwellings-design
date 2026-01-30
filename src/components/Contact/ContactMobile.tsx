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
    <div className="min-h-full w-full flex flex-col border-t border-pebble">
      <p className="text-5xl pt-3 pr-3 text-pebble self-end">CONTACT</p>

      <div className="flex flex-col grow justify-around text-cloud space-y-7 pt-3 px-1">
        <div>
          <h2 className="text-4xl text-cloud">Get In Touch</h2>
        </div>
        <div className="text-lg">
          <p className="pl-">Grand Rapids, MI</p>
          <p className="pl-">dwellingsdesignstaging@gmail.com</p>
        </div>
        <div className="text-xl ">
          <h3 className="text-2xl">Follow Us</h3>
          <a
            href="https://www.instagram.com/dwellingsdesignstaging/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* <CiInstagram
            size={55}
            className="transition-transform duration-300 hover:scale-110"
          /> */}
            <p className="">Instagram</p>
          </a>
        </div>
      </div>

      <p className="text-cloud text-2xl px-1 py-10">
        Interested in using my services? Dont hesitate to reach out or schedule
        a call.
      </p>

      <div className="space-y-6 px-4">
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
            className="w-full px-4 py-1 border-b border-cloud focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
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
            className="w-full px-4 py-1 border-b border-cloud focus:ring-2 focus:ring-cloud focus:border-transparent text-cloud"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-cloud text-2xl">
            Phone (optional)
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
          <label htmlFor="Subject" className="block text-cloud text-2xl">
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
          <label htmlFor="message" className="block text-cloud mb-2 text-2xl">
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
            Send Message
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
    </div>
  );
}

export default ContactMobile;
