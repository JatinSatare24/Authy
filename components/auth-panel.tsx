'use client'

import { usePathname } from "next/navigation"
import { Session } from "next-auth"

export default function AuthPanel({ session }: { session: Session | null }) {

    const pathname = usePathname()

    return (
        <div className="bg-white p-4 border-t border-gray-200">
            <div className="text-brand-secondary/70 text-sm space-y-2">
                <p>Current Path: {pathname}</p>
                <p>Auth Status: {session ? 'Logged In' : 'Logged Out'}</p>
            </div>
        </div>
    )
}