import React, { useState } from "react";
import { supabase } from "../../supabase";
import "./Contact.css";

function Contact() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { error } = await supabase
            .from('applications')
            .insert([
                { name: name, phone: phone, message: message }
            ]);

        if (error) {
            console.error("Ошибка отправки:", error);
            alert("Произошла ошибка. Попробуйте позже.");
        } else {
            localStorage.setItem("contactFormSent", "true");
            setIsSent(true);
            setName("");
            setPhone("");
            setMessage("");
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">

                <div className="contact-info">
                    <p className="eyebrow">Свяжитесь с нами</p>
                    <h2>Хотите котёнка?</h2>
                    <p className="contact-text">
                        Оставьте заявку — расскажем о доступных котятах, условиях и доставке.
                        Мы всегда рады ответить на ваши вопросы.
                    </p>
                    <ul className="contact-list">
                        <li>📞 +7 (965) 722-30-65</li>
                        <li>✉️ hello@oriental-grace.ru</li>
                        <li>📍 Тверь</li>
                        <li>📷 Telegram: @oriental_grace</li>
                    </ul>
                </div>
                <div className="contact-form-wrapper">
                    {isSent ? (
                        <div className="success-message">
                            <h3>Спасибо! 🐾</h3>
                            <p>Ваша заявка уже принята. Мы свяжемся с вами в ближайшее время.</p>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Ваше имя"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Телефон или Telegram"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                            <textarea
                                placeholder="Комментарий (какой котёнок понравился?)"
                                rows="4"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            ></textarea>
                            <button type="submit" className="submit-btn">Отправить заявку</button>
                        </form>
                    )}
                </div>

            </div>
        </section>
    );
}

export default Contact;