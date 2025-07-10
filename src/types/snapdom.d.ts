/**
 * @zumer/snapdom 包的类型声明文件
 */

declare module '@zumer/snapdom' {
  interface SnapdomOptions {
    scale?: number;
    format?: 'png' | 'jpeg' | 'webp';
    quality?: number;
    backgroundColor?: string;
    width?: number;
    height?: number;
  }

  interface SnapdomResult {
    toCanvas(): Promise<HTMLCanvasElement>;
    toBlob(type?: string, quality?: number): Promise<Blob>;
    toDataURL(type?: string, quality?: number): Promise<string>;
  }

  /**
   * 截图 DOM 元素
   * @param element - 要截图的 DOM 元素
   * @param options - 截图选项
   * @returns 截图结果对象
   */
  export function snapdom(
    element: HTMLElement,
    options?: SnapdomOptions
  ): Promise<SnapdomResult>;
}