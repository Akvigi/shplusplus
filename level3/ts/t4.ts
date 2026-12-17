const mapObject = <T, R>(obj: Record<string, T>, transformer: (v: T) => R): Record<string, R> => {
    return Object.entries(obj).reduce<Record<string, R>>((acc, [key, val]) => {
        acc[key] = transformer(val);
        return acc;
    }, {})
}

console.log(mapObject({"roma": 5, "vasya": 2}, v => v > 2))