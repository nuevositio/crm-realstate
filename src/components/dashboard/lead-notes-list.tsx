export interface NoteItem {
  id: string;
  content: string;
  createdAt: Date;
  author: { id: string; fullName: string } | null;
}

interface Props {
  notes: NoteItem[];
}

export function LeadNotesList({ notes }: Props) {
  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="mb-3 text-sm font-semibold text-gray-900">Notas internas</h3>
        <p className="text-sm text-gray-400">No hay notas registradas.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="mb-4 text-sm font-semibold text-gray-900">
        Notas internas{" "}
        <span className="font-normal text-gray-400">({notes.length})</span>
      </h3>
      <ul className="space-y-4">
        {notes.map((note) => (
          <li key={note.id} className="border-l-2 border-gray-200 pl-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium text-gray-700">
                {note.author?.fullName ?? "Usuario eliminado"}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(note.createdAt).toLocaleDateString("es-UY", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {note.content}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
