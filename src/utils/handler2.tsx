// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    status: number;
}}

export const fetchResults = (data: ApiResponse): Result => {{
    console.log(`Processing: ${{config.name}}`);
    return result;
}};
