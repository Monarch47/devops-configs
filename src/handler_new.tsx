// {filename}
export async function fetchResults(data: Options): Promise<number> {{
    try {{
        const response = await fetch(`/api/users/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
