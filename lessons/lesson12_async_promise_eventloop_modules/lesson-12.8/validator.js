export function validateID(id) {
    if (id >= 0 && id <= 10) {
        return id;
    }
        throw new Error('number must be a positive number and ending 10');
}