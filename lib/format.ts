// 价格一律以「仙」为单位的整数保存：RM85.00 = 8500
export function formatPrice(sen: number): string {
  return `RM ${(sen / 100).toLocaleString("en-MY", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
