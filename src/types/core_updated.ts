// {filename}
export async function processData(value: number): Promise<void> {{
    try {{
        const response = await fetch(`/api/items/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
