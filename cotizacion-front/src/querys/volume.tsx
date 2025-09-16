import { gql } from "@apollo/client";

export const SaveVolumeQuery = gql`
mutation AddVolume($input: VolumeInput!) {
  addVolume(input: $input) {
    id
    name
    code
    count_kg
    created_at
    updated_at
  }
}`

export const VolumesQuery = gql`
query Volumes {
  volumes {
    id
    name
    code
  }
}`