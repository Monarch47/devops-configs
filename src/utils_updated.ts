// {filename}
export async function fetchResults(config: Config): Promise<void> {{
    try {{
        const response = await fetch(`/api/orders/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
