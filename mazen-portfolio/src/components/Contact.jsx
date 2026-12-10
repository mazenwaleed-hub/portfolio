
import { useState } from "react";
import {
  Send,
  User,
  Mail,
  Wallet,
  MessageSquare,
  Phone,
} from "lucide-react";
import "./Contact.css";

export function Contact({ lang }) {
  const isArabic = lang === "ar";

  const content = {
    en: {
      label: "GET IN TOUCH",
      title: "Let's Work",
      highlight: "Together",
      description:
        "Have a project in mind? Tell me about it, and let's create something great together.",
      name: "Your Name",
      email: "Email Address",
      budget: "Project Budget",
      idea: "Tell me about your project",
      namePlaceholder: "Enter your name",
      emailPlaceholder: "Enter your email",
      ideaPlaceholder: "Describe your project idea...",
      budgetPlaceholder: "Select your budget",
      budgets: [
        "Under $100",
        "$100 - $300",
        "$300 - $500",
        "$500 - $1000",
        "$1000+",
        "Not sure yet",
      ],
      button: "Send Message",
      note: "Your message will be prepared on WhatsApp.",
      required: "Please fill in all fields.",
      invalidEmail: "Please enter a valid email address.",
      infoTitle: "Have an idea? Let's talk about it.",
      infoDescription:
        "Every great project starts with an idea. Send me your project details and let's discuss how to bring it to life.",
      availability: "Available on WhatsApp",
      messageTitle: "Hello Mazen! I would like to discuss a project with you.",
      messageName: "Name",
      messageEmail: "Email",
      messageBudget: "Project Budget",
      messageDetails: "Project Details",
    },

    ar: {
      label: "تواصل معي",
      title: "لنعمل",
      highlight: "معًا",
      description:
        "هل لديك مشروع في ذهنك؟ أخبرني عن فكرتك ودعنا ننشئ شيئًا مميزًا معًا.",
      name: "اسمك",
      email: "البريد الإلكتروني",
      budget: "ميزانية المشروع",
      idea: "أخبرني عن مشروعك",
      namePlaceholder: "اكتب اسمك",
      emailPlaceholder: "اكتب بريدك الإلكتروني",
      ideaPlaceholder: "اشرح فكرتك وتفاصيل المشروع...",
      budgetPlaceholder: "اختر ميزانيتك",
      budgets: [
        "أقل من 100 دولار",
        "100 - 300 دولار",
        "300 - 500 دولار",
        "500 - 1000 دولار",
        "أكثر من 1000 دولار",
        "لم أحدد الميزانية بعد",
      ],
      button: "إرسال الرسالة",
      note: "سيتم تجهيز رسالتك تلقائيًا على واتساب.",
      required: "من فضلك املأ جميع الحقول.",
      invalidEmail: "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.",
      infoTitle: "لديك فكرة؟ دعنا نتحدث عنها.",
      infoDescription:
        "كل مشروع يبدأ بفكرة. أرسل لي تفاصيل مشروعك وسنتواصل لمناقشة أفضل طريقة لتنفيذه.",
      availability: "متاح للتواصل عبر واتساب",
      messageTitle: "مرحبًا مازن! أريد مناقشة مشروع معك.",
      messageName: "الاسم",
      messageEmail: "البريد الإلكتروني",
      messageBudget: "ميزانية المشروع",
      messageDetails: "تفاصيل المشروع",
    },
  };

  const text = content[lang] || content.en;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "",
    idea: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.budget ||
      !formData.idea.trim()
    ) {
      alert(text.required);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert(text.invalidEmail);
      return;
    }

    const message = `
${text.messageTitle}

${text.messageName}: ${formData.name}
${text.messageEmail}: ${formData.email}
${text.messageBudget}: ${formData.budget}

${text.messageDetails}:
${formData.idea}
    `.trim();

    const whatsappNumber = "201207785201";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className="contact-section"
      id="contact"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="contact-header">
        <span className="contact-label">{text.label}</span>

        <h2>
          {text.title} <span>{text.highlight}</span>
        </h2>

        <p>{text.description}</p>
      </div>

      <div className="contact-layout">
        {/* Contact Information */}

        <div className="contact-info">
          <div className="contact-info-icon">
            <MessageSquare size={28} />
          </div>

          <h3>{text.infoTitle}</h3>

          <p>{text.infoDescription}</p>

          <div className="contact-info-item">
            <div className="contact-small-icon">
              <Phone size={18} />
            </div>

            <span>{text.availability}</span>
          </div>
        </div>

        {/* Contact Form */}

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name">
                <User size={15} />
                {text.name}
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder={text.namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">
                <Mail size={15} />
                {text.email}
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder={text.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-budget">
              <Wallet size={15} />
              {text.budget}
            </label>

            <select
              id="contact-budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                {text.budgetPlaceholder}
              </option>

              {text.budgets.map((budget) => (
                <option value={budget} key={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-idea">
              <MessageSquare size={15} />
              {text.idea}
            </label>

            <textarea
              id="contact-idea"
              name="idea"
              placeholder={text.ideaPlaceholder}
              value={formData.idea}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            {text.button}
            <Send size={17} />
          </button>

          <span className="contact-note">{text.note}</span>
        </form>
      </div>
    </section>
  );
}
