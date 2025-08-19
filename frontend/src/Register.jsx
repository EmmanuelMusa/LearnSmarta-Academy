import React, { useState } from "react";

const initialStudent = {
    full_name: "",
    email: "",
    phone: "",
    institution: "",
    program_of_study: "",
    level: "",
    interests: "",
};
const initialOrg = {
    organization_name: "",
    contact_person: "",
    email: "",
    phone: "",
    address: "",
    organization_type: "",
    interests: "",
};

export default function Register() {
    const [type, setType] = useState("student");
    const [student, setStudent] = useState(initialStudent);
    const [org, setOrg] = useState(initialOrg);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [validation, setValidation] = useState({});

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{7,15}$/;

    const validate = () => {
        let v = {};
        if (type === "student") {
            if (!emailRegex.test(student.email)) v.email = "Enter a valid email address.";
            if (!phoneRegex.test(student.phone)) v.phone = "Enter a valid phone number (7-15 digits, may start with +).";
            if (!/^\d+$/.test(student.level)) v.level = "Level must be a number (e.g. 200, 3, 400).";
        } else {
            if (!emailRegex.test(org.email)) v.email = "Enter a valid email address.";
            if (!phoneRegex.test(org.phone)) v.phone = "Enter a valid phone number (7-15 digits, may start with +).";
        }
        setValidation(v);
        return Object.keys(v).length === 0;
    };

    const handleChange = (e, isOrg = false) => {
        const { name, value } = e.target;
        if (isOrg) setOrg((o) => ({ ...o, [name]: value }));
        else setStudent((s) => ({ ...s, [name]: value }));
    };

    const API_BASE = "http://localhost:8000";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess("");
        setError("");
        if (!validate()) return;
        setLoading(true);
        const url =
            type === "student"
                ? `${API_BASE}/api/register/student/`
                : `${API_BASE}/api/register/organization/`;
        const data = type === "student" ? student : org;
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            let result;
            try {
                result = await res.json();
            } catch (jsonErr) {
                result = {};
            }
            if (res.ok) {
                setSuccess(result.message || "Registration successful!");
                setStudent(initialStudent);
                setOrg(initialOrg);
                setValidation({});
            } else {
                setError(result.error || result.detail || "Registration failed. Please try again.");
            }
        } catch (err) {
            setError("Could not connect to the server. Please check your network or try again later.");
        }
        setLoading(false);
    };

    return (
        <section className="py-20 px-4 max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl mt-10 mb-10">
            <h2 className="text-3xl font-bold mb-3 text-blue-700 text-center">Join LearnSmarta Academy</h2>
            <div className="text-center text-blue-900 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-6 text-base">
                Fill this form to become a part of the LearnSmarta Academy community. <br />
                <span className="font-semibold">Note:</span> To join or register for specific programs (such as bootcamps, masterclasses, or the Ghana Immersion Program), please visit the <a href="/program" className="text-blue-700 underline hover:text-blue-900">Programs</a> page when such programs are available.
            </div>
            <div className="flex justify-center mb-8">
                <button
                    className={`px-6 py-2 rounded-l-xl font-semibold border border-blue-700 focus:outline-none ${type === "student"
                        ? "bg-blue-700 text-white"
                        : "bg-white text-blue-700 hover:bg-blue-50"
                        }`}
                    onClick={() => setType("student")}
                >
                    Student Registration
                </button>
                <button
                    className={`px-6 py-2 rounded-r-xl font-semibold border border-blue-700 focus:outline-none -ml-px ${type === "organization"
                        ? "bg-blue-700 text-white"
                        : "bg-white text-blue-700 hover:bg-blue-50"
                        }`}
                    onClick={() => setType("organization")}
                >
                    Organization Registration
                </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                {type === "student" ? (
                    <>
                        <input name="full_name" value={student.full_name} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Full Name" required />
                        <input name="email" value={student.email} onChange={handleChange} className={`w-full border rounded px-3 py-2 ${validation.email ? 'border-red-400' : ''}`} placeholder="Email" type="email" required />
                        {validation.email && <div className="text-red-600 text-xs mb-1">{validation.email}</div>}
                        <input name="phone" value={student.phone} onChange={handleChange} className={`w-full border rounded px-3 py-2 ${validation.phone ? 'border-red-400' : ''}`} placeholder="Phone" required />
                        {validation.phone && <div className="text-red-600 text-xs mb-1">{validation.phone}</div>}
                        <input name="institution" value={student.institution} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Institution" required />
                        <input name="program_of_study" value={student.program_of_study} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Program of Study" required />
                        <input name="level" value={student.level} onChange={handleChange} className={`w-full border rounded px-3 py-2 ${validation.level ? 'border-red-400' : ''}`} placeholder="Level (e.g. 300, 2, 400)" required inputMode="numeric" pattern="[0-9]*" />
                        {validation.level && <div className="text-red-600 text-xs mb-1">{validation.level}</div>}
                        <textarea name="interests" value={student.interests} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Interests (optional)" />
                    </>
                ) : (
                    <>
                        <input name="organization_name" value={org.organization_name} onChange={(e) => handleChange(e, true)} className="w-full border rounded px-3 py-2" placeholder="Organization Name" required />
                        <input name="contact_person" value={org.contact_person} onChange={(e) => handleChange(e, true)} className="w-full border rounded px-3 py-2" placeholder="Contact Person" required />
                        <input name="email" value={org.email} onChange={(e) => handleChange(e, true)} className={`w-full border rounded px-3 py-2 ${validation.email ? 'border-red-400' : ''}`} placeholder="Email" type="email" required />
                        {validation.email && <div className="text-red-600 text-xs mb-1">{validation.email}</div>}
                        <input name="phone" value={org.phone} onChange={(e) => handleChange(e, true)} className={`w-full border rounded px-3 py-2 ${validation.phone ? 'border-red-400' : ''}`} placeholder="Phone" required />
                        {validation.phone && <div className="text-red-600 text-xs mb-1">{validation.phone}</div>}
                        <input name="address" value={org.address} onChange={(e) => handleChange(e, true)} className="w-full border rounded px-3 py-2" placeholder="Address" required />
                        <input name="organization_type" value={org.organization_type} onChange={(e) => handleChange(e, true)} className="w-full border rounded px-3 py-2" placeholder="Organization Type (e.g. NGO, School)" required />
                        <textarea name="interests" value={org.interests} onChange={(e) => handleChange(e, true)} className="w-full border rounded px-3 py-2" placeholder="Interests (optional)" />
                    </>
                )}
                <button
                    type="submit"
                    className="w-full bg-blue-700 text-white font-semibold py-3 rounded-xl shadow hover:bg-blue-800 transition text-lg mt-2 disabled:opacity-60"
                    disabled={loading}
                >
                    {loading ? "Submitting..." : "Register"}
                </button>
                {success && <div className="text-green-600 text-center font-medium mt-2">{success}</div>}
                {error && <div className="text-red-600 text-center font-medium mt-2">{error}</div>}
            </form>
        </section>
    );
} 