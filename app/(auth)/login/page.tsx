import { auth } from "@/auth"
import AuthPanel from "@/components/auth-panel"
import { LoginForm } from "@/components/login-form"
import { redirect } from "next/navigation"

export default async function Login() {

    const session = await auth()

    if (session) {
        redirect('/')
    }

    return (
        <div className="min-h-screen">
            <div className="mx-auto w-full max-w-7xl border">
                <div className="p-6 min-h-96 flex justify-center items-center">
                    <div className="space-y-4 max-w-md w-full">
                        <h1 className="text-xl font-bold text-brand-secondary/70">Login</h1>
                        <p className="text-brand-secondary/70">Please login to access your account</p>
                        <LoginForm />
                    </div>
                </div>
                <AuthPanel session={session} />
            </div>
        </div>
    )
}