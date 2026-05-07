import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { createOrder, clearOrderState } from '../redux/slices/orderSlice';
import { clearCart, saveShippingAddress } from '../redux/slices/cartSlice';
import { FiCreditCard, FiMapPin, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems, shippingAddress } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const { loading, success, error } = useSelector((state) => state.orders);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    street: shippingAddress?.street || '',
    city: shippingAddress?.city || '',
    state: shippingAddress?.state || '',
    zipCode: shippingAddress?.zipCode || '',
    country: shippingAddress?.country || '',
    paymentMethod: 'Card'
  });

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [userInfo, cartItems, navigate]);

  useEffect(() => {
    if (success) {
      toast.success('Order placed successfully!');
      dispatch(clearCart());
      dispatch(clearOrderState());
      navigate('/orders');
    }
    if (error) {
      toast.error(error);
      dispatch(clearOrderState());
    }
  }, [success, error, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.price - (item.price * item.discount / 100);
    return acc + price * item.quantity;
  }, 0);

  const tax = subtotal * 0.1;
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + tax + shipping;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    const { street, city, state, zipCode, country } = formData;
    if (!street || !city || !state || !zipCode || !country) {
      toast.error('Please fill all shipping fields');
      return;
    }
    dispatch(saveShippingAddress({ street, city, state, zipCode, country }));
    setStep(2);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    
    const orderData = {
      orderItems: cartItems.map(item => ({
        product: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price - (item.price * item.discount / 100),
        image: item.images[0]
      })),
      shippingAddress: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country
      },
      paymentMethod: formData.paymentMethod,
      itemsPrice: subtotal,
      taxPrice: tax,
      shippingPrice: shipping,
      totalPrice: total
    };

    dispatch(createOrder(orderData));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-300'
              }`}>
                <FiMapPin />
              </div>
              <span className={`ml-2 font-semibold ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
                Shipping
              </span>
            </div>
            <div className={`w-24 h-1 mx-4 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-300'
              }`}>
                <FiCreditCard />
              </div>
              <span className={`ml-2 font-semibold ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
                Payment
              </span>
            </div>
            <div className={`w-24 h-1 mx-4 ${step >= 3 ? 'bg-primary-600' : 'bg-gray-300'}`}></div>
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-300'
              }`}>
                <FiPackage />
              </div>
              <span className={`ml-2 font-semibold ${step >= 3 ? 'text-primary-600' : 'text-gray-400'}`}>
                Review
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Forms */}
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Address */}
            {step === 1 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Street Address</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="123 Main St"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="New York"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="NY"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">ZIP Code</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="10001"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="USA"
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-primary">
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4 mb-6">
                  {['Card', 'PayPal', 'Cash on Delivery'].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition ${
                        formData.paymentMethod === method
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <FiCreditCard className="mr-3 text-primary-600" />
                        <span className="font-semibold">{method}</span>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 btn-secondary">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex-1 btn-primary">
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review Order */}
            {step === 3 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Review Your Order</h2>
                
                {/* Shipping Address Review */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-semibold mb-3">Shipping Address</h3>
                  <p className="text-gray-600">
                    {formData.street}<br />
                    {formData.city}, {formData.state} {formData.zipCode}<br />
                    {formData.country}
                  </p>
                  <button onClick={() => setStep(1)} className="text-primary-600 hover:text-primary-700 font-medium mt-2">
                    Edit
                  </button>
                </div>

                {/* Payment Method Review */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-semibold mb-3">Payment Method</h3>
                  <p className="text-gray-600">{formData.paymentMethod}</p>
                  <button onClick={() => setStep(2)} className="text-primary-600 hover:text-primary-700 font-medium mt-2">
                    Edit
                  </button>
                </div>

                {/* Order Items */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {cartItems.map((item) => {
                      const price = item.price - (item.price * item.discount / 100);
                      return (
                        <div key={item._id} className="flex items-center gap-4">
                          <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded" />
                          <div className="flex-1">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-semibold">${(price * item.quantity).toFixed(2)}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="flex-1 btn-secondary">
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex-1 btn-primary disabled:opacity-50"
                  >
                    {loading ? 'Placing Order...' : 'Place Order'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary (Sidebar) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items ({cartItems.length})</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;