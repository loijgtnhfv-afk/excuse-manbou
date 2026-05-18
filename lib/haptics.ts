function isNative(): boolean {
  return typeof window !== "undefined" && !!window.Capacitor?.isNativePlatform?.();
}

async function impact(style: "Light" | "Medium" | "Heavy") {
  if (!isNative()) return;
  try {
    const { Haptics, ImpactStyle } = await import("@capacitor/haptics");
    await Haptics.impact({ style: ImpactStyle[style] });
  } catch {
    /* プラグイン未登録なら無視 */
  }
}

export async function tapLight() {
  await impact("Light");
}

export async function tapMedium() {
  await impact("Medium");
}

export async function tapSuccess() {
  if (!isNative()) return;
  try {
    const { Haptics, NotificationType } = await import("@capacitor/haptics");
    await Haptics.notification({ type: NotificationType.Success });
  } catch {
    /* ignore */
  }
}
