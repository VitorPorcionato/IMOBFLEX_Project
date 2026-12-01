"use client";

import { useState } from "react";
import { LocateFixed } from "lucide-react";

export default function NearbyFilter({ active }) {
  const [message, setMessage] = useState("");
  const [requesting, setRequesting] = useState(false);

  function search(event) {
    const form = event.currentTarget.form;
    const secure = location.protocol === "https:" ? "; Secure" : "";
    if (active) {
      document.cookie =
        "imobflex-nearby=; Path=/imoveis; Max-Age=0; SameSite=Lax" + secure;
      form.requestSubmit();
      return;
    }
    if (!navigator.geolocation) {
      setMessage("Localização indisponível. Busque por cidade, bairro ou CEP.");
      return;
    }
    setRequesting(true);
    setMessage("Solicitando sua localização…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const value = [
          coords.latitude.toFixed(2),
          coords.longitude.toFixed(2),
        ].join(",");
        document.cookie =
          "imobflex-nearby=" +
          encodeURIComponent(value) +
          "; Path=/imoveis; Max-Age=900; SameSite=Lax" +
          secure;
        form.requestSubmit();
        setRequesting(false);
      },
      () => {
        setMessage(
          "Não conseguimos acessar sua localização. Busque por cidade, bairro ou CEP.",
        );
        setRequesting(false);
      },
      { timeout: 8000, maximumAge: 60000 },
    );
  }

  return (
    <div className="nearby-filter">
      <button
        type="button"
        className="btn secondary"
        onClick={search}
        disabled={requesting}
      >
        <LocateFixed size={18} aria-hidden="true" />
        {active ? "Desativar Perto de mim" : "Perto de mim"}
      </button>
      <small>
        {active
          ? "Imóveis com localização a até 50 km."
          : "Usa sua localização aproximada por até 15 minutos."}
      </small>
      {message && <small role="status">{message}</small>}
    </div>
  );
}
