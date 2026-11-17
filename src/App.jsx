import { useCallback, useEffect, useState } from "react";
import { createItem, deleteItem, listItems, updateItem } from "./api.js";
import ItemForm from "./ItemForm.jsx";

const KIND_LABEL = { lost: "Perdido", found: "Achado" };

export default function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ kind: "", status: "" });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await listItems(filters));
      setError("");
    } catch {
      setError("Não foi possível carregar os itens. A API está no ar?");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const save = (form) =>
    run(async () => {
      if (editing) {
        await updateItem(editing.id, form);
        setEditing(null);
      } else {
        await createItem(form);
      }
    });

  const toggleStatus = (item) =>
    run(() => updateItem(item.id, { status: item.status === "open" ? "resolved" : "open" }));

  const remove = (item) => window.confirm(`Remover "${item.title}"?`) && run(() => deleteItem(item.id));

  const setFilter = (field) => (event) => setFilters({ ...filters, [field]: event.target.value });

  return (
    <main>
      <h1>Achados e Perdidos</h1>

      <ItemForm key={editing?.id ?? "new"} item={editing} onSubmit={save} onCancel={() => setEditing(null)} />

      {error && <p className="error">{error}</p>}

      <div className="row filters">
        <select value={filters.kind} onChange={setFilter("kind")}>
          <option value="">Perdidos e achados</option>
          <option value="lost">Perdidos</option>
          <option value="found">Achados</option>
        </select>
        <select value={filters.status} onChange={setFilter("status")}>
          <option value="">Todos os status</option>
          <option value="open">Em aberto</option>
          <option value="resolved">Resolvidos</option>
        </select>
      </div>

      {loading && <p>Carregando…</p>}
      {!loading && !error && items.length === 0 && <p>Nenhum item encontrado.</p>}

      <ul>
        {items.map((item) => (
          <li key={item.id} className={`card ${item.status}`}>
            <span className={`badge ${item.kind}`}>{KIND_LABEL[item.kind]}</span>
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
            <small>
              {item.location && `${item.location} · `}
              {item.contact} · {new Date(item.created_at).toLocaleDateString("pt-BR")}
            </small>
            <div className="row">
              <button onClick={() => toggleStatus(item)}>
                {item.status === "open" ? "Marcar como resolvido" : "Reabrir"}
              </button>
              <button className="secondary" onClick={() => setEditing(item)}>
                Editar
              </button>
              <button className="danger" onClick={() => remove(item)}>
                Remover
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
