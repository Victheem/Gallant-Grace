import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import interiorImage from '@/assets/why-choose-interior.jpg';

const features = [
  {
    number: '1',
    title: 'Wide Range of Properties',
    description:
      'From cozy apartments to luxury villas, we have something for every lifestyle and budget in Abuja.',
  },
  {
    number: '2',
    title: 'Trusted & Experienced Agents',
    description:
      'Our team of professionals is dedicated to finding you the best deal with integrity and expertise.',
  },
  {
    number: '3',
    title: 'Transparent & Secure Process',
    description:
      'No hidden fees or surprises. We guide you through every step with full transparency.',
  },
];

const WhyChooseUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side – Image with testimonial overlay */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src={interiorImage}
                alt="Modern luxury interior"
                className="w-full h-[350px] md:h-[420px] object-cover"
              />
            </div>

            {/* Floating testimonial card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -4 }}
              className="absolute -bottom-6 left-4 right-4 md:left-6 md:right-auto md:max-w-[280px] bg-card rounded-xl p-5 shadow-card-hover"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="text-foreground font-medium text-sm leading-relaxed mb-3">
                "Best agency we've ever worked with. Professional, transparent, and truly dedicated."
              </p>

              <p className="text-muted-foreground text-xs font-medium">
                — The Andersons
              </p>
            </motion.div>
          </motion.div>

          {/* Right Side – Heading + numbered list */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-10"
            >
              Why Choose{' '}
              <span className="text-primary">Gallant Grace</span> Properties?
            </motion.h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.number}
                  variants={itemVariants}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-5 items-start group cursor-default"
                >
                  {/* Number circle */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {feature.number}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
