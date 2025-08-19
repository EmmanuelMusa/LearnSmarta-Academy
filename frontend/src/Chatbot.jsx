import React, { useState, useRef, useEffect } from "react";
import stringSimilarity from "string-similarity";

const qaPairs = [
    {
        q: ["tell me about yourself", "what are you", "what can you do", "what is your purpose", "are you a real person", "are you a bot", "are you a chatbot", "what is this chat", "what is this assistant"],
        a: "I'm the LearnSmarta Academy virtual assistant. I'm a chatbot designed to help you find information about this site, our programs, and how to get involved. I can answer questions, guide you to resources, and provide details about LearnSmarta Academy. If you need more help, just ask!"
    },
    {
        q: ["what is learnsmarta", "about learnsmarta", "what do you do", "who are you", "what is learnsmarta", "about learnsmarta", "what do you do", "who are you"],
        a: "LearnSmarta Academy is a youth development consulting platform focused on empowering Africa's youth in tertiary institutions with skills, opportunities, and transformative programs. We offer leadership development, competitions preparation, immersion experiences, entrepreneurship masterclasses, and more."
    },
    {
        q: ["what programs do you offer", "services", "programs", "courses", "what can i join", "what programs do you offer", "services", "programs", "courses", "what can i join"],
        a: "Our programs include Student Leadership Development, International and National Competitions Preparation, Student Immersion Experience (SIE), Social Entrepreneurship & Skill Management Master Classes, Innovation & Creativity Management, Youth Start-Up Development, and Impact Storytelling & Personal Branding."
    },
    {
        q: ["ghana immersion", "ghana program", "immersion experience", "study tour", "ghana immersion", "ghana program", "immersion experience", "study tour"],
        a: "The Ghana Immersion Program is part of our flagship Student Immersion Experience (SIE), offering educational tours, cultural exchanges, and workshops in Ghana. You can register via the Programs page."
    },
    {
        q: ["contact", "how can i contact", "email", "phone", "address", "contact", "how can i contact", "email", "phone", "address"],
        a: "You can contact us at ilearnsmarta@gmail.com, +234 806 938 3765, or visit us at 17, Misau Crescent, Garki Abuja."
    },
    {
        q: ["social media", "facebook", "instagram", "whatsapp"],
        a: "Connect with us on Facebook, Instagram, and WhatsApp. Links are available in the site footer."
    },
    {
        q: ["vision", "mission", "goal", "purpose"],
        a: "Our vision is to become Africa’s leading youth development consulting firm, creating and connecting young people to transformative platforms. Our mission is to cultivate a generation of youth change-makers through coordinated student development programs."
    },
    {
        q: ["impact", "success stories", "team dunamis", "impact stories"],
        a: "LearnSmarta Academy has supported teams like Team Dunamis, who have won innovation awards and built successful ventures. Read more on our Impact page."
    },
    {
        q: ["how to register", "how do i register", "sign up", "join"],
        a: "You can register for programs like the Ghana Immersion Program via the Programs page. Other programs may have their own registration links."
    },
    {
        q: ["who can join", "who is eligible", "eligibility", "who can participate", "who can apply"],
        a: "Our programs are open to students in high schools and tertiary institutions across Africa, as well as young professionals interested in youth development."
    },
    {
        q: ["fees", "cost", "price", "how much", "is it free", "do i have to pay"],
        a: "Some programs are free, while others may have a registration fee. Please check the Programs page or contact us for specific details about fees."
    },
    {
        q: ["how do i register", "registration process", "how to apply", "application", "sign up"],
        a: "To register, visit the Programs page and click on the registration link for your chosen program. For the Ghana Immersion Program, use the 'Register Now' button."
    },
    {
        q: ["testimonials", "reviews", "what do people say", "feedback"],
        a: "You can read testimonials from past participants on our Home page in the 'What Our Participants Say' section."
    },
    {
        q: ["duration", "how long", "program length", "length of program"],
        a: "Program durations vary. Some are week-long bootcamps, others are ongoing or event-based. Check the Programs page for details on each program."
    },
    {
        q: ["location", "where are you", "where is it held", "venue", "address", "are you offline", "is this an online program", "are you online", "is this an offline program", "is this an in-person program", "is this an online program", "is this an offline program", "is this an in-person program"],
        a: "LearnSmarta Academy is based in Abuja, Nigeria. Some programs are held online, while others take place at various locations including Ghana for the Immersion Program. See the Programs page for details."
    },
    {
        q: ["partnerships", "partners", "collaborations", "who do you work with"],
        a: "We partner with organizations like the Hult Prize Foundation, YALI, IAESTE, CODET, NSE, Model United Nations organizers, and Ashoka West Africa."
    },
    {
        q: ["what is team dunamis", "team dunamis story", "dunamis impact"],
        a: "Team Dunamis is a group of students mentored by LearnSmarta Academy who have won innovation awards and built a successful engineering firm. Their story is featured on our Impact page."
    },
    {
        q: ["what is sie", "what is student immersion experience", "about sie"],
        a: "The Student Immersion Experience (SIE) is our flagship academic tour program, offering educational tours, cultural exchanges, and workshops to broaden students' perspectives and foster global citizenship."
    },
    {
        q: ["what is social entrepreneurship", "what is skill management", "about master classes"],
        a: "Our Social Entrepreneurship & Skill Management Master Classes empower students with entrepreneurial mindsets and practical skills for today's job market."
    },
    {
        q: ["what is innovation management", "what is creativity management", "idea labs"],
        a: "Innovation & Creativity Management helps students develop and test innovative concepts in Idea Labs, supporting research and solution-oriented thinking."
    },
    {
        q: ["what is youth start-up development", "start-up support", "business development"],
        a: "Youth Start-Up Development guides students through starting and scaling businesses, with incubation, mentorship, and business development resources."
    },
    {
        q: ["what is impact storytelling", "personal branding", "documentary projects"],
        a: "Impact Storytelling & Personal Branding helps students articulate their achievements and experiences, including through documentary projects that build their visibility."
    },
    {
        q: ["how can i get updates", "newsletter", "stay informed", "latest news"],
        a: "Follow us on social media or check our website regularly for updates on new programs and opportunities."
    },
    {
        q: ["do you offer online programs", "virtual", "remote", "online participation"],
        a: "Yes, some of our programs and masterclasses are available online. Check the Programs page for details."
    },
    {
        q: ["can i volunteer", "volunteer opportunities", "how to help"],
        a: "We welcome volunteers and collaborators! Please contact us via email or the Contact page to express your interest."
    },
    // Add more Q&A pairs as needed
];

