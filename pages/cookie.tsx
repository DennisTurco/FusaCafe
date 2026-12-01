import Link from "next/link";

const CookiePage = () => (
  <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
    <h1>Cookie Policy</h1>
    <p>
      Il sito FUSA & CAFFE&apos; DI ELIANA TANZI non utilizza cookie di profilazione
      né cookie analitici e non installa strumenti di tracciamento di terze parti
      durante la normale navigazione. Per questo motivo non è necessario un banner
      di consenso.
    </p>

    <h2>Tipologie di cookie utilizzati</h2>
    <ul>
      <li>
        <strong>Cookie tecnici:</strong> eventualmente necessari per il corretto
        funzionamento del sito (ad es. gestione della sessione nell&apos;area riservata).
        Non richiedono consenso.
      </li>
    </ul>

    <h2>Google Maps</h2>
    <p>
      La mappa con la posizione del locale non viene caricata automaticamente.
      Solo se l&apos;utente clicca su &quot;Mostra mappa&quot; viene caricato il servizio
      Google Maps, che può installare propri cookie e raccogliere dati di navigazione.
      In alternativa è possibile aprire l&apos;indirizzo direttamente sul sito di Google Maps.
      Maggiori dettagli nella <Link href="/privacy">Privacy Policy</Link>.
    </p>

    <h2>Riferimenti normativi</h2>
    <p>
      La gestione dei cookie è conforme all&apos;art. 122 del Codice Privacy e al Regolamento
      (UE) 2016/679 (GDPR).
    </p>

    <p style={{ marginTop: "2rem", fontSize: "0.9rem" }}>
      Ultimo aggiornamento: 01/12/2026
    </p>
  </div>
);

export default CookiePage;
