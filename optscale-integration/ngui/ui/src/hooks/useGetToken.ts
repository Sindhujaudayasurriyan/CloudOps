import { useSelector } from "react-redux";
import { INITIAL } from "containers/InitializeContainer/redux";

export const useGetToken = () => {
  const userId = useSelector((state) => state[INITIAL]?.user_id);
  const token = useSelector((state) => state[INITIAL]?.token);
  const userEmail = useSelector((state) => state[INITIAL]?.user_email);
  const caveats = useSelector((state) => state[INITIAL]?.caveats);

  // Mock values for bypass to enable frontend-only demo mode
  if (!token) {
    console.log("useGetToken: No token found, returning mock token");
    return {
      userId: "demo-user-id",
      token: "demo-token",
      userEmail: "demo@optscale.com",
      caveats: []
    };
  }

  console.log("useGetToken: Token found", token);
  return {
    userId,
    token,
    userEmail,
    caveats
  };
};
