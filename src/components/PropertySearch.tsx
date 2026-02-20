import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PropertyFilter, PropertyStatus } from '@/types';
import { propertyTypes } from '@/data/properties';
import { getStatusOptions } from '@/services/cms';
import { cn } from '@/lib/utils';

interface PropertySearchProps {
  onSearch: (filters: PropertyFilter) => void;
  className?: string;
}

const PropertySearch = ({ onSearch, className }: PropertySearchProps) => {
  const [filters, setFilters] = useState<PropertyFilter>({
    type: '',
    status: '',
    search: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const statusOptions = useMemo(() => getStatusOptions(), []);

  const handleFilterChange = (key: keyof PropertyFilter, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    // Auto-search on filter change
    onSearch(newFilters);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const clearFilters = () => {
    const cleared: PropertyFilter = { type: '', status: '', search: '' };
    setFilters(cleared);
    onSearch(cleared);
  };

  const hasActiveFilters = filters.type || filters.status || filters.search;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('bg-card rounded-lg shadow-card p-4 md:p-6', className)}
    >
      <form onSubmit={handleSearchSubmit}>
        {/* Main Search Row */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, location, or type..."
              value={filters.search || ''}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Status Quick Filter */}
          <div className="flex gap-2">
            {statusOptions.slice(0, 4).map((option) => (
              <Button
                key={option.value}
                type="button"
                variant={filters.status === option.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterChange('status', option.value as PropertyStatus | 'available' | '')}
                className={cn(
                  'transition-all duration-300',
                  filters.status === option.value && 'gradient-orange text-primary-foreground'
                )}
              >
                {option.label}
              </Button>
            ))}
          </div>

          {/* Toggle Filters */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Expanded Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col md:flex-row gap-4 mt-4 pt-4 border-t">
                {/* Property Type */}
                <div className="flex-1">
                  <Select
                    value={filters.type || undefined}
                    onValueChange={(value) => handleFilterChange('type', value)}
                  >
                    <SelectTrigger className="w-full">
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
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 flex justify-between items-center"
          >
            <span className="text-sm text-muted-foreground">
              Filters applied
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-destructive hover:text-destructive gap-1"
            >
              <X className="w-3 h-3" />
              Clear all
            </Button>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
};

export default PropertySearch;
