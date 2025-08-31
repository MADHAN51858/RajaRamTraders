import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import contactUs from "../../assets/contactUs.webp";

const ContactUsComponent = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.state]);

  const [status, setStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getFormattedDate = () => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    return (
      `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}, ` +
      `${pad(hours)}:${minutes} ${ampm}`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("⏳ Submitting...");

    const submission = {
      "data[contact-name]": formData.name,
      "data[contact-email]": formData.email,
      "data[contact-phone]": formData.phoneNumber,
      "data[contact-message]": formData.message,
      "data[submitted_at]": getFormattedDate(),
    };

    try {
      const res = await fetch("https://sheetdb.io/api/v1/vi7g61a9s5pit", {
        method: "POST",
        body: new URLSearchParams(submission),
      });

      if (res.ok) {
        setStatus("✅ Successfully submitted!");
        setFormData({ name: "", email: "", phoneNumber: "", message: "" });
      } else {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }
    } catch (err) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${contactUs})`,
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl">
            Purity You Can Trust | Quality You Can Taste
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Get In Touch - Left Side */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-800">
                Get In Touch
              </h2>

              <div className="space-y-6">
                {/* Phone Numbers */}
                <div className="flex items-center space-x-4">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-gray-700">+91 72598 29022</span>
                </div>

                <div className="flex items-center space-x-4">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-gray-700">+91 80884 03521</span>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-4">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-gray-700">
                    brightlineexports@gmail.com
                  </span>
                </div>

                {/* Store Warehouse */}
                <div className="flex items-start space-x-4 mt-8">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Store Warehouse
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      12, 1st D Main, Rajaji Nagar, Bangalore, Karnataka - 560010
                    </p>
                  </div>
                </div>

                {/* Coconut Procurement */}
                <div className="flex items-start space-x-4 mt-6">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Coconut Procurement and Packing
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Sm 14/5, Parakiddu Thottam Salaipudur, Pollachi, TN -
                      642120
                    </p>
                  </div>
                </div>

                {/* Packing Facility */}
                <div className="flex items-start space-x-4 mt-6">
                  <svg
                    className="w-5 h-5 text-green-600 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Packing Facility
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      05, Iskon Industrial Estate, Mehsana Ring Road, Nugar
                      Circle, Mahesana
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fill The Form - Right Side */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-800">
                Fill The Form
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Email Field */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Phone Number Field */}
                <div>
                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Message Field */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all resize-none"
                    required
                  />
                </div>

                {/* Status Message */}
                {status && (
                  <p
                    className={`text-sm font-medium ${
                      status.startsWith("✅")
                        ? "text-green-600"
                        : status.startsWith("❌")
                        ? "text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    {status}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsComponent;
