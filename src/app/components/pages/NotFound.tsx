import { Link } from 'react-router';
import { Home, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { motion } from 'motion/react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="text-9xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
          404
        </div>
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="gap-2 bg-gradient-to-r from-primary to-secondary">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="outline" className="gap-2">
              <Search className="w-4 h-4" />
              Browse Colonies
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
