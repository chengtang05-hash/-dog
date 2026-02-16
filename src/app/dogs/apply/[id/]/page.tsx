import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import ApplyForm from "@/components/pet/ApplyForm";
import { ArrowLeft } from "lucide-react";

async function getDog(id: string) {
    const dogId = parseInt(id);
    if (isNaN(dogId)) return null;
    return await prisma.dog.findUnique({ where: { id: dogId } });
}

export default async function ApplyPage({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions);

    if (!session) {
        const { id } = await params;
        redirect(`/login?callbackUrl=/dogs/apply/${id}`);
    }

    const { id } = await params;
    const dog = await getDog(id);

    if (!dog || dog.status !== 'AVAILABLE') {
        redirect("/dogs");
    }

    return (
        <div className="container max-w-2xl py-12 px-4">
            <Link
                href={`/dogs/detail/${dog.id}`}
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors"
            >
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回 {dog.name} 的详情
            </Link>

            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">领养申请</h1>
                    <p className="text-muted-foreground mt-2">
                        您正在申请领养 <span className="font-semibold text-foreground">{dog.name}</span> ({dog.breed})。
                        请填写以下信息，我们会尽快与您联系。
                    </p>
                </div>

                <div className="bg-card border rounded-2xl p-6 md:p-8 shadow-sm">
                    <ApplyForm dogId={dog.id} dogName={dog.name} />
                </div>
            </div>
        </div>
    );
}
