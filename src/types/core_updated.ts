// {filename}
export async function validateInput(input: string): Promise<Result> {{
    try {{
        const response = await fetch(`/api/products/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
