import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { Mail, Phone } from 'lucide-react';
import aboutAircraft from '@/assets/about-aircraft.jpg';
import heroClouds from '@/assets/hero-clouds.jpg';
import { Seo } from '@/components/Seo';

const founders = [
  {
    name: 'Vitor Mendes',
    role: 'Senior Operational ATM Advisor',
    bio: `Vitor Mendes is the Senior Operational ATM Advisor at temp4, bringing over 25 years of experience in ATC operations, ATM system integration and regulatory compliance. Known for his ability to bridge the gap between controllers, engineers and system suppliers, Vitor plays a key role in helping organisations design, validate and safely implement complex CNS/ATM changes.

Throughout his career, Vitor has led and supported a wide range of multi-million-dollar projects focused on CNS/ATM modernization, ICWP deployments, tower and digital tower solutions, UTM integration and safety/HF studies. His work spans concept development, CONOPS and requirements, human factors assessments, safety support cases and transition planning, always with a clear focus on how changes affect real operations at the working position.

At temp4, Vitor is committed to delivering solutions that are not only technically sound but operationally usable, safe and regulator-ready. He helps clients reduce transition risk, improve controller acceptance and ensure that new systems, procedures and HMIs are introduced in a controlled, well-governed manner. His combination of deep operational experience and structured HF/safety expertise makes him a trusted advisor for ANSPs, regulators and airport operators facing complex ATM change.`,
    email: 'vitor@temp4consulting.com',
    phone: '+1 (647) 498-6698',
  },
  {
    name: 'Alex Jacobson',
    role: 'ATM and ATSEP Implementation Expert',
    bio: `Alex Jacobson is an ATM and ATSEP Specialist at Temp 4 Consulting LLP, with over 15 years of experience in the design, integration, maintenance and support of CNS/ATM systems. His background spans both operational and technical environments, giving him a strong understanding of how system performance, reliability and HMI design affect day-to-day ATC operations.

Alex has worked on a wide range of projects including surveillance and communication system upgrades, ICWP integrations, tower modernisation initiatives and technical transition activities. He is particularly experienced in coordinating between ATSEP teams, suppliers and operational stakeholders to ensure that new or modified systems are introduced in a controlled, well-documented and supportable manner.

At Temp 4 Consulting, Alex contributes to technical requirements, integration planning, testing, documentation and operational readiness activities, always with a focus on safety, resilience and maintainability. His practical, system-level perspective helps clients ensure that their CNS/ATM infrastructure not only meets regulatory and technical standards, but also supports sustainable, high-quality ATC service delivery.`,
    email: 'alex@temp4consulting.com',
    phone: '+46 73-575 39 52',
  },
];

const About = () => {
  return (
    <Layout>
      <Seo
        title="About Temp 4 Consulting"
        description="Meet the operational and technical ATM specialists behind Temp 4 Consulting and learn how we support safe, usable aviation change."
        path="/about"
      />
      {/* Hero */}
      <HeroSection
        backgroundImage={heroClouds}
        title="About Us"
        subtitle="Expert ATM consultancy built on operational excellence"
        size="small"
      />

      {/* About Section */}
      <section className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="gradient-text mb-6">Specialized ATM Consultancy</h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  <strong className="text-foreground">Temp 4 Consulting LLP</strong> is a specialized air traffic management consultancy focused on the operational, human and safety aspects of change. We help ANSPs, regulators and airport operators design, validate and safely implement complex ATM projects – from CONOPS and requirements through HF, safety support and transition into operation.
                </p>
                <p>
                  Founded by practitioners with decades of experience in ATC, CNS and large-scale ATM programs, Temp 4 Consulting brings together a network of international experts in operations, human factors, safety, training and project delivery. We understand how new systems and procedures affect real controllers and engineers at the working position, not just in design documents.
                </p>
                <p>
                  Our work is results-driven: clearer concepts, cleaner requirements, more usable HMIs, smoother transitions and better-prepared controllers and technical staff. We focus on reducing rework and ambiguity, de-risking safety approvals, and shortening the path from "project on paper" to "project safely in operation".
                </p>
                <p>
                  Alongside HF and safety support, we provide transition planning, training design and operational advisory services, tailored to each project's regulatory framework and local context. Whether you are introducing an ICWP, digital tower functions, new surveillance capabilities or a UTM interface, Temp 4 Consulting delivers structured, practical support that strengthens your operational capability—safely, and with the people who use the system at the center of the process.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src={aboutAircraft}
                  alt="Aircraft silhouette in dramatic sunset clouds"
                  width="800"
                  height="608"
                  loading="lazy"
                  decoding="async"
                  className="rounded-lg shadow-elevated w-full object-cover"
                />
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent rounded-lg -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="section-padding bg-sky-light">
        <div className="container-max mx-auto">
          <div className="text-center mb-12">
            <h2 className="gradient-text mb-4">The Founders</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our leadership team brings decades of combined experience in aviation operations, human factors, and ATM system implementation.
            </p>
          </div>

          <div className="space-y-8">
            {founders.map((founder, index) => (
              <div
                key={founder.name}
                className="card-elevated p-8 md:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-2xl font-heading font-semibold">
                        {founder.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-semibold mb-1">{founder.name}</h3>
                    <p className="text-primary font-medium mb-4">{founder.role}</p>
                    <p className="text-foreground/80 leading-relaxed mb-6">{founder.bio}</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a
                        href={`mailto:${founder.email}`}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-navy-medium transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        {founder.email}
                      </a>
                      <a
                        href={`tel:${founder.phone.replace(/\s/g, '')}`}
                        className="inline-flex items-center gap-2 text-sm text-primary hover:text-navy-medium transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        {founder.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
