// {filename}
export async function handleSubmit(value: Config): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/items/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
