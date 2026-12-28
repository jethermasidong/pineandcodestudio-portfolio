import type { MascotPose } from "../components/Mascot";

export interface ProjectItem {
    id: string;
    index: string;
    title: string;
    category: string;
    year: string;
    description: string;
    image: string;
    tags: string[];
}

export interface ServiceItem {
    number: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface AboutCardItem {
    pose: MascotPose;
    tone: 'white' | 'black';
    metric: string;
    label: string;
}