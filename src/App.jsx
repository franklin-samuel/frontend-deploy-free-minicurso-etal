import { useCallback, useEffect, useState } from "react";
import { createItem, deleteItem, listItems, updateItem } from "./api.js";
import ItemForm from "./ItemForm.jsx";

const KIND_LABEL = { lost: "Perdido", found: "Achado" };

const KIND_FILTERS = [
  { value: "", label: "Todos" },
  { value: "lost", label: "Perdidos" },
  { value: "found", label: "Achados" },
];

const STATUS_FILTERS = [
  { value: "", label: "Qualquer situação" },
  { value: "open", label: "Em aberto" },
  { value: "resolved", label: "Resolvidos" },
];

const formatDate = (iso) => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

function Filter({ label, options, value, onChange }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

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

  const setFilter = (field) => (value) => setFilters({ ...filters, [field]: value });

  const edit = (item) => {
    setEditing(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCount = items.filter((item) => item.status === "open").length;

  return (
    <main className="page">
      <header className="masthead">
        <h1>
          Achados
          <br />e Perdidos
        </h1>
        <p className="tally" aria-live="polite">
          <strong>{loading ? "–" : openCount}</strong>
          <span>{openCount === 1 ? "item esperando dono" : "itens esperando dono"}</span>
        </p>
      </header>

      <div className="layout">
        <aside className="side">
          <ItemForm key={editing?.id ?? "new"} item={editing} onSubmit={save} onCancel={() => setEditing(null)} />
        </aside>

        <section className="board" aria-label="Itens cadastrados">
          <div className="filters">
            <Filter label="Tipo" options={KIND_FILTERS} value={filters.kind} onChange={setFilter("kind")} />
            <Filter label="Situação" options={STATUS_FILTERS} value={filters.status} onChange={setFilter("status")} />
          </div>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {loading && <p className="empty">Carregando itens…</p>}
          {!loading && !error && items.length === 0 && (
            <p className="empty">Nada por aqui ainda. Registre o primeiro item no formulário.</p>
          )}

          <ul className="tickets">
            {items.map((item) => (
              <li key={item.id} className={`ticket ${item.kind} ${item.status}`}>
                <div className="stub">
                  <span className="kind">{KIND_LABEL[item.kind]}</span>
                  <time dateTime={item.created_at}>{formatDate(item.created_at)}</time>
                </div>
                <div className="body">
                  <h3>{item.title}</h3>
                  {item.status === "resolved" && <span className="done">Resolvido</span>}
                  {item.description && <p>{item.description}</p>}
                  <dl className="meta">
                    {item.location && (
                      <div>
                        <dt>Local</dt>
                        <dd>{item.location}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Contato</dt>
                      <dd>{item.contact}</dd>
                    </div>
                  </dl>
                  <div className="row actions">
                    <button className="primary" onClick={() => toggleStatus(item)}>
                      {item.status === "open" ? "Marcar como resolvido" : "Reabrir"}
                    </button>
                    <button className="ghost" onClick={() => edit(item)}>
                      Editar
                    </button>
                    <button className="ghost danger" onClick={() => remove(item)}>
                      Remover
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
