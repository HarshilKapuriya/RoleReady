import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-surface)] px-4">
      <div className="animate-slide-up">
        <SignIn
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-[#6C63FF] hover:bg-[#5A52E0] text-white",
              card: "bg-[#16162A] border border-[#2D2D4A] shadow-2xl",
              headerTitle: "text-white",
              headerSubtitle: "text-[#94A3B8]",
              socialButtonsBlockButton:
                "bg-[#0F0F1A] border-[#2D2D4A] text-white hover:bg-[#1A1A2E]",
              formFieldLabel: "text-[#94A3B8]",
              formFieldInput:
                "bg-[#0F0F1A] border-[#2D2D4A] text-white",
              footerActionLink: "text-[#6C63FF] hover:text-[#8B85FF]",
              dividerLine: "bg-[#2D2D4A]",
              dividerText: "text-[#94A3B8]",
            },
          }}
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
        />
      </div>
    </div>
  );
}
