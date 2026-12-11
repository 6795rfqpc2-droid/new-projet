import Navebare from "../composants/Navebare/Navebare";
import { IoCallOutline, IoLocationOutline, IoMailOutline, IoTimeOutline } from "react-icons/io5";
import "./Contact.css";

function Contact() {
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const subject = encodeURIComponent(
            formData.get("subject") || `Message de ${formData.get("name")}`
        );
        const body = encodeURIComponent(
            `Nom : ${formData.get("name")}\n` +
            `E-mail : ${formData.get("email")}\n\n` +
            `${formData.get("message")}`
        );

        window.location.href = `mailto:contact@monsite.com?subject=${subject}&body=${body}`;
    }

    return (
        <div className="contact-page">
            <Navebare />

            <main className="contact-main">
                <header className="contact-heading">
                    <span className="contact-eyebrow">Parlons de votre projet</span>
                    <h1>Contactez-nous</h1>
                    <p>
                        Une question, une idée ou un projet à concrétiser ?
                        Écrivez-nous, nous serons ravis d’en discuter avec vous.
                    </p>
                </header>

                <section className="contact-layout" aria-label="Informations et formulaire de contact">
                    <aside className="contact-info">
                        <div>
                            <span className="contact-info-eyebrow">Restons en contact</span>
                            <h2>Nous sommes là pour vous aider.</h2>
                            <p className="contact-info-intro">
                                Choisissez le moyen qui vous convient, ou envoyez-nous
                                un message à l’aide du formulaire.
                            </p>
                        </div>

                        <div className="contact-details">
                            <a className="contact-detail" href="mailto:contact@monsite.com">
                                <span className="contact-detail-icon"><IoMailOutline /></span>
                                <span>
                                    <small>Écrivez-nous</small>
                                    <strong>contact@monsite.com</strong>
                                </span>
                            </a>
                            <a className="contact-detail" href="tel:+33123456789">
                                <span className="contact-detail-icon"><IoCallOutline /></span>
                                <span>
                                    <small>Appelez-nous</small>
                                    <strong>77 922 38 61 </strong>
                                </span>
                            </a>
                            <div className="contact-detail">
                                <span className="contact-detail-icon"><IoLocationOutline /></span>
                                <span>
                                    <small>Retrouvez-nous</small>
                                    <strong>A Rufisque </strong>
                                </span>
                            </div>
                        </div>

                        <div className="contact-hours">
                            <IoTimeOutline />
                            <span>Nous répondons généralement sous 24 à 48 heures.</span>
                        </div>
                    </aside>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-form-heading">
                            <h2>Envoyez-nous un message</h2>
                            <p>Les champs marqués d’un astérisque sont obligatoires.</p>
                        </div>

                        <div className="contact-form-row">
                            <label>
                                Votre nom <span>*</span>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Ex. Marie Dupont"
                                    autoComplete="name"
                                    required
                                />
                            </label>
                            <label>
                                Votre e-mail <span>*</span>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="vous@exemple.com"
                                    autoComplete="email"
                                    required
                                />
                            </label>
                        </div>

                        <label>
                            Sujet
                            <input
                                type="text"
                                name="subject"
                                placeholder="Comment pouvons-nous vous aider ?"
                            />
                        </label>

                        <label>
                            Votre message <span>*</span>
                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Décrivez-nous votre demande..."
                                required
                            />
                        </label>

                        <button className="contact-submit" type="submit">
                            Envoyer le message <span aria-hidden="true">→</span>
                        </button>
                        <p className="contact-form-note">
                            L’envoi ouvrira votre application de messagerie.
                        </p>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default Contact;