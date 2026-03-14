import { Link } from 'react-router';
import { Edit, Shield, Star, MessageCircle, Upload } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useAuth } from '../../contexts/AuthContext';
import { mockReviews } from '../../lib/mockData';
import { StarRating } from '../StarRating';

export function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-bold mb-4">Please login to view your profile</h2>
          <Link to="/login">
            <Button>Login</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const userReviews = mockReviews.slice(0, 2); // Mock user reviews

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="p-6 md:p-8 mb-8 border-border">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold">
              {user.name.charAt(0)}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold">{user.name}</h1>
                {user.verified ? (
                  <Badge className="gap-1 bg-secondary">
                    <Shield className="w-3 h-3" />
                    Verified Resident
                  </Badge>
                ) : (
                  <Badge variant="outline">Unverified</Badge>
                )}
              </div>
              <p className="text-muted-foreground mb-4">{user.email}</p>
              
              <div className="flex flex-wrap gap-6 text-sm">
                <div>
                  <span className="font-bold text-lg text-primary">{userReviews.length}</span>
                  <span className="text-muted-foreground ml-1">Reviews</span>
                </div>
                <div>
                  <span className="font-bold text-lg text-primary">124</span>
                  <span className="text-muted-foreground ml-1">Helpful Votes</span>
                </div>
                <div>
                  <span className="font-bold text-lg text-primary">Member since</span>
                  <span className="text-muted-foreground ml-1">Jan 2026</span>
                </div>
              </div>
            </div>

            <Button variant="outline" className="gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Verification Card */}
        {!user.verified && (
          <Card className="p-6 mb-8 border-accent bg-accent/5 border-border">
            <div className="flex items-start gap-4">
              <Shield className="w-12 h-12 text-accent flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">Become a Verified Resident</h3>
                <p className="text-muted-foreground mb-4">
                  Verified reviews carry more weight and help the community make better decisions. Upload your rent agreement or ownership proof to get verified.
                </p>
                <Button className="gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Verification Documents
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Content Tabs */}
        <Tabs defaultValue="reviews">
          <TabsList className="mb-6">
            <TabsTrigger value="reviews">My Reviews</TabsTrigger>
            <TabsTrigger value="questions">My Questions</TabsTrigger>
            <TabsTrigger value="saved">Saved Colonies</TabsTrigger>
          </TabsList>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-4">
            {userReviews.length > 0 ? (
              userReviews.map((review) => (
                <Card key={review.id} className="p-6 border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Link to={`/colony/${review.colonyId}`} className="font-bold text-lg hover:text-primary">
                        Review for Colony #{review.colonyId}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={review.rating} size="sm" showNumber={false} />
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Edit className="w-4 h-4" />
                      Edit
                    </Button>
                  </div>

                  <h4 className="font-semibold mb-2">{review.title}</h4>
                  <p className="text-muted-foreground mb-4">{review.content}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {review.helpful} helpful
                    </span>
                    {review.images.length > 0 && (
                      <span>{review.images.length} photos</span>
                    )}
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center border-border border-dashed">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-bold text-xl mb-2">No reviews yet</h3>
                <p className="text-muted-foreground mb-4">
                  Share your colony experience to help others make better decisions
                </p>
                <Link to="/search">
                  <Button>Browse Colonies</Button>
                </Link>
              </Card>
            )}
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <Card className="p-12 text-center border-border border-dashed">
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-bold text-xl mb-2">No questions asked yet</h3>
              <p className="text-muted-foreground">
                Ask questions to get insights from current and past residents
              </p>
            </Card>
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved">
            <Card className="p-12 text-center border-border border-dashed">
              <Shield className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-bold text-xl mb-2">No saved colonies</h3>
              <p className="text-muted-foreground mb-4">
                Save colonies you're interested in for easy access later
              </p>
              <Link to="/search">
                <Button>Explore Colonies</Button>
              </Link>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
