import { useState } from 'react';
import { mockStories } from '@/data/mockStories';
import { StoryViewer } from '@/components/story/StoryViewer';
import { StoryCircle } from '@/components/story/StoryCircle';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CartItem } from '@/types/story';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const Index = () => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isViewingStory, setIsViewingStory] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleNext = () => {
    if (currentStoryIndex < mockStories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
    } else {
      setIsViewingStory(false);
    }
  };

  const handlePrevious = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
    }
  };

  const handleAddToCart = (dishId: string, customizations: Record<string, number>, price: number) => {
    const story = mockStories.find(s => s.id === dishId);
    if (!story) return;

    const modifications = Object.keys(customizations).filter(key => {
      const original = story.ingredients.find(i => i.id === key)?.quantity ?? 1;
      return customizations[key] !== original;
    }).length;

    const newItem: CartItem = {
      dishId,
      dishName: story.dishName,
      customizations,
      modifications,
      price,
    };

    setCart(prev => [...prev, newItem]);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
    toast.success('Item removed from cart');
  };

  const handleCheckout = () => {
    toast.success('Proceeding to checkout...');
    // Add checkout logic here
  };

  if (isViewingStory) {
    return (
      <StoryViewer
        story={mockStories[currentStoryIndex]}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onClose={() => setIsViewingStory(false)}
        cartItemCount={cart.length}
        onAddToCart={handleAddToCart}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Dish Stories</h1>
            <p className="text-muted-foreground">Discover delicious dishes through immersive stories</p>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </Button>
        </div>

        {/* Instagram-style Story Circles */}
        <div className="mb-8 -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {mockStories.map((story, index) => (
              <StoryCircle
                key={story.id}
                restaurantName={story.restaurantName}
                imageUrl={story.media[0].url}
                onClick={() => {
                  setCurrentStoryIndex(index);
                  setIsViewingStory(true);
                }}
              />
            ))}
          </div>
        </div>

        {/* Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockStories.map((story, index) => (
            <button
              key={story.id}
              onClick={() => {
                setCurrentStoryIndex(index);
                setIsViewingStory(true);
              }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <img
                src={story.media[0].url}
                alt={story.dishName}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-sm font-medium mb-1 opacity-90">{story.restaurantName}</p>
                <h3 className="text-2xl font-bold mb-2">{story.dishName}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">${story.basePrice.toFixed(2)}</span>
                  <span className="text-sm opacity-80">{story.media.length} items</span>
                </div>
              </div>

              <div className="absolute top-4 left-4 right-4 flex gap-1">
                {story.media.map((_, i) => (
                  <div key={i} className="flex-1 h-1 bg-white/30 rounded-full" />
                ))}
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;
