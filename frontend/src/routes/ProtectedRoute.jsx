
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Outlet } from "react-router-dom";

import { openAuthModal } from "@/store/uiSlice";

const ProtectedRoute = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, checkingAuth } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (checkingAuth || isAuthenticated) {
      return;
    }

    // Preserve the originally requested protected route.
    const returnTo = {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
    };

    // Original public page, if the user navigated
    // to the protected route from within the application.
    const backgroundLocation = location.state?.backgroundLocation;

    // Fallback for direct URL access.
    const destination = backgroundLocation || {
      pathname: "/",
      search: "",
      hash: "",
    };

    // Open authentication modal.
    dispatch(openAuthModal());

    // Return to the original public page.
    // Keep the protected destination in navigation state.
    navigate(
      `${destination.pathname}${destination.search || ""}${destination.hash || ""}`,
      {
        replace: true,
        state: {
          returnTo,
        },
      }
    );
  }, [
    checkingAuth,
    isAuthenticated,
    location,
    navigate,
    dispatch,
  ]);

  // Wait until authentication status is determined.
  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">
          Checking your session...
        </p>
      </div>
    );
  }

  // Never render protected content for unauthenticated users.
  if (!isAuthenticated) {
    return null;
  }

  return <Outlet />;
};

export default ProtectedRoute;



  // return (
  //     <Navigate
  //       to={previousPath}
  //       replace
  //       state={{
  //         returnTo: {
  //           pathname: location.pathname,
  //           search: location.search,
  //           hash: location.hash,
  //         },
  //       }}
  //     />
  //   );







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