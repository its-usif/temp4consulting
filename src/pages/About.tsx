import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { Mail, Phone } from 'lucide-react';
import aboutAircraft from '@/assets/about-aircraft.jpg';
import heroClouds from '@/assets/hero-clouds.jpg';

const founders = [
  {
    name: 'John Mitchell',
    role: 'Managing Partner',
    bio: `John brings over 25 years of experience in air traffic management, having held senior operational and management positions across Europe. His expertise spans the full lifecycle of ATM system implementation, from initial concept development through to operational deployment. John has led numerous ANSP transformation programmes and has been instrumental in developing industry-leading approaches to managing the human aspects of change in safety-critical environments.`,
    email: 'john.mitchell@temp4consulting.com',
    phone: '+44 (0) 123 456 7891',
  },
  {
    name: 'Sarah Thompson',
    role: 'Partner - Human Factors',
    bio: `Sarah is a recognized expert in aviation human factors with a particular focus on competency development and training design. With a background in operational air traffic control and subsequent specialization in human performance, she has advised regulators and ANSPs globally on best practices for managing human factors through change. Sarah has authored numerous guidance documents and contributed to ICAO and EUROCONTROL publications on human performance in ATM.`,
    email: 'sarah.thompson@temp4consulting.com',
    phone: '+44 (0) 123 456 7892',
  },
  {
    name: 'David Chen',
    role: 'Partner - Technical Operations',
    bio: `David combines deep technical knowledge of ATM systems with hands-on operational experience. Having worked as both an air traffic controller and system engineer, he provides unique insights into the practical challenges of implementing technical change while maintaining operational excellence. David specializes in developing CONOPS documentation and has supported multiple major airport and en-route modernization projects across the Asia-Pacific and European regions.`,
    email: 'david.chen@temp4consulting.com',
    phone: '+44 (0) 123 456 7893',
  },
];

const About = () => {
  return (
    <Layout>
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
                  <strong className="text-foreground">Temp 4 Consulting LLP</strong> is a specialized Air Traffic Management consultancy focusing on the operational, human, and safety aspects of change within the aviation industry.
                </p>
                <p>
                  We support Air Navigation Service Providers (ANSPs), regulators, and airport operators throughout the complete change lifecycle — from initial Concept of Operations development through transition planning and into operational deployment.
                </p>
                <p>
                  Our approach is grounded in practical operational experience. We understand that successful ATM system implementation requires more than technical competence — it demands careful attention to human factors, comprehensive stakeholder engagement, and rigorous safety assurance.
                </p>
                <p>
                  Whether you're implementing a new ATM system, restructuring airspace, or managing organizational transformation, our team brings the expertise needed to navigate complexity and deliver results.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src={aboutAircraft}
                  alt="Aircraft silhouette in dramatic sunset clouds"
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
