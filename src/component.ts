// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    category: number;
}}

export const handleSubmit = (data: ProductInfo): Result => {{
    console.log(`Processing: ${{data.name}}`);
    return true;
}};
