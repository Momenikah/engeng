"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { recordMaterialView } from "@/lib/materials";
import { MATERIALS } from "@/lib/catalog";

/**
 * Dipanggil saat user membuka atau mengunduh materi. Gagal mencatat tidak
 * boleh mengganggu user — materinya tetap terbuka, jadi error hanya di-log.
 */
export async function markMaterial(
  materialId: string,
  action: "open" | "download",
): Promise<void> {
  const me = await getCurrentUser();
  if (!me || me.status !== "active") return;

  // Jangan percaya id dari klien begitu saja.
  if (!MATERIALS.some((m) => m.id === materialId)) return;

  try {
    await recordMaterialView(me.id, materialId, action);
    revalidatePath("/materials");
    revalidatePath("/ringkasan");
    revalidatePath("/");
  } catch (e) {
    console.error("Gagal mencatat jejak materi:", e);
  }
}

export async function finishLesson(id: string) {
  const me = await getCurrentUser();
  if (!me || me.status !== "active") return false;
  if (!MATERIALS.some((m) => m.kind === "lesson" && m.id === id)) return false;
  try {
    await recordMaterialView(me.id, id, "open");
    revalidatePath("/materials");
    revalidatePath("/ringkasan");
    revalidatePath("/");
    return true;
  } catch {
    return false;
  }
}
