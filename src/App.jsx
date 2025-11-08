
import { useState, useEffect } from "react";
import './App.css';
import "@fortawesome/fontawesome-free/css/all.min.css";

import {
  ChevronDown,
  Code,
  Zap,
  Shield,
  Users,
  Rocket,
  Globe,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import './App.css'
import logo from './assets/grotic.svg'
import Footer from "./components/common/Footer";
import AboutUs from "./components/Aboutus";
import Navigationbar from "./components/common/NavigationBar";
import Ourmission from "./components/Ourmission";
function App() {

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    


      const sections = [
    {
      id: "safetydata",
      title: "Safety Data Sheet (SDS) Management",
      items: [
        "SDS Authoring",
        "SDS Indexing",
        "Hazard Classification / Risk Assessment",
        "Chemical Inventory Management",
        "SDS Conversion / Translation",
        "Functional Support for SDS Management Tools",
      ],
   description: [
  "Our team of chemical compliance experts come with wide experience of authoring, indexing, translating, and converting SDS based on custom requirements.",
  "Our comprehensive services for Safety Data Sheets (SDS) cover starting from sourcing the accurate and up-to-date SDS to ensuring compliance with global regulatory standards.",
  "SDS data mapping and indexing services, hazard classifications, regulatory identifiers enable in-house chemical compliance teams with the much-needed critical safety information up to date and on time.",
  "All our SDS/MSDS offerings are aligned with GHS (Globally Harmonized System) and regional regulations such as OSHA, REACH, WHMIS, and more.",
  "Our Functional Experts support in enriching the scientific content and optimizing the use cases for SDS Management tools."
]

      
    },
    {
      id: "informatics",
      title: "Informatics",
      items: [
        "Drug Label, Safety & Toxicity Data",
        "SAR/Reaction Data Curation",
        "Chemical Structure Indexing",
        "Reaction Curation",
        "Compound-Target-Indication Profiling",
        "Dossier Generation",
        "Gene Annotation",
        "Multi-Omics Data Curation",
        "Genotype-Phenotype Mapping",
      ],
  description: [
  "With a team of subject matter experts in Chemistry, Biotechnology, Molecular Biology, and Genetics, Grotric Solutions can prove to be the right team to curate the scientific content that is much needed for your research and development.",
  "Our value-added services for scientific content curation cover multiple industries including Pharma, Biotech, Chemical, Medical Devices, Food & Beverages, Healthcare, etc.",
  "Combining expertise of experienced curators along with AI-based tools and automations delivers highly accurate data benefiting our clients with savings in cost and time.",
  "We cover all types of sources for scientific data such as journal publications, clinical trials, patent documents, custom databases, conference abstracts, academic publications, etc.",
  "Having a well-defined quality system ensures that the data we deliver is consistent and of high quality."
]

    },
    {
      id: "development",
      title: "Custom Application Development",
      items: [
        "Business Intelligence",
        "Data Visualization",
        "Chatbots",
        "Model Development",
        "Robotic Process Automation (RPA)",
        "Data Management Platforms",
        "Custom Development",
      ],
description: ["Grotric Solutions delivers customized tools and applications for varied scientific use cases.",
"Covering a wide range of solutions starting from data integration in the form of ETL to high-end analytics to visualization, our team and bring the best value of the data through tool and application development.",
"Our tech stack includes Node.js, React.js, Python, DJango, CloudSQL, and the like.",
"With an efficient project management system and quality assurance tools, our development process seamless and delivers value with high cost savings."]
    },

  {
      id:"healthcare",
      title: "Healthcare Experts",
      items: [
      " HCP Identification/ Mapping",
"Detailed Profiling of HCPs",
"Healthcare Organisation Profiling",
"Clinical Trial Investigator Mapping",
"Digital HCPs Identification",
"Healthcare/ Scientific Events Tracking",
"Scientific Publications Analysis"

      ],
description: [
  "Mapping of disease-specific healthcare professionals is a data-intensive and cumbersome activity. Grotric has simplified this process with a proven methodology to identify and map the right HCP for a specific disease and a specific region.",
  "Our team of research analysts, with rich knowledge in various disease areas, devise a customized research methodology to suit the specific needs of clients so as to identify the right experts.",
  "Our methodology includes diversified sources including scientific publications, clinical trials, congresses, clinical practice guidelines, social listening tools, healthcare organizations, etc.",
  "Mining a significant amount of data with our proprietary tools, and manually validating the data by subject matter experts, makes our methodology robust and ensures that our findings fit the business purpose of every project."
]


    },

  ];
    const [openSections, setOpenSections] = useState(sections.map((s) => s.id));


const handleNavClick = (sectionId) => {
  // Make sure the section is open (optional)
  setOpenSections((prev) =>
    prev.includes(sectionId) ? prev : [...prev, sectionId]
  );


  // Smooth scroll to the section
  setTimeout(() => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 100; // adjust to your navbar height
      const elementTop = element.offsetTop - navbarHeight;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      window.scrollTo({ top: Math.min(elementTop, maxScroll), behavior: "smooth" });
    } else {
      console.warn(`No element found with id="${sectionId}"`);
    }
  }, 300);
};

  const dropdownItems = {
    "Safety Data": ["SDS Authoring", "SDS Sourcing", "SDS  Translation", "SDS Conversion","SDS  Indexing","Hazard Evaluation","SDS Hazard Label Statement Preparation","h.	GHS Support for SDS Management in Tools like Wercs®, SAP EHS®"],
    Informatics: ["Cheminformatics", "Chemical Structure Curation", "Chemical Indexing","Reaction Curation","Drug Label, Safety, and Toxicity Data Extraction", "Biocuration","Sequence Curation","Multi-Omics Dataset Curation","Publications Research"],
    Development: ["UX Design", "UI Development", "Data Visualization", "Chatbot Development","Application Development","RPA Tools","SDS Management Applications"],
    'About Us': ["Mission", "Vision", "Values", "About GS"],
  };


  return (
    <>
      <div className="min-h-screen  text-white font-sans">
 

  {/* Navigationbar Section */}
<Navigationbar handleNavClick={handleNavClick} />
  {/* Aboutus Section */}
<AboutUs/>
 {/* Ourmission Section */}
<Ourmission openSections={openSections} setOpenSections={setOpenSections} sections={sections}/>
    </div>
       {/* Footer */}
        <Footer dropdownItems={dropdownItems} />
    </>
  )
}

export default App
