import Link from "next/link";

interface Props {
  page: number;
  totalPages: number;
  total: number;
  basePath: string;
  currentParams: Record<string, string | undefined>;
}

function buildUrl(
  basePath: string,
  params: Record<string, string | undefined>,
  page: number
): string {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v && k !== "page") p.set(k, v);
  });
  if (page > 1) p.set("page", String(page));
  const qs = p.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  page,
  totalPages,
  total,
  basePath,
  currentParams,
}: Props) {
  if (totalPages <= 1) return null;

  const from = (page - 1) * (total / totalPages) + 1;
  const to = Math.min(page * (total / totalPages), total);

  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm text-neutral-500">
        Página {page} de {totalPages}{" "}
        <span className="text-neutral-400">({total} resultados)</span>
      </p>

      <div className="flex gap-2">
        {page > 1 && (
          <Link
            href={buildUrl(basePath, currentParams, page - 1)}
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
          >
            Anterior
          </Link>
        )}
        {page < totalPages && (
          <Link
            href={buildUrl(basePath, currentParams, page + 1)}
            className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 transition-colors"
          >
            Siguiente
          </Link>
        )}
      </div>
    </div>
  );
}
