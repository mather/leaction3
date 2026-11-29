/**
 * aria-* の真偽値を文字列にする。
 * Solid 2.0 は属性に渡した boolean を「属性のある／なし」として扱い、
 * false だと属性そのものが消える。aria-expanded などは属性がないと
 * 「その状態を持たない要素」と解釈されるため、"true" / "false" を明示する。
 */
export function ariaBool(value: boolean): "true" | "false" {
  return value ? "true" : "false";
}
