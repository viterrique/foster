export function hasExactDataProperties<K extends string>(
  value: unknown,
  expectedKeys: readonly K[],
): value is Record<K, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  if (prototype !== Object.prototype && prototype !== null) {
    return false;
  }

  const keys = Reflect.ownKeys(value);

  if (keys.length !== expectedKeys.length || new Set(expectedKeys).size !== expectedKeys.length) {
    return false;
  }

  return Array.from(expectedKeys).every((key) => {
    if (typeof key !== "string") return false;

    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    return descriptor !== undefined && Object.hasOwn(descriptor, "value");
  });
}
