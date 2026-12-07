import { Route } from "react-router-dom";
import ProtectedRoute from "@/routes/ProtectedRoute";
import ProfilePage from "@/modules/public/profile/pages/ProfilePage";
import MainLayout from "@/components/layout/MainLayout";
import SeatLayoutPage from "@/modules/public/booking/pages/SeatLayoutPage";

const ProtectedRoutes = () => {
  return (
    <Route element={<ProtectedRoute />}>
      <Route element={<MainLayout />}>
      <Route path="/my-profile" element={<ProfilePage/>}/>

       <Route path="/movies/:city/:slug/:showId/seats" element={<SeatLayoutPage />} />
       
      </Route>
    </Route>
  );
};

export default ProtectedRoutes;