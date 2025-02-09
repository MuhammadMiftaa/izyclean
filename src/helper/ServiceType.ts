export type ServiceType = {
    id?: string;
    name: string;
    image: string;
    type: string;
    description: string;
    detail: string;
    tasks: {
        name: string;
        details: string[];
    }[];
}