### 📝 User Story
As a user, I want to be able to navigate between the Home page and the Cart page seamlessly without reloading the browser, while maintaining the global layout.

### ✅ Acceptance Criteria
- [ ] تهيئة التوجيه باستخدام `createBrowserRouter` و `RouterProvider` من `react-router-dom` v6.
- [ ] دمج مكون `Layout` ليغلف جميع الصفحات.
- [ ] إنشاء مكونات مؤقتة (Placeholders) بسيطة للصفحة الرئيسية (`Home`) وصفحة السلة (`Cart`) لضمان عمل التوجيه.
- [ ] التأكد من عدم وجود أي تحذيرات (Warnings) في الـ Console تخص TypeScript.

### 💻 Technical Implementation Details (Boilerplate)
**App Component (`src/App.tsx`):**
```tsx
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/layout/Layout'; // تأكد من صحة مسار الاستيراد

// 💡 مكونات مؤقتة للتجربة (Placeholders) - سنقوم بفصلها لاحقاً
const Home: React.FC = () => (
  <div className="w-full text-center py-20 text-2xl font-bold text-gray-700">
    الصفحة الرئيسية (قائمة المنتجات ستعرض هنا)
  </div>
);

const Cart: React.FC = () => (
  <div className="w-full text-center py-20 text-2xl font-bold text-gray-700">
    سلة المشتريات
  </div>
);

// ⚙️ تهيئة نظام التوجيه
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/cart",
    element: (
      <Layout>
        <Cart />
      </Layout>
    ),
  },
]);

const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;