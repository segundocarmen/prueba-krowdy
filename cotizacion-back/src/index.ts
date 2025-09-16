const port = 4000;

import { ApolloServer } from 'apollo-server'
import { schema } from "./graphql/index"

const server = new ApolloServer({
    schema,
    context({ req }: any) {
        return {
            user: req.user
        }
    }
})

server.listen(port, () => {
    console.log('##########################################################');
    console.log('#####         STARTING SERVER IN PORT '+port+'           #####');
    console.log('##########################################################\n');
});