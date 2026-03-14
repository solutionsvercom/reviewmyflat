import { useState } from 'react';
import { Check, X, Search, ArrowRight } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { mockColonies } from '../../lib/mockData';
import { StarRating } from '../StarRating';
import { Badge } from '../ui/badge';
import { motion } from 'motion/react';

export function Compare() {
  const [colony1, setColony1] = useState<string>('');
  const [colony2, setColony2] = useState<string>('');

  const selectedColony1 = mockColonies.find(c => c.id === colony1);
  const selectedColony2 = mockColonies.find(c => c.id === colony2);

  const comparisonRows = [
    { label: 'Overall Rating', key: 'overallRating' as const },
    { label: 'Price Range', key: 'priceRange' as const },
    { label: 'Total Reviews', key: 'totalReviews' as const },
    { label: 'Safety Score', getValue: (c: typeof mockColonies[0]) => `${c.scorecard.safety}/100` },
    { label: 'Connectivity Score', getValue: (c: typeof mockColonies[0]) => `${c.scorecard.connectivity}/100` },
    { label: 'Investment Score', getValue: (c: typeof mockColonies[0]) => `${c.investmentScore}/10` },
    { label: 'Construction Quality', getValue: (c: typeof mockColonies[0]) => c.ratings.construction.toFixed(1) },
    { label: 'Maintenance', getValue: (c: typeof mockColonies[0]) => c.ratings.maintenance.toFixed(1) },
    { label: 'Amenities', getValue: (c: typeof mockColonies[0]) => c.ratings.amenities.toFixed(1) },
    { label: 'Women Safety', getValue: (c: typeof mockColonies[0]) => c.ratings.womenSafety.toFixed(1) },
    { label: 'Family Friendly', getValue: (c: typeof mockColonies[0]) => c.ratings.familyFriendly.toFixed(1) },
    { label: 'Pet Friendly', getValue: (c: typeof mockColonies[0]) => c.isPetFriendly ? 'Yes' : 'No' },
    { label: 'Near Metro', getValue: (c: typeof mockColonies[0]) => c.nearMetro ? 'Yes' : 'No' },
    { label: 'Gated Society', getValue: (c: typeof mockColonies[0]) => c.gatedSociety ? 'Yes' : 'No' },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Compare Colonies</h1>
          <p className="text-muted-foreground text-lg">
            Make informed decisions by comparing properties side-by-side
          </p>
        </div>

        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Colony 1 */}
          <Card className="p-6 border-border">
            <h3 className="font-bold text-lg mb-4">Select First Colony</h3>
            <Select value={colony1} onValueChange={setColony1}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a colony..." />
              </SelectTrigger>
              <SelectContent>
                {mockColonies.map((colony) => (
                  <SelectItem key={colony.id} value={colony.id}>
                    {colony.name} - {colony.city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedColony1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4"
              >
                <img
                  src={selectedColony1.image}
                  alt={selectedColony1.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h4 className="font-bold text-xl mb-2">{selectedColony1.name}</h4>
                <p className="text-muted-foreground text-sm mb-3">
                  {selectedColony1.area}, {selectedColony1.city}
                </p>
                <StarRating rating={selectedColony1.overallRating} />
              </motion.div>
            )}
          </Card>

          {/* Colony 2 */}
          <Card className="p-6 border-border">
            <h3 className="font-bold text-lg mb-4">Select Second Colony</h3>
            <Select value={colony2} onValueChange={setColony2}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a colony..." />
              </SelectTrigger>
              <SelectContent>
                {mockColonies.map((colony) => (
                  <SelectItem key={colony.id} value={colony.id}>
                    {colony.name} - {colony.city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedColony2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4"
              >
                <img
                  src={selectedColony2.image}
                  alt={selectedColony2.name}
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <h4 className="font-bold text-xl mb-2">{selectedColony2.name}</h4>
                <p className="text-muted-foreground text-sm mb-3">
                  {selectedColony2.area}, {selectedColony2.city}
                </p>
                <StarRating rating={selectedColony2.overallRating} />
              </motion.div>
            )}
          </Card>
        </div>

        {/* Comparison Table */}
        {selectedColony1 && selectedColony2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="overflow-hidden border-border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-4 font-bold">Feature</th>
                      <th className="text-center p-4 font-bold">{selectedColony1.name}</th>
                      <th className="text-center p-4 font-bold">{selectedColony2.name}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, index) => {
                      const value1 = row.getValue ? row.getValue(selectedColony1) : selectedColony1[row.key as keyof typeof selectedColony1];
                      const value2 = row.getValue ? row.getValue(selectedColony2) : selectedColony2[row.key as keyof typeof selectedColony2];

                      return (
                        <tr key={row.label} className={index % 2 === 0 ? 'bg-card' : 'bg-muted/30'}>
                          <td className="p-4 font-medium">{row.label}</td>
                          <td className="p-4 text-center">
                            {typeof value1 === 'number' && row.label.includes('Rating') ? (
                              <div className="flex justify-center">
                                <StarRating rating={value1} size="sm" />
                              </div>
                            ) : (
                              <span className="font-semibold">{value1?.toString()}</span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            {typeof value2 === 'number' && row.label.includes('Rating') ? (
                              <div className="flex justify-center">
                                <StarRating rating={value2} size="sm" />
                              </div>
                            ) : (
                              <span className="font-semibold">{value2?.toString()}</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Pros & Cons Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <Card className="p-6 border-border">
                <h3 className="font-bold text-lg mb-4">{selectedColony1.name} - Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Overall Rating: {selectedColony1.overallRating}/5</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Safety Score: {selectedColony1.scorecard.safety}/100</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{selectedColony1.totalReviews} verified reviews</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border">
                <h3 className="font-bold text-lg mb-4">{selectedColony2.name} - Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Overall Rating: {selectedColony2.overallRating}/5</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Safety Score: {selectedColony2.scorecard.safety}/100</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{selectedColony2.totalReviews} verified reviews</span>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!selectedColony1 && !selectedColony2 && (
          <Card className="p-12 text-center border-border border-dashed">
            <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-bold text-xl mb-2">Select Colonies to Compare</h3>
            <p className="text-muted-foreground">
              Choose two colonies from the dropdowns above to see a detailed comparison
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
