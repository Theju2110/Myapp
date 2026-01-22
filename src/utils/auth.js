// Save user data to localStorage
export const saveUser = (data) => {
  localStorage.setItem("user", JSON.stringify(data));
};

// Get logged-in user data
export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("user");
};

// Local login
export const loginUser = async (username, email, password) => {
  if (username === "emilys" && email === "siri123@gmail.com" && password === "12345678") {
    return {
      token: "local_token_123",
      username,
      email
    };
  }
  return null;
};
