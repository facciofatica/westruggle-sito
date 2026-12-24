{
  const shots = [
    ['onboarding_light','Primo avvio','Scegli quanta acqua vuoi bere al giorno, o fatti aiutare a sceglierlo. Se hai già uno storico, lo importi da qui.'],
    ['home_light','Oggi','Tocca un formato e l\'acqua sale. Quando raggiunge il numero, il numero cambia colore.'],
    ['sips_light','Sorsi di oggi','Ogni sorso con la sua ora. Toccalo per correggerlo, o toglilo se hai sbagliato.'],
    ['other_light','Altra quantità','Per la bottiglietta da 330 o la tazza da 200: scorri il righello, o scrivi il numero, e aggiungi.'],
    ['home_light_reached','Obiettivo raggiunto','Schermo pieno: per oggi hai finito.'],
    ['streak_light','Giorni di fila','Ogni obiettivo raggiunto aggiunge uno strato. Se salti un giorno il serbatoio si svuota, ma il record resta.'],
    ['settings_light','Impostazioni','Obiettivo, unità, tasti rapidi, promemoria, backup e tema, in una pagina sola.'],
    ['home_dark','Di notte','Il tema scuro segue quello del telefono, oppure lo scegli tu.']
  ];
  const gal = document.getElementById('gal');
  gal.innerHTML = shots.map(([f,t,d]) => `<figure><div class="ph"><div class="s"><img src="/img/${f}.webp" alt="Schermata ${t}" loading="lazy"></div></div><figcaption><b>${t}</b><span class="muted">${d}</span></figcaption></figure>`).join('');
  const pal = document.getElementById('pal');
  const pals = [['classic','Classico','gratis'],['coral','Corallo'],['forest','Bosco'],['lavender','Lavanda'],['mint','Menta'],['apricot','Albicocca'],['blueberry','Mirtillo'],['raspberry','Lampone'],['ink','Inchiostro']];
  pal.innerHTML = pals.map(([k,n,f]) => `<figure><div class="pp"><div class="ph"><div class="s"><img src="/img/home_palette_${k}_light.webp" alt="${n} chiaro" loading="lazy"></div></div><div class="ph"><div class="s"><img src="/img/home_palette_${k}_dark.webp" alt="${n} scuro" loading="lazy"></div></div></div><figcaption><b>${n}</b><span class="muted">${f ? 'Incluso, gratis' : 'Sostenitore'}</span></figcaption></figure>`).join('');
  const pstep = dir => pal.scrollBy({left: dir * (pal.querySelector('figure').offsetWidth + 24), behavior:'smooth'});
  document.getElementById('pprev').addEventListener('click', () => pstep(-1));
  document.getElementById('pnext').addEventListener('click', () => pstep(1));
  const step = dir => gal.scrollBy({left: dir * (gal.querySelector('figure').offsetWidth + 24), behavior:'smooth'});
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
  gal.tabIndex = 0;
  gal.addEventListener('keydown', e => { if (e.key==='ArrowRight') step(1); if (e.key==='ArrowLeft') step(-1); });

}
