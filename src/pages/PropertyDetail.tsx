import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Square, Phone, MessageCircle, Heart, Share2 } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { properties, contactInfo } from '@/data/properties';
import { cn } from '@/lib/utils';

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">
            Property Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The property you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link to="/properties">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Properties
            </Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const statusColors = {
    sale: 'bg-sale',
    rent: 'bg-rent',
    land: 'bg-land',
  };

  const statusLabels = {
    sale: 'For Sale',
    rent: 'For Rent',
    land: 'Land',
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-muted/50 py-4">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-primary">Properties</Link>
            <span>/</span>
            <span className="text-foreground">{property.title}</span>
          </div>
        </div>
      </div>

      {/* Property Content */}
      <section className="py-8">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image */}
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                <span 
                  className={cn(
                    "absolute top-4 left-4 px-4 py-2 rounded text-sm font-semibold text-primary-foreground",
                    statusColors[property.status]
                  )}
                >
                  {statusLabels[property.status]}
                </span>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="icon" variant="secondary" className="rounded-full">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="secondary" className="rounded-full">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Title & Location */}
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{property.location}</span>
                </div>
              </div>

              {/* Features */}
              {property.status !== 'land' && (
                <div className="flex flex-wrap gap-6 py-4 border-y">
                  {property.rooms && (
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-secondary" />
                      <span className="font-medium">{property.rooms} Bedrooms</span>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-secondary" />
                      <span className="font-medium">{property.bathrooms} Bathrooms</span>
                    </div>
                  )}
                  {property.size && (
                    <div className="flex items-center gap-2">
                      <Square className="w-5 h-5 text-secondary" />
                      <span className="font-medium">{property.size}</span>
                    </div>
                  )}
                </div>
              )}

              {property.status === 'land' && property.size && (
                <div className="flex items-center gap-2 py-4 border-y">
                  <Square className="w-5 h-5 text-secondary" />
                  <span className="font-medium">Land Size: {property.size}</span>
                </div>
              )}

              {/* Description */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                  Description
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This property is located in one of Abuja's most sought-after neighborhoods, 
                  offering excellent accessibility to major roads, shopping centers, schools, 
                  and healthcare facilities. The area is known for its security, serene environment, 
                  and high-quality infrastructure.
                </p>
              </div>

              {/* Additional Info */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                  Property Details
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <span className="text-muted-foreground text-sm">Property Type</span>
                    <p className="font-semibold">{property.type}</p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <span className="text-muted-foreground text-sm">Status</span>
                    <p className="font-semibold capitalize">{statusLabels[property.status]}</p>
                  </div>
                  {property.size && (
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <span className="text-muted-foreground text-sm">Size</span>
                      <p className="font-semibold">{property.size}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-card rounded-lg shadow-card p-6 sticky top-24">
                <div className="text-center mb-6">
                  <span className="text-muted-foreground text-sm">Price</span>
                  <p className="font-display text-3xl font-bold text-primary">
                    {property.priceLabel || `$${property.price.toLocaleString()}`}
                  </p>
                </div>

                <div className="space-y-3">
                  <Button 
                    className="w-full gradient-orange text-primary-foreground hover:opacity-90"
                    asChild
                  >
                    <a href={`tel:${contactInfo.phone}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Call Agent
                    </a>
                  </Button>
                  
                  <Button 
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    asChild
                  >
                    <a 
                      href={`https://wa.me/${contactInfo.whatsapp}?text=Hi, I'm interested in: ${property.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>

                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/contact">
                      Schedule Viewing
                    </Link>
                  </Button>
                </div>

                <p className="text-center text-muted-foreground text-sm mt-4">
                  Contact our agents for more information
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PropertyDetail;
