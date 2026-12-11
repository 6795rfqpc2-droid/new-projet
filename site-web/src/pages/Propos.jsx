import Navebare from "../composants/Navebare/Navebare";
import "./Propos.css";
import ordinateur from "../assets/images/ordinateur.png";
import { Link } from "react-router-dom";
import { FaRocket } from "react-icons/fa";
import { LuShieldCheck } from "react-icons/lu";
import { LuHeadset } from "react-icons/lu";

function Propos() {
    return (
        <div className="propos">
            <Navebare />

            <main>
                <section className="hero-props">
                    <div className="propos-content">
                        <span className="propos-eyebrow">À propos de MonSite</span>
                        <h1>
                            Le numérique au service de vos <span>ambitions.</span>
                        </h1>
                        <p>
                            MonSite est une plateforme moderne dédiée à la création
                            de solutions simples et efficaces. Nous croyons en
                            l’innovation, la qualité et la satisfaction de chaque
                            personne qui nous fait confiance.
                        </p>
                        <Link className="propos-link" to="/contact">
                            Parlons de votre projet <span aria-hidden="true">→</span>
                        </Link>
                    </div>

                    <div className="image-ordi">
                        <div className="propos-image-circle" />
                        <img src={ordinateur} alt="Ordinateur illustrant nos solutions numériques" />
                        <div className="propos-image-note">
                            <span className="propos-note-dot" />
                            Des idées qui prennent vie
                        </div>
                    </div>
                </section>

                <section className="propos-values" aria-labelledby="propos-values-title">
                    <div className="propos-values-heading">
                        <span className="propos-eyebrow">Ce qui nous anime</span>
                        <h2 id="propos-values-title">Nos valeurs, votre confiance</h2>
                        <p>Chaque projet est guidé par les mêmes engagements.</p>
                    </div>

                    <div className="propos-values-grid">
                        <article className="propos-value-card">
                            <div className="propos-value-icon"><FaRocket /></div>
                            <h3>Innovation</h3>
                            <p>Nous imaginons des solutions modernes qui font avancer vos projets.</p>
                        </article>

                        <article className="propos-value-card">
                            <div className="propos-value-icon"><LuShieldCheck /></div>
                            <h3>Fiabilité</h3>
                            <p>Nous privilégions la qualité et la confiance à chaque étape.</p>
                        </article>

                        <article className="propos-value-card">
                            <div className="propos-value-icon"><LuHeadset /></div>
                            <h3>Accompagnement</h3>
                            <p>Une équipe à votre écoute pour vous guider dans la durée.</p>
                        </article>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Propos;