// {filename}
export async function transformResponse(config: string): Promise<Result> {{
    try {{
        const response = await fetch(`/api/users/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
