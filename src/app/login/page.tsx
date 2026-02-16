"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Dog, Loader2, Lock, Mail } from "lucide-react";

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/";
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const result = await signIn("credentials", {
                redirect: false,
                email,
                password,
            });

            if (result?.error) {
                setError("邮箱或密码错误，请重试。");
                return;
            }

            router.push(callbackUrl);
            router.refresh();
        } catch (err) {
            setError("登录出现问题，请稍后重试。");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="w-full max-w-md space-y-8 bg-card p-8 rounded-3xl border shadow-lg">
            <div className="flex flex-col items-center justify-center text-center space-y-2">
                <div className="bg-primary/10 p-3 rounded-2xl">
                    <Dog className="h-10 w-10 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">欢迎回来</h1>
                <p className="text-muted-foreground">请输入您的账户信息以继续</p>
            </div>

            {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-xl text-sm font-medium">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            邮箱地址
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            defaultValue="admin@example.com"
                            placeholder="name@example.com"
                            className="w-full px-4 py-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-semibold flex items-center gap-2">
                            <Lock className="h-4 w-4 text-muted-foreground" />
                            密码
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            defaultValue="password123"
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 h-12 bg-primary text-primary-foreground font-bold rounded-xl shadow-md hover:bg-primary/90 transition-all disabled:opacity-70"
                >
                    {isLoading ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                        "立即登录"
                    )}
                </button>
            </form>

            <div className="text-center text-sm">
                <p className="text-muted-foreground">
                    还不是会员?{" "}
                    <Link href="/register" className="text-primary font-bold hover:underline">
                        立即注册
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <Suspense fallback={<Loader2 className="h-10 w-10 animate-spin text-primary" />}>
                <LoginForm />
            </Suspense>
        </div>
    );
}
