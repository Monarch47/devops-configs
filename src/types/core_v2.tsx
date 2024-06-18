// {filename}
export async function handleSubmit(options: Options): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/products/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
