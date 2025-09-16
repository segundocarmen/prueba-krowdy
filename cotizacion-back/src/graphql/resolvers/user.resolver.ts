import { prisma } from '../../database';

export default {
    Query: {
        users: () => {
            return prisma.user.findMany({
				include: {
					plants: true
				}
			})
        },
        user: (parent, args) => {
			try{
				const { id } = args;
				const result = prisma.user.findUnique({
					where: {id},
					include: {
						plants: true
					}
				})
				return result
			} catch (error) { 
				return error
			}
		}
    },
    Mutation: {
        addUser: async (parent, args) => {
            try {
                const { input } = args;
                const result = await prisma.user.create({ data: input });
                return result;
            } catch (error) {
                return error;
            }
        }
    }
};
