export function firstParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] || ""
  return value || ""
}

export function nameCheckPageParams(searchParams: { [key: string]: string | string[] | undefined }) {
  return {
    initialName: firstParam(searchParams.q).slice(0, 80),
    audienceParam: firstParam(searchParams.audience),
    from: firstParam(searchParams.from),
    lang: firstParam(searchParams.lang) === "es" ? ("es" as const) : ("en" as const),
  }
}
