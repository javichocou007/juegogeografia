export function normalizeConcelloName(value: string): string {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/-/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/^(?:a|o|as|os)\s+/, "");
}
