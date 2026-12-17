import React from 'react';
import { Routes, Route, Navigate } from 'react-router';

import AdminLayout from './components/AdminLayout';
import AdminLogin from './pages/AdminLogin';
import ProductList from './pages/ADProductList';
import ProductForm from './pages/ADProductForm';
import ProductUpdate from './pages/ADProductUpdate';
import OrderList from './pages/OrderList';
import MemberList from './pages/MemberList';
import NoticeList from './pages/NoticeList';
import NoticeForm from './pages/NoticeForm';
import NoticeView from './pages/NoticeView';

function Admin() {
  return (
    <Routes>
      {/* /admin 으로 들어오면 로그인으로 이동 */}
      <Route index element={<Navigate to="login" replace />} />
      {/* 1) 헤더·사이드바 없는 화면 */}
      <Route path="login" element={<AdminLogin />} />

      {/* 2) 헤더·사이드바 있는 화면들 */}
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="adproducts" replace />} />
        {/* path="products"처럼 쓰인 이유는 App.js에서 /admin/* < 의 구조로 되어있기 때문에 /없어도 자동으로 뒤에 붙게됨*/}
        <Route path="adproducts" element={<ProductList />} />
        <Route path="adproducts/new" element={<ProductForm />} />
        <Route path='adproducts/:package_id/edit' element={<ProductUpdate />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="members" element={<MemberList />} />
        <Route path="notices" element={<NoticeList />} />
        <Route path="notices/new" element={<NoticeForm />} />
        <Route path="notices/:id" element={<NoticeView />} />
        <Route path="notices/:id/edit" element={<NoticeForm />} />
      </Route>
    </Routes>
  );
}

export default Admin;