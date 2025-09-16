import { prisma } from '../../database';

export default {
    Query: {
        volumes: () => {
            return prisma.volume.findMany({
                orderBy: {
                    count_kg: 'asc'
                },
                include: {
                    operations: {
                        include: {
                            operation: true
                        }
                    }
                }
            });
        },
        volume: (parent, args) => {
			try{
				const { id } = args;
				const result = prisma.volume.findUnique({
                    where: {id},
                    include: {
                        operations: {
                            include: {
                                operation: true
                            }
                        }
                    }
                })
				return result
			} catch (error) { 
				return error
			}
		}
    },
    Mutation: {
        addVolume: async (parent, args) => {
            try {
                const { input } = args;
                const result = await prisma.volume.create({ data: {...input, count_kg: parseInt(input.count_kg)} });
                return result;
            } catch (error) {
                return error;
            }
        }
    }
};
