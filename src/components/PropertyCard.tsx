import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Bed, Bath, Square, Eye } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Property } from '@/types';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const statusConfig = {
  sale: {
    label: 'FOR SALE',
    className: 'bg-primary text-primary-foreground',
  },
  rent: {
    label: 'FOR RENT',
    className: 'bg-accent text-accent-foreground',
  },
  sold: {
    label: 'SOLD',
    className: 'bg-muted text-muted-foreground',
  },
  archived: {
    label: 'ARCHIVED',
    className: 'bg-muted text-muted-foreground opacity-60',
  },
};

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  const config = statusConfig[property.status];
  const isSold = property.status === 'sold' || property.status === 'archived';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <Card className={cn(
        'group overflow-hidden border-0 shadow-card transition-all duration-500 hover:shadow-card-hover',
        isSold && 'opacity-75'
      )}>
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={property.image}
            alt={property.title}
            className={cn(
              'w-full h-full object-cover transition-transform duration-700',
              !isSold && 'group-hover:scale-110'
            )}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Status Badge */}
          <Badge className={cn('absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wide', config.className)}>
            {config.label}
          </Badge>

          {/* Quick View Button */}
          {!isSold && (
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <Button
                variant="secondary"
                size="sm"
                className="gap-2"
                asChild
              >
                <Link to={`/properties/${property.id}`}>
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Content */}
        <CardContent className="p-5">
          {/* Price */}
          <p className={cn(
            'font-display text-xl font-bold mb-2',
            isSold ? 'text-muted-foreground line-through' : 'text-primary'
          )}>
            {property.priceLabel || `$${property.price.toLocaleString()}`}
          </p>

          {/* Title */}
          <h3 className="font-semibold text-foreground text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors duration-300">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-muted-foreground text-sm">
            {property.rooms && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4" />
                <span>{property.rooms} Beds</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            {property.size && (
              <div className="flex items-center gap-1.5">
                <Square className="w-4 h-4" />
                <span>{property.size}</span>
              </div>
            )}
          </div>
        </CardContent>

        {/* Footer */}
        <CardFooter className="p-5 pt-0">
          <Button
            className={cn(
              'w-full transition-all duration-300',
              isSold
                ? 'bg-muted text-muted-foreground cursor-not-allowed'
                : 'gradient-orange text-primary-foreground hover:opacity-90 hover:scale-[1.02]'
            )}
            disabled={isSold}
            asChild={!isSold}
          >
            {isSold ? (
              <span>No Longer Available</span>
            ) : (
              <Link to={`/properties/${property.id}`}>View Property</Link>
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default PropertyCard;
