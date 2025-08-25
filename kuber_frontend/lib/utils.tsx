export type ClassValue = string | number | boolean | undefined | null | ClassValue[] | Record<string, any>

function clsx(...inputs: ClassValue[]): string {
  const classes: string[] = []

  for (const input of inputs) {
    if (!input) continue

    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input))
    } else if (Array.isArray(input)) {
      const result = clsx(...input)
      if (result) classes.push(result)
    } else if (typeof input === "object") {
      for (const key in input as Record<string, any>) {
        if ((input as Record<string, any>)[key]) {
          classes.push(key)
        }
      }
    }
  }

  return classes.join(" ")
}

function twMerge(input: string): string {
  // Simple deduplication - keeps last occurrence of conflicting classes
  const classes = input.split(" ").filter(Boolean)
  const classMap = new Map<string, string>()

  for (const cls of classes) {
    // Extract base class name (before modifiers like hover:, md:, etc.)
    const baseClass = cls.split(":").pop() || cls
    const prefix = cls.substring(0, cls.length - baseClass.length)

    // For conflicting utility classes, keep the last one
    if (baseClass.match(/^(w-|h-|p-|m-|text-|bg-|border-|rounded-)/)) {
      const category = baseClass.match(/^[a-z]+-/)?.[0] || baseClass
      classMap.set(prefix + category, cls)
    } else {
      classMap.set(cls, cls)
    }
  }

  return Array.from(classMap.values()).join(" ")
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs))
}
