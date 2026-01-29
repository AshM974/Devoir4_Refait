import johnDoe from "../images/john-doe-about.jpg";
import Logo from "../components/Logo.jsx";

import '../styles/home.css';

export default function Home() {
  return (
    <div className="Home">
        <Logo/>
        
      <section className="Home-container">
        <div className="Home-card">
          <div className="cardGauche">
            <div className="about-container">
              <div className="container-titre">
                <h2>À Propos</h2>
              </div>
              <div className="about-img">
                <img src={johnDoe} alt="A Propos de John Doe" />
              </div>
              <div className="about-text">
            
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex
                    delectus reiciendis impedit aut iure enim placeat? Natus, neque
                    at?
                </p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex
                    delectus reiciendis impedit aut iure enim placeat? Natus, neque
                    at?
                </p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex
                    delectus reiciendis impedit aut iure enim placeat? Natus, neque
                    at?
                </p>
              </div>
            </div>
          </div>

          <div className="cardDroite">
            <div className="skill-container">

              <div className="container-titre">
                <h2>Compétences</h2>
              </div>

              <div className="skills-liste">

                <div className="skills">
                  <div className="skills-haut">
                    <span>HTML5</span>
                    <span>90%</span>
                  </div>
                  <div className="skills-bas">
                    <div className="skill-html"></div>
                  </div>
                </div>

                <div className="skills">
                  <div className="skills-haut">
                    <span>CSS3</span>
                    <span>80%</span>
                  </div>
                  <div className="skills-bas">
                    <div className="skill-css"></div>
                  </div>
                </div>
                
                <div className="skills">
                  <div className="skills-haut">
                    <span>JAVASCRIPT</span>
                    <span>70%</span>
                  </div>
                  <div className="skills-bas">
                    <div className="skill-js"></div>
                  </div>
                </div>

                <div className="skills">
                  <div className="skills-haut">
                    <span>PHP</span>
                    <span>60%</span>
                  </div>
                  <div className="skills-bas">
                    <div className="skill-php"></div>
                  </div>

                <div className="skills">
                  <div className="skills-haut">
                    <span>REACT</span>
                    <span>50%</span>
                  </div>
                  <div className="skills-bas">
                    <div className="skill-react"></div>
                  </div>
                </div>
               
              </div>
              </div>
            </div>
          </div>

   

        </div>
      </section>

    </div>

  );
}
