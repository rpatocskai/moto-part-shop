import { LegalDocumentLayout } from '@/components/legal/LegalDocumentLayout';
import { Alert, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export const AszfPage = () => {
  return (
    <LegalDocumentLayout title="Általános Szerződési Feltételek (ÁSZF)">
      <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
        A szögletes zárójelben ([...]) szereplő adatokat az éles indulás előtt a vállalkozás
        hivatalos cégadataival kell véglegesíteni.
      </Alert>

      <h2>1. Szolgáltató (Eladó) adatai</h2>
      <ul>
        <li>
          <strong>Cégnév / Vállalkozó neve:</strong> [Vállalkozás hivatalos neve]
        </li>
        <li>
          <strong>Székhely és üzlethelyiség (személyes átvétel):</strong> [Irányítószám, Város,
          Utca, házszám]
        </li>
        <li>
          <strong>Adószám:</strong> [12345678-2-42]
        </li>
        <li>
          <strong>Cégjegyzékszám / Nyilvántartási szám:</strong> [Nyilvántartási szám]
        </li>
        <li>
          <strong>Tevékenységi kör (TEÁOR):</strong> 4791 – Csomagküldő, internetes kiskereskedelem
        </li>
        <li>
          <strong>Ügyfélszolgálat e-mail / telefon:</strong> [info@domain.hu] | [+36 79 426 551]
        </li>
        <li>
          <strong>Tárhelyszolgáltatók:</strong> Vercel Inc. (frontend) és Koyeb SAS (backend)
        </li>
      </ul>

      <h2>2. Általános rendelkezések</h2>
      <p>
        Jelen Általános Szerződési Feltételek (továbbiakban: ÁSZF) tartalmazza a webáruházban
        elérhető motoralkatrészek és kiegészítők megvásárlására vonatkozó feltételeket. A szerződés
        nyelve magyar, elektronikus úton megkötött szerződésnek minősül, amelyet a Szolgáltató iktat
        (rendelési azonosítóval ellátva tárol), és utólag hozzáférhető.
      </p>

      <h2>3. A vásárlás menete és a szerződés létrejötte</h2>
      <p>
        A webáruházban található termékek vételára magyar forintban (Ft) értendő, és tartalmazza a
        törvényben előírt általános forgalmi adót (bruttó ár). A feltüntetett árak nem tartalmazzák
        a szállítási költséget.
      </p>
      <ul>
        <li>
          A Vásárló a kiválasztott alkatrészeket a „Kosárba” gomb segítségével helyezi a kosárba.
        </li>
        <li>
          A Pénztár felületen megadja kapcsolattartási, szállítási és számlázási adatait, majd
          kiválasztja az átvételi és fizetési módot.
        </li>
        <li>
          A megrendelés elküldése előtt a Vásárlónak el kell fogadnia jelen ÁSZF-et és az
          Adatkezelési tájékoztatót.
        </li>
        <li>
          A megrendelés a <strong>„Megrendelés fizetési kötelezettséggel”</strong> gombra
          kattintással válik véglegessé, amely fizetési kötelezettséget von maga után.
        </li>
        <li>A Szolgáltató a megrendelés beérkezését automatikus e-mailben visszaigazolja.</li>
      </ul>

      <h2>4. Szállítási és fizetési feltételek</h2>
      <p>A megrendelt termékek átvételére az alábbi módok állnak rendelkezésre:</p>
      <ul>
        <li>
          <strong>Személyes bolti átvétel (0 Ft):</strong> A Szolgáltató üzlethelyiségében,
          nyitvatartási időben. Fizetés átvételkor készpénzzel vagy bankkártyával.
        </li>
        <li>
          <strong>MPL (Magyar Posta) házhozszállítás:</strong> Kézbesítés 2–4 munkanapon belül.
        </li>
        <li>
          <strong>GLS Futárszolgálat:</strong> Házhozszállítás 1–2 munkanapon belül.
        </li>
        <li>
          <strong>Foxpost csomagautomata:</strong> Átvétel a kiválasztott csomagautomatában.
        </li>
      </ul>
      <p>
        Házhozszállítás és csomagautomata esetén a fizetés <strong>utánvéttel</strong> (átvételkor a
        futárnál vagy az automatánál készpénzzel/bankkártyával) történik. A számla kiállítása a
        Számlázz.hu rendszerén keresztül történik.
      </p>

      <h2>5. Elállási jog (14 napon belül)</h2>
      <p>
        A fogyasztónak minősülő Vásárlót a 45/2014. (II. 26.) Korm. rendelet alapján a termék
        átvételétől számított <strong>14 naptári napon belül</strong> indokolás nélküli elállási jog
        illeti meg.
      </p>
      <p>
        Elállási szándékát a Vásárló egyértelmű nyilatkozattal (e-mailben vagy postai úton)
        jelezheti a{' '}
        <Link component={RouterLink} to="/elallas" color="secondary" sx={{ fontWeight: 700 }}>
          14 napos elállási nyilatkozat minta
        </Link>{' '}
        felhasználásával. Elállás esetén a terméket sértetlen, beépítésmentes állapotban kell
        visszajuttatni a Szolgáltató címére. A visszaküldés közvetlen költsége a Vásárlót terheli.
      </p>

      <h2>6. Kellékszavatosság és termékszavatosság</h2>
      <p>
        <strong>Kellékszavatosság:</strong> A Vásárló a Szolgáltató hibás teljesítése esetén a
        Szolgáltatóval szemben kellékszavatossági igényt érvényesíthet a Polgári Törvénykönyv
        szabályai szerint (fogyasztói szerződés esetén az átvételtől számított 2 éves elévülési
        határidőn belül). Elsősorban kijavítást vagy kicserélést kérhet.
      </p>
      <p>
        <strong>Termékszavatosság:</strong> Ingó dolog (termék) hibája esetén a fogyasztó választása
        szerint kellékszavatossági vagy termékszavatossági igényt érvényesíthet közvetlenül a termék
        gyártójával vagy forgalmazójával szemben.
      </p>

      <h2>7. Panaszkezelés és jogérvényesítés</h2>
      <p>
        A Vásárló a termékkel vagy a Szolgáltató tevékenységével kapcsolatos kifogásait az 1.
        pontban megadott elérhetőségeken terjesztheti elő. Fogyasztói jogvita esetén a Vásárló a
        lakóhelye vagy tartózkodási helye szerint illetékes Békéltető Testülethez, valamint a
        fogyasztóvédelmi hatósághoz fordulhat.
      </p>
    </LegalDocumentLayout>
  );
};
