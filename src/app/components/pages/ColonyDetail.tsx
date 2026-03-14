import { useParams, Link } from 'react-router';
import { 
  MapPin, Share2, Heart, Star, TrendingUp, ThumbsUp, MessageCircle, 
  Upload, Shield, Users, Home, Zap, Car, Trees, School, Hospital,
  Bus, ShoppingCart, Wind, ArrowRight
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { mockColonies, mockReviews, mockQuestions } from '../../lib/mockData';
import { StarRating } from '../StarRating';
import { RatingBar } from '../RatingBar';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';
import { reviewAPI, Review as APIReview } from '../../lib/api';

export function ColonyDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [reviews, setReviews] = useState<any[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  
  const colony = mockColonies.find(c => c.id === id);
  const questions = mockQuestions.filter(q => q.colonyId === id);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        const apiReviews = await reviewAPI.getAll();
        // Map backend reviews to match frontend structure
        const mappedReviews = apiReviews.map((review: APIReview, index: number) => ({
          id: review._id,
          colonyId: id || '',
          userName: 'Anonymous User',
          userType: 'Tenant' as const,
          verified: false,
          rating: review.rating,
          title: review.title,
          content: review.description,
          pros: [],
          cons: [],
          images: [],
          date: new Date(review.createdAt).toISOString().split('T')[0],
          helpful: 0,
          categoryRatings: {
            construction: review.rating,
            maintenance: review.rating,
            amenities: review.rating,
            security: review.rating,
            utilities: review.rating,
            connectivity: review.rating,
            valueForMoney: review.rating,
            neighbourhood: review.rating,
            womenSafety: review.rating,
            familyFriendly: review.rating,
          },
        }));
        setReviews(mappedReviews);
      } catch (error) {
        console.error('Failed to fetch reviews:', error);
        // Fallback to mock reviews if API fails
        setReviews(mockReviews.filter(r => r.colonyId === id));
      } finally {
        setLoadingReviews(false);
      }
    };

    if (id) {
      fetchReviews();
    }
  }, [id]);

  if (!colony) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Colony not found</h1>
        <Link to="/search">
          <Button>Browse Colonies</Button>
        </Link>
      </div>
    );
  }

  const categoryIcons = {
    construction: Home,
    maintenance: Shield,
    amenities: Trees,
    security: Shield,
    utilities: Zap,
    connectivity: Car,
    valueForMoney: TrendingUp,
    neighbourhood: Users,
    womenSafety: Shield,
    familyFriendly: Users,
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const handleWriteReview = () => {
    if (!isAuthenticated) {
      toast.error('Please login to write a review');
      return;
    }
    window.location.href = `/write-review/${id}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={colony.image}
          alt={colony.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="bg-accent text-white">{colony.type}</Badge>
                  {colony.gatedSociety && <Badge variant="secondary">Gated Community</Badge>}
                  {colony.nearMetro && <Badge variant="secondary">Near Metro</Badge>}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {colony.name}
                </h1>
                <div className="flex items-center gap-2 text-white/90">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{colony.area}, {colony.city}</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button variant="secondary" size="icon" onClick={handleShare}>
                  <Share2 className="w-5 h-5" />
                </Button>
                <Button variant="secondary" size="icon">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Rating Card */}
            <Card className="p-6 border-border">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary mb-2">
                      {colony.overallRating.toFixed(1)}
                    </div>
                    <StarRating rating={colony.overallRating} showNumber={false} size="lg" />
                    <div className="text-sm text-muted-foreground mt-2">
                      {colony.totalReviews} reviews
                    </div>
                  </div>
                  
                  <div className="h-24 w-px bg-border hidden md:block" />
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-secondary" />
                      <span className="text-sm">Safety Score: {colony.scorecard.safety}/100</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Car className="w-5 h-5 text-primary" />
                      <span className="text-sm">Connectivity: {colony.scorecard.connectivity}/100</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-accent" />
                      <span className="text-sm">Investment Score: {colony.investmentScore}/10</span>
                    </div>
                  </div>
                </div>
                
                <Button onClick={handleWriteReview} className="bg-gradient-to-r from-primary to-secondary">
                  Write Review
                </Button>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="qa">Q&A</TabsTrigger>
                <TabsTrigger value="trends">Trends</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                {/* Rating Breakdown */}
                <Card className="p-6 border-border">
                  <h3 className="font-bold text-xl mb-4">Rating Breakdown</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(colony.ratings).map(([key, value]) => {
                      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                      return <RatingBar key={key} label={label} rating={value} />;
                    })}
                  </div>
                </Card>

                {/* Locality Scorecard */}
                <Card className="p-6 border-border">
                  <h3 className="font-bold text-xl mb-4">Locality Scorecard</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { label: 'Connectivity', score: colony.scorecard.connectivity, icon: Car },
                      { label: 'Safety', score: colony.scorecard.safety, icon: Shield },
                      { label: 'Nearby Schools', score: colony.scorecard.nearbySchools, icon: School },
                      { label: 'Nearby Hospitals', score: colony.scorecard.nearbyHospitals, icon: Hospital },
                      { label: 'Public Transport', score: colony.scorecard.publicTransport, icon: Bus },
                      { label: 'Daily Needs', score: colony.scorecard.dailyNeeds, icon: ShoppingCart },
                      { label: 'Parks & Spaces', score: colony.scorecard.parksSpaces, icon: Trees },
                      { label: 'Air Quality', score: colony.scorecard.pollutionLevel, icon: Wind },
                    ].map((item) => (
                      <div key={item.label} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <item.icon className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{item.label}</span>
                          </div>
                          <span className="text-sm font-bold text-primary">{item.score}/100</span>
                        </div>
                        <Progress value={item.score} className="h-2" />
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Amenities */}
                <Card className="p-6 border-border">
                  <h3 className="font-bold text-xl mb-4">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {colony.amenitiesList.map((amenity) => (
                      <Badge key={amenity} variant="secondary" className="px-3 py-1">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-6">
                {loadingReviews ? (
                  <Card className="p-8 text-center border-border">
                    <p className="text-muted-foreground">Loading reviews...</p>
                  </Card>
                ) : reviews.length === 0 ? (
                  <Card className="p-8 text-center border-border">
                    <p className="text-muted-foreground mb-4">No reviews yet. Be the first to review!</p>
                    <Button onClick={handleWriteReview}>Write First Review</Button>
                  </Card>
                ) : (
                  reviews.map((review) => (
                    <Card key={review.id} className="p-6 border-border hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{review.userName}</span>
                              {review.verified && (
                                <Badge variant="secondary" className="text-xs gap-1">
                                  <Shield className="w-3 h-3" />
                                  Verified
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs">{review.userType}</Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <StarRating rating={review.rating} size="sm" showNumber={false} />
                              <span className="text-xs text-muted-foreground">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <h4 className="font-bold mb-2">{review.title}</h4>
                      <p className="text-muted-foreground mb-4">{review.content}</p>

                      {review.pros.length > 0 && (
                        <div className="mb-3">
                          <span className="font-semibold text-sm text-secondary">Pros: </span>
                          <span className="text-sm">{review.pros.join(', ')}</span>
                        </div>
                      )}

                      {review.cons.length > 0 && (
                        <div className="mb-4">
                          <span className="font-semibold text-sm text-destructive">Cons: </span>
                          <span className="text-sm">{review.cons.join(', ')}</span>
                        </div>
                      )}

                      {review.images.length > 0 && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                          {review.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={img}
                              alt=""
                              className="w-full h-24 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                            />
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-4 pt-4 border-t border-border">
                        <Button variant="ghost" size="sm" className="gap-2">
                          <ThumbsUp className="w-4 h-4" />
                          Helpful ({review.helpful})
                        </Button>
                        <Button variant="ghost" size="sm" className="gap-2">
                          <MessageCircle className="w-4 h-4" />
                          Reply
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </TabsContent>

              {/* Q&A Tab */}
              <TabsContent value="qa" className="space-y-6">
                <Card className="p-6 border-border">
                  <Button onClick={handleWriteReview} className="w-full">
                    Ask a Question
                  </Button>
                </Card>

                {questions.map((question) => (
                  <Card key={question.id} className="p-6 border-border">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-white font-bold flex-shrink-0">
                        {question.userName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{question.userName}</span>
                          <span className="text-xs text-muted-foreground">{question.date}</span>
                        </div>
                        <p className="font-medium mb-3">{question.question}</p>
                        <Button variant="ghost" size="sm" className="gap-2">
                          <ThumbsUp className="w-4 h-4" />
                          {question.upvotes}
                        </Button>
                      </div>
                    </div>

                    {question.answers.length > 0 && (
                      <div className="ml-14 space-y-4 pt-4 border-t border-border">
                        {question.answers.map((answer) => (
                          <div key={answer.id} className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                              {answer.userName.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-sm">{answer.userName}</span>
                                {answer.verified && (
                                  <Badge variant="secondary" className="text-xs gap-1">
                                    <Shield className="w-3 h-3" />
                                    Verified
                                  </Badge>
                                )}
                                {answer.isBest && (
                                  <Badge className="text-xs bg-accent">Best Answer</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{answer.answer}</p>
                              <Button variant="ghost" size="sm" className="gap-1 h-7 text-xs">
                                <ThumbsUp className="w-3 h-3" />
                                {answer.upvotes}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </TabsContent>

              {/* Trends Tab */}
              <TabsContent value="trends" className="space-y-6">
                <Card className="p-6 border-border">
                  <h3 className="font-bold text-xl mb-4">Rental Price Trend</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={colony.rentalTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="price" stroke="rgb(30, 58, 138)" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Average Monthly Rent</span>
                    <span className="font-bold text-lg text-primary">
                      ₹{colony.rentalTrend[colony.rentalTrend.length - 1].price.toLocaleString()}
                    </span>
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4 border-border">
                    <div className="text-sm text-muted-foreground mb-1">Price per Sq.Ft</div>
                    <div className="text-2xl font-bold text-primary">₹{colony.pricePerSqft.toLocaleString()}</div>
                  </Card>
                  <Card className="p-4 border-border">
                    <div className="text-sm text-muted-foreground mb-1">Demand Level</div>
                    <Badge className={colony.demandLevel === 'High' ? 'bg-secondary' : 'bg-accent'}>
                      {colony.demandLevel}
                    </Badge>
                  </Card>
                  <Card className="p-4 border-border">
                    <div className="text-sm text-muted-foreground mb-1">Investment Score</div>
                    <div className="text-2xl font-bold text-accent">{colony.investmentScore}/10</div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card className="p-6 border-border sticky top-24">
              <h3 className="font-bold text-xl mb-4">Price Range</h3>
              <div className="text-3xl font-bold text-primary mb-4">
                {colony.priceRange}
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Property Types</span>
                  <span className="font-medium">{colony.bhkTypes.join(', ')}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Pet Friendly</span>
                  <span className="font-medium">{colony.isPetFriendly ? 'Yes' : 'No'}</span>
                </div>
              </div>
              <Link to="/compare">
                <Button className="w-full mb-3 bg-gradient-to-r from-primary to-secondary">
                  Compare This Colony
                </Button>
              </Link>
              <Button variant="outline" className="w-full">
                Contact Agent
              </Button>
            </Card>
          </div>
        </div>

        {/* Similar Colonies */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Similar Colonies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockColonies.filter(c => c.id !== id && c.city === colony.city).slice(0, 3).map((similar) => (
              <Link key={similar.id} to={`/colony/${similar.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all border-border">
                  <img src={similar.image} alt={similar.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{similar.name}</h3>
                    <div className="flex items-center justify-between">
                      <StarRating rating={similar.overallRating} size="sm" />
                      <span className="text-sm text-primary font-medium">{similar.priceRange.split('-')[0].trim()}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-card border-t border-border">
        <Button onClick={handleWriteReview} className="w-full bg-gradient-to-r from-primary to-secondary">
          Write Review
        </Button>
      </div>
    </div>
  );
}
