
import Navebare from "../composants/Navebare/Navebare";
import "./Service.css";
import { FaCode } from "react-icons/fa";
import { IoColorPalette } from "react-icons/io5";
import { BiSolidZap } from "react-icons/bi";
import { LuHeadset } from "react-icons/lu";


function Service() {
    return (
        <div className="services">
            <Navebare />

            <main className="services-container">
                <header className="services-header">
                    <span className="services-badge">Nos expertises</span>
                    <h1>Nos services</h1>
                    <p>
                        Nous accompagnons vos projets avec des solutions modernes,
                        efficaces et entièrement adaptées à vos besoins.
                    </p>
                </header>

                <section className="services-grid" id="services">
                    <article className="carte">
                        <div className="service-icon">
                            <FaCode />
                        </div>
                        <h2>Développement web</h2>
                        <p>Des solutions modernes, performantes et adaptées à vos projets.</p>
                    </article>

                    <article className="carte">
                        <div className="service-icon">
                            <IoColorPalette />
                        </div>
                        <h2>Design créatif</h2>
                        <p>Des interfaces élégantes, attrayantes et faciles à utiliser.</p>
                    </article>

                    <article className="carte">
                        <div className="service-icon">
                            <BiSolidZap />
                        </div>
                        <h2>Performance</h2>
                        <p>Une navigation rapide, fluide et optimisée sur tous les écrans.</p>
                    </article>

                    <article className="carte">
                        <div className="service-icon">
                            <LuHeadset />
                        </div>
                        <h2>Support 24/7</h2>
                        <p>Une assistance disponible et attentive pour vous accompagner.</p>
                    </article>
                </section>
            </main>
        </div>
    );
}

export default Service;
