// {filename}
export async function transformResponse(data: number): Promise<void> {{
    try {{
        const response = await fetch(`/api/data/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
