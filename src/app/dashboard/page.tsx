import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Clock, CheckCircle2, XCircle, LayoutDashboard, Heart } from "lucide-react";

async function getUserApplications(userId: number) {
    return await prisma.application.findMany({
        where: { userId },
        include: {
            dog: true,
        },
        orderBy: { createdAt: "desc" },
    });
}

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/login?callbackUrl=/dashboard");
    }

    const applications = await getUserApplications(parseInt((session.user as any).id));

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "APPROVED":
                return <CheckCircle2 className="h-5 w-5 text-green-500" />;
            case "REJECTED":
                return <XCircle className="h-5 w-5 text-red-500" />;
            default:
                return <Clock className="h-5 w-5 text-amber-500" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "APPROVED":
                return "已通过";
            case "REJECTED":
                return "未通过";
            default:
                return "审核中";
        }
    };

    return (
        <div className="container py-12 px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-xl">
                        <LayoutDashboard className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">个人中心</h1>
                        <p className="text-muted-foreground">欢迎回来，{session.user.email}</p>
                    </div>
                </div>
            </div>

            <div className="grid gap-8">
                <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b bg-muted/30">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Heart className="h-5 w-5 text-primary" />
                            我的领养申请
                        </h2>
                    </div>

                    <div className="divide-y">
                        {applications.length > 0 ? (
                            applications.map((app: any) => (
                                <div key={app.id} className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6 transition-colors hover:bg-muted/10">
                                    <div className="h-20 w-20 relative rounded-2xl overflow-hidden bg-muted flex-shrink-0">
                                        {app.dog.imageUrl && (
                                            <Image
                                                src={app.dog.imageUrl}
                                                alt={app.dog.name}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>

                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-lg">{app.dog.name}</h3>
                                            <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full border bg-background">
                                                {app.dog.breed}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-1 italic">
                                            &quot;{app.message}&quot;
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            提交于 {new Date(app.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div className="flex flex-col items-end gap-2 pr-2">
                                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border shadow-sm">
                                            {getStatusIcon(app.status)}
                                            <span className="text-sm font-bold">{getStatusText(app.status)}</span>
                                        </div>
                                        <Link
                                            href={`/dogs/${app.dogId}`}
                                            className="text-xs text-primary font-semibold hover:underline"
                                        >
                                            查看狗狗详情 &rarr;
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center space-y-4">
                                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-muted">
                                    <Heart className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">还没有申请</h3>
                                    <p className="text-muted-foreground max-w-xs mx-auto">
                                        看来您还没有遇到心仪的狗狗。快去首页看看有哪些可爱的小家伙正在等待您吧！
                                    </p>
                                </div>
                                <Link
                                    href="/dogs"
                                    className="inline-flex h-10 items-center justify-center rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                                >
                                    去逛逛
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
