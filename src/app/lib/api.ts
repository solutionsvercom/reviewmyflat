const API_BASE_URL = 'http://localhost:5000/api/reviews';

export interface ReviewData {
  title: string;
  description: string;
  rating: number;
  location: string;
}

export interface Review extends ReviewData {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export const reviewAPI = {
  // Get all reviews
  getAll: async (): Promise<Review[]> => {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    return response.json();
  },

  // Get review by ID
  getById: async (id: string): Promise<Review> => {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch review');
    }
    return response.json();
  },

  // Create new review
  create: async (data: ReviewData): Promise<Review> => {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create review');
    }
    return response.json();
  },

  // Update review
  update: async (id: string, data: Partial<ReviewData>): Promise<Review> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update review');
    }
    return response.json();
  },

  // Delete review
  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete review');
    }
  },
};

