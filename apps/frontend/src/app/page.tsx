import React, { useState, useEffect } from 'react';

interface Product {
  id: number;
  productCode: string;
  productName: string;
  productDescription: string;
  productRate: number;
  productImage: string;
}

interface OrderProduct {
  productCode: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Order {
  id: number;
  orderId: string;
  customerDetails: {
    name: string;
    phone: string;
  };
  products: OrderProduct[];
  totalAmount: number;
  createdAt: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [token, setToken] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  
  // Product form state
  const [productForm, setProductForm] = useState({
    productCode: '',
    productName: '',
    productDescription: '',
    productRate: 0,
    productImage: ''
  });

  // Order form state
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    customerPhone: '',
    selectedProducts: [] as { product: Product; quantity: number }[]
  });

  useEffect(() => {
    const savedToken = localStorage.getItem('authToken');
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
      fetchData(savedToken);
    }
  }, []);

  const authenticate = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ apiKey: 'admin-api-key' }),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        setIsAuthenticated(true);
        localStorage.setItem('authToken', data.access_token);
        fetchData(data.access_token);
      } else {
        alert('Authentication failed');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      alert('Authentication failed');
    }
  };

  const fetchData = async (authToken: string) => {
    try {
      const headers = {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      };

      const [productsRes, ordersRes] = await Promise.all([
        fetch(`${API_BASE_URL}/products`, { headers }),
        fetch(`${API_BASE_URL}/orders`, { headers })
      ]);

      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setProducts(productsData);
      }

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const createProduct = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productForm),
      });

      if (response.ok) {
        const newProduct = await response.json();
        setProducts([newProduct, ...products]);
        setProductForm({
          productCode: '',
          productName: '',
          productDescription: '',
          productRate: 0,
          productImage: ''
        });
        alert('Product created successfully!');
      } else {
        alert('Failed to create product');
      }
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product');
    }
  };

  const createOrder = async () => {
    if (orderForm.selectedProducts.length === 0) {
      alert('Please select at least one product');
      return;
    }

    const orderProducts = orderForm.selectedProducts.map(item => ({
      productCode: item.product.productCode,
      productName: item.product.productName,
      quantity: item.quantity,
      unitPrice: item.product.productRate,
      totalPrice: item.product.productRate * item.quantity
    }));

    const orderData = {
      customerDetails: {
        name: orderForm.customerName,
        phone: orderForm.customerPhone
      },
      products: orderProducts
    };

    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const newOrder = await response.json();
        setOrders([newOrder, ...orders]);
        setOrderForm({
          customerName: '',
          customerPhone: '',
          selectedProducts: []
        });
        alert('Order created successfully!');
      } else {
        alert('Failed to create order');
      }
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order');
    }
  };

  const addProductToOrder = (product: Product) => {
    const existingIndex = orderForm.selectedProducts.findIndex(
      item => item.product.id === product.id
    );
    
    if (existingIndex >= 0) {
      const updated = [...orderForm.selectedProducts];
      updated[existingIndex].quantity += 1;
      setOrderForm({ ...orderForm, selectedProducts: updated });
    } else {
      setOrderForm({
        ...orderForm,
        selectedProducts: [...orderForm.selectedProducts, { product, quantity: 1 }]
      });
    }
  };

  const removeProductFromOrder = (productId: number) => {
    setOrderForm({
      ...orderForm,
      selectedProducts: orderForm.selectedProducts.filter(item => item.product.id !== productId)
    });
  };

  const updateProductQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeProductFromOrder(productId);
      return;
    }

    const updated = orderForm.selectedProducts.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    setOrderForm({ ...orderForm, selectedProducts: updated });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4">Microservices Demo</h1>
          <p className="mb-4">Please authenticate to access the application</p>
          <button
            onClick={authenticate}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Login with API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Microservices Demo</h1>
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-4 py-2 rounded ${
                  activeTab === 'products'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded ${
                  activeTab === 'orders'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Orders
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Create New Product</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Product Code</label>
                  <input
                    type="text"
                    value={productForm.productCode}
                    onChange={(e) => setProductForm({ ...productForm, productCode: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="e.g., PROD001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Product Name</label>
                  <input
                    type="text"
                    value={productForm.productName}
                    onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="e.g., Laptop"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <input
                    type="text"
                    value={productForm.productDescription}
                    onChange={(e) => setProductForm({ ...productForm, productDescription: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="Product description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.productRate}
                    onChange={(e) => setProductForm({ ...productForm, productRate: parseFloat(e.target.value) || 0 })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="0.00"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Image URL</label>
                  <input
                    type="url"
                    value={productForm.productImage}
                    onChange={(e) => setProductForm({ ...productForm, productImage: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>
              <button
                onClick={createProduct}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Create Product
              </button>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Products ({products.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {products.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">{product.productName}</h3>
                        <span className="text-sm text-gray-500">{product.productCode}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{product.productDescription}</p>
                      <p className="text-lg font-bold text-green-600">${product.productRate}</p>
                      {product.productImage && (
                        <img
                          src={product.productImage}
                          alt={product.productName}
                          className="mt-2 w-full h-32 object-cover rounded"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      )}
                      <button
                        onClick={() => addProductToOrder(product)}
                        className="mt-2 w-full bg-blue-500 text-white py-1 px-2 rounded text-sm hover:bg-blue-600"
                      >
                        Add to Order
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Create New Order</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                  <input
                    type="text"
                    value={orderForm.customerName}
                    onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Phone</label>
                  <input
                    type="text"
                    value={orderForm.customerPhone}
                    onChange={(e) => setOrderForm({ ...orderForm, customerPhone: e.target.value })}
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="+1234567890"
                  />
                </div>
              </div>

              {orderForm.selectedProducts.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-lg font-medium mb-2">Selected Products</h3>
                  <div className="space-y-2">
                    {orderForm.selectedProducts.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                        <div className="flex-1">
                          <span className="font-medium">{item.product.productName}</span>
                          <span className="text-gray-500 ml-2">({item.product.productCode})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateProductQuantity(item.product.id, item.quantity - 1)}
                            className="bg-red-500 text-white w-6 h-6 rounded text-sm"
                          >
                            -
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateProductQuantity(item.product.id, item.quantity + 1)}
                            className="bg-green-500 text-white w-6 h-6 rounded text-sm"
                          >
                            +
                          </button>
                          <span className="ml-2 font-medium">
                            ${(item.product.productRate * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeProductFromOrder(item.product.id)}
                            className="ml-2 text-red-500 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-right">
                    <span className="text-lg font-bold">
                      Total: ${orderForm.selectedProducts.reduce((sum, item) => sum + (item.product.productRate * item.quantity), 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={createOrder}
                disabled={orderForm.selectedProducts.length === 0 || !orderForm.customerName || !orderForm.customerPhone}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Create Order
              </button>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-4">Orders ({orders.length})</h2>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold">Order #{order.orderId}</h3>
                          <p className="text-sm text-gray-600">
                            Customer: {order.customerDetails.name} ({order.customerDetails.phone})
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">${order.totalAmount}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <h4 className="font-medium mb-1">Products:</h4>
                        <ul className="text-sm text-gray-600">
                          {order.products.map((product, index) => (
                            <li key={index}>
                              {product.productName} ({product.productCode}) - 
                              Qty: {product.quantity} × ${product.unitPrice} = ${product.totalPrice}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
