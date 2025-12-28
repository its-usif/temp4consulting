import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FileText, RefreshCw, GraduationCap, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import servicesHero from '@/assets/services-hero.jpg';

const services = [
  {
    id: 'specifications',
    icon: FileText,
    title: 'ATM System Specifications and CONOPS',
    description: `We develop comprehensive Concept of Operations (CONOPS) documentation and detailed system specifications that bridge the gap between operational requirements and technical implementation. Our approach ensures that all stakeholder perspectives are captured and that specifications are both operationally valid and technically achievable.`,
    points: [
      'Operational requirements capture and analysis',
      'CONOPS development aligned with ICAO and EUROCONTROL guidelines',
      'Functional and performance specification development',
      'Gap analysis and feasibility assessments',
      'Stakeholder workshops and validation exercises',
    ],
  },
  {
    id: 'transition',
    icon: RefreshCw,
    title: 'Transition and Change Management',
    description: `Managing change in safety-critical aviation environments requires specialized expertise. We provide comprehensive transition planning and change management support that ensures operational continuity while achieving transformation objectives. Our methodology addresses technical, operational, and organizational dimensions of change.`,
    points: [
      'Transition strategy and roadmap development',
      'Operational risk assessment and mitigation planning',
      'Change impact analysis and readiness assessment',
      'Cutover planning and contingency preparation',
      'Post-implementation review and optimization',
    ],
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training Design and Competency Support',
    description: `Effective training is critical to successful system implementation and operational safety. We design competency-based training programmes that prepare personnel for new systems and procedures while maintaining compliance with regulatory requirements. Our approach integrates human factors principles throughout the training lifecycle.`,
    points: [
      'Training needs analysis and competency mapping',
      'Curriculum design and courseware development',
      'Simulator scenario development',
      'Assessor and instructor qualification',
      'Competency assessment framework development',
    ],
  },
  {
    id: 'stakeholder',
    icon: Users,
    title: 'Project & Stakeholder Management',
    description: `Aviation projects involve diverse stakeholders with varying interests and requirements. We provide expert project management and stakeholder engagement support that keeps complex initiatives on track while maintaining collaborative relationships. Our experienced team understands the unique dynamics of the aviation industry.`,
    points: [
      'Project governance and methodology setup',
      'Stakeholder identification and engagement planning',
      'Cross-functional coordination and communication',
      'Risk and issue management',
      'Benefits realization tracking and reporting',
    ],
  },
];

const Services = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <Layout>
      {/* Hero */}
      <HeroSection
        backgroundImage={servicesHero}
        title="Our Services"
        subtitle="Comprehensive ATM consultancy tailored to your needs"
        size="small"
      />

      {/* Services Overview */}
      <section className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="text-center mb-12">
            <h2 className="gradient-text mb-4">What We Offer</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Our services cover the full spectrum of ATM operational change, from initial concept development through to successful operational deployment and beyond.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`lg:col-span-4 ${index % 2 === 1 ? 'lg:col-start-9' : ''}`}>
                    <div className="card-elevated p-6 text-center lg:text-left">
                      <div className="w-16 h-16 mx-auto lg:mx-0 mb-4 rounded-full bg-accent flex items-center justify-center">
                        <service.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">{service.title}</h3>
                    </div>
                  </div>

                  <div className={`lg:col-span-8 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="bg-card rounded-lg p-6 md:p-8 shadow-soft">
                      <p className="text-foreground/80 leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="border-t border-border pt-6">
                        <h4 className="font-semibold mb-4 text-primary">Key Deliverables</h4>
                        <ul className="space-y-2">
                          {service.points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-foreground/80">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-sky-light">
        <div className="container-max mx-auto text-center">
          <h2 className="mb-4">Need Specialist Support?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Every project is unique. Contact us to discuss how we can tailor our services to meet your specific requirements.
          </p>
          <Button asChild size="lg" className="btn-primary-custom">
            <Link to="/contact">
              Discuss Your Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
