import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import axios from "axios";

const Signup = () => {

  const webcamRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const captureImage = () => {
    const screenshot = webcamRef.current.getScreenshot();
    setImage(screenshot);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please capture face image");
      return;
    }

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:3000/api/auth/send-otp",
        {
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          image: image
        }
      );

      alert(res.data.message);

    } catch (error) {
      console.error(error);
      alert("Signup failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Student Signup
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="mobile"
            placeholder="Enter Mobile"
            className="w-full border p-2 rounded"
            onChange={handleChange}
            required
          />

          <div className="text-center">

            {!image ? (
              <>
                <Webcam
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="rounded"
                />

                <button
                  type="button"
                  onClick={captureImage}
                  className="mt-3 bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Capture Face
                </button>
              </>
            ) : (
              <img src={image} alt="captured" className="rounded" />
            )}

          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded"
          >
            {loading ? "Sending OTP..." : "Signup"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default Signup;