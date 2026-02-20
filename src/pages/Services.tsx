import { Home, Building2, Key, FileCheck, Briefcase, MapPin } from 'lucide-react';
import Layout from '@/components/Layout';

const services = [
  {
    icon: Home,
    title: 'Property Sales',
    description: 'We offer a wide selection of residential and commercial properties for sale across Abuja, from luxury villas to modern apartments.',
  },
  {
    icon: Key,
    title: 'Property Rentals',
    description: 'Find your perfect rental property with our extensive portfolio of apartments, houses, and commercial spaces available for lease.',
  },
  {
    icon: Building2,
    title: 'Property Development',
    description: 'We develop world-class residential estates and commercial complexes that meet international standards.',
  },
  {
    icon: FileCheck,
    title: 'Property Management',
    description: 'Professional property management services to maximize your investment returns while minimizing your stress.',
  },
  {
    icon: Briefcase,
    title: 'Investment Advisory',
    description: 'Expert guidance on real estate investment opportunities to help you make informed decisions.',
  },
  {
    icon: MapPin,
    title: 'Land Sales',
    description: 'Prime land plots in strategic locations across Abuja for residential or commercial development.',
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-secondary/10 to-primary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Comprehensive real estate solutions tailored to meet your needs. 
              From property sales to investment advisory, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group bg-card p-8 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 border border-transparent hover:border-primary/20"
              >
                <div className="w-16 h-16 rounded-full gradient-purple flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-purple">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-secondary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your real estate needs and let our team of experts guide you through the process.
          </p>
          <a 
            href="/contact"
            className="inline-block gradient-orange text-primary-foreground px-8 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
          >
            Contact Us Now
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
