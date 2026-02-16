import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    // Create initial user (Admin)
    const adminEmail = 'admin@example.com'
    const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } })
    if (!existingAdmin) {
        await prisma.user.create({
            data: {
                email: adminEmail,
                password: bcrypt.hashSync('password123', 10),
                name: 'Admin User',
                role: 'ADMIN',
            },
        })
        console.log('Created admin user')
    }

    // Create some dogs
    const dogs = [
        {
            name: 'Bella',
            breed: 'Golden Retriever',
            age: '2 years',
            gender: 'Female',
            size: 'Large',
            description: 'Friendly and energetic. Loves to play fetch in the park.',
            imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
            status: 'AVAILABLE',
        },
        {
            name: 'Max',
            breed: 'German Shepherd',
            age: '3 years',
            gender: 'Male',
            size: 'Large',
            description: 'Loyal and protective. Great with families and other dogs.',
            imageUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=800&q=80',
            status: 'AVAILABLE',
        },
        {
            name: 'Luna',
            breed: 'Beagle',
            age: '1 year',
            gender: 'Female',
            size: 'Medium',
            description: 'Curious puppy. Loves sniffing around and exploring new places.',
            imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80',
            status: 'AVAILABLE',
        },
        {
            name: 'Charlie',
            breed: 'Labrador',
            age: '4 months',
            gender: 'Male',
            size: 'Medium',
            description: 'Playful puppy looking for a loving home. Vaccinated and healthy.',
            imageUrl: 'https://images.unsplash.com/photo-1591769225440-811ad7d6eca6?auto=format&fit=crop&w=800&q=80',
            status: 'ADOPTED',
        },
        {
            name: 'Daisy',
            breed: 'Corgi',
            age: '2 years',
            gender: 'Female',
            size: 'Small',
            description: 'Short legs, big heart. Loves belly rubs and treats.',
            imageUrl: 'https://images.unsplash.com/photo-1519098901909-b1553a119045?auto=format&fit=crop&w=800&q=80',
            status: 'AVAILABLE',
        }
    ]

    for (const dog of dogs) {
        const existingDog = await prisma.dog.findFirst({ where: { name: dog.name } })
        if (!existingDog) {
            await prisma.dog.create({ data: dog })
            console.log(`Created dog: ${dog.name}`)
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
