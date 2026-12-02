import { useState } from "react";

const EMPTY = { title: "", description: "", kind: "lost", location: "", contact: "" };

const KINDS = [
  { value: "lost", label: "Perdi" },
  { value: "found", label: "Achei" },
];

export default function ItemForm({ item, onSubmit, onCancel }) {
  const [form, setForm] = useState(item ?? EMPTY);
  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (await onSubmit(form)) setForm(EMPTY);
  };

  return (
    <form className="panel form" onSubmit={handleSubmit}>
      <h2>{item ? "Editar item" : "Registrar um item"}</h2>

      <fieldset className="segmented" aria-label="Tipo do item">
        {KINDS.map(({ value, label }) => (
          <label key={value} className={`seg ${value}`}>
            <input type="radio" name="kind" value={value} checked={form.kind === value} onChange={set("kind")} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>O que é</span>
        <input maxLength={120} required value={form.title} onChange={set("title")} placeholder="Ex.: garrafa azul" />
      </label>
      <label className="field">
        <span>Detalhes</span>
        <textarea
          value={form.description}
          onChange={set("description")}
          placeholder="Cor, marca, marcas de uso"
        />
      </label>
      <label className="field">
        <span>Onde</span>
        <input maxLength={120} value={form.location} onChange={set("location")} placeholder="Ex.: biblioteca" />
      </label>
      <label className="field">
        <span>Seu contato</span>
        <input
          maxLength={120}
          required
          value={form.contact}
          onChange={set("contact")}
          placeholder="E-mail ou telefone"
        />
      </label>

      <div className="row">
        <button type="submit" className="primary">
          {item ? "Salvar alterações" : "Cadastrar item"}
        </button>
        {item && (
          <button type="button" className="ghost" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
