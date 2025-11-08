import React from 'react'
import { useState } from 'react';
import '../App.css'

const Ourmission = ({openSections,setOpenSections,sections}) => {

      const toggleSection = (id) => {
    setOpenSections((prev) =>
      prev.includes(id)
        ? prev.filter((sectionId) => sectionId !== id) // close
        : [...prev, id] // open
    );
  };




  return (
 <section className="our-mission" id="ourmission">
  <div className="mission-header">
    <h3 className="title">Our Mission</h3>
    <p>
      To be the best value-adding partner for enriching scientific data and
      delivering insightful scientific data management solutions.
    </p>
  </div>

  <div className="accordion-container">
    {sections.map((section) => (
      <div
        className="accordion-card"
        key={section.id}
        id={section.id} // important for navbar scroll targeting
      >
        {/* Accordion Header */}
        <button
          className={`accordion-header ${
            openSections.includes(section.id) ? "active" : ""
          }`}
          onClick={() => toggleSection(section.id)}
        >
          <h4>{section.title}</h4>
          <span>{openSections.includes(section.id) ? "−" : "+"}</span>
        </button>

        {/* Accordion Body */}
        <div
          className={`accordion-body ${
            openSections.includes(section.id) ? "open" : ""
          }`}
        >
          <div className="accordion-content">
            {/* Left Column: List of Items */}
            {/* <div className="accordion-left">
              {section.items.map((item, i) => (
                <p key={i} style={{lineHeight:"3.5rem"}}>{item}</p>
              ))}
            </div> */}
            <div className="accordion-left">
  <ul  style={{ lineHeight: "3.5rem", listStyleType: "square", paddingLeft: "1.5rem",  color:"black"}}>
    {section.items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
</div>


            {/* Right Column: Description */}
            {/* <div className="accordion-right">
              <p>{section.description}</p>
            </div> */}
            {/* <div className="accordion-right">
  <ul>
    {section.description.map((line, i) => (
      <li key={i} style={
        {color:"black" , listStyle:"none",fontSize:13,lineHeight:"2.2rem"}
      }>{line}</li>
    ))}
  </ul>
</div> */}

<div className="accordion-right">
  {section.description.map((line, i) => (
    <p
      key={i}
    >
      {line}
    </p>
  ))}
</div>


          </div>
        </div>
      </div>
    ))}
  </div>
</section>
  )
}


export default Ourmission


// import React from "react";
// import { useState } from "react";
// import styles from "../css/ourmission.module.css";

// const Ourmission = ({ openSections, setOpenSections, sections }) => {
//   const toggleSection = (id) => {
//     setOpenSections((prev) =>
//       prev.includes(id)
//         ? prev.filter((sectionId) => sectionId !== id) // close
//         : [...prev, id] // open
//     );
//   };

//   return (
//     <section className={styles.ourMission} id="ourmission">
//       <div className={styles.missionHeader}>
//         <h3 className={styles.title}>Our Mission</h3>
//         <p>
//           To be the best value-adding partner for enriching scientific data and
//           delivering insightful scientific data management solutions.
//         </p>
//       </div>

//       <div className={styles.accordionContainer}>
//         {sections.map((section) => (
//           <div
//             className={styles.accordionCard}
//             key={section.id}
//             id={section.id} // important for navbar scroll targeting
//           >
//             {/* Accordion Header */}
//             <button
//               className={`${styles.accordionHeader} ${
//                 openSections.includes(section.id) ? styles.active : ""
//               }`}
//               onClick={() => toggleSection(section.id)}
//             >
//               <h4>{section.title}</h4>
//               <span>{openSections.includes(section.id) ? "−" : "+"}</span>
//             </button>

//             {/* Accordion Body */}
//             <div
//               className={`${styles.accordionBody} ${
//                 openSections.includes(section.id) ? styles.open : ""
//               }`}
//             >
//               <div className={styles.accordionContent}>
//                 {/* Left Column: List of Items */}
//                 <div className={styles.accordionLeft}>
//                   <ul>
//                     {section.items.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Right Column: Description */}
//                 <div className={styles.accordionRight}>
//                   {section.description.map((line, i) => (
//                     <p key={i}>{line}</p>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Ourmission;

