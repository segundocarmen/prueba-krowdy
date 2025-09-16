/* eslint-disable @typescript-eslint/no-explicit-any */
import { GraphQLClient } from "graphql-request";
interface ResponseInterface {
    data: any;
    success: boolean;
    error?: any;
}

export const GQL_Request = async(queries: any, params: any = null):Promise<ResponseInterface> => {
    try{
        const http = new GraphQLClient(import.meta.env.VITE_BASE_URL_API);
        const response = await http.request(queries, params)
        return {data: response, success: true};
    }catch(error:any){
        return {data: error, success: false, error: error.message};
    }
} 