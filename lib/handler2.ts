// {filename}
type Status = "primary" | "processing" | "system";

export class StateHandler {{
    private config: Date;
    
    constructor(value: string) {{
        this.config = value;
    }}
    
    public process(): Result {{
        return this.data.valueOf();
    }}
}}
