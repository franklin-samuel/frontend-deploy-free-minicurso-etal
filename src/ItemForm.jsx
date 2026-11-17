import { useState } from "react";

const EMPTY = { title: "", description: "", kind: "lost", location: "", contact: "" };

export default function ItemForm({ item, onSubmit, onCancel }) {
  const [form, setForm] = useState(item ?? EMPTY);
  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (await onSubmit(form)) setForm(EMPTY);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{item ? "Editar item" : "Novo item"}</h2>
      <select value={form.kind} onChange={set("kind")}>
        <option value="lost">Perdi</option>
        <option value="found">Achei</option>
      </select>
      <input placeholder="Título" maxLength={120} required value={form.title} onChange={set("title")} />
      <textarea placeholder="Descrição" value={form.description} onChange={set("description")} />
      <input placeholder="Local" maxLength={120} value={form.location} onChange={set("location")} />
      <input placeholder="Contato" maxLength={120} required value={form.contact} onChange={set("contact")} />
      <div className="row">
        <button type="submit">{item ? "Salvar" : "Cadastrar"}</button>
        {item && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
