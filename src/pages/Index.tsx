import Layout from '@/components/Layout';
import HeroSlider from '@/components/HeroSlider';
import ServicesSection from '@/components/ServicesSection';
import FeaturedSection from '@/components/FeaturedSection';
import WhyChooseUs from '@/components/WhyChooseUs';

const Index = () => {
  return (
    <Layout>
      <HeroSlider />
      <ServicesSection />
      <FeaturedSection />
      <WhyChooseUs />
    </Layout>
  );
};

export default Index;
