// Instead of writing localStorage.setItem() and localStorage.getItem() everywhere,
//  we'll create helper functions.
const USERS_KEY = "users";

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (user) => {
  const users = getUsers();

  users.push(user);

  saveUsers(users);
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find((user) => user.email === email);
};

export const findUser = (email, password) => {
  const users = getUsers();

  return (
    users.find(
      (user) =>
        user.email === email &&
        user.password === password
    ) || null
  );
};

export const emailExists = (email) => {
  const users = getUsers();

  return users.some((user) => user.email === email);
};