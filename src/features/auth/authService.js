// src/features/auth/authService.js

export const registerUser = (userData) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const exists = users.find(u => u.phone === userData.phone);
  if (exists) {
    throw new Error("Utilisateur déjà existant");
  }

  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users));
};

export const loginUser = ({ phone, password }) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const user = users.find(
    u => u.phone === phone && u.password === password
  );

  if (!user) {
    throw new Error("Identifiants incorrects");
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
};

export const logoutUser = () => {
  localStorage.removeItem("currentUser");
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};