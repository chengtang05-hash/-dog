import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import prisma from "@/lib/prisma"; // Direct DB access in Server Component

async function getFeaturedDogs() {
  // In a real app, maybe limit to 3 random or newest
  return await prisma.dog.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
    where: { status: 'AVAILABLE' }
  });
}

export default async function Home() {
  const featuredDogs = await getFeaturedDogs();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full py-24 lg:py-32 xl:py-40 bg-gradient-to-b from-primary/10 to-background flex items-center justify-center text-center">
        <div className="container px-4 md:px-6 space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
            给它们一个<span className="text-primary">温暖的家</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            每一只狗狗都值得被爱。在这里，你可以找到你未来的好伙伴，开始一段美好的友谊。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dogs"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              寻找好伙伴
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="w-full py-16 md:py-24 lg:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
              最新成员
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">遇见这些可爱的狗狗</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              它们正在等待一个新的开始。看看最近加入大家庭的小可爱们。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDogs.map((dog: any) => (
              <div key={dog.id} className="group relative overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                  <Image
                    src={dog.imageUrl}
                    alt={dog.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold">{dog.name}</h3>
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      {dog.breed}
                    </span>
                  </div>
                  <p className="text-muted-foreground line-clamp-2">{dog.description}</p>
                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">{dog.age}</span>
                    <Link href={`/dogs/detail/${dog.id}`} className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                      查看详情 <Heart className="h-3 w-3 fill-current" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/dogs" className="text-muted-foreground hover:text-foreground text-sm font-semibold underline underline-offset-4">
              查看更多狗狗 &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
