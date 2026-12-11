import Navebare from "../composants/Navebare/Navebare";
import "./Accueil.css"
import ordinateur from '../assets/images/ordinateur.png'
function Accueil() {
    return (  
        <div className="accueil">
            <Navebare />

            <main className="hero">
                <div className="hero-content">
                    <span className="hero-badge">Bienvenue chez nous</span>
                    <h1 className="titre">
                        Bienvenue sur <br />
                        <span>notre site !</span>
                    </h1>
                    <p className="hero-description">
                        Découvrez nos services et profitez d'une expérience unique,
                        simple et adaptée à vos besoins.
                    </p>
                    <div className="hero-actions">
                        <a href="#services" className="btn-primary">
                            En savoir plus
                        </a>
                        <a href="/contact" className="btn-secondary">
                            Nous contacter
                        </a>
                    </div>
                </div>

                <div className="hero-image">
                    <div className="hero-image-circle"></div>
                    <img src={ordinateur} alt="Ordinateur portable" />
                </div>
            </main>
        </div>
    );
}

export default Accueil;