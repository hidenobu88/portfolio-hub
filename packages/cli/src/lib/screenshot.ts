// ライブURLのスクリーンショットを撮る。
// Playwright は任意依存（重いブラウザDLを避けるため）。未導入なら false を返し、
// 呼び出し側は手動アップロードにフォールバックする。
export async function captureScreenshot(url: string, outPath: string): Promise<boolean> {
  try {
    // 動的 import。未インストールなら catch へ。
    const pw = await import("playwright").catch(() => null);
    if (!pw) {
      console.log(
        "  ⚠ Playwright が見つかりません。自動撮影をスキップします。\n" +
          "    自動撮影を使うには: npm i -D playwright && npx playwright install chromium",
      );
      return false;
    }
    const browser = await pw.chromium.launch();
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.screenshot({ path: outPath });
    await browser.close();
    return true;
  } catch (e) {
    console.log(`  ⚠ スクリーンショットの取得に失敗しました: ${(e as Error).message}`);
    return false;
  }
}
