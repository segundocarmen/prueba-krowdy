import { gql } from "@apollo/client";



export const OperationsQuery = gql`
query Operations {
  operations {
    id
    name
    description
    volumes {
      volume {
        id
        name
        count_kg
      }
      price
    }
  }
}`

export const OperationsByPlantQuery = gql`
query OperationsByPlant($operationsByPlantId: ID!) {
  operationsByPlant(id: $operationsByPlantId) {
    id
    name
    description
    volumes {
      volume {
        id
        name
        count_kg
      }
      price
    }
  }
}`

export const OperationsDetailQuery = gql`
query Operation($operationId: ID!) {
  operation(id: $operationId) {
    id
    name
    description
    created_at
    updated_at
    volumes {
      volume {
        id
        name
      }
      price
    }
    plant {
      name
    }
  }
}`

export const SaveOperationQuery = gql`
mutation AddOperation($input: OperationInput!) {
  addOperation(input: $input) {
    id
    name
    description
    created_at
    updated_at
  }
}`

export const SaveAssignationQuery = gql`
mutation SaveAssignation($input: AssignationInput!) {
  saveAssignation(input: $input) {
    id
    name
    description
    created_at
    updated_at
    plant {
      id
      name
    }
    volumes {
      price
    }
  }
}`