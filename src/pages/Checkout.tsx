// src/pages/Checkout.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

// ✅ centralized WhatsApp helper
import { getWhatsappLink } from '@/config/whatsapp';

const Checkout: React.FC = () => {
  const { items, getTotalItems, clearCart } = useCart();
  const { toast } = useToast();
  const totalItems = getTotalItems();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    notes: ''
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Order details without price
    const orderDetails = items
      .map(item => `${item.product.name} (Qty: ${item.quantity})`)
      .join('\n');

    const customerInfo = `
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Address: ${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}
${formData.notes ? `Notes: ${formData.notes}` : ''}
    `.trim();

    const whatsappMessage = `
Hello Sunrise Biotech,

I would like to place the following order:

${orderDetails}

Customer Details:
${customerInfo}

Please confirm the order and provide payment details.
    `.trim();

    // ✅ Always opens correct WhatsApp number
    const whatsappLink = getWhatsappLink(whatsappMessage);
    window.open(whatsappLink, '_blank');

    toast({
      title: 'Order Submitted!',
      description:
        "Your order has been sent via WhatsApp. We'll contact you shortly with payment details."
    });

    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              No Items in Cart
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Add some products to your cart before proceeding to checkout.
            </p>
            <Link to="/products">
              <Button className="btn-hero">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Checkout</h1>
            <p className="text-muted-foreground">
              Complete your order details below
            </p>
          </div>
          <Link to="/cart">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cart
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-border p-6">
              <h2 className="text-xl font-semibold mb-6">
                Shipping Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 9737204425"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <Label htmlFor="address">Street Address *</Label>
                  <Input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="123 Main Street, Apt 4B"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      type="text"
                      placeholder="New York"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      name="state"
                      type="text"
                      placeholder="NY"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      placeholder="10001"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Order Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    placeholder="Any special instructions for your order..."
                    value={formData.notes}
                    onChange={handleInputChange}
                  />
                </div>

                <Button type="submit" className="w-full btn-hero">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Complete Order via WhatsApp
                </Button>
              </form>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-border">
                <Truck className="h-8 w-8 text-primary-bright" />
                <div>
                  <div className="font-medium text-sm">Free Shipping</div>
                  <div className="text-xs text-muted-foreground">
                    On all orders
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-border">
                <ShieldCheck className="h-8 w-8 text-primary-bright" />
                <div>
                  <div className="font-medium text-sm">Secure Payment</div>
                  <div className="text-xs text-muted-foreground">
                    Your data is protected
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-border">
                <CreditCard className="h-8 w-8 text-primary-bright" />
                <div>
                  <div className="font-medium text-sm">Easy Returns</div>
                  <div className="text-xs text-muted-foreground">
                    30-day return policy
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-border p-6 sticky top-8">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gradient-card">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        onError={e => {
                          (e.target as HTMLImageElement).src = '/placeholder.svg';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-card rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Payment will be processed via WhatsApp
                </p>
                <p className="text-xs text-muted-foreground">
                  We accept UPI, Bank Transfer, and Cash on Delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
