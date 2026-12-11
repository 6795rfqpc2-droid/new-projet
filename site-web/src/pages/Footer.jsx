import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoLocationOutline, IoCallOutline, IoMailOutline } from "react-icons/io5";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <h2>MonSite</h2>
                    <p>
                        Des solutions digitales modernes pour accompagner
                        votre entreprise et vos projets.
                    </p>
                    <div className="footer-socials" aria-label="Réseaux sociaux">
                        <a href="https://facebook.com" aria-label="Facebook">
                            <FaFacebookF />
                        </a>
                        <a href="https://instagram.com" aria-label="Instagram">
                            <FaInstagram />
                        </a>
                        <a href="https://linkedin.com" aria-label="LinkedIn">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>
                </div>

                
               

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} MonSite. Tous droits réservés.</p>
            </div>
        </footer>
    );
}

export default Footer;