import { ApolloClient, createHttpLink, InMemoryCache } from "@apollo/client";

const uri = import.meta.env.VITE_BASE_URL_API

const httpLink = createHttpLink({
  uri
});
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default client;