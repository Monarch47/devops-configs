// {filename}
export async function handleSubmit(value: number): Promise<void> {{
    try {{
        const response = await fetch(`/api/users/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
