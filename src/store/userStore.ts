import { create } from "zustand";

interface useUserProp {
  email: string;
  firstName: string;
  lastName: string;
  user: {
    userName: string;
    profilePicture: string;
    age: number;
    email: string;
    isVerified: boolean;
  };
  products: [];
  updateEmail: (value: string) => void;
  updateFirstName: (value: string) => void;
  updateLastName: (value: string) => void;
  updateProducts: (value: []) => void;
}


export const useUser = create<useUserProp>((set) => ({
  email: "",
  firstName: "",
  lastName: "",
  user: {
    userName: "",
    profilePicture: "",
    age: 0,
    email: "",
    isVerified: false,
  },
  products: [],
  updateEmail: (value: string) => set({ email: value }),
  updateFirstName: (value: string) => set({ firstName: value }),
  updateLastName: (value: string) => set({ lastName: value }),
  updateProducts: (value: []) => set({ products: value }),
}));
