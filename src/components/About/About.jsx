import "./About.css"

function About() {
  return (
   <section className="about">
       <div className="about-image">
           <img src="https://media.istockphoto.com/id/1253649281/photo/a-cup-of-coffee-with-heart-pattern-in-a-white-cup-on-wooden-background.jpg?s=612x612&w=0&k=20&c=LgPDg485I87oNopBMtlKA9AN49AJl0H-nKnO0NB6xx0=" alt="About Coffee Shop" />
       </div>
       <div className="about-content">
           <span className="about-subtitle">
            ABOUT US
           </span>
           <h2>
            We Believe In Quality
           </h2>
           <p>
            We source the finest coffee beans from around the
          world and roast them to perfection to bring out
          the richest flavors.
           </p>
           <h3>John Smith</h3>
           <span className="founder">Founder</span>
       </div>
   </section>
  )
}

export default About