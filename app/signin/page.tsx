import { redirect } from "next/navigation";
import { auth, signIn } from "@/lib/auth";
import GoogleIcon from "@/components/GoogleIcon";

const FEATURES = [
  { icon: "📸", label: "Upload a photo", isAI: false },
  { icon: "🎯", label: "Pick your niche", isAI: false },
  { icon: "✨", label: "Get AI-crafted ideas", isAI: true },
];

export default async function SignInPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/chat");
  }

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center px-6 bg-gradient-to-br from-brand via-accent to-brand-hover">
      <div
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-hover opacity-40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent opacity-40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-2xl text-center space-y-6">
        <div className="space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl">
            ✨
          </div>
          <h1 className="text-2xl font-bold text-white">Creator Content Agent</h1>
          <p className="text-sm text-white/80">Turn any photo into your next viral reel.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {FEATURES.map((f) => (
            <span
              key={f.label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ${
                f.isAI ? "bg-accent text-[#23182c] font-medium" : "bg-white/10 text-white/90"
              }`}
            >
              <span>{f.icon}</span>
              {f.label}
            </span>
          ))}
        </div>

        <form
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/chat" });
          }}
        >
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-md transition hover:bg-gray-50"
          >
            <GoogleIcon />
            Sign in with Google
          </button>
        </form>
      </div>
    </main>
  );
}
