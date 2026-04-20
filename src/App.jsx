import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ExternalLink,
  FlaskConical,
  BookOpen,
  Microscope,
  Layers3,
  Shield,
  GraduationCap,
} from "lucide-react";
function Card({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function Button({ asChild = false, variant = "default", className = "", children }) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors";
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-800",
    outline: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",
    secondary: "bg-white text-slate-900 hover:bg-slate-100",
  };
  const cls = `${base} ${variants[variant] || variants.default} ${className}`.trim();

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${cls} ${children.props.className || ""}`.trim(),
    });
  }

  return <button className={cls}>{children}</button>;
}

const scholarUrl = "https://scholar.google.com/citations?user=CVhRDuUAAAAJ&hl=en";
const labUrl = "https://jgroup.bme.cornell.edu/members/";
const linkedinUrl = "https://www.linkedin.com/in/dliu5785";
const photoUrl = "/di-liu-photo.jpeg";

const heroStats = [
  { label: "Current Position", value: "Postdoctoral Researcher" },
  { label: "Institution", value: "Cornell University" },
  { label: "Field", value: "Polymer Chemistry & Biomaterials" },
  { label: "Expertise", value: "Hydrogels, Biointerfaces, Functional Polymers" },
];

const researchAreas = [
  {
    icon: Layers3,
    title: "Zwitterionic Hydrogels",
    description:
      "Designing hydrolytically stable, functionalizable, and mechanically tunable zwitterionic hydrogels for 3D cell culture, stem cell expansion, and translational biomaterials.",
  },
  {
    icon: Shield,
    title: "Antifouling Coatings & Blood Compatibility",
    description:
      "Developing nonfouling zwitterionic coatings and polymer interfaces that suppress protein adsorption, immune activation, and thrombogenic responses in biomedical devices.",
  },
  {
    icon: FlaskConical,
    title: "Advanced Functional Polymers",
    description:
      "Creating new polymeric materials through controlled polymerization, post-polymerization functionalization, and molecular design to access properties not reachable by conventional routes.",
  },
  {
    icon: Microscope,
    title: "Polymer Therapeutics & Translational Materials",
    description:
      "Engineering polymer–drug conjugates and biomaterials platforms for safer anticoagulation, improved biocompatibility, and next-generation biomedical applications.",
  },
];

const contributions = [
  {
    title: "Quantum dot surface chemistry",
    text:
      "Developed a ligand-exchange strategy for water-soluble semiconductor nanocrystals that preserves brightness and colloidal stability while clarifying the role of shell etching during phase transfer.",
  },
  {
    title: "Post-polymerization functionalization",
    text:
      "Established efficient direct functionalization routes for commodity and biomedical polymers, including degradable PEG derivatives, poly(vinyl ester)s, and azido-functionalized polypropylene.",
  },
  {
    title: "Photoresponsive polymer systems",
    text:
      "Contributed to light-regulated polymerization and photolabile unzipping polymer platforms that advance precision polymer synthesis and next-generation lithographic materials.",
  },
  {
    title: "Zwitterionic biomaterials",
    text:
      "Advanced the molecular design of zwitterionic hydrogels, coatings, and polymer conjugates for antifouling performance, blood compatibility, stem cell culture, and long-acting anticoagulation.",
  },
];

const featuredPublications = [
  {
    title: "High-Strength and Nonfouling Zwitterionic Triple-Network Hydrogel in Saline Environments",
    journal: "Advanced Materials",
    year: "2021",
    blurb:
      "Introduced a triple-network zwitterionic hydrogel architecture that achieves strong mechanics and outstanding nonfouling performance under saline conditions.",
    link: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202102479",
  },
  {
    title: "Precise Control of Synthetic Hydrogel Network Structure via Linear-Brush Block Copolymer Self-Assembly",
    journal: "Science Advances",
    year: "2021",
    blurb:
      "Showed how network architecture can be controlled in synthetic hydrogels through self-assembly, enabling better structure–property relationships in soft materials.",
    link: "https://www.science.org/doi/10.1126/sciadv.abe3245",
  },
  {
    title: "Trimethylamine N-oxide–Derived Zwitterionic Polymers: A New Class of Ultralow Fouling Bioinspired Materials",
    journal: "Science Advances",
    year: "2019",
    blurb:
      "Reported a bioinspired class of ultralow-fouling zwitterionic materials built from trimethylamine N-oxide-inspired monomers.",
    link: "https://www.science.org/doi/10.1126/sciadv.aaw9562",
  },
  {
    title: "Modulating Polymer Dispersity with Light: Cationic Polymerization of Vinyl Ethers Using Photochromic Initiators",
    journal: "Angewandte Chemie International Edition",
    year: "2019",
    blurb:
      "Demonstrated external control of polymer dispersity using a light-responsive initiating system in cationic polymerization.",
    link: "https://onlinelibrary.wiley.com/doi/10.1002/anie.201910449",
  },
  {
    title: "Water-Soluble Semiconductor Nanocrystals Cap Exchanged with Metallated Ligands",
    journal: "ACS Nano",
    year: "2011",
    blurb:
      "Developed a practical cap-exchange method for producing bright, stable, water-soluble quantum dots while identifying shell etching as a key source of performance loss.",
    link: "https://pubs.acs.org/doi/10.1021/nn102804j",
  },
  {
    title: "Direct Azidation of Isotactic Polypropylene and Synthesis of 'Grafted To' Derivatives Thereof Using Azide–Alkyne Cycloaddition Chemistry",
    journal: "Polymer International",
    year: "2017",
    blurb:
      "Established a direct functionalization route that converts polypropylene into a versatile reactive platform for advanced materials synthesis.",
    link: "https://onlinelibrary.wiley.com/doi/10.1002/pi.5219",
  },
];

const timeline = [
  {
    role: "Postdoctoral Researcher",
    place: "Jiang Lab, Cornell University",
    detail:
      "Developing zwitterionic biomaterials, synthetic hydrogels, blood-compatible coatings, and polymer conjugates for cell culture and biomedical devices.",
  },
  {
    role: "Ph.D. in Chemistry",
    place: "The University of Texas at Austin",
    detail:
      "Training in synthetic chemistry, advanced polymer design, and functional materials.",
  },
  {
    role: "M.S. in Chemistry",
    place: "University of Illinois Chicago",
    detail:
      "Graduate training in chemistry and materials-related research.",
  },
  {
    role: "B.S. in Chemistry",
    place: "Peking University",
    detail:
      "Foundational training in chemistry and molecular science.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{title}</h2>
      {description ? <p className="mt-4 text-slate-600 text-base md:text-lg leading-7">{description}</p> : null}
    </div>
  );
}

export default function PersonalWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-14">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-stretch"
        >
          <Card className="rounded-[2rem] border-0 shadow-xl bg-white/90 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-8 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-600 mb-6">
                <FlaskConical className="h-4 w-4" />
                Functional Polymers · Biomaterials · Biointerface Engineering
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">Di Liu</h1>
              <p className="mt-5 text-lg md:text-xl text-slate-600 leading-8 max-w-3xl">
                I am a polymer chemist and biomaterials researcher focused on the design, synthesis,
                and translation of advanced functional polymers for biomedical applications. My work
                spans zwitterionic hydrogels, antifouling coatings, post-polymerization functionalization,
                and polymer therapeutics for blood-contacting devices, stem cell culture, and next-generation soft materials.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-2xl px-5">
                  <a href={scholarUrl} target="_blank" rel="noreferrer" className="inline-flex items-center">
                    Google Scholar <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-2xl px-5">
                  <a href={labUrl} target="_blank" rel="noreferrer" className="inline-flex items-center">
                    Jiang Lab Profile <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
		<Button asChild variant="outline" className="rounded-2xl px-5">
    		<a href={linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center">
     		    LinkedIn <ExternalLink className="ml-2 h-4 w-4" />
   		 </a>
  		</Button>
              </div>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {heroStats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 text-slate-600 text-sm md:text-base">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  <span>dl588@cornell.edu</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span>Weill Hall, Cornell University, Ithaca, New York</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-0 shadow-xl overflow-hidden bg-white">
            <div className="h-full flex flex-col">
              <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                <img src={photoUrl} alt="Di Liu" className="h-full w-full object-cover" />
              </div>
              <CardContent className="p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Current Focus</p>
                <p className="mt-3 text-slate-700 leading-7">
                  Building chemically defined biomaterials with strong antifouling performance,
                  tunable mechanics, and translational potential for regenerative medicine and blood-contacting devices.
                </p>
              </CardContent>
            </div>
          </Card>
        </motion.section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="About"
            title="Research overview"
            description="My research combines molecular design, polymer synthesis, and biomaterials engineering to solve persistent performance limitations in promising material platforms. I am especially interested in creating synthetic systems that are operationally simple, mechanistically informative, and useful in real biomedical settings."
          />
          <div className="grid md:grid-cols-2 gap-5">
            {researchAreas.map((area) => {
              const Icon = area.icon;
              return (
                <Card key={area.title} className="rounded-3xl border-slate-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-slate-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">{area.title}</h3>
                    <p className="mt-3 text-slate-600 leading-7">{area.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Highlights"
            title="Selected contributions"
            description="Across multiple projects, my work has focused on creating practical synthetic strategies that unlock new material functionality while preserving performance in demanding environments."
          />
          <div className="grid md:grid-cols-2 gap-5">
            {contributions.map((item) => (
              <Card key={item.title} className="rounded-3xl border-slate-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-slate-600 leading-7">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Publications"
            title="Featured work"
            description="A few representative publications are listed below. For the complete and most up-to-date publication record, please visit my Google Scholar profile."
          />
          <div className="grid gap-5">
            {featuredPublications.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <Card className="rounded-3xl border-slate-200 shadow-sm bg-white">
                  <CardContent className="p-6 md:p-7">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div className="max-w-4xl">
                        <h3 className="text-lg md:text-xl font-semibold text-slate-900 leading-8">
                          {paper.title}
                        </h3>
                        <p className="mt-2 text-sm md:text-base text-slate-500">
                          {paper.journal} · {paper.year}
                        </p>
                        <p className="mt-3 text-slate-600 leading-7">{paper.blurb}</p>
                      </div>
                      <Button asChild variant="outline" className="rounded-2xl shrink-0">
                        <a href={paper.link} target="_blank" rel="noreferrer" className="inline-flex items-center">
                          View <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div>
            <SectionHeading
              eyebrow="Background"
              title="Education & training"
              description="My training spans synthetic organic chemistry, polymer chemistry, materials science, and biomaterials engineering."
            />
            <div className="space-y-4">
              {timeline.map((item) => (
                <Card key={item.role} className="rounded-3xl border-slate-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                        <GraduationCap className="h-5 w-5 text-slate-700" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                        <p className="text-slate-500 mt-1">{item.place}</p>
                        <p className="text-slate-600 mt-3 leading-7">{item.detail}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="rounded-[2rem] border-0 shadow-xl bg-slate-900 text-white overflow-hidden">
            <CardContent className="p-8 md:p-10">
              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                Looking ahead
              </p>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                Translational biomaterials for cell therapy and blood-contacting devices
              </h2>
              <p className="mt-5 text-slate-300 leading-8 text-base md:text-lg">
                My current work centers on chemically defined cell culture matrices, antifouling device coatings,
                and long-acting anticoagulant polymer conjugates. The broader goal is to create safer, more robust,
                and more clinically useful synthetic biomaterials that move beyond traditional biologically derived systems.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white/10 p-5">
                  <h3 className="font-semibold text-lg">Stem cell culture</h3>
                  <p className="mt-2 text-slate-300 leading-7 text-sm md:text-base">
                    Synthetic zwitterionic matrices as high-performance alternatives to Matrigel for 3D culture and expansion.
                  </p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <h3 className="font-semibold text-lg">Anticoagulation</h3>
                  <p className="mt-2 text-slate-300 leading-7 text-sm md:text-base">
                    Blood-compatible coatings and long-circulating polymer–drug conjugates for extracorporeal support systems.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="secondary" className="rounded-2xl">
                  <a href={scholarUrl} target="_blank" rel="noreferrer" className="inline-flex items-center">
                    Full publication list <BookOpen className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-2xl border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <a href={`mailto:dl588@cornell.edu`} className="inline-flex items-center">
                    Contact me <Mail className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}