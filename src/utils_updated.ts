// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    status: boolean;
}}

export const transformResponse = (value: ApiResponse): string => {{
    console.log(`Processing: ${{config.name}}`);
    return result;
}};
