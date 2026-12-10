import Image from "next/image";
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/components/login-form";
import AuthPanel from "@/components/auth-panel";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-7xl border">
        <div className="p-6 min-h-96 relative">
          <div className="space-y-4">
            <h1 className="text-xl font-bold text-brand-secondary/70">Welcome to AUTHY</h1>
            <p className="text-brand-secondary/70">This is a public page accessible to everyone!</p>
          </div>
        </div>
        <AuthPanel />
      </div>
    </div>
  );
}
