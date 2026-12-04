declare module 'qrcode/lib/core/qrcode' {
  export function create(
    text: string,
    options?: { errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H' },
  ): {
    modules: {
      size: number
      data: Uint8Array
    }
  }
}

declare module 'qrcode/lib/renderer/svg-tag' {
  export function render(
    qrData: {
      modules: {
        size: number
        data: Uint8Array
      }
    },
    options?: {
      margin?: number
      color?: { dark?: string, light?: string }
    },
  ): string
}
