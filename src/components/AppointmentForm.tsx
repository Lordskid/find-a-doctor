"use client";
import { useState } from "react";
interface AppointmentFormProps {
  doctorName: string;
}
export default function AppointmentForm({ doctorName }: AppointmentFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      date: "",
    };

    if (!name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailIsValid) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!date) {
      newErrors.date = "Please select an appointment date.";
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const appointmentDate = new Date(`${date}T00:00:00`);

      if (appointmentDate < today) {
        newErrors.date = "Appointment date cannot be in the past.";
      }
    }

    setErrors(newErrors);

    if (Object.values(newErrors).some((error) => error !== "")) {
      setSuccess(false);
      return;
    }

    setSuccess(true);

    setName("");
    setEmail("");
    setPhone("");
    setDate("");
  }

  return (
    <section className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold text-blue-950">Book an Appointment</h2>

      <p className="text-gray-600 mt-2">Appointment with {doctorName}</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full border border-gray-300 rounded-lg p-3"
          />
          {errors.name && (
            <p className="text-sm text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg p-3"
          />
          {errors.email && (
            <p className="text-sm text-red-600 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            className="w-full border border-gray-300 rounded-lg p-3"
          />
          {errors.phone && (
            <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium">Appointment Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full border border-gray-300 rounded-lg p-3"
          />
          {errors.date && (
            <p className="text-sm text-red-600 mt-1">{errors.date}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700"
        >
          Confirm Appointment
        </button>
      </form>
      {success && (
        <p className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg">
          Appointment request submitted successfully!
        </p>
      )}
    </section>
  );
}
