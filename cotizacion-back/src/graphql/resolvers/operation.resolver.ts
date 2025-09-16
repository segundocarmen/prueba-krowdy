import { EnsureError } from '../../utils/utils';
import { prisma } from '../../database';

export default {
    Query: {
        operations: () => {
            return prisma.operation.findMany({
                orderBy: {
                    created_at: "asc"
                },
                include: {
                    plant: true,
                    volumes: {
                        include: {
                            volume: true
                        }
                    }
                }
            });
        },
        operationsByPlant: (parent, args) => {
            const {id} = args;
            return prisma.operation.findMany({
                where: {
                    plantId: id
                },
                include: {
                    plant: true,
                    volumes: {
                        include: {
                            volume: true
                        }
                    }
                }
            });
        },
        operation: (parent, args) => {
			try{
				const { id } = args;
				const result = prisma.operation.findUnique({
                    where: {
                        id
                    },
                    include: {
                        plant: true,
                        volumes: {
                            include: {
                                volume: true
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
        addOperation: async (parent, args) => {
            try {
                const { input } = args;
                const result = await prisma.operation.create({ data: input });
                return result;
            } catch (error) {
                return error;
            }
        },
        saveAssignation: async(parent, args) => {
            try{
                const { input } = args;
                const {operation: id, details} = input;
                const results = await Promise.all(
                    details.map(async(item) => {
                        const result = await prisma.operationVolume.upsert({
                            where: {
                                operation_id_volume_id: {
                                    operation_id: id,
                                    volume_id: item.volume
                                },
                            },
                            update: {
                                price: item.price
                            },
                            create: {
                                price: item.price,
                                volume_id: item.volume,
                                operation_id: id
                            }, 
                            include: {
                                operation: true,
                                volume: true, 
                            }
                        })
                        return result
                    })
                )
                if(results){
                    const operation = await prisma.operation.findUnique({
                        where: {id},
                        include: {
                            plant: true,
                            volumes: true
                        }
                    });
                    return operation;
                }
            } catch (err) {
                const error = EnsureError(err);
                return error;
            }
        }
    }
};