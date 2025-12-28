import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import servicesHero from '@/assets/services-hero.jpg';

const services = [
  {
    id: 'specifications',
    title: 'CONOPS & Requirements for ATM Systems',
    ansp: {
      heading: 'Value for ANSPs',
      content: 'We help Air Navigation Service Providers translate operational needs into clear, actionable system requirements. Our CONOPS documentation ensures alignment between operational teams and technical suppliers, reducing misunderstandings and project delays. We bring deep domain expertise to capture the nuances of your operational environment.',
    },
    suppliers: {
      heading: 'Value for Suppliers',
      content: 'Well-defined requirements reduce ambiguity and rework. Our specifications provide suppliers with the clarity needed to deliver solutions that meet operational expectations first time. We bridge the gap between ANSP operations and supplier development teams, ensuring technical solutions address real operational needs.',
    },
    airlines: {
      heading: 'Value for Airlines & Airport Operators',
      content: 'ATM system changes directly impact flight operations and airport capacity. Our approach ensures airline and airport operator perspectives are captured early in the requirements process, leading to solutions that enhance rather than constrain your operations.',
    },
  },
  {
    id: 'transition',
    title: 'Transition & Change Management',
    ansp: {
      heading: 'Value for ANSPs',
      content: 'Managing the transition from legacy systems to new ATM solutions requires careful planning and execution. We provide comprehensive transition strategies that maintain operational safety while achieving transformation objectives. Our methodology addresses technical, operational, and human factors dimensions of change.',
    },
    suppliers: {
      heading: 'Value for Suppliers',
      content: 'Successful system deployment depends on effective transition planning. We work with suppliers to develop realistic cutover strategies that account for operational constraints and stakeholder readiness. Our approach reduces deployment risk and accelerates time to operational acceptance.',
    },
    airlines: {
      heading: 'Value for Airlines & Airport Operators',
      content: 'System transitions can disrupt flight operations if not managed properly. We ensure airline and airport operator concerns are addressed in transition planning, with clear communication of changes and contingency arrangements that protect your operational continuity.',
    },
  },
  {
    id: 'training',
    title: 'Training Design & Competency Support',
    ansp: {
      heading: 'Value for ANSPs',
      content: 'Effective training is critical to successful system implementation and ongoing operational safety. We design competency-based training programmes that prepare your personnel for new systems and procedures while maintaining regulatory compliance. Our approach integrates human factors principles throughout the training lifecycle.',
    },
    suppliers: {
      heading: 'Value for Suppliers',
      content: 'Training is often a contractual deliverable that requires specialist expertise. We support suppliers in developing training solutions that meet ANSP expectations and regulatory requirements. Our instructional design expertise ensures training materials are effective and professionally presented.',
    },
    airlines: {
      heading: 'Value for Airlines & Airport Operators',
      content: 'Changes to ATM systems and procedures require corresponding updates to airline and airport operator training. We help ensure your teams understand new system capabilities and procedures, enabling you to maximise the benefits of ATM modernisation initiatives.',
    },
  },
  {
    id: 'stakeholder',
    title: 'Project & Stakeholder Management',
    ansp: {
      heading: 'Value for ANSPs',
      content: 'Aviation projects involve diverse stakeholders with varying interests and requirements. We provide expert project management and stakeholder engagement support that keeps complex initiatives on track while maintaining collaborative relationships. Our experienced team understands the unique dynamics of the aviation industry.',
    },
    suppliers: {
      heading: 'Value for Suppliers',
      content: 'Navigating ANSP stakeholder landscapes can be challenging. We help suppliers understand and engage effectively with operational, technical, and regulatory stakeholders. Our facilitation skills help build the relationships needed for successful project delivery.',
    },
    airlines: {
      heading: 'Value for Airlines & Airport Operators',
      content: 'Your voice matters in ATM modernisation projects. We ensure airline and airport operator perspectives are represented effectively in project governance and decision-making. Our stakeholder management approach builds constructive partnerships between all aviation community members.',
    },
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        backgroundImage={servicesHero}
        title="Our Services"
        subtitle="Comprehensive ATM consultancy tailored to your needs"
        size="small"
      />

      {/* Services Sections */}
      {services.map((service, index) => (
        <section key={service.id} id={service.id} className="scroll-mt-20">
          {/* Service Header Band */}
          <div className="service-header-band py-16 md:py-20">
            <div className="container-max mx-auto px-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center font-heading">
                {service.title}
              </h2>
            </div>
          </div>

          {/* Value for ANSPs */}
          <div className="bg-sky-light py-16 md:py-20">
            <div className="container-max mx-auto px-6">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elevated bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-3xl text-primary font-bold">ANSP</span>
                      </div>
                      <p className="text-muted-foreground">Air Navigation Service Providers</p>
                    </div>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-6 font-heading">
                    {service.ansp.heading}
                  </h3>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    {service.ansp.content}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Value for Suppliers */}
          <div className="bg-background py-16 md:py-20">
            <div className="container-max mx-auto px-6">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? '' : 'lg:flex-row-reverse'}`}>
                <div className={`${index % 2 === 0 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elevated bg-gradient-to-br from-secondary/50 to-muted/50 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-2xl text-primary font-bold">SUP</span>
                      </div>
                      <p className="text-muted-foreground">Technology Suppliers</p>
                    </div>
                  </div>
                </div>
                <div className={`${index % 2 === 0 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-6 font-heading">
                    {service.suppliers.heading}
                  </h3>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    {service.suppliers.content}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Value for Airlines & Airport Operators */}
          <div className="bg-sky-light py-16 md:py-20">
            <div className="container-max mx-auto px-6">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elevated bg-gradient-to-br from-accent/40 to-primary/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-2xl text-primary font-bold">AIR</span>
                      </div>
                      <p className="text-muted-foreground">Airlines & Airport Operators</p>
                    </div>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-6 font-heading">
                    {service.airlines.heading}
                  </h3>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    {service.airlines.content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </Layout>
  );
};

export default Services;
