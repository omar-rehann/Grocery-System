# Grocery App

A multi-branch grocery platform that connects customers with grocery
products, services, and store branches through a customer-facing website
and an admin dashboard.

The platform is designed to support product and category management,
branch-based orders, customer subscriptions, and detailed purchase
invoices.

## Project Overview

Grocery App has two main sides:

-   **Admin Dashboard:** Manage the store's content and operations,
    including categories, products, services, branches, users,
    subscriptions, and orders.
-   **Customer Website:** Register and log in, browse categories and
    products, explore services and branches, place orders, choose a
    payment method, and review purchase invoices.

## Main Features

### 1. Authentication and User Access

-   User registration and login using email and password.
-   Admin access is determined by the configured admin email and
    application authentication logic.
-   Redirect the admin to the dashboard after successful login.
-   Redirect customers to the customer-facing website.
-   Display the currently authenticated account's name in the navigation
    bar.
-   Protect admin routes from customer access and protect user-specific
    pages from unauthenticated access.

> **Implementation note:** The supplied Prisma `User` model does not
> currently contain a `role` field. If role-based access is preferred
> over checking a configured admin email, add a role field and enforce
> authorization on the backend.

### 2. Admin Dashboard

#### Categories Management

-   Create categories.
-   View all categories.
-   Update category details.
-   Delete categories.
-   Associate products with their corresponding categories.

#### Products Management

-   Add products with details such as name, image, price, and sale
    price.
-   Assign each product to a category.
-   View, edit, and delete products.
-   Display products with their category information.

#### Services Management

-   Add and view grocery-related services.
-   Update service details.
-   Delete services.

#### Users Management

-   View registered customers.
-   Review customer account information.
-   Identify customers who subscribed to the subscription service.

#### Subscription Management

-   View subscribed customers.
-   Use subscription status to identify customers eligible for special
    offers or discounts.
-   Plan and manage promotional campaigns.

#### Branch Management

-   Add and manage multiple store branches.
-   Store branch information, including:
    -   Branch name.
    -   Location.
    -   Phone number.
    -   Opening time.
    -   Closing time.
    -   Branch image.
-   Display branch details to customers.

#### Orders and Invoices Management

-   View customer orders.
-   Review the products included in each order.
-   View the branch associated with each order.
-   Review payment methods and order totals.
-   Access purchase information for invoice and sales review.

### 3. Customer Website

#### Browse Categories and Products

-   Explore available product categories.
-   View products and their details.
-   See product prices and sale prices.
-   Browse products by category.

#### Explore Services and Branches

-   View available services.
-   Browse store branches.
-   Review branch locations, phone numbers, and working hours.

#### Shopping and Checkout

-   Select products and quantities.
-   Create an order associated with a selected branch.
-   Choose an available payment method.
-   Review the order before completing checkout.
-   Keep purchased products grouped under the related order and branch.

#### Purchase Invoices

Each purchase invoice is expected to show:

-   Invoice or order ID.
-   Purchase date and time.
-   Customer information.
-   Branch information.
-   Product names.
-   Product quantities.
-   Product prices.
-   Sale prices and discounts.
-   Subtotal.
-   Discount amount.
-   Tax.
-   Final total.
-   Payment method.

### 4. Subscription and Offers

-   Customers can subscribe using their account.
-   Admins can view subscribed customers.
-   Subscribed customers can be targeted with special offers and
    discounts.

The supplied schema stores the subscription and its relationship with
the user. A dedicated offers or coupons model is not included yet.

## Technology Stack

  -----------------------------------------------------------------------
  Layer                               Technology
  ----------------------------------- -----------------------------------
  Frontend                            Next.js / React.js

  Backend                             Node.js / Express.js

  Database                            PostgreSQL

  ORM                                 Prisma ORM

  API Communication                   Axios

  Data Fetching                       TanStack Query

  Authentication                      JWT (if implemented in the
                                      application)

  UI and Styling                      Bootstrap / Tailwind CSS

  Notifications                       SweetAlert2

  Image Upload                        Image storage service (according to
                                      project configuration)
  -----------------------------------------------------------------------

> Update this list to match the exact libraries and services used in the
> final implementation.

## Database Design

The supplied Prisma schema uses PostgreSQL and defines the following
models:

  -----------------------------------------------------------------------
  Model                               Purpose
  ----------------------------------- -----------------------------------
  `User`                              Stores customer account
                                      information.

  `subscription`                      Stores a user's subscription.

  `categorey`                         Stores product categories.

  `product`                           Stores products and their category
                                      relationship.

  `services`                          Stores service information.

  `branch`                            Stores store branch information.

  `Order`                             Stores an order, its customer,
                                      branch, totals, and payment method.

  `OrderItem`                         Stores the products and quantities
                                      included in an order.
  -----------------------------------------------------------------------

