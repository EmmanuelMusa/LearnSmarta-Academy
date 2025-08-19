import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import heroImg from "./assets/pexels-kampus-5940715.jpg";
import aboutImg from "./assets/pexels-cottonbro-4778611.jpg";
import program1Img from "./assets/pexels-mikhail-nilov-9158718.jpg";
import program2Img from "./assets/pexels-md-photography-2150970498-32711385.jpg";
import program3Img from "./assets/pexels-cottonbro-6209589.jpg";
import program4Img from "./assets/pexels-rdne-7683902.jpg";
import contactImg from "./assets/pexels-yankrukov-8199172.jpg";
import feature1Img from "./assets/pexels-godisable-jacob-226636-901964.jpg";
import feature2Img from "./assets/pexels-divinetechygirl-1181534.jpg";
import feature3Img from "./assets/pexels-cottonbro-4778611.jpg";
import testimonial1Img from "./assets/pexels-diimejii-3466163.jpg";
import testimonial2Img from "./assets/pexels-pixabay-267885.jpg";
import testimonial3Img from "./assets/pexels-yankrukov-8199599.jpg";
import logo from "./assets/LearnSmarta Academy Logo.png";
import impactImg from "./assets/Team Dunamis Impact.png";
import impactTopImg from "./assets/pexels-rdne-7683745.jpg";
import impactSideImg from "./assets/Team Dunamis Impact.png";
import engagement1 from "./assets/Engagement 1.png";
import engagement2 from "./assets/Engagement 2.png";
import engagement3 from "./assets/Engagement 3.png";
import engagement4 from "./assets/Engagement 4.png";
import engagement5 from "./assets/Engagement 5.png";
import engagement6 from "./assets/Engagement 6.png";
import engagement7 from "./assets/Engagement 7.png";
import ghanaImmersionImg from "./assets/Ghana Immersion Experience.jpg";
import examMisconductImg from "./assets/Say NO to Examination Misconduct Campaign.png";
import Chatbot from "./Chatbot";
import studentProgram1 from "./assets/student program 1.jpg";
import studentProgram2 from "./assets/student program 2.jpg";
import studentProgram3 from "./assets/student program 3.jpg";
import studentProgram4 from "./assets/student program 4.jpg";
import studentProgram5 from "./assets/student program 5.jpg";
import studentProgram6 from "./assets/student program 6.jpg";
import studentProgram7 from "./assets/student program 7.jpg";
import studentProgram8 from "./assets/student program 8.jpg";
import studentProgram9 from "./assets/student program 9.jpg";
import Register from "./Register";

const siteName = "LearnSmarta Academy";
const slogan = "...redefining youth development through value addition";

