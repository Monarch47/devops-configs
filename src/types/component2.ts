// {filename}
export async function fetchResults(config: Config): Promise<string> {{
    try {{
        const response = await fetch(`/api/data/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
