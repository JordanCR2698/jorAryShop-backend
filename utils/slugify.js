export function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")//eliminar acentos
        .replace(/[^a-z0-9]+/g,"_")//convertir espacios y simbolos en _
        .replace(/^-+|-+$/g, "");//quitar guiones del inicio y final
}