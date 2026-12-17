import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-logo">
                    <h3>Oriental <span>Grace</span></h3>
                    <p>Питомник ориентальных кошек в Твери</p>
                </div>

                <div className="footer-links">
                    <a href="#about">О питомнике</a>
                    <a href="#cats">Наши питомцы</a>
                    <a href="#kittens">Котята</a>
                    <a href="#contact">Контакты</a>
                </div>

                <div className="footer-social">
                    <a href="https://t.me/oriental_grace" target="_blank" rel="noreferrer">Telegram</a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Питомник Oriental Grace. Все права защищены.</p>
            </div>
        </footer>
    );
}

export default Footer;