import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";


import { useEffect } from "react";
import {  useLocation } from "react-router-dom";
import { openAuthModal } from "@/store/uiSlice";

const ProtectedRoute = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { isAuthenticated, loading } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      dispatch(openAuthModal());
    }
  }, [
    loading,
    isAuthenticated,
    dispatch,
    location.pathname,
  ]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Checking your session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <h1 className="text-xl font-semibold">
          Sign in to continue
        </h1>

        <p className="text-slate-600">
          Please sign in to access this page.
        </p>

        <button
          type="button"
          onClick={() => dispatch(openAuthModal())}
          className="rounded-lg bg-red-600 px-5 py-2.5  font-medium text-white hover:bg-red-700"
        >
          Sign in
        </button>
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;












    {/* Protected Flow (Booking)
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/seat-selection/:showId" element={<SeatSelection />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      Auth Layout
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route> */}