function Home() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-500 to-blue-300 text-white min-h-[60vh] flex flex-col justify-center items-center px-4 py-20">
        <img src={heroImg} alt="LearnSmarta Academy Hero" className="w-full max-w-4xl rounded-2xl shadow-2xl mb-10 object-cover h-80 border-4 border-white" />
        <h2 className="text-5xl font-extrabold mb-4 drop-shadow-lg">Welcome to {siteName}</h2>
        <p className="text-xl max-w-2xl mb-8 text-center font-medium drop-shadow">Empowering Africa's youth in tertiary institutions with skills, opportunities, and transformative programs.</p>
        <div className="flex flex-wrap gap-6 justify-center mt-8">
          <Link to="/program" className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-blue-100 transition text-lg">Explore Programs</Link>
          <Link to="/contact" className="bg-blue-900 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-blue-800 transition text-lg">Contact Us</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center border-t-4 border-blue-500 hover:scale-105 transition-transform">
          <img src={feature1Img} alt="Pan-African Reach" className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-blue-100 shadow" />
          <h3 className="text-2xl font-bold mb-2 text-blue-700">Pan-African Reach</h3>
          <p className="text-gray-600">Connecting youth across Africa's tertiary institutions for a united, empowered future.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center border-t-4 border-yellow-400 hover:scale-105 transition-transform">
          <img src={feature2Img} alt="Skill Acceleration" className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-yellow-100 shadow" />
          <h3 className="text-2xl font-bold mb-2 text-yellow-500">Skill Acceleration</h3>
          <p className="text-gray-600">Workshops, bootcamps, and mentorships to fast-track your personal and professional growth.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center border-t-4 border-blue-700 hover:scale-105 transition-transform">
          <img src={feature3Img} alt="Opportunities" className="w-28 h-28 object-cover rounded-full mb-4 border-4 border-blue-100 shadow" />
          <h3 className="text-2xl font-bold mb-2 text-blue-700">Opportunities</h3>
          <p className="text-gray-600">Access to internships, jobs, and entrepreneurial programs tailored for African youth.</p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold text-blue-700 mb-4">What Our Participants Say</h3>
          <p className="text-lg text-gray-700">Hear from students and young professionals who have benefited from LearnSmarta Academy programs.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <img src={testimonial1Img} alt="Testimonial Ada" className="w-20 h-20 object-cover rounded-full mb-4 border-4 border-blue-100 shadow" />
            <span className="text-4xl mb-2">"</span>
            <p className="text-gray-700 mb-4">The leadership bootcamp changed my life! I gained confidence and skills I use every day.</p>
            <span className="font-bold text-blue-700">— Ada, Nigeria</span>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <img src={testimonial2Img} alt="Testimonial Kwame" className="w-20 h-20 object-cover rounded-full mb-4 border-4 border-yellow-100 shadow" />
            <span className="text-4xl mb-2">"</span>
            <p className="text-gray-700 mb-4">Thanks to LearnSmarta, I landed my first internship and met amazing mentors.</p>
            <span className="font-bold text-yellow-500">— Kwame, Ghana</span>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <img src={testimonial3Img} alt="Testimonial Zanele" className="w-20 h-20 object-cover rounded-full mb-4 border-4 border-blue-100 shadow" />
            <span className="text-4xl mb-2">"</span>
            <p className="text-gray-700 mb-4">The programs are practical, fun, and truly empowering for African youth.</p>
            <span className="font-bold text-blue-700">— Zanele, South Africa</span>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-700 via-blue-500 to-yellow-400 text-white text-center">
        <h3 className="text-3xl font-bold mb-4">Ready to Redefine Your Future?</h3>
        <p className="text-lg mb-8">Join LearnSmarta Academy and unlock a world of skills, opportunities, and growth.</p>
        <Link to="/program" className="bg-white text-blue-700 font-semibold px-10 py-4 rounded-xl shadow-lg hover:bg-blue-100 transition text-lg">Get Started</Link>
      </section>

      {/* Engagement Platforms Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-blue-700 mb-8 text-center">Engagement Platforms</h3>
        <div className="flex gap-8 overflow-x-auto scrollbar-thin scrollbar-thumb-blue-200 justify-center">
          {[
            engagement1,
            engagement2,
            engagement3,
            engagement4,
            engagement5,
            engagement6,
            engagement7,
          ].map((img, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center hover:shadow-2xl transition border-t-4 border-blue-200 group min-w-[120px]">
              <img src={img} alt={`Engagement Platform ${idx + 1}`} className="w-24 h-24 object-contain rounded-xl group-hover:scale-110 transition-transform duration-300" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto bg-gradient-to-br from-blue-50 via-white to-yellow-50 rounded-2xl shadow-2xl mt-10 mb-10">
      <div className="flex flex-col md:flex-row gap-12 items-center mb-14">
        <img src={aboutImg} alt="About LearnSmarta" className="w-full md:w-2/3 rounded-2xl shadow-2xl object-cover h-96 border-4 border-blue-200" />
        <div className="md:w-2/3">
          <h2 className="text-4xl font-extrabold mb-6 text-blue-700">About Us</h2>
          <p className="text-lg mb-4 text-gray-700 leading-relaxed bg-white/80 p-4 rounded-xl shadow">
            At LearnSmarta, we are deeply committed to this vision. Our mission is to create innovative platforms that transform skills into tangible value and passion into actionable vision for young Africans. By fostering opportunities for empowerment, we aim to inspire and equip the youth to take ownership of their future. We are especially aligned with <span className="font-semibold text-blue-700">SDG 4 – Quality Education</span>, which we believe is not merely a United Nations goal but an enduring blueprint for revolutionizing the education sector. Through our efforts, we strive to bridge gaps in education and skills development, creating pathways for sustainable growth and success across the continent.
          </p>
          <p className="text-lg mb-4 text-gray-700 leading-relaxed bg-white/80 p-4 rounded-xl shadow">
            Together, we can harness the energy and potential of Africa’s youth to build societies that thrive, innovate, and prosper.
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-10 mt-8">
        <div className="bg-blue-100/80 p-10 rounded-2xl shadow flex flex-col h-full border-l-4 border-blue-500">
          <h3 className="text-2xl font-bold mb-3 text-blue-700 flex items-center gap-2"><span className="text-3xl">🌟</span> Vision</h3>
          <p className="text-gray-700 text-lg">To become Africa’s leading youth development consulting firm by creating and connecting young people to transformative platforms that enhance, develop, and showcase their skills – paving the way for a more prosperous and empowered continent.</p>
        </div>
        <div className="bg-yellow-100/80 p-10 rounded-2xl shadow flex flex-col h-full border-l-4 border-yellow-400">
          <h3 className="text-2xl font-bold mb-3 text-yellow-600 flex items-center gap-2"><span className="text-3xl">🚀</span> Mission</h3>
          <p className="text-gray-700 text-lg">To cultivate a generation of youth change-makers across Africa’s tertiary institutions through a well-coordinated student development program. We aim to create dynamic engagement platforms that inspire and empower youth to actively participate in sustainable development, driving meaningful change across the continent.</p>
        </div>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-extrabold mb-8 text-blue-700 text-center">What We Do</h2>
      <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">
        At LearnSmarta, we drive transformative change in the youth sector by identifying, developing, and branding youth innovators through strategic student development programs. In partnership with youth-focused organizations, governments, and other stakeholders, we create pathways for young people to thrive and lead.
      </p>
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-blue-700 mb-6">Student-Based Services</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Student Leadership Development</h4>
            <p className="text-gray-700">Nurturing leadership capacity in students through structured training and mentorship, focusing on critical thinking, emotional intelligence, and problem solving.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">International and National Competitions Preparation</h4>
            <p className="text-gray-700">Targeted coaching and support for students to excel in academic and non-academic competitions at local and global levels.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Student Immersion Experience (SIE)</h4>
            <p className="text-gray-700">Educational tours, cultural exchanges, and thematic workshops for hands-on experience in social entrepreneurship and innovation.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Social Entrepreneurship &amp; Skill Management Master Classes</h4>
            <p className="text-gray-700">Empowering students with entrepreneurial mind-sets and practical skills through immersive masterclasses and technical/soft skills training.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Innovation &amp; Creativity Management</h4>
            <p className="text-gray-700">Facilitating Idea Labs for students to develop and test innovative concepts, supporting research, invention, and solution-oriented thinking.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Youth Start-Up Development</h4>
            <p className="text-gray-700">Guiding entrepreneurial students through starting and scaling businesses with incubation, mentorship, and business development resources.</p>
          </div>
          <div className="bg-blue-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-blue-500">
            <h4 className="font-bold text-blue-700 mb-1">Impact Storytelling &amp; Personal Branding</h4>
            <p className="text-gray-700">Workshops and training in personal branding and storytelling, including documentary projects to highlight student achievements.</p>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-yellow-600 mb-6">Institutional Services</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Curriculum Enrichment &amp; Student Development Programs</h4>
            <p className="text-gray-700">Enhancing academic offerings by integrating leadership, innovation, and life skills into curricula for holistic education.</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Educational Consulting &amp; Institutional Strategy</h4>
            <p className="text-gray-700">Expert advisory services to improve student engagement, academic identity, and innovation strategies, including social entrepreneurship integration.</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Establishment of Innovation Labs &amp; Entrepreneurship Hubs</h4>
            <p className="text-gray-700">Designing and setting up dynamic spaces for students to explore ideas, create solutions, and incubate ventures, with mentoring and resources.</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Attracting International &amp; Local Development Partnerships</h4>
            <p className="text-gray-700">Connecting schools with development partners, funders, and organizations for grants, projects, and international collaboration.</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Student Leadership Recruitment, Training, and Mentorship</h4>
            <p className="text-gray-700">Identifying and equipping high-potential student leaders with governance, communication, and service-driven leadership skills.</p>
          </div>
          <div className="bg-yellow-50 rounded-2xl shadow p-6 flex flex-col gap-2 border-l-4 border-yellow-400">
            <h4 className="font-bold text-yellow-700 mb-1">Institutional Branding &amp; Global Visibility Support</h4>
            <p className="text-gray-700">Helping schools communicate impact and gain visibility through documentaries, publications, and support for global education rankings.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="py-20 px-4 max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl mt-10 mb-10">
      <div className="flex flex-col items-center mb-10">
        <img src={contactImg} alt="Contact LearnSmarta" className="w-full max-w-md rounded-2xl shadow-xl object-cover h-56 mb-8 border-4 border-blue-100" />
        <h2 className="text-4xl font-bold mb-6 text-blue-700">Contact Us</h2>
      </div>
      <form className="bg-blue-50 rounded-xl shadow-lg p-8 flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <input type="email" placeholder="Your Email" className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <textarea placeholder="Your Message" rows={4} className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <button type="submit" className="bg-blue-700 text-white font-semibold px-6 py-3 rounded hover:bg-blue-800 transition">Send Message</button>
      </form>
      <div className="mt-8 text-center text-gray-600 space-y-2">
        <div>Email: <a href="mailto:ilearnsmarta@gmail.com" className="text-blue-600 underline">ilearnsmarta@gmail.com</a></div>
        <div>Mobile: <a href="tel:+2348069383765" className="text-blue-600 underline">+234 806 938 3765</a></div>
        <div>Address: 17, Misau Crescent, Garki Abuja.</div>
      </div>
    </section>
  );
}

function Program() {
  const programs = [
    {
      name: "Student Leadership Development",
      desc: "This service focuses on nurturing the leadership capacity of students in high schools and tertiary institutions through structured training and mentorship. It equips young leaders with essential skills in critical thinking, emotional intelligence, and problem solving, empowering them to lead effectively within their institutions and beyond.",
      img: studentProgram1,
    },
    {
      name: "International and National Competitions Preparation",
      desc: "Students are given targeted coaching and support to excel in both academic and non-academic competitions at local and global levels. From the Hult Prize to Science Olympiads and debate championships, this service helps students build confidence, sharpen their intellectual abilities, and gain exposure on competitive platforms.",
      img: studentProgram2,
    },
    {
      name: "Student Immersion Experience (SIE)",
      desc: "The SIE program offers students the opportunity to engage in educational tours, cultural exchanges, and thematic workshops. It provides hands-on experience in areas like social entrepreneurship and innovation, broadening students’ perspectives and fostering global citizenship. The SIE is LearnSmarta Academy’s flagship academic tour that supports inclusive learning.",
      img: studentProgram3,
    },
    {
      name: "Social Entrepreneurship & Skill Management Master Classes",
      desc: "This initiative empowers students with entrepreneurial mind-sets and practical skills relevant to today’s evolving job market. Through immersive masterclasses, students learn to identify problems, design solutions, and build sustainable ventures while acquiring in-demand technical and soft skills.",
      img: studentProgram4,
    },
    {
      name: "Innovation & Creativity Management",
      desc: "Designed to harness students’ creativity, this service facilitates the establishment of Idea Labs where learners can develop and test their innovative concepts. It supports student-led research and invention, promoting a culture of experimentation and solution-oriented thinking.",
      img: studentProgram5,
    },
    {
      name: "Youth Start-Up Development",
      desc: "Students with entrepreneurial aspirations are guided through the process of starting and scaling their businesses. With access to incubation support, expert mentorship, and practical business development resources, this service bridges the gap between ideas and sustainable ventures.",
      img: studentProgram8,
    },
    {
      name: "Impact Storytelling & Personal Branding",
      desc: "Through personal branding workshops and storytelling training, students learn how to articulate their unique value, experiences, and achievements. The service also includes documentary storytelling projects that highlight the accomplishments of standout students, building their visibility and career capital.",
      img: studentProgram7,
    },
    // If you want to add more programs, use studentProgram8 and studentProgram9
  ];
  const [showGhanaModal, setShowGhanaModal] = React.useState(false);
  const [showExamMisconductModal, setShowExamMisconductModal] = React.useState(false);
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl mt-10 mb-10">
      {/* Say NO to Examination Misconduct Campaign */}
      <div className="bg-gradient-to-r from-yellow-100 via-blue-50 to-blue-100 rounded-2xl shadow-lg p-10 flex flex-col md:flex-row items-center gap-8 border-l-4 border-yellow-400 mb-12">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-blue-700 mb-2">Say NO to Examination Misconduct Campaign</h3>
          <p className="text-gray-700 mb-4 text-base">LearnSmarta Academy is championing a national integrity movement to rescue Nigeria's academic future from the crisis of examination malpractice. Through strategic partnerships with schools, examination bodies, and policymakers, this evidence-driven campaign deploys advocacy tools, digital innovation, and character education to transform how Nigerian students approach academic assessments. Our bold vision: reduce examination misconduct by 60% by 2030 while building a generation that values merit, integrity, and authentic achievement over shortcuts and dishonesty.</p>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <img
            src={examMisconductImg}
            alt="Say NO to Examination Misconduct Campaign"
            className="w-full max-w-xs rounded-2xl shadow border-2 border-yellow-300 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => setShowExamMisconductModal(true)}
            title="Click to expand"
          />
        </div>
      </div>

      {/* Ghana Immersion Program Section */}
      <div className="bg-gradient-to-r from-yellow-100 via-blue-50 to-blue-100 rounded-2xl shadow-lg p-10 flex flex-col md:flex-row items-center gap-8 border-l-4 border-yellow-400 mb-12">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-blue-700 mb-2">Ghana Immersion Program</h3>
          <p className="text-gray-700 mb-4 text-base">As part of our flagship Student Immersion Experience (SIE), the Ghana Immersion Program offers students a unique opportunity to participate in educational tours, cultural exchanges, and thematic workshops in Ghana. This program is designed to foster global citizenship, broaden perspectives, and provide hands-on experience in social entrepreneurship and innovation.</p>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <img
            src={ghanaImmersionImg}
            alt="Ghana Immersion Experience"
            className="w-full max-w-xs rounded-2xl shadow border-2 border-yellow-300 object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
            onClick={() => setShowGhanaModal(true)}
            title="Click to expand"
          />
          <a href="https://forms.gle/57ADFGyik23dZoHfA" target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow hover:bg-blue-800 transition text-lg mt-6">Register Now</a>
        </div>
      </div>
      {/* Modal for full image */}
      {showGhanaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" onClick={() => setShowGhanaModal(false)}>
          <img
            src={ghanaImmersionImg}
            alt="Ghana Immersion Experience Full"
            className="max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl border-4 border-yellow-300 bg-white"
            onClick={e => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-8 text-white text-3xl font-bold bg-black/50 rounded-full px-3 py-1 hover:bg-black/80 transition"
            onClick={() => setShowGhanaModal(false)}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
      )}
      
      {/* Modal for exam misconduct image */}
      {showExamMisconductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" onClick={() => setShowExamMisconductModal(false)}>
          <img
            src={examMisconductImg}
            alt="Say NO to Examination Misconduct Campaign Full"
            className="max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl border-4 border-yellow-300 bg-white"
            onClick={e => e.stopPropagation()}
          />
          <button
            className="absolute top-6 right-8 text-white text-3xl font-bold bg-black/50 rounded-full px-3 py-1 hover:bg-black/80 transition"
            onClick={() => setShowExamMisconductModal(false)}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
      )}
      
      <h2 className="text-4xl font-bold mb-10 text-blue-700">Our Programs</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {programs.map((p, i) => (
          <div
            key={i}
            className={`bg-blue-50 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition border-2 border-blue-100${
              (programs.length % 3 === 1 && i === programs.length - 1)
                ? ' lg:col-start-2' : ''
            }`}
          >
            <img src={p.img} alt={p.name} className="w-full h-44 object-cover rounded-xl mb-4 border-2 border-blue-200" />
            <h3 className="text-xl font-semibold mb-2 text-blue-700">{p.name}</h3>
            <p className="text-gray-600 text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="py-16 px-4 max-w-5xl mx-auto bg-gradient-to-br from-yellow-50 via-white to-blue-50 rounded-2xl shadow-2xl mt-10 mb-10">
      {/* Team Dunamis Impact Story Section */}
      <div className="flex flex-col items-center mb-12 bg-white/90 rounded-2xl shadow-lg p-8 border border-yellow-200 mt-4">
        <div className="w-full flex justify-center mb-8">
          <img src={impactSideImg} alt="Team Dunamis Impact" className="w-full max-w-xs md:max-w-sm rounded-2xl shadow-2xl object-cover border-4 border-yellow-300 hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Left Portion */}
          <div className="flex-1 bg-yellow-50/80 p-6 rounded-xl shadow-sm border-l-4 border-yellow-400 font-medium text-base md:text-lg text-gray-800 leading-relaxed flex flex-col justify-center min-w-0 mb-4 md:mb-0">
            <span className="block text-lg font-bold text-yellow-600 mb-2">The Spark</span>
            In 2018, a group of ambitious young undergraduate students took a bold and audacious step towards transforming their community by providing clean and affordable energy to local food vendors. Their innovative idea led them to participate in the Hult Prize Challenge – a prestigious global social enterprise competition.
          </div>
          {/* Middle Portion */}
          <div className="flex-1 bg-blue-50/80 p-6 rounded-xl shadow-sm border-l-4 border-blue-400 font-medium text-base md:text-lg text-gray-800 leading-relaxed flex flex-col justify-center min-w-0 mx-0 md:mx-2 mb-4 md:mb-0 relative z-10">
            <span className="block text-lg font-bold text-blue-700 mb-2">The LearnSmarta Journey</span>
            LearnSmarta played a pivotal role in managing and mentoring this dynamic team, guiding them through to the Hult Prize Regionals in San Francisco, USA. There, they connected with investors and enterprise development experts, refining their approach and gaining exposure to global networks. This experience empowered them to scale their innovative solution for clean and affordable energy, further solidifying their commitment to driving positive change.
          </div>
          {/* Right Portion */}
          <div className="flex-1 bg-yellow-100/80 p-6 rounded-xl shadow-sm border-l-4 border-yellow-500 font-medium text-base md:text-lg text-gray-800 leading-relaxed flex flex-col justify-center min-w-0 relative z-20">
            <span className="block text-lg font-bold text-yellow-700 mb-2">The Impact</span>
            Today, <span className="font-semibold text-yellow-600">Team Dunamis</span> has earned several prestigious innovation awards, including the Union Bank Campus Innovation Award, valued at 1 million Naira. They have successfully incorporated their firm, now offering cutting-edge engineering solutions. Their journey is a testament to what young people, with the right guidance and resources, can achieve.
          </div>
        </div>
      </div>
      {/* Broader Impact Section */}
      <div className="mb-10">
        <h3 className="text-2xl font-bold text-blue-700 mb-6 text-center">Our Broader Impact</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-blue-500">
            <span className="text-3xl">🚀</span>
            <div>
              <span className="font-bold text-blue-700">Emergence of Over 20 Student-Led Start-Ups:</span> Notable among them is Dinesurf, a restaurant reservation platform that secured $5,000 at the Hospitality Innovation Hub Awards at New York University in December 2021. Dinesurf, now accessible at <a href="https://www.dinesurf.com" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">www.dinesurf.com</a>, funds student development competitions at Landmark University as part of its giveback strategy.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-yellow-400">
            <span className="text-3xl">🎓</span>
            <div>
              <span className="font-bold text-blue-700">Direct Impact on 3,000+ Students:</span> The initiative provided tailored programs that fostered innovation, leadership, and entrepreneurial growth.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-blue-500">
            <span className="text-3xl">🤝</span>
            <div>
              <span className="font-bold text-blue-700">Partnerships with Renowned Organizations:</span> Collaborations with the Hult Prize Foundation, YALI, IAESTE, CODET, NSE, Model United Nations organizers, and Ashoka West Africa.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-yellow-400">
            <span className="text-3xl">🏆</span>
            <div>
              <span className="font-bold text-blue-700">Outstanding Competition Results:</span> Prepared students for over 10 major competitions, achieving an impressive 80% first-place success.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-blue-500">
            <span className="text-3xl">💼</span>
            <div>
              <span className="font-bold text-blue-700">Business Incorporation Support:</span> Designed and implemented protocols to incorporate student businesses with the Corporate Affairs Commission, ensuring sustainability.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-yellow-400">
            <span className="text-3xl">📚</span>
            <div>
              <span className="font-bold text-blue-700">Social Entrepreneurship Lectures:</span> Facilitated engaging lectures for undergraduate and postgraduate students as part of the Entrepreneurial Development Studies (EDS) course.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-blue-500">
            <span className="text-3xl">🌟</span>
            <div>
              <span className="font-bold text-blue-700">Comprehensive Student Engagement Management:</span> Managed all extracurricular student development activities, including representing the Vice Chancellor at a function.
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 flex items-start gap-4 border-l-4 border-yellow-400">
            <span className="text-3xl">🎥</span>
            <div>
              <span className="font-bold text-blue-700">Impact Documentaries:</span> Produced high-quality student impact documentaries that contributed to the university’s improved rankings on Webometric and Times Higher Education (THE) platforms.
            </div>
          </div>
        </div>
      </div>
      {/* Commitment Section */}
      <div className="bg-blue-50 rounded-2xl shadow p-8 text-center">
        <h4 className="text-2xl font-bold text-blue-700 mb-2">Our Commitment</h4>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Just like Team Dunamis, countless youth in Nigeria and beyond require the right platform and management to unlock their potential and become employers of labour. At LearnSmarta, we specialize in providing these essential platforms, guiding young people from idea inception to commercial success. Our mission is to nurture and support youth engagement until they can transform their innovations into thriving enterprises. We are committed to creating more success stories like Team Dunamis, inspiring young leaders in your institution to see themselves as agents of change.
        </p>
      </div>
    </section>
  );
}

function Navbar() {
  const location = useLocation();
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/what-we-do", label: "What We Do" },
    { to: "/program", label: "Program" },
    { to: "/impact", label: "Impact" },
    { to: "/contact", label: "Contact" },
    { to: "/register", label: "Join Us" },
  ];
  return (
    <nav className="bg-white shadow-lg rounded-b-2xl py-3 px-6 flex justify-between items-center sticky top-0 z-50 border-b border-blue-100">
      <Link to="/" className="flex items-center gap-3 group select-none" tabIndex={-1} style={{ textDecoration: 'none' }}>
        <img src={logo} alt="LearnSmarta Academy Logo" className="h-12 w-12 object-contain rounded-full border-2 border-blue-700 shadow bg-white transition-transform group-hover:scale-105" />
        <span className="text-2xl font-bold tracking-wide">
          <span className="text-blue-500">LearnSmarta</span>
          <span className="text-yellow-400"> Academy</span>
        </span>
      </Link>
      <ul className="flex space-x-2 md:space-x-4 lg:space-x-6 bg-blue-50/60 rounded-xl px-2 py-1">
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={`inline-block px-4 py-2 rounded-lg font-medium transition-all duration-200
                ${location.pathname === link.to && link.to !== "/"
                  ? "bg-blue-700 text-white shadow-md scale-105"
                  : location.pathname === "/" && link.to === "/"
                    ? "bg-blue-700 text-white shadow-md scale-105"
                    : "text-blue-700 hover:bg-blue-100 hover:text-blue-900 hover:scale-105 active:scale-95"}
              `}
              style={{ transition: 'transform 0.15s, background 0.15s, color 0.15s' }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-12 px-4 mt-8">
      <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-10 items-start pb-8 border-b border-blue-700">
        <div className="flex flex-col items-start">
          <img src={logo} alt="LearnSmarta Academy Logo" className="h-12 w-12 object-contain rounded-full border-2 border-white shadow mb-3 bg-white" />
          <h4 className="text-xl font-bold mb-2">LearnSmarta Academy</h4>
          <p className="text-gray-300 mb-2">...redefining youth development through value addition</p>
        </div>
        <div>
          <h5 className="font-bold mb-3">Quick Links</h5>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
            <li><Link to="/what-we-do" className="hover:text-yellow-400">What We Do</Link></li>
            <li><Link to="/program" className="hover:text-yellow-400">Program</Link></li>
            <li><Link to="/impact" className="hover:text-yellow-400">Impact</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-3">Contact</h5>
          <p className="mb-2">ilearnsmarta@gmail.com</p>
          <p className="mb-2">+234 806 938 3765</p>
          <p>17, Misau Crescent, Garki Abuja.</p>
          <div className="flex gap-4 mt-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-yellow-400 transition-colors text-xl">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0" /></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-yellow-400 transition-colors text-xl">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.069 1.646.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.131 4.602.425 3.635 1.392 2.668 2.359 2.374 3.532 2.315 4.809 2.256 6.089 2.243 6.498 2.243 12c0 5.502.013 5.911.072 7.191.059 1.277.353 2.45 1.32 3.417.967.967 2.14 1.261 3.417 1.32 1.28.059 1.689.072 7.191.072s5.911-.013 7.191-.072c1.277-.059 2.45-.353 3.417-1.32.967-.967 1.261-2.14 1.32-3.417.059-1.28.072-1.689.072-7.191s-.013-5.911-.072-7.191c-.059-1.277-.353-2.45-1.32-3.417C21.45.425 20.277.131 19 .072 17.72.013 17.311 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
            </a>
            <a href="https://wa.me/2348069383765" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-yellow-400 transition-colors text-xl">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.967-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.1 3.2 5.077 4.366.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.617h-.001a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.455 4.436-9.89 9.893-9.89 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.896 6.994c-.003 5.456-4.438 9.891-9.893 9.891m8.413-18.304A11.815 11.815 0 0 0 12.05 0C5.495 0 .06 5.435.057 12.086c0 2.13.557 4.21 1.615 6.032L0 24l6.084-1.598a11.876 11.876 0 0 0 5.966 1.523h.005c6.554 0 11.89-5.435 11.893-12.086a11.82 11.82 0 0 0-3.484-8.652" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="pt-6 pb-2 text-center border-t border-blue-800 mt-8">
        <p className="text-sm text-gray-300">© 2025 LearnSmarta Academy. All rights reserved.</p>
        <p className="text-sm text-gray-300 mt-1 font-medium">Made by LearnSmarta Team</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
        <header className="relative bg-blue-700 text-white py-8 text-center shadow-lg flex flex-col items-center overflow-hidden">
          {/* Lattice SVG background */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none select-none"
            style={{ zIndex: 0 }}
            width="100%"
            height="100%"
            viewBox="0 0 600 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Lattice pattern: diagonal lines */}
            <g stroke="white" strokeWidth="1" opacity="0.25">
              {Array.from({ length: 30 }).map((_, i) => (
                <line key={i} x1={i * 24} y1="0" x2={i * 24 - 200} y2="200" />
              ))}
              {Array.from({ length: 30 }).map((_, i) => (
                <line key={i + 30} x1={i * 24 - 200} y1="0" x2={i * 24} y2="200" />
              ))}
            </g>
            <rect width="600" height="200" fill="url(#fade)" />
          </svg>
          {/* End lattice SVG */}
          <img src={logo} alt="LearnSmarta Academy Logo" className="h-20 w-20 object-contain rounded-full border-4 border-white shadow-lg mb-2 bg-white relative z-10" />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg relative z-10">
            <span className="text-white">LearnSmarta</span>
            <span className="text-yellow-400"> Academy</span>
          </h1>
          <p className="text-lg mt-2 italic font-medium drop-shadow relative z-10">{slogan}</p>
        </header>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/program" element={<Program />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
