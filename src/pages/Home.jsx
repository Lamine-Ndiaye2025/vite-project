import React from "react";
import photo from "../assets/leuz.jpg";

function Home() {
  return (
    <div className="cv-container">
      <div className="left">
        <img src={photo} alt="Lamine Ndiaye" className="profile-photo" />
        <h2>Lamine Ndiaye</h2>
        <p className="job">Développeur Web</p>

        <div className="contact">
          <h3>Contact</h3>
          <p>Email : laminendiaye0444@gmail.com</p>
          <p>Téléphone : +221 78 930 04 28</p>
          <p>Thies, Sénégal</p>
        </div>

        <div className="education">
          <h3>Education</h3>
          <p>Développeur web et mobile</p>
          <p>ISEP de Thies</p>
        </div>
      </div>

      <div className="right">
        <h2>About Me</h2>
        <p>Je suis Lamine Ndiaye, développeur web spécialisé en React et Laravel.</p>

        <h2>Experience</h2>
        <p>Développement de projets web modernes.</p>

        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Laravel</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;