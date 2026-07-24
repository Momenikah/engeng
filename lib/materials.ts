import "server-only";
import { query } from "@/lib/db";

export type StudiedInfo = {
  opened: boolean;
  downloaded: boolean;
  lastAt: string;
  times: number;
};

/** Status "sudah dipelajari" per materi, untuk badge di Bank Materi. */
export async function getStudied(
  userId: string
): Promise<Record<string, StudiedInfo>> {
  const rows = await query<{
    material_id: string;
    opened: boolean;
    downloaded: boolean;
    last_at: Date;
    times: string;
  }>(
    `select material_id,
            bool_or(action = 'open')     as opened,
            bool_or(action = 'download') as downloaded,
            max(created_at)              as last_at,
            count(*)::text               as times
       from material_views
      where user_id = $1
      group by material_id`,
    [userId]
  );

  const map: Record<string, StudiedInfo> = {};
  for (const r of rows) {
    map[r.material_id] = {
      opened: r.opened,
      downloaded: r.downloaded,
      lastAt: r.last_at.toISOString(),
      times: Number(r.times),
    };
  }
  return map;
}

export function recordMaterialView(
  userId: string,
  materialId: string,
  action: "open" | "download"
) {
  return query(
    `insert into material_views (user_id, material_id, action)
     values ($1, $2, $3)`,
    [userId, materialId, action]
  );
}
