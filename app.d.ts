/// <reference types="./.nuxt/nuxt.d.ts" />

declare global {
  function definePageMeta(options: {
    layout?: string | false
    middleware?: string | string[]
    name?: string
    alias?: string | string[]
    keepalive?: boolean
    key?: string | ((route: any) => string)
    [key: string]: any
  }): void
}

export {}

