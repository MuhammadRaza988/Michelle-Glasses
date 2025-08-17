# Glasses Dashboard - Complete Backend

A comprehensive glasses ordering system with PostgreSQL backend and Next.js frontend.

## 🚀 Features

- **Product Management**: Add, update, and manage glasses products
- **User Management**: User registration and authentication
- **Cart System**: Add items to cart with prescription data
- **Order Management**: Complete order processing
- **Address Management**: Multiple shipping addresses
- **Payment Integration**: Ready for payment gateway integration
- **Prescription Management**: Store and manage prescription data

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **UI Components**: Radix UI, Lucide Icons

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or pnpm

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo>
cd glasses-dashboard
npm install
```

### 2. Database Setup

#### Option A: Local PostgreSQL
1. Install PostgreSQL on your machine
2. Create a new database:
```sql
CREATE DATABASE glasses_dashboard;
```

#### Option B: Cloud Database (Recommended)
Use services like:
- [Neon](https://neon.tech) (Free tier available)
- [Supabase](https://supabase.com) (Free tier available)
- [Railway](https://railway.app) (Free tier available)

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/glasses_dashboard?schema=public"

# Next.js
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# API Keys (for future use)
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"

# Email (for future use)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

### 4. Database Migration and Seeding

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database with initial data
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## 📊 Database Schema

### Core Tables

- **users**: User accounts and profiles
- **products**: Glasses products with pricing
- **cart_items**: Shopping cart with prescription data
- **orders**: Order management
- **order_items**: Individual items in orders
- **addresses**: Shipping and billing addresses
- **payments**: Payment records
- **prescriptions**: User prescription data

### Key Relationships

- Users can have multiple addresses, cart items, and orders
- Orders contain multiple order items
- Cart items include prescription and lens customization data
- Products can be in multiple cart items and order items

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product

### Users
- `GET /api/users?email=...` - Get user by email
- `POST /api/users` - Create or get user

### Cart
- `GET /api/cart?userId=...` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart?id=...` - Remove item from cart

### Orders
- `GET /api/orders?userId=...` - Get user's orders
- `POST /api/orders` - Create new order

### Addresses
- `GET /api/addresses?userId=...` - Get user's addresses
- `POST /api/addresses` - Create new address
- `PUT /api/addresses` - Update address
- `DELETE /api/addresses?id=...` - Delete address

## 🎯 Usage Examples

### Adding Item to Cart

```javascript
import { useApi } from '@/hooks/useApi'

const { post } = useApi('/api/cart')

const addToCart = async () => {
  try {
    await post({
      userId: 'user-id',
      productId: 'product-id',
      quantity: 1,
      prescriptionData: {
        od: "0.00|0.00|0.00|5.00Δ Up|4.00Δ In",
        os: "0.00|0.00|0.00|5.00Δ Down|4.00Δ Out",
        rightPD: "20.5",
        leftPD: "20.5"
      },
      lensSelections: {
        lensType: "Clear",
        lensPackage: "Standard Lenses",
        usage: "Single Vision"
      },
      usageType: "single-vision",
      submissionMethod: "manually"
    })
  } catch (error) {
    console.error('Error adding to cart:', error)
  }
}
```

### Creating an Order

```javascript
const { post } = useApi('/api/orders')

const createOrder = async () => {
  try {
    await post({
      userId: 'user-id',
      addressId: 'address-id',
      cartItems: cartItems,
      totalAmount: 228.63,
      currency: 'CNY'
    })
  } catch (error) {
    console.error('Error creating order:', error)
  }
}
```

## 🛠️ Development Commands

```bash
# Database
npm run db:generate    # Generate Prisma client
npm run db:push        # Push schema changes
npm run db:migrate     # Run migrations
npm run db:seed        # Seed database
npm run db:studio      # Open Prisma Studio

# Development
npm run dev            # Start development server
npm run build          # Build for production
npm run start          # Start production server
npm run lint           # Run ESLint
```

## 🔧 Customization

### Adding New Product Types

1. Update the `Product` model in `prisma/schema.prisma`
2. Add new fields as needed
3. Run `npm run db:push` to update database
4. Update API endpoints if needed

### Adding Payment Methods

1. Update the `PaymentMethod` enum in schema
2. Create payment processing logic
3. Update checkout flow

### Adding Prescription Types

1. Update prescription data structure
2. Modify cart and order item schemas
3. Update frontend forms

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms

- **Railway**: Easy PostgreSQL + Next.js deployment
- **Netlify**: Static site with serverless functions
- **AWS**: EC2 or Lambda deployment

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | NextAuth secret key | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | No |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | No |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@example.com or create an issue in the repository.

---

**Happy Coding! 🎉** 