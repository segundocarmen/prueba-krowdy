import { prisma } from '../../database';

export default {
    Query: {
        plants: () => {
            return prisma.plant.findMany({
                include: {
                    operations: true,
                    user: true
                }
            });
        },
        plant: (parent, args) => {
			try{
				const { id } = args;
				const result = prisma.plant.findUnique({
                    where: {id},
                    include: {
                        operations: true,
                        user: true
                    }
                })
				return result
			} catch (error) { 
				return error
			}
		}
    },
    Mutation: {
        addPlant: async (parent, args) => {
            try {
                const { input } = args;
                const result = await prisma.plant.create({ data: input });
                return result;
            } catch (error) {
                return error;
            }
        }
    }
};
