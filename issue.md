### 📝 User Story
As a user, I want a consistent layout across all pages featuring a navigation bar and a footer, so that I can easily navigate the e-commerce store and find what I need.

### ✅ Acceptance Criteria
- [ ] إنشاء مكون `Layout` يستقبل الـ `children` بشكل صحيح باستخدام TypeScript `interface`.
- [ ] استخدام دلالات HTML الصحيحة (Semantic HTML) مثل `<header>`, `<main>`, و `<footer>` لتحقيق التوافقية مع محركات البحث (SEO) وقارئات الشاشة.
- [ ] ضمان أن يكون الهيكل متجاوباً (Responsive) بالكامل باستخدام Tailwind CSS ولا يسبب أي مشاكل في الأداء (LCP).
- [ ] استدعاء المكون وتغليف محتوى التطبيق به داخل `App.tsx`.

### 💻 Technical Implementation Details (Boilerplate)
**Layout Component (`src/components/layout/Layout.tsx`):**
```tsx
import React from 'react';

// 💡 تذكر: الصرامة هنا مطلوبة، حدد نوع البيانات بدقة ولا تستخدم any
interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      {/* TODO: سيتم فصل هذا لاحقاً في مكون Navbar مستقل */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">E-Commerce</h1>
          <nav>
            {/* روابط التنقل المؤقتة */}
            <span className="text-gray-600">Cart (0)</span>
          </nav>
        </div>
      </header>

      {/* المحتوى الرئيسي للتطبيق */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>

      {/* TODO: سيتم فصل هذا لاحقاً في مكون Footer مستقل */}
      <footer className="bg-gray-900 text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} E-Commerce App. All rights reserved.</p>
        </div>
      </footer>
      
    </div>
  );
};