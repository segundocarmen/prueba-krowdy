import { gql } from "@apollo/client";

export const PlantsQuery = gql`
query Plants {
  plants {
    id
    name
    description
  }
}`