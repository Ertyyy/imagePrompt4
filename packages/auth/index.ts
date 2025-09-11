import { getCurrentUser as getNextAuthUser } from "./nextauth";

export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export const authOptions = {
  pages: {
    signIn: "/login",
  },
}

export async function getCurrentUser() {
  return await getNextAuthUser();
}
