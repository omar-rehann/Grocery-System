/*

### 1. تثبيت المكتبات وتهيئة Prisma

في التيرمينال جوه فولدر السيرفر:

```bash
npm install prisma@6 --save-dev
npm install @prisma/client@6
.\node_modules\.bin\prisma init --datasource-provider postgresql

```

*(الأمر ده هينشئ فولدر `prisma/` وجواه ملف `schema.prisma`، وهينشئ ملف `.env`).*

### 2. وضع رابط Neon في ملف `.env`

افتح ملف `.env` وحط الرابط اللي نسخته من لوحة تحكم **Neon**:

```env
DATABASE_URL="postgresql://USER:PASSWORD@EP-HOST.aws.neon.tech/neondb?sslmode=require"

```

### 3. كتابة السكيما والـ Models في `prisma/schema.prisma`

افتح `prisma/schema.prisma` وتأكد إن الـ `provider` هو `postgresql`، وضيف الـ Models بتاعتك (مثال `User`):

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  password  String
  createdAt DateTime @default(now())
}

```

### 4. تنفيذ الـ Migration لإنشاء الجداول على Neon

شغّل الأمر ده في التيرمينال عشان Prisma يبني الجداول فعلياً في قاعدة البيانات ويولّد Client:

```bash
.\node_modules\.bin\prisma migrate dev --name init

```

*(لو عدّلت على `schema.prisma` بعد كده، شغّل نفس الأمر باسم جديد للميجريشن؛ ولو غيرت حاجة بسيطة وعايز تحدّث الـ Client بس استخدم `.\node_modules\.bin\prisma generate`).*

### 5. إنشاء ملف لـ Prisma Client (تنظيم أفضل)

اعمل ملف مثلاً `prismaClient.js` علشان تستخدم نسخة واحدة في المشروع كله:

* **لو شغال بـ `require` (CommonJS):**
```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = prisma;

```


* **لو شغال بـ `import` (`"type": "module"`):**
```javascript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default prisma;

```
npx prisma migrate dev --name descriptive_name
*/