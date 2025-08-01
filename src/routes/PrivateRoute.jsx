import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  //   console.log("hello");
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  //   console.log(isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
}
