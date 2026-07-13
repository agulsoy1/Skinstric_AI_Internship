export type Tab = "race" | "age" | "gender";

export type AnalysisCategory = Record<string, number>;

export interface SelectedOptions {
    race: string;
    age: string;
    gender: string;
}

export interface Defaults{
    race: string;
    age: string;
    gender: string;
}