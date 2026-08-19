import { test, expect } from "@playwright/test";

test("PE case supports assessment, optimization, intubation, and debrief", async ({ page }) => {
  await page.goto("/simulation/massive-pe-rv-failure");
  const historyDialog = page.getByRole("dialog", { name: "History & physical" });
  await expect(historyDialog).toContainText("Sudden shortness of breath, chest pressure, and near-syncope.");
  await expect(historyDialog).toContainText("Jugular venous distention is present.");
  await historyDialog.getByRole("button", { name: "Return to bedside" }).click();
  await expect(page.getByText("86/54")).toBeVisible();
  await page.getByRole("button", { name: "POCUS" }).click();
  const pocusDialog = page.getByRole("dialog", { name: "POCUS" });
  await expect(page.getByAltText("Stylized apical four-chamber POCUS view showing a dilated right ventricle")).toBeVisible();
  await expect(pocusDialog.getByText("Severely dilated RV", { exact: false })).not.toBeVisible();
  await pocusDialog.getByRole("button", { name: "Show report" }).click();
  await expect(pocusDialog.getByText("Severely dilated RV", { exact: false })).toBeVisible();
  await pocusDialog.getByRole("button", { name: "Return to bedside" }).click();
  await expect(page.getByLabel("Previous clinical findings").getByRole("button", { name: /POCUS/ })).toBeVisible();
  await page.getByRole("button", { name: "Norepinephrine" }).click();
  await expect(page.getByText("102/64")).toBeVisible();
  await page.getByRole("button", { name: "Intubate" }).click();
  await expect(page.getByText("92/58")).toBeVisible();
  await expect(page.getByRole("img", { name: "Animated ventilator pressure and flow waveforms" })).toBeVisible();
  await expect(page.getByText("7.9 L/min", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /STOP & DISCUSS/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Intubation in acute RV failure");
  await page.getByRole("button", { name: "Resume simulation" }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