function getAnswer(question) {
    const q = question.toLowerCase();
    let bestMatch = { rating: 0, answer: null };
    for (const pair of qaPairs) {
        const match = stringSimilarity.findBestMatch(q, pair.q);
        if (match.bestMatch.rating > bestMatch.rating) {
            bestMatch = { rating: match.bestMatch.rating, answer: pair.a };
        }
    }
    // Threshold: 0.6 is a reasonable balance for typos vs. false positives
    if (bestMatch.rating > 0.6) {
        return bestMatch.answer;
    }
    return "Sorry, I don't have an answer for that. Please check the site menu or contact us for more information.";
}

export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi! I'm the LearnSmarta Assistant. Ask me anything about the site or our programs." }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (open && messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, open, isTyping]);

    function handleSend(e) {
        e.preventDefault();
        if (!input.trim()) return;
        const userMsg = { from: "user", text: input };
        setMessages(msgs => [...msgs, userMsg]);
        setInput("");
        setIsTyping(true);
        const answer = getAnswer(input);
        setTimeout(() => {
            setMessages(msgs => [...msgs, { from: "bot", text: answer }]);
            setIsTyping(false);
        }, 900 + Math.random() * 600); // 0.9-1.5s delay
    }

    return (
        <>
            {/* Floating Chat Button */}
            <button
                className="fixed bottom-6 right-6 z-50 bg-blue-700 hover:bg-blue-800 text-white rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-3xl focus:outline-none"
                onClick={() => setOpen(o => !o)}
                aria-label={open ? "Close chat" : "Open chat"}
            >
                {open ? "×" : <span role="img" aria-label="chat">💬</span>}
            </button>
            {/* Chat Window */}
            {open && (
                <div className="fixed bottom-24 right-6 z-50 w-80 max-w-xs bg-white rounded-2xl shadow-2xl border border-blue-200 flex flex-col overflow-hidden animate-fade-in">
                    <div className="bg-blue-700 text-white px-4 py-3 font-bold text-lg">LearnSmarta Chatbot</div>
                    <div className="flex-1 p-3 overflow-y-auto max-h-80" style={{ minHeight: 200 }}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`mb-2 flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`px-3 py-2 rounded-xl text-sm max-w-[80%] ${msg.from === "user" ? "bg-blue-100 text-blue-900" : "bg-blue-50 text-blue-700"}`}>{msg.text}</div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="mb-2 flex justify-start">
                                <div className="px-3 py-2 rounded-xl text-sm max-w-[80%] bg-blue-50 text-blue-700 flex items-center gap-2">
                                    <span className="flex items-center gap-1 h-4">
                                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                                    </span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSend} className="flex border-t border-blue-100">
                        <input
                            className="flex-1 px-3 py-2 text-sm focus:outline-none"
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Type your question..."
                            autoFocus
                        />
                        <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2">Send</button>
                    </form>
                </div>
            )}
        </>
    );
} 