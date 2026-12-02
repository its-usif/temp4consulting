import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, Plane, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroClouds from '@/assets/hero-clouds.jpg';
import { Seo } from '@/components/Seo';

const highlights = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Ensuring aviation safety through rigorous change management processes.',
  },
  {
    icon: Users,
    title: 'Human Factors',
    description: 'Focusing on the human aspects of operational transitions.',
  },
  {
    icon: Plane,
    title: 'ATM Expertise',
    description: 'Deep knowledge of Air Traffic Management systems and operations.',
  },
  {
    icon: Target,
    title: 'Results Driven',
    description: 'Delivering measurable outcomes for ANSPs and regulators.',
  },
];

const Index = () => {
  return (
    <Layout>
      <Seo
        title="Air Traffic Management Consultancy"
        description="Operational ATM consultancy for ANSPs, regulators, suppliers and airport operators, covering CONOPS, requirements, transition, training and stakeholder management."
        path="/"
      />
      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroClouds}
        title="Looking for bespoke ATM expertise?"
        subtitle="Find it with temp4 Consulting LLP"
        size="large"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="secondary" className="font-medium">
            <Link to="/services">
              Explore Our Services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="hero" className="font-medium">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </HeroSection>

      {/* Highlights Section */}
      <section className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="text-center mb-12">
            <h2 className="gradient-text mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Bringing decades of operational ATM experience to support your aviation projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="card-elevated p-6 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-sky-light">
        <div className="container-max mx-auto text-center">
          <h2 className="mb-4">Planning a Complex ATM Change?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Talk to us about system requirements, operational transition, competency support or stakeholder alignment.
          </p>
          <Button asChild size="lg" className="btn-primary-custom">
            <Link to="/contact">
              Contact Us Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
