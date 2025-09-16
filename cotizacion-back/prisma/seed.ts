import { prisma } from '../src/database';


    async function main() {
      const created_user = await prisma.user.create({
        data: {
          name: 'John',
          last_name: 'Doe',
        },
      });

      await prisma.plant.create({
        data: {
          name: 'Perú',
          description: 'Descripción de la planta peruana',
          userId: created_user.id
        },
      });

      await prisma.plant.create({
        data: {
          name: 'Chile',
          description: 'Descripción de la planta chilena',
          userId: created_user.id
        },
      });

      console.log('Database seeded successfully!');
    }

    main()
      .catch((e) => {
        console.error(e);
        process.exit(1);
      })
      .finally(async () => {
        await prisma.$disconnect();
      });