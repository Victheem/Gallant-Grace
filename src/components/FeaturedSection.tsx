import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import featuredImage from '@/assets/featured-property.jpg';

const FeaturedSection = () => {
  return (
    <section className="py-16 bg-card overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-6"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              <span className="text-primary">FEATURED</span> PROPERTIES
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 rounded-full gradient-purple flex items-center justify-center flex-shrink-0"
                >
                  <span className="text-secondary-foreground font-bold text-sm">GG</span>
                </motion.div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    About Gallant Grace Properties
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Gallant Grace Properties Limited is a leading real estate development and investment company in Abuja,
                    known to deliver high-quality residential and commercial properties and estates.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-3 pt-4"
            >
              {['Trusted Developers', 'Professional Service'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                className="gradient-orange text-primary-foreground hover:opacity-90 px-8"
                asChild
              >
                <Link to="/about">LEARN MORE</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-lg overflow-hidden shadow-card-hover"
            >
              <img
                src={featuredImage}
                alt="Featured Property Estate"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