### Entity Relationships

-   **User → subscription:** One-to-zero-or-one. `subscription.userid`
    is unique.
-   **User → Order:** One-to-many.
-   **branch → Order:** One-to-many.
-   **Order → OrderItem:** One-to-many. `OrderItem.orderId` is optional
    in the supplied schema.
-   **categorey → product:** One-to-many.
-   **product → OrderItem:** One-to-many.
-   **services:** Standalone model with no relation in the supplied
    schema.

### Order and Invoice Data

The `Order` model contains:

-   `userId`
-   `branchId`
-   `subtotal`
-   `discount`
-   `tax`
-   `totalPrice`
-   `paymentMethod`
-   `cardLast4`
-   `createdAt`

The `OrderItem` model contains:

-   `orderId`
-   `productId`
-   `quantity`
-   `price`
-   `sale`
-   `img`
-   `category`
-   `name`
-   `createdAt`

The name, image, category, price, and sale fields in `OrderItem` can
preserve purchase-time item details for invoice display. The application
should save the appropriate values when creating an order.

## Important Database Improvements for the Planned Features

The following items are recommendations for completing the described
business requirements. They are **not currently present** in the
supplied schema:

1.  **Admin roles:** Add a `role` field to `User` if admin/customer
    access should be managed through database roles.
2.  **Branch map details:** Add map coordinates or a map URL if branches
    need map navigation.
3.  **Payment filtering:** Add or standardize payment status and payment
    transaction details if the dashboard needs reliable payment
    filtering and tracking.
4.  **Coupons and offers:** Add dedicated discount/coupon models and
    define how offers apply to subscribed customers.
5.  **Invoice numbering:** Add a human-readable unique invoice number if
    invoices need a separate business-facing number.
6.  **Order status:** Add an order status such as pending, paid,
    processing, completed, or cancelled if order tracking is required.
7.  **Order item snapshots:** Save purchase-time product name, price,
    sale, and other invoice details so later product edits do not change
    historical invoices.
8.  **Branch selection:** Ensure the checkout flow requires a valid
    branch before creating an order.

## Typical Application Flow

### Admin Flow

1.  Admin logs in using the configured admin account.
2.  The application validates the account and redirects the admin to the
    dashboard.
3.  Admin manages categories, products, services, and branches.
4.  Admin reviews registered customers and subscribers.
5.  Admin reviews customer orders and purchase invoices.
6.  Admin plans offers for subscribed customers.

### Customer Flow

1.  Customer registers or logs in.
2.  Customer browses categories and products.
3.  Customer explores services and available branches.
4.  Customer selects products and quantities.
5.  Customer selects a branch and payment method.
6.  Customer confirms the order.
7.  The system stores the order and its items.
8.  Customer can view the purchase invoice with product, branch,
    payment, and total details.

## Getting Started

### Prerequisites

-   Node.js and npm.
-   PostgreSQL.
-   A configured database connection.
-   Prisma CLI.

### Installation

Clone the repository:

``` bash
git clone <YOUR_REPOSITORY_URL>
cd <PROJECT_FOLDER>
```

Install dependencies:

``` bash
npm install
```

Create a `.env` file in the backend project directory and configure the
database URL:

``` env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

Generate the Prisma Client:

``` bash
npx prisma generate
```

Apply the database migrations:

``` bash
npx prisma migrate dev
```

Start the application using the scripts configured in `package.json`:

``` bash
npm run dev
```

> If the frontend and backend are separate applications, install
> dependencies and run the development command in each application
> directory. Configure the actual environment variables required by your
> project.

## Security Notes

-   Never expose passwords or JWT secrets in frontend code.
-   Store password hashes rather than plain-text passwords.
-   Validate and authorize admin actions on the backend.
-   Do not trust a user-supplied price or discount when calculating an
    order; calculate totals using trusted server-side product data.
-   Validate branch, product, and customer IDs before creating an order.
-   Protect customer invoices so each customer can access only their own
    invoices, while authorized admins can review all orders.

## Future Enhancements

-   Advanced product search and filtering.
-   Filter orders by branch, date, and payment method.
-   Order status management.
-   Subscription-based coupons and promotional campaigns.
-   Branch map integration.
-   Sales reports and dashboard analytics.
-   Printable invoices and PDF invoice downloads.
-   Payment gateway integration.

## License

Add the license information that applies to this project.
