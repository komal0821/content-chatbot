import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import ChatWindow from "@/components/ChatWindow";

export default async function ChatPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/signin" });
  }

  return <ChatWindow userEmail={session.user.email ?? ""} onSignOut={handleSignOut} />;
}
