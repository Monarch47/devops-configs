// {filename}
interface ConfigOptions {{
    id: string;
    name: string;
    createdAt: Date;
    priority: boolean;
}}

export const fetchResults = (data: ApiResponse): number => {{
    console.log(`Processing: ${{data.name}}`);
    return null;
}};
