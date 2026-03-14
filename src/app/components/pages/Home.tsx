import { Link } from 'react-router';
import { Search, TrendingUp, Shield, Users, Star, ArrowRight, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { motion } from 'motion/react';
import { mockColonies } from '../../lib/mockData';
import { StarRating } from '../StarRating';
import { Badge } from '../ui/badge';
import { useState } from 'react';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const featuredColonies = mockColonies.filter(c => c.featured);
  const trendingColonies = mockColonies.slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Glassmorphism */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-secondary py-20 md:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Find Your Perfect Home
              <br />
              <span className="text-accent">Powered by Real Reviews</span>
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
              India's most trusted platform for honest colony and apartment reviews. Make informed decisions backed by real resident experiences.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
              <div className="relative backdrop-blur-lg bg-white/10 p-2 rounded-2xl border border-white/20 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                    <Input
                      type="text"
                      placeholder="Search for colony, area, or city..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 bg-white/90 border-0 text-foreground placeholder:text-muted-foreground rounded-xl"
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-14 px-8 bg-accent hover:bg-accent/90 text-white rounded-xl">
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </form>

            {/* Quick Filters */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {['Gurgaon', 'Bangalore', 'Mumbai', 'Noida', 'Pune'].map((city) => (
                <Link key={city} to={`/search?city=${city}`}>
                  <Badge variant="secondary" className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all cursor-pointer">
                    {city}
                  </Badge>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Colonies Listed', value: '5,000+', icon: Building2 },
              { label: 'Verified Reviews', value: '50,000+', icon: CheckCircle2 },
              { label: 'Active Users', value: '1L+', icon: Users },
              { label: 'Cities Covered', value: '25+', icon: MapPin },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Colonies */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Colonies</h2>
              <p className="text-muted-foreground">Top-rated communities trusted by residents</p>
            </div>
            <Link to="/search">
              <Button variant="outline" className="hidden md:flex gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredColonies.map((colony, index) => (
              <motion.div
                key={colony.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/colony/${colony.id}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={colony.image}
                        alt={colony.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-accent text-white">Featured</Badge>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-2">{colony.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4" />
                        {colony.area}, {colony.city}
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <StarRating rating={colony.overallRating} />
                        <span className="text-sm text-muted-foreground">
                          {colony.totalReviews} reviews
                        </span>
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

          <div className="mt-8 text-center md:hidden">
            <Link to="/search">
              <Button variant="outline" className="gap-2">
                View All Colonies
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why Trust NeighbourlyIndia?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're building India's most transparent real estate review platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Verified Reviews',
                description: 'All reviews are verified by real residents with proof of residence',
                color: 'text-secondary'
              },
              {
                icon: Users,
                title: 'Community Powered',
                description: 'Built by residents, for residents. Real experiences, honest feedback',
                color: 'text-primary'
              },
              {
                icon: TrendingUp,
                title: 'Data-Driven Insights',
                description: 'Detailed scorecards, price trends, and AI-powered recommendations',
                color: 'text-accent'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 border-border">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How It Works</h2>
            <p className="text-muted-foreground">Three simple steps to find your perfect home</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: '1',
                title: 'Search & Explore',
                description: 'Browse thousands of colonies and apartments across India with detailed reviews'
              },
              {
                step: '2',
                title: 'Compare & Analyze',
                description: 'Compare properties side-by-side with ratings, prices, and amenities'
              },
              {
                step: '3',
                title: 'Make Informed Decision',
                description: 'Choose based on real resident experiences and verified data'
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-secondary opacity-20" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/register">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have a Colony Experience to Share?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Help thousands of families make better housing decisions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-xl">
                  Write a Review
                </Button>
              </Link>
              <Link to="/search">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Browse Colonies
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
