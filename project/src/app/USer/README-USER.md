# Grocery App -- Customer Website

## Overview

The Customer Website is the shopping side of Grocery App. It allows
customers to create an account, explore grocery categories and products,
discover services and branches, place branch-based orders, select a
payment method, and review purchase invoices.

## Customer Authentication

Customers can:

-   Register using their name, email, and password.
-   Log in to an existing account.
-   Access customer-facing pages after successful authentication.
-   See the currently authenticated customer's name in the navigation
    bar.
-   Access their own orders and invoices.

Customer routes and order APIs should require valid authentication. A
customer must not be able to access another customer's private invoices
or order details.

## Customer Features

### 1. Browse Categories

-   View available grocery categories.
-   Explore products associated with each category.
-   Open category details and browse the products within it.

### 2. Browse Products

Customers can:

-   View available products.
-   See product images and names.
-   Review regular prices and sale prices.
-   Explore products by category.
-   Select products and quantities for an order.

### 3. Explore Services

-   View the services offered by the grocery business.
-   Read service names and descriptions.
-   View service icons where provided.

### 4. Explore Branches

Customers can view available branches and their details:

-   Branch name and image.
-   Location.
-   Phone number.
-   Opening time.
-   Closing time.

A map or directions link can be displayed when map information is
configured for a branch.

### 5. Shopping and Checkout

The customer shopping flow:

1.  Browse products.
2.  Select products and quantities.
3.  Review selected items.
4.  Select the branch associated with the order.
5.  Choose an available payment method.
6.  Review the order summary.
7.  Confirm the purchase.

Each order should be associated with the authenticated customer and the
selected branch. The backend should calculate prices, discounts, tax,
and totals using trusted database values.

### 6. Payment Methods

The supplied `Order` model contains a `paymentMethod` field and an
optional `cardLast4` field.

The application can display the payment methods that are actually
configured and supported, such as cash or card options. Payment gateway
processing and transaction verification require their own
implementation.

### 7. My Orders and Purchase Invoices

Customers can view their own purchase history and invoice details.

An invoice should display:

-   Order or invoice number.
-   Purchase date and time.
-   Selected branch.
-   Product names.
-   Product quantities.
-   Product unit prices.
-   Sale prices and discounts.
-   Subtotal.
-   Discount amount.
-   Tax.
-   Final total.
-   Payment method.

Customers should only be able to access invoices belonging to their own
account.

### 8. Subscription

-   Customers can subscribe using their account.
-   Subscription information is associated with the customer.
-   Subscribed customers may become eligible for special offers or
    discounts when those promotions are configured by the administrator.

> The supplied Prisma schema includes a `subscription` model with a
> one-to-zero-or-one relationship to `User`. It does not currently
> define coupon or offer models.

## Database Models Used

The supplied Prisma schema defines:

-   `User`
-   `subscription`
-   `categorey`
-   `product`
-   `services`
-   `branch`
-   `Order`
-   `OrderItem`

### Customer-Related Relationships

-   A user can have many orders.
-   A user can have zero or one subscription.
-   Each order belongs to a user.
-   Each order belongs to a branch.
-   Each order can contain multiple order items.
-   Each order item references a product.

## Customer Workflow

1.  Customer registers or logs in.
2.  Customer browses categories and products.
3.  Customer explores services and branches.
4.  Customer selects products and quantities.
5.  Customer chooses a branch.
6.  Customer chooses an available payment method.
7.  Customer confirms the order.
8.  The backend saves the order and its items.
9.  Customer views the order and purchase invoice in their account.

## Technology Stack

Update this list to match the actual implementation:

-   Next.js / React.js
-   Node.js / Express.js
-   PostgreSQL
-   Prisma ORM
-   Axios
-   TanStack Query
-   Bootstrap / Tailwind CSS
-   SweetAlert2

## Setup

``` bash
npm install
```

Configure the backend `.env` file:

``` env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

Generate Prisma Client and apply migrations:

``` bash
npx prisma generate
npx prisma migrate dev
```

Run the application using the scripts in the relevant `package.json`:

``` bash
npm run dev
```

If frontend and backend are separate applications, install dependencies
and run each application in its own directory.

## Security and Data Protection

-   Store password hashes, never plain-text passwords.
-   Protect customer routes and APIs with authentication.
-   Verify on the backend that an order belongs to the currently
    authenticated customer before returning its details.
-   Never trust prices or discounts submitted by the browser.
-   Keep database credentials and authentication secrets in environment
    variables.
-   Do not expose another customer's personal information or invoices.

## Future Enhancements

-   Product search and filtering.
-   Order tracking and status updates.
-   Online payment gateway integration.
-   Branch map and directions.
-   Subscription-based coupons and offers.
-   Downloadable PDF invoices.
