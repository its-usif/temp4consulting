import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { useState, useRef } from 'react';
import { Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import contactHero from '@/assets/contact-hero.jpg';
import emailjs from '@emailjs/browser';
import { Seo } from '@/components/Seo';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await emailjs.sendForm(
        'service_y83eh8v',
        'template_z9y38el',
        formRef.current!,
        '9Z2WAabycQzM0fVsd'
      );
      
      setIsSubmitted(true);
      formRef.current?.reset();
    } catch (err) {
      setError('Failed to send message. Please try again or contact us directly.');
      console.error('EmailJS error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <Seo
        title="Contact Temp 4 Consulting"
        description="Contact Temp 4 Consulting to discuss an air traffic management project, operational transition, training requirement or stakeholder challenge."
        path="/contact"
      />
      {/* Hero */}
      <HeroSection
        backgroundImage={contactHero}
        title="Get in Touch"
        subtitle="We'd love to hear from you. Let's discuss how we can help."
        size="small"
      />

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="gradient-text mb-6">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Whether you have a question about our services or want to discuss a potential project, we're here to help.
              </p>

              {isSubmitted ? (
                <div className="card-elevated p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">
                    Your message has been received. We'll get back to you shortly.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                      <p className="text-destructive text-sm">{error}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="from_name">
                        First Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="from_name"
                        name="from_name"
                        required
                        autoComplete="given-name"
                        maxLength={80}
                        placeholder="First name"
                        className="bg-card"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last_name">Last Name</Label>
                      <Input
                        id="last_name"
                        name="last_name"
                        autoComplete="family-name"
                        maxLength={80}
                        className="bg-card"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="from_email">
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="from_email"
                      name="from_email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      placeholder="name@company.com"
                      className="bg-card"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      minLength={10}
                      maxLength={5000}
                      placeholder="Tell us briefly about your project or question"
                      className="bg-card resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full btn-primary-custom"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="gradient-text mb-6">Contact Information</h2>
              <p className="text-muted-foreground mb-8">
                You can also reach us directly using the contact details below.
              </p>

              <div className="space-y-6">
                <div className="card-elevated p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:admin@temp4consulting.com"
                        className="text-primary hover:text-navy-medium transition-colors"
                      >
                        admin@temp4consulting.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="card-elevated p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a
                        href="tel:+16474986698"
                        className="text-primary hover:text-navy-medium transition-colors"
                      >
                        +1 (647) 498-6698
                      </a>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
