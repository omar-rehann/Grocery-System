# Grocery App -- Admin Dashboard

## Overview

The Admin Dashboard is the management side of Grocery App. It gives
authorized administrators a central place to manage grocery content,
branches, customers, subscriptions, orders, and purchase invoices.

## Admin Authentication

-   Sign in using the configured administrator account.
-   After successful authentication, redirect the administrator to the
    Admin Dashboard.
-   Restrict dashboard routes and management APIs to authorized
    administrators.
-   Display the authenticated administrator's name in the navigation
    bar.

> The supplied Prisma schema does not currently define a `role` field on
> `User`. If the application uses database-based roles, add a role field
> and enforce authorization on the backend. The administrator-email
> approach must also be validated on the server, not only in the
> frontend.

## Dashboard Features

### 1. Categories Management

Administrators can:

-   Create a product category.
-   View all categories.
-   Edit category information and image.
-   Delete a category, subject to product relationship rules.
-   View the products associated with a category.

### 2. Products Management

Administrators can:

-   Add a product with its name, image, price, and sale price.
-   Assign the product to a category.
-   View all products.
-   Edit product information.
-   Delete products, subject to existing order-history relationships.

### 3. Services Management

Administrators can:

-   Add a service with its name, icon, and description.
-   View all services.
-   Edit service information.
-   Delete a service.

### 4. Branches Management

Administrators can manage multiple grocery branches.

Branch information includes:

-   Branch name.
-   Branch image.
-   Location.
-   Phone number.
-   Opening time.
-   Closing time.

Administrators can view, add, update, and delete branch records, while
preserving branches referenced by existing orders.

### 5. Users Management

Administrators can:

-   View registered customers.
-   Review customer account information.
-   Identify customers who have subscribed.
-   Use subscription information when planning customer offers.

### 6. Subscription Management

Administrators can:

-   View subscription records.
-   Identify subscribed customers.
-   Plan special offers or discounts for subscribers.

> The supplied schema stores subscriptions, but does not include coupon,
> offer, or campaign models. Those features need additional database
> design and implementation.

### 7. Orders and Invoices

Administrators can:

-   View customer orders.
-   Identify the customer and branch associated with each order.
-   Review purchased products and quantities.
-   Review subtotal, discount, tax, and final total.
-   Review the selected payment method.
-   Review purchase date and time.
-   Filter orders by branch, date, or payment method when those filters
    are implemented.

Each invoice should present:

-   Invoice/order number.
-   Customer details.
-   Branch details.
-   Purchase date and time.
-   Product name and quantity.
-   Unit price and sale price.
-   Discount.
-   Subtotal, tax, and final total.
-   Payment method.

## Database Models Used

The supplied Prisma schema defines these models:

-   `User`
-   `subscription`
-   `categorey`
-   `product`
-   `services`
-   `branch`
-   `Order`
-   `OrderItem`

### Main Relationships

-   One user can have many orders.
-   One user can have zero or one subscription.
-   One branch can have many orders.
-   One order can have many order items.
-   One category can have many products.
-   One product can appear in many order items.
-   Services are standalone in the supplied schema.

## Recommended Admin-Side Improvements

The following are recommendations, not fields or models currently
present in the supplied schema:

-   Add a `role` field or another secure server-side admin authorization
    mechanism.
-   Add order status management.
-   Add coupon/offer models and rules for subscriber discounts.
-   Add branch map URL or latitude/longitude fields.
-   Add a unique invoice number if a separate invoice reference is
    required.
-   Add payment status and transaction references when integrating a
    payment gateway.
-   Add server-side reporting and filters for sales, branches, dates,
    and payment methods.

## Security

-   Enforce admin authorization on every protected backend endpoint.
-   Never rely only on hiding dashboard links in the frontend.
-   Hash passwords before storing them.
-   Keep secrets and database credentials in environment variables.
-   Calculate order totals and discounts on the server using trusted
    product data.
-   Protect customer data and invoice access.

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

## Admin Workflow

1.  Administrator signs in.
2.  The server validates the administrator's identity and permissions.
3.  Administrator opens the dashboard.
4.  Administrator manages categories, products, services, and branches.
5.  Administrator reviews customers and subscriptions.
6.  Administrator reviews orders and invoices.
7.  Administrator plans promotions for eligible subscribers.
