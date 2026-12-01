import Link from "next/link";

const PrivacyPage = () => (
  <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
    <h1>Informativa Privacy</h1>

    <p>
      Ai sensi del Regolamento (UE) 2016/679 (GDPR), FUSA & CAFFE&apos; DI ELIANA TANZI
      informa gli utenti che i dati personali raccolti tramite il presente sito
      web sono trattati nel rispetto dei principi di liceità, correttezza,
      trasparenza e tutela della riservatezza.
    </p>

    <h2>Titolare del trattamento</h2>
    <p>
      Ragione Sociale: FUSA & CAFFE&apos; DI ELIANA TANZI<br />
      Indirizzo: STRADA MASSIMO D&apos;AZEGLIO 72/E - 43125 Parma (PR)<br />
      Partita IVA: 03106370343<br />
      PEC: <a href="mailto:eliana.tanzi@pec.it">eliana.tanzi@pec.it</a>
    </p>

    <h2>Dati raccolti</h2>
    <p>
      I dati personali trattati possono includere:
    </p>
    <ul>
      <li>Nome, email, telefono e messaggio inviati tramite il form di contatto;</li>
      <li>Dati tecnici di navigazione (ad es. indirizzo IP) registrati automaticamente dal server che ospita il sito.</li>
    </ul>

    <h2>Finalità del trattamento</h2>
    <ul>
      <li>Rispondere alle richieste degli utenti;</li>
      <li>Gestire comunicazioni e prenotazioni;</li>
      <li>Garantire sicurezza e corretto funzionamento del sito web.</li>
    </ul>

    <h2>Base giuridica</h2>
    <p>
      Il trattamento si basa sulla richiesta dell&apos;utente (art. 6.1.b GDPR),
      sugli obblighi di legge (art. 6.1.c) e sul legittimo interesse a garantire
      la sicurezza del sito (art. 6.1.f). Il conferimento dei dati nel form è
      facoltativo, ma senza di essi non è possibile rispondere alla richiesta.
    </p>

    <h2>Fornitori di servizi</h2>
    <p>
      Per il funzionamento del sito ci avvaliamo dei seguenti fornitori, che
      trattano i dati per nostro conto come responsabili del trattamento:
    </p>
    <ul>
      <li><strong>Vercel Inc.</strong> – hosting del sito e log tecnici;</li>
      <li><strong>Sanity AS</strong> – gestione dei contenuti del sito;</li>
      <li><strong>Supabase Inc.</strong> – gestione degli ordini al tavolo (senza dati personali dei clienti) e dell&apos;area riservata;</li>
      <li><strong>EmailJS</strong> e <strong>Google (Gmail)</strong> – invio e ricezione dei messaggi del form di contatto.</li>
    </ul>
    <p>
      Alcuni di questi fornitori possono trasferire dati verso Paesi extra UE
      (in particolare Stati Uniti), sulla base delle garanzie previste dal GDPR
      (decisione di adeguatezza EU-US Data Privacy Framework o clausole contrattuali standard).
      I dati non vengono venduti né ceduti a terzi per finalità di marketing.
    </p>

    <h2>Google Maps</h2>
    <p>
      Il sito permette di visualizzare la posizione dell&apos;attività tramite
      il servizio Google Maps fornito da Google LLC. La mappa non viene caricata
      automaticamente: viene mostrata solo se l&apos;utente clicca su
      &quot;Mostra mappa&quot;. Solo in quel caso Google può installare cookie
      e raccogliere dati tecnici di navigazione, anche con trasferimento
      verso Paesi extra UE (Stati Uniti), secondo la propria informativa privacy.
    </p>

    <h2>Diritti dell&apos;utente</h2>
    <p>L&apos;utente può in qualsiasi momento esercitare i diritti previsti dagli articoli 15-22 del GDPR:</p>
    <ul>
      <li>Accesso ai dati personali;</li>
      <li>Rettifica o cancellazione dei dati;</li>
      <li>Limitazione o opposizione al trattamento;</li>
      <li>Portabilità dei dati;</li>
      <li>Revoca del consenso prestato.</li>
    </ul>

    <p>
      Le richieste possono essere inviate al titolare tramite PEC:
      <a href="mailto:eliana.tanzi@pec.it"> eliana.tanzi@pec.it</a>
    </p>
    <p>
      L&apos;utente ha inoltre il diritto di proporre reclamo al Garante per la
      protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>).
    </p>

    <h2>Conservazione dei dati</h2>
    <p>
      I messaggi ricevuti tramite il form sono conservati per il tempo necessario
      a gestire la richiesta e comunque non oltre 12 mesi. I log tecnici sono
      conservati dal fornitore di hosting per un periodo limitato. Restano salvi
      eventuali obblighi di legge.
    </p>

    <h2>Cookie e strumenti di tracciamento</h2>
    <p>
      Il sito non utilizza cookie di profilazione né strumenti di analisi
      statistica (come Google Analytics). Per maggiori informazioni
      consultare la <Link href="/cookie">Cookie Policy</Link>.
    </p>

    <p style={{ marginTop: "2rem", fontSize: "0.9rem" }}>
      Ultimo aggiornamento: 01/12/2026
    </p>
  </div>
);

export default PrivacyPage;