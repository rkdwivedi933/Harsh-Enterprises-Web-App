import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ContactPage() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [captchaValue, setCaptchaValue] = useState("");

  // generate random numbers when page loads
  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setNum1(Math.floor(Math.random() * 10));
    setNum2(Math.floor(Math.random() * 10));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // local captcha check
    if (parseInt(captchaValue) !== num1 + num2) {
      alert("Captcha is incorrect!");
      return;
    }

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
      captchaUserInput: captchaValue,
      captchaAnswer: num1 + num2,
    };

    try {
      const res = await axios.post(
        "http://localhost:8000/api/website/contactUs/insertContact",
        formData
      );
      console.log(res.data);
      alert("Form submitted successfully!");

      // reset form + captcha
      e.target.reset();
      generateCaptcha();
      setCaptchaValue("");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error while submitting form");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6 my-10">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left - Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Please fill the form:</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" name="name" placeholder="Name" className="input-style" required />
              <input type="email" name="email" placeholder="Email" className="input-style" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" name="phone" placeholder="Phone" className="input-style" required />
              <input type="text" name="subject" placeholder="Subject" className="input-style" required />
            </div>
            <textarea name="message" placeholder="Message.." rows="4" className="input-style" required></textarea>

            {/* captcha */}
            <div className="flex items-center space-x-2">
              <span className="text-lg">{num1} + {num2} =</span>
              <input
                type="text"
                className="w-16 input-style"
                value={captchaValue}
                onChange={(e) => setCaptchaValue(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
            >
              SUBMIT
            </button>
          </form>
        </div>

        {/* Right - Info */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Contact Info</h2>
          <p><span className="font-semibold">Address:</span> Survey No. 205/3, Opp. Nature Fresh Cold Storage, Samta Nagar, Palda, Indore, MADHYA PRADESH 452020</p>
          <p className="mt-4"><span className="font-semibold">Phone No.:</span> +91 9893507506, +91 7828875050</p>
          <p className="mt-4"><span className="font-semibold">Email:</span> 
            <a href="mailto:info@akshayseedlingtray.com" className="text-blue-600"> info@akshayseedlingtray.com </a>
          </p>
        </div>
      </div>
    </div>
  );
}
