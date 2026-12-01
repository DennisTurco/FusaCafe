"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../styles/MapsPosition.module.scss";

const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d210.40739024735052!2d10.317619564944055!3d44.803366708887864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47806afa6fa652e3%3A0xa0b70bc95f985623!2sStrada%20Massimo%20D&#39;Azeglio%2C%2072%2C%2043125%20Parma%20PR!5e0!3m2!1sit!2sit!4v1741605278447!5m2!1sit!2sit";

const MAPS_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Strada+Massimo+D%27Azeglio+72%2Fe+43125+Parma+PR";

// La mappa di Google viene caricata solo dopo il clic dell'utente:
// finché non clicca, nessun dato viene inviato a Google (GDPR).
const MapsPosition = () => {
  const [showMap, setShowMap] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h3 className={styles.title}>Vieni a trovarci!</h3>
        <p className={styles.text}>Il nostro CatCaffè è situato in Strada Massimo D&apos;Azeglio 72/e, 43125 Parma PR.</p>
        <div className={styles.mapContainer}>
          {showMap ? (
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              title="Mappa di Fusa & Caffè"
              className={styles.mapIframe}
            ></iframe>
          ) : (
            <div className={styles.mapPlaceholder}>
              <p>
                Per vedere la mappa verrà caricato Google Maps, che può raccogliere dati
                di navigazione. <Link href="/privacy">Privacy Policy</Link>
              </p>
              <div className={styles.mapButtons}>
                <button type="button" onClick={() => setShowMap(true)}>
                  Mostra mappa
                </button>
                <a href={MAPS_LINK_URL} target="_blank" rel="noopener noreferrer">
                  Apri in Google Maps
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default MapsPosition;
