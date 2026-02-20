import { Link } from 'react-router-dom';
import { CheckCircle, Users, Award, Building } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import featuredImage from '@/assets/featured-property.jpg';

const stats = [
  { icon: Building, label: 'Properties Sold', value: '500+' },
  { icon: Users, label: 'Happy Clients', value: '1200+' },
  { icon: Award, label: 'Years Experience', value: '15+' },
];

const values = [
  'Integrity in all our dealings',
  'Excellence in property development',
  'Customer-centric approach',
  'Transparency and accountability',
  'Innovation in real estate solutions',
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-secondary/10 to-primary/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              About <span className="text-primary">Gallant Grace</span> Properties
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Your trusted partner in finding the perfect property in Abuja. 
              We are committed to delivering exceptional real estate services with integrity and professionalism.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-secondary-foreground">
                <stat.icon className="w-10 h-10 mx-auto mb-3 opacity-80" />
                <div className="text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-secondary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Image */}
            <div className="flex-1">
              <div className="relative rounded-lg overflow-hidden shadow-card-hover">
                <img
                  src={featuredImage}
                  alt="Gallant Grace Properties"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-6">
              <h2 className="font-display text-3xl font-bold text-foreground">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Gallant Grace Properties Limited is a leading real estate development and investment 
                company in Abuja, Nigeria. Established with a vision to transform the real estate 
                landscape, we have consistently delivered high-quality residential and commercial 
                properties that exceed our clients' expectations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of experienced professionals is dedicated to providing personalized service, 
                ensuring that every client finds their perfect property. Whether you're looking for a 
                luxurious family home, a modern apartment, or prime land for investment, we have the 
                expertise to guide you through every step of your real estate journey.
              </p>

              <div className="space-y-3 pt-4">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Our Core Values
                </h3>
                {values.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>

              <Button 
                className="gradient-orange text-primary-foreground hover:opacity-90 px-8"
                asChild
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-lg shadow-card">
              <h3 className="font-display text-2xl font-bold text-primary mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional real estate services that create lasting value for our clients, 
                while maintaining the highest standards of integrity, professionalism, and customer satisfaction.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-card">
              <h3 className="font-display text-2xl font-bold text-secondary mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and preferred real estate company in Nigeria, known for 
                delivering innovative property solutions and creating thriving communities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
