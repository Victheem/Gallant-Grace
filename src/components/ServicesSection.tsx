import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import PropertyCard from './PropertyCard';
import { properties as allProperties, propertyTypes, roomOptions } from '@/data/properties';


const priceOptions = [
  { label: 'Min Price', value: '' },
  { label: '$100,000', value: '100000' },
  { label: '$200,000', value: '200000' },
  { label: '$500,000', value: '500000' },
  { label: '$1,000,000', value: '1000000' },
  { label: '$2,000,000', value: '2000000' },
];

const maxPriceOptions = [
  { label: 'Max Price', value: '' },
  { label: '$500,000', value: '500000' },
  { label: '$1,000,000', value: '1000000' },
  { label: '$2,000,000', value: '2000000' },
  { label: '$5,000,000', value: '5000000' },
  { label: '$10,000,000', value: '10000000' },
];

const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState<string>('sale');
  const [propertyType, setPropertyType] = useState('');
  const [status, setStatus] = useState('');
  const [rooms, setRooms] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const filteredProperties = allProperties.filter((property) => {
    if (property.status === 'archived' || property.status === 'sold') return false;

    // Tab filter
    if (activeTab === 'land') {
      if (property.type !== 'Land') return false;
    } else if (activeTab !== 'all') {
      if (property.status !== activeTab) return false;
    }

    // Search filters
    if (propertyType && propertyType !== 'all types' && property.type.toLowerCase() !== propertyType) return false;
    if (status && property.status !== status) return false;
    if (rooms && rooms !== 'any' && property.rooms !== parseInt(rooms)) return false;
    if (minPrice && property.price < parseInt(minPrice)) return false;
    if (maxPrice && property.price > parseInt(maxPrice)) return false;

    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            OUR SERVICES
          </h2>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-lg shadow-card p-4 md:p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-3">
            <Select value={propertyType || undefined} onValueChange={setPropertyType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((type) => (
                  <SelectItem key={type} value={type.toLowerCase()}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={status || undefined} onValueChange={setStatus}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
              </SelectContent>
            </Select>

            <Select value={rooms || undefined} onValueChange={setRooms}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Rooms" />
              </SelectTrigger>
              <SelectContent>
                {roomOptions.map((room) => (
                  <SelectItem key={room} value={room.toLowerCase()}>
                    {room === 'Any' ? 'Any Rooms' : `${room} Rooms`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={minPrice || undefined} onValueChange={setMinPrice}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Min Price" />
              </SelectTrigger>
              <SelectContent>
                {priceOptions.map((opt) => (
                  <SelectItem key={opt.value || 'any-min'} value={opt.value || 'any'}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={maxPrice || undefined} onValueChange={setMaxPrice}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Max Price" />
              </SelectTrigger>
              <SelectContent>
                {maxPriceOptions.map((opt) => (
                  <SelectItem key={opt.value || 'any-max'} value={opt.value || 'any'}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button className="gradient-orange text-primary-foreground gap-2 px-6">
              <Search className="w-4 h-4" />
              Search
            </Button>
          </div>

          <div className="flex justify-end mt-3">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-primary hover:underline font-medium transition-colors"
            >
              Advanced Search
            </button>
          </div>
        </motion.div>

        {/* Property Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full max-w-md bg-transparent border-b rounded-none p-0 mb-8">
            <TabsTrigger
              value="sale"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-semibold transition-all duration-300"
            >
              For Sale
            </TabsTrigger>
            <TabsTrigger
              value="rent"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-semibold transition-all duration-300"
            >
              For Rent
            </TabsTrigger>
            <TabsTrigger
              value="land"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-semibold transition-all duration-300"
            >
              Land
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              key={activeTab}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProperties.slice(0, 3).map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </motion.div>

            {filteredProperties.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-muted-foreground text-lg">
                  No properties found in this category.
                </p>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ServicesSection;
