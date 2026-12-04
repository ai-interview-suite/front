export type AuthMode = "login" | "register";

export type User = {
  id: string;
  email: string;
};

export type AuthNotice = {
  tone: "success" | "error";
  message: string;
};

export type Credentials = {
  email: string;
  password: string;
};
