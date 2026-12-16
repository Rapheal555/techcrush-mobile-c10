import { create } from "zustand";

interface userState {
  email: string;
  firstName: string;
  lastName: string;

  updateEmail: (value: string) => void;
  updateFirstName: (value: string) => void;
  updateLastName: (value: string) => void;
}

export const useUser = create<userState>((set) => ({
  email: "",
  firstName: "",
  lastName: "",
  updateEmail: (value: string) => set({ email: value }),
  updateFirstName: (value: string) => set({ firstName: value }),
  updateLastName: (value: string) => set({ lastName: value }),
}));

 

// const useBear = create((set) => ({
//   bears: 0,
//   increasePopulation: () => set((state:number) => ({ bears: state.bears + 1 })),
//   removeAllBears: () => set({ bears: 0 }),
//   updateBears: (newBears:number) => set({ bears: newBears }),
// }));
