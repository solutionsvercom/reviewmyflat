import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Star, Upload, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { mockColonies } from '../../lib/mockData';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { reviewAPI } from '../../lib/api';

export function WriteReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const colony = mockColonies.find(c => c.id === id);

  const [userType, setUserType] = useState<'Owner' | 'Tenant' | 'Visitor'>('Tenant');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [pros, setPros] = useState('');
  const [cons, setCons] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [ratings, setRatings] = useState({
    construction: 0,
    maintenance: 0,
    amenities: 0,
    security: 0,
    utilities: 0,
    connectivity: 0,
    valueForMoney: 0,
    neighbourhood: 0,
    womenSafety: 0,
    familyFriendly: 0,
  });

  if (!colony) {
    return <div>Colony not found</div>;
  }

  const handleRatingChange = (category: keyof typeof ratings, value: number) => {
    setRatings(prev => ({ ...prev, [category]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImages = Array.from(e.target.files);
      setImages(prev => [...prev, ...newImages].slice(0, 6)); // Max 6 images
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const allRatingsGiven = Object.values(ratings).every(r => r > 0);
    if (!allRatingsGiven) {
      toast.error('Please rate all categories');
      return;
    }

    if (content.length < 50) {
      toast.error('Review must be at least 50 characters');
      return;
    }

    if (!title.trim()) {
      toast.error('Please enter a review title');
      return;
    }

    setIsSubmitting(true);

    try {
      // Calculate average rating from all category ratings
      const averageRating = Object.values(ratings).reduce((sum, rating) => sum + rating, 0) / Object.values(ratings).length;
      
      // Use colony location
      const location = `${colony.area}, ${colony.city}`;

      await reviewAPI.create({
        title,
        description: content,
        rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal place
        location,
      });

      toast.success('Review submitted successfully!');
      setTimeout(() => {
        navigate(`/colony/${id}`);
      }, 1000);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  const RatingSelector = ({ label, category }: { label: string; category: keyof typeof ratings }) => (
    <div>
      <div className="flex justify-between items-center mb-2">
        <Label>{label}</Label>
        <span className="text-sm font-medium">{ratings[category]}/5</span>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => handleRatingChange(category, value)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-8 h-8 ${
                value <= ratings[category]
                  ? 'fill-accent text-accent'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Write a Review</h1>
            <p className="text-muted-foreground">
              Share your experience at <span className="font-medium text-foreground">{colony.name}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Type */}
            <Card className="p-6 border-border">
              <Label className="mb-3 block">I am a</Label>
              <RadioGroup value={userType} onValueChange={(v) => setUserType(v as typeof userType)}>
                <div className="flex gap-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Tenant" id="tenant" />
                    <Label htmlFor="tenant" className="cursor-pointer">Tenant</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Owner" id="owner" />
                    <Label htmlFor="owner" className="cursor-pointer">Owner</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Visitor" id="visitor" />
                    <Label htmlFor="visitor" className="cursor-pointer">Visitor</Label>
                  </div>
                </div>
              </RadioGroup>
            </Card>

            {/* Ratings */}
            <Card className="p-6 border-border">
              <h3 className="font-bold text-lg mb-6">Rate Your Experience</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <RatingSelector label="Construction Quality" category="construction" />
                <RatingSelector label="Maintenance & Cleanliness" category="maintenance" />
                <RatingSelector label="Amenities" category="amenities" />
                <RatingSelector label="Security & Safety" category="security" />
                <RatingSelector label="Water & Electricity" category="utilities" />
                <RatingSelector label="Traffic & Connectivity" category="connectivity" />
                <RatingSelector label="Value for Money" category="valueForMoney" />
                <RatingSelector label="Neighbourhood Vibe" category="neighbourhood" />
                <RatingSelector label="Women Safety" category="womenSafety" />
                <RatingSelector label="Family Friendliness" category="familyFriendly" />
              </div>
            </Card>

            {/* Review Details */}
            <Card className="p-6 border-border">
              <h3 className="font-bold text-lg mb-6">Review Details</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Review Title</Label>
                  <Input
                    id="title"
                    placeholder="Summarize your experience in one line"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-2"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="content">Detailed Review</Label>
                  <Textarea
                    id="content"
                    placeholder="Share your detailed experience... (minimum 50 characters)"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="mt-2 min-h-32"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {content.length}/50 characters
                  </p>
                </div>

                <div>
                  <Label htmlFor="pros">What did you like? (Comma separated)</Label>
                  <Input
                    id="pros"
                    placeholder="Great location, Good security, Well maintained"
                    value={pros}
                    onChange={(e) => setPros(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="cons">What could be better? (Comma separated)</Label>
                  <Input
                    id="cons"
                    placeholder="High maintenance, Traffic issues"
                    value={cons}
                    onChange={(e) => setCons(e.target.value)}
                    className="mt-2"
                  />
                </div>
              </div>
            </Card>

            {/* Media Upload */}
            <Card className="p-6 border-border">
              <h3 className="font-bold text-lg mb-4">Add Photos (Optional)</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload up to 6 images to support your review
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {images.map((image, index) => (
                  <div key={index} className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                    <img
                      src={URL.createObjectURL(image)}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1 bg-destructive text-white rounded-full hover:bg-destructive/80"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {images.length < 6 && (
                  <label className="aspect-square border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <span className="text-sm text-muted-foreground">Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </Card>

            {/* Submit */}
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(`/colony/${id}`)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-primary to-secondary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
