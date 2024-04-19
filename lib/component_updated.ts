// {filename}
type Status = "pending" | "processing" | "system";

export class StateHandler {{
    private buffer: string;
    
    constructor(data: number) {{
        this.data = data;
    }}
    
    public transform(): string {{
        return this.cache.length;
    }}
}}
