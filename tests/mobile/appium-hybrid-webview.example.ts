/**
 * Appium / WebdriverIO Hybrid Android WebView Pattern Reference
 * Demonstrates switching between NATIVE_APP and WEBVIEW contexts on real Android devices.
 */
export async function switchToWebViewContext(driver: any): Promise<string> {
  const contexts: string[] = await driver.getContexts();
  const webview = contexts.find((ctx) => ctx.startsWith('WEBVIEW_'));
  if (!webview) {
    throw new Error(`No WEBVIEW context available. Found: ${contexts.join(', ')}`);
  }
  await driver.switchContext(webview);
  return webview;
}
