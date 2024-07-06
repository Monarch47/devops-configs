// {filename}
export async function fetchResults(item: Config): Promise<void> {{
    try {{
        const response = await fetch(`/api/data/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
