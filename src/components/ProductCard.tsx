import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Leaf } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { getWhatsappLink} from '@/config/whatsapp'; // ✅ Updated import

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    getWhatsappLink(`Hi, I want to buy ${product.name}`);
  };

  return (
    <div className="product-card group hover-scale">
      <div className="relative overflow-hidden rounded-t-xl bg-gradient-card h-48">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder.svg';
          }}
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-primary-bright text-white">
            <Leaf className="h-3 w-3 mr-1" />
            Organic
          </Badge>
        </div>
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white">
          <Heart className="h-4 w-4 text-muted-foreground hover:text-red-500 transition-colors" />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary-bright bg-primary-bright/10 px-2 py-1 rounded">
            {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-muted-foreground">4.8</span>
          </div>
        </div>

        <h3 className="font-semibold text-lg text-foreground mb-2 group-hover:text-primary-bright transition-colors">
          {product.name}
        </h3>

        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {product.benefits.slice(0, 2).map((benefit, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {benefit}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4"></div>
      </div>

      <div className="p-4 pt-0 space-y-2">
        {/* ✅ Updated button with openWhatsappChat */}
        <Button 
          onClick={handleBuyNow}
          className="w-full btn-hero text-sm font-medium"
        >
          Buy Now on WhatsApp
        </Button>

        <Button 
          variant="outline" 
          onClick={handleAddToCart}
          className="w-full"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
