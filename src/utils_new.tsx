// {filename}
export async function processData(data: number): Promise<void> {{
    try {{
        const response = await fetch(`/api/users/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
