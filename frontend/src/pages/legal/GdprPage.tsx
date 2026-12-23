import { LegalDocumentLayout } from '@/components/legal/LegalDocumentLayout';
import { Alert } from '@mui/material';

export const GdprPage = () => {
  return (
    <LegalDocumentLayout title="Adatkezelési tájékoztató (GDPR)">
      <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
        A szögletes zárójelben ([...]) szereplő adatokat az éles indulás előtt a vállalkozás
        hivatalos cégadataival kell véglegesíteni.
      </Alert>

      <h2>1. Adatkezelő adatai</h2>
      <ul>
        <li>
          <strong>Adatkezelő neve:</strong> [Vállalkozás hivatalos neve]
        </li>
        <li>
          <strong>Székhely:</strong> [Irányítószám, Város, Utca, házszám]
        </li>
        <li>
          <strong>Adószám:</strong> [12345678-2-42]
        </li>
        <li>
          <strong>E-mail elérhetőség adatvédelmi ügyekben:</strong> [info@domain.hu]
        </li>
        <li>
          <strong>Telefonszám:</strong> [+36 XX XXX XXXX]
        </li>
      </ul>

      <h2>2. A kezelt személyes adatok köre, az adatkezelés célja és jogalapja</h2>
      <p>
        A webáruházban történő vásárlás regisztráció nélkül zajlik. A megrendelés teljesítéséhez az
        alábbi személyes adatokat kezeljük:
      </p>
      <ul>
        <li>
          <strong>Megrendelés és kiszállítás teljesítése:</strong> Vevő teljes neve, szállítási címe
          (vagy csomagautomata azonosítója), e-mail címe, telefonszáma. <em>Jogalap:</em> a
          szerződés teljesítése (GDPR 6. cikk (1) bekezdés b) pont).
        </li>
        <li>
          <strong>Számlázás és számviteli kötelezettség:</strong> Számlázási név, számlázási cím,
          céges vásárlás esetén adószám. <em>Jogalap:</em> jogi kötelezettség teljesítése (GDPR 6.
          cikk (1) bekezdés c) pont, a számviteli törvény alapján).
        </li>
        <li>
          <strong>Kapcsolattartás és ügyfélszolgálat:</strong> A megrendelés során megadott e-mail
          cím, telefonszám és a rendeléshez fűzött megjegyzés. <em>Jogalap:</em> szerződés
          teljesítése.
        </li>
      </ul>

      <h2>3. Az adatok megőrzésének időtartama</h2>
      <ul>
        <li>
          A kiállított számlákat és a hozzájuk kapcsolódó bizonylatokat a számvitelről szóló 2000.
          évi C. törvény 169. § (2) bekezdése alapján <strong>8 évig</strong> kötelesek vagyunk
          megőrizni.
        </li>
        <li>
          A rendelési és szállítási adatokat a polgári jogi elévülési idő (5 év) végéig kezeljük az
          esetleges szavatossági vagy fogyasztóvédelmi igények teljesítése érdekében.
        </li>
      </ul>

      <h2>4. Adatfeldolgozók (Technikai és logisztikai partnerek)</h2>
      <p>
        A megrendelések feldolgozása, az online felület működtetése, a számlázás és a csomagok
        kézbesítése érdekében az alábbi adatfeldolgozókat vesszük igénybe:
      </p>
      <ul>
        <li>
          <strong>Tárhely- és frontend szolgáltató:</strong> Vercel Inc. (440 N Barranca Ave #4133,
          Covina, CA 91723, USA) – a webáruház felhasználói felületének kiszolgálása.
        </li>
        <li>
          <strong>Szerver- és backend üzemeltetés:</strong> Koyeb SAS (45 rue de la Chaussée
          d’Antin, 75009 Párizs, Franciaország – EU) – az alkalmazás szerveroldali logikájának
          futtatása.
        </li>
        <li>
          <strong>Adatbázis- és fájltárhely szolgáltató:</strong> Supabase Inc. (EU régió:
          Frankfurt, Németország) – a rendelési és termékadatok biztonságos tárolása.
        </li>
        <li>
          <strong>Számlázási rendszer:</strong> KBOSS.hu Kft. – Számlázz.hu (1031 Budapest, Záhony
          utca 7.) – elektronikus és papíralapú számlák kiállítása, NAV adatszolgáltatás.
        </li>
        <li>
          <strong>Futárszolgálatok és logisztikai partnerek:</strong> Magyar Posta Zrt. (MPL), GLS
          General Logistics Systems Hungary Kft., Foxpost Zrt. – a csomagok kiszállítása (csak a
          választott szállítási módnak megfelelő partner kapja meg a kézbesítési adatokat).
        </li>
      </ul>

      <h2>5. Sütik (Cookie-k) és helyi adattárolás</h2>
      <p>
        A webáruház kizárólag a működéshez elengedhetetlenül szükséges technikai tárolást (pl. a
        kosár tartalmának megőrzését biztosító helyi böngésző-tárolót – localStorage) használja.
        Marketing célú vagy harmadik féltől származó követő sütiket nem alkalmazunk.
      </p>

      <h2>6. Az érintettek jogai és jogorvoslati lehetőségek</h2>
      <p>
        Ön bármikor jogosult tájékoztatást kérni a személyes adatai kezeléséről, kérheti azok
        helyesbítését, törlését (amennyiben azt jogszabályi megőrzési kötelezettség nem zárja ki),
        valamint az adatkezelés korlátozását az 1. pontban megadott e-mail címen.
      </p>
      <p>
        Amennyiben úgy ítéli meg, hogy személyes adatainak kezelése sérti a GDPR előírásait,
        panasszal fordulhat a <strong>Nemzeti Adatvédelmi és Információszabadság Hatósághoz</strong>{' '}
        (NAIH – 1055 Budapest, Falk Miksa utca 9-11., ugyfelszolgalat@naih.hu), vagy bírósághoz
        fordulhat.
      </p>
    </LegalDocumentLayout>
  );
};
