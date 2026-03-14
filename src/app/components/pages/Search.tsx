import { useState } from 'react';
import { Link } from 'react-router';
import { Search as SearchIcon, Filter, MapPin, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { mockColonies } from '../../lib/mockData';
import { StarRating } from '../StarRating';
import { motion } from 'motion/react';

export function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedBhk, setSelectedBhk] = useState<string[]>([]);
  const [gatedOnly, setGatedOnly] = useState(false);
  const [petFriendly, setPetFriendly] = useState(false);
  const [nearMetro, setNearMetro] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const cities = ['all', ...new Set(mockColonies.map(c => c.city))];

  const filteredColonies = mockColonies.filter(colony => {
    const matchesSearch = colony.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         colony.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         colony.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'all' || colony.city === selectedCity;
    
    const matchesBhk = selectedBhk.length === 0 || 
                       selectedBhk.some(bhk => colony.bhkTypes.includes(bhk));
    
    const matchesGated = !gatedOnly || colony.gatedSociety;
    const matchesPet = !petFriendly || colony.isPetFriendly;
    const matchesMetro = !nearMetro || colony.nearMetro;
    const matchesRating = colony.overallRating >= minRating;

    return matchesSearch && matchesCity && matchesBhk && matchesGated && 
           matchesPet && matchesMetro && matchesRating;
  });

  const handleBhkToggle = (bhk: string) => {
    setSelectedBhk(prev =>
      prev.includes(bhk) ? prev.filter(b => b !== bhk) : [...prev, bhk]
    );
  };

  const clearFilters = () => {
    setSelectedCity('all');
    setSelectedBhk([]);
    setGatedOnly(false);
    setPetFriendly(false);
    setNearMetro(false);
    setMinRating(0);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* City Filter */}
      <div>
        <Label className="mb-2 block">City</Label>
        <Select value={selectedCity} onValueChange={setSelectedCity}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {cities.map(city => (
              <SelectItem key={city} value={city}>
                {city === 'all' ? 'All Cities' : city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* BHK Filter */}
      <div>
        <Label className="mb-2 block">Property Type</Label>
        <div className="space-y-2">
          {['1BHK', '2BHK', '3BHK', '4BHK', '5BHK'].map(bhk => (
            <div key={bhk} className="flex items-center space-x-2">
              <Checkbox
                id={bhk}
                checked={selectedBhk.includes(bhk)}
                onCheckedChange={() => handleBhkToggle(bhk)}
              />
              <Label htmlFor={bhk} className="cursor-pointer">{bhk}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Features Filter */}
      <div>
        <Label className="mb-2 block">Features</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="gated"
              checked={gatedOnly}
              onCheckedChange={(checked) => setGatedOnly(checked as boolean)}
            />
            <Label htmlFor="gated" className="cursor-pointer">Gated Society</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="pet"
              checked={petFriendly}
              onCheckedChange={(checked) => setPetFriendly(checked as boolean)}
            />
            <Label htmlFor="pet" className="cursor-pointer">Pet Friendly</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="metro"
              checked={nearMetro}
              onCheckedChange={(checked) => setNearMetro(checked as boolean)}
            />
            <Label htmlFor="metro" className="cursor-pointer">Near Metro</Label>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <Label className="mb-2 block">Minimum Rating</Label>
        <Select value={minRating.toString()} onValueChange={(v) => setMinRating(Number(v))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any Rating</SelectItem>
            <SelectItem value="3">3+ Stars</SelectItem>
            <SelectItem value="4">4+ Stars</SelectItem>
            <SelectItem value="4.5">4.5+ Stars</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" onClick={clearFilters} className="w-full">
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Find Your Perfect Colony</h1>
          
          {/* Search Bar */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by colony name, area, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden">
                  <Filter className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <Card className="p-6 sticky top-24 border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg">Filters</h2>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <FilterContent />
            </Card>
          </aside>

          {/* Results */}
          <div className="flex-1">
            {/* Active Filters */}
            {(selectedCity !== 'all' || selectedBhk.length > 0 || gatedOnly || petFriendly || nearMetro || minRating > 0) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCity !== 'all' && (
                  <Badge variant="secondary" className="gap-2">
                    {selectedCity}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCity('all')} />
                  </Badge>
                )}
                {selectedBhk.map(bhk => (
                  <Badge key={bhk} variant="secondary" className="gap-2">
                    {bhk}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => handleBhkToggle(bhk)} />
                  </Badge>
                ))}
                {gatedOnly && (
                  <Badge variant="secondary" className="gap-2">
                    Gated Society
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setGatedOnly(false)} />
                  </Badge>
                )}
                {petFriendly && (
                  <Badge variant="secondary" className="gap-2">
                    Pet Friendly
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setPetFriendly(false)} />
                  </Badge>
                )}
                {nearMetro && (
                  <Badge variant="secondary" className="gap-2">
                    Near Metro
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setNearMetro(false)} />
                  </Badge>
                )}
              </div>
            )}

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Found <span className="font-bold text-foreground">{filteredColonies.length}</span> colonies
              </p>
            </div>

            {/* Colonies Grid */}
            {filteredColonies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredColonies.map((colony, index) => (
                  <motion.div
                    key={colony.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link to={`/colony/${colony.id}`}>
                      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border h-full">
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={colony.image}
                            alt={colony.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                          {colony.featured && (
                            <div className="absolute top-4 right-4">
                              <Badge className="bg-accent text-white">Featured</Badge>
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="font-bold text-lg mb-2">{colony.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-4 h-4" />
                            {colony.area}, {colony.city}
                          </div>
                          <div className="flex items-center justify-between mb-3">
                            <StarRating rating={colony.overallRating} size="sm" />
                            <span className="text-sm text-muted-foreground">
                              {colony.totalReviews} reviews
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {colony.gatedSociety && (
                              <Badge variant="outline" className="text-xs">Gated</Badge>
                            )}
                            {colony.isPetFriendly && (
                              <Badge variant="outline" className="text-xs">Pet Friendly</Badge>
                            )}
                            {colony.nearMetro && (
                              <Badge variant="outline" className="text-xs">Metro</Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <span className="text-sm font-medium text-primary">{colony.priceRange}</span>
                            <span className="text-sm text-muted-foreground">{colony.bhkTypes.join(', ')}</span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center border-border border-dashed">
                <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-bold text-xl mb-2">No colonies found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search query
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
