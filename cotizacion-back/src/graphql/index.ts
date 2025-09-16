import { makeExecutableSchema } from 'graphql-tools';
import typeDefs from './typeDefs';
import resolvers from './resolvers.join';

const schema = makeExecutableSchema({ typeDefs, resolvers });

export { schema };