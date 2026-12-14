const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const form = $('#entry-form');
const entryDialog = $('#entry-dialog');
const fields = $('#fields');
const dateInput = $('#day');
const datePicker = $('#journal-date-picker');
const english = {
  "Probar la demo sin cuenta": "Try the demo without an account",
  "Estás en la demo: los datos son de ejemplo y se guardan solo en este navegador. Puedes agregar, editar y probar todo.": "You're in the demo: the data is just an example and is saved only in this browser. Feel free to add, edit and try everything.",
  "Salir de la demo": "Exit the demo",
  "Elegir silueta": "Choose silhouette",
  "Cerrar selector": "Close silhouette picker",
  "Apariencia de la silueta": "Silhouette appearance",
  "Rasgos femeninos": "Feminine features",
  "Rasgos masculinos": "Masculine features",
  "Figura neutra": "Neutral figure",
  "{style}, opción {n} de 5": "{style}, option {n} of 5",
  "Evolución visual": "Visual progress",
  "La figura puede cambiar a partir de varios registros de peso. Es una representación simbólica y puedes ajustarla cuando quieras.": "Your silhouette can change after several weight entries. It’s a symbolic representation that you can adjust any time.",
  "No se pudo guardar la silueta. Inténtalo de nuevo.": "Your silhouette couldn’t be saved. Try again.",
  "Lomazo · Diario de bienestar": "Lomazo · Wellness journal",
  "Idioma": "Language",
  "Cerrar sesión": "Sign out",
  "DIARIO DE BIENESTAR": "WELLNESS JOURNAL",
  "Tu progreso.": "Your progress.",
  "A tu ritmo.": "At your pace.",
  "Hola, {name}": "Hi, {name}",
  "Hola": "Hi",
  "Registra tus entrenamientos, tus comidas y cómo cambia tu peso con el tiempo.": "Track your workouts, meals, and how your weight changes over time.",
  "Correo electrónico": "Email address",
  "Contraseña": "Password",
  "Secciones del diario": "Journal sections",
  "Entrenamiento": "Training",
  "Comidas": "Food",
  "Peso": "Weight",
  "Fecha del diario": "Journal date",
  "Mi rutina semanal": "My weekly routine",
  "Editar rutina por día": "Edit routine by day",
  "Ver el movimiento de {name}": "Preview the movement for {name}",
  "Pasa el cursor por un ejercicio o toca su figura para ver el movimiento.": "Hover over an exercise or tap its figure to preview the movement.",
  "Guardar": "Save",
  "Cancelar edición": "Cancel edit",
  "Ir a fecha": "Go to date",
  "Editar": "Edit",
  "Cerrar editor": "Close editor",
  "＋ Agregar ejercicio": "＋ Add exercise",
  "Cancelar": "Cancel",
  "Ejercicio": "Exercise",
  "Ej. Sentadilla": "e.g. Squat",
  "＋ Agregar serie": "＋ Add set",
  "Alimento": "Food",
  "Ej. Plátano": "e.g. Banana",
  "Cantidad (g)": "Amount (g)",
  "Calorías (kcal)": "Calories (kcal)",
  "Peso corporal (kg)": "Body weight (kg)",
  "Ej. 72,5": "e.g. 72.5",
  "Agregar ejercicio": "Add exercise",
  "Ejercicios del día": "Daily exercises",
  "Agregar comida": "Add meal",
  "Historial de comidas": "Meal history",
  "Agregar peso": "Add weight",
  "Editar peso de hoy": "Edit today’s weight",
  "Peso corporal": "Body weight",
  "Historial de peso": "Weight history",
  "Hombros": "Shoulders",
  "Brazos": "Arms",
  "Pecho": "Chest",
  "Abdomen": "Core",
  "Espalda": "Back",
  "Glúteos": "Glutes",
  "Muslos": "Thighs",
  "Pantorrillas": "Calves",
  "Lunes": "Monday",
  "Martes": "Tuesday",
  "Miércoles": "Wednesday",
  "Jueves": "Thursday",
  "Viernes": "Friday",
  "Sábado": "Saturday",
  "Domingo": "Sunday",
  "Guardaste los cambios": "Changes saved",
  "Guardaste los cambios.": "Changes saved.",
  "El correo o la contraseña son incorrectos.": "Incorrect email address or password.",
  "Confirma tu correo antes de iniciar sesión.": "Confirm your email address before signing in.",
  "Supabase no tiene permitido enviar correos a esa dirección.": "Supabase is not allowed to send email to that address.",
  "Ya existe una cuenta con ese correo.": "An account already exists for that email address.",
  "El registro de cuentas está desactivado en Supabase.": "Sign-ups are disabled in Supabase.",
  "Espera un momento antes de pedir otro correo.": "Wait a moment before requesting another email.",
  "Elige una contraseña más segura.": "Choose a stronger password.",
  "Falta preparar la base de datos. Ejecuta supabase.sql en el SQL Editor de Supabase.": "Set up the database by running supabase.sql in the Supabase SQL Editor.",
  "Ya hay un registro para esa fecha. Puedes corregirlo desde el historial.": "A record already exists for that date. You can update it from the history.",
  "Revisa los valores del registro.": "Check the values in this entry.",
  "No se pudo completar la operación. Verifica tu conexión e vuelve a intentarlo.": "Something went wrong. Check your connection and try again.",
  "Crear una cuenta": "Create an account",
  "Iniciar sesión": "Sign in",
  "Crear cuenta": "Create account",
  "Entrar": "Sign in",
  "Ya tengo una cuenta": "I already have an account",
  "Revisa tu correo y confirma la cuenta para iniciar sesión.": "Check your email and confirm your account to sign in.",
  "Serie {n}": "Set {n}",
  "Quitar serie {n}": "Remove set {n}",
  "Quitar": "Remove",
  "Peso (kg)": "Weight (kg)",
  "Repeticiones": "Reps",
  "Cargando tu rutina semanal…": "Loading your weekly routine…",
  "Ejecuta el archivo supabase.sql actualizado para habilitar tu rutina semanal.": "Run the updated supabase.sql file to enable your weekly routine.",
  "No pudimos cargar tu rutina. Actualiza la página para reintentar.": "We couldn't load your routine. Reload the page to try again.",
  "Elige un día de esta semana o usa el lápiz para editar tu rutina.": "Pick a day this week or use the pencil to change your usual routine.",
  "+{n} más": "+{n} more",
  "Sin registro": "No entry",
  "Descanso": "Rest day",
  "Editar rutina del {day}": "Edit {day}'s routine",
  "Nuevo ejercicio": "New exercise",
  "Quitar ejercicio": "Remove exercise",
  "Entrenamiento del {date}": "Workout for {date}",
  "Rutina del {day}": "{day}'s routine",
  "Estos ejercicios quedan como punto de partida para los próximos {day}.": "These exercises will be the starting point for future {day}s.",
  "Lo que guardes hoy quedará como punto de partida para la próxima semana.": "What you save today will be the starting point for next week.",
  "Los cambios se guardan en esta fecha.": "Changes will be saved to this date.",
  "Escribe un nombre para cada ejercicio y agrega al menos uno para guardar.": "Name each exercise and add at least one to save.",
  "Ejecuta el archivo supabase.sql actualizado y vuelve a intentarlo.": "Run the updated supabase.sql file and try again.",
  "El entrenamiento cambió en otro navegador. Actualiza la página antes de volver a editar.": "This workout changed in another browser. Reload the page before editing it again.",
  "Puedes indicar las calorías si las conoces.": "Enter the calories if you know them.",
  "Estimación del catálogo: {kcal} kcal. Puedes ajustar el valor.": "Catalog estimate: {kcal} kcal. You can adjust this value.",
  "Editar registro": "Edit entry",
  "Gráfica de peso. Los valores exactos están en el historial debajo.": "Weight chart. Exact values are in the history below.",
  "Frente": "Front",
  "Zonas trabajadas": "Muscles worked",
  "Lomazo no reconoció las zonas de estos ejercicios.": "Lomazo could not identify the muscles worked by these exercises.",
  "{n} serie · {reps} reps · {kg} kg": "{n} set · {reps} reps · {kg} kg",
  "{n} series · {reps} reps · {kg} kg": "{n} sets · {reps} reps · {kg} kg",
  "Tu plato del día": "Your plate today",
  "Y {n} más en el historial.": "And {n} more in your history.",
  "Hoy": "Today",
  "Rutina habitual · sin sesión guardada": "Usual routine · no workout logged",
  "Rutina habitual": "Usual routine",
  "No hay entrenamiento registrado para esta fecha.": "No workout logged for this date.",
  "Todavía no hay ejercicios para este día.": "No exercises for this day yet.",
  "1 alimento sin calorías anotadas.": "1 food without calories logged.",
  "{n} alimentos sin calorías anotadas.": "{n} foods without calories logged.",
  "Evolución de peso": "Weight trend",
  "Cambio en 7 días": "7-day change",
  "Del {start} al {end}": "{start} to {end}",
  "Registra tu peso dos veces en siete días para ver el cambio.": "Log your weight twice within seven days to see the change.",
  "Todavía no has agregado comidas hoy.": "You haven’t added any meals today.",
  "Todavía no has anotado tu peso.": "You haven’t logged your weight yet.",
  "Calorías sin anotar": "Calories not logged",
  "Editar {name}": "Edit {name}",
  "el peso del {date}": "weight for {date}",
  "No se pudo cargar la conexión con Supabase. Actualiza la página.": "Could not connect to Supabase. Reload the page.",
  "Aguacate": "Avocado",
  "Almendras": "Almonds",
  "Arroz blanco cocido": "Cooked white rice",
  "Avena seca": "Dry oats",
  "Brócoli crudo": "Raw broccoli",
  "Huevo cocido": "Boiled egg",
  "Leche entera": "Whole milk",
  "Lentejas cocidas": "Cooked lentils",
  "Manzana": "Apple",
  "Naranja": "Orange",
  "Pan integral": "Whole wheat bread",
  "Pasta cocida": "Cooked pasta",
  "Patata cocida": "Boiled potato",
  "Pechuga de pollo asada": "Roasted chicken breast",
  "Plátano": "Banana",
  "Salmón cocido": "Cooked salmon",
  "Tomate": "Tomato",
  "Yogur natural entero": "Plain whole-milk yogurt",
  "Zanahoria cruda": "Raw carrot"
};
let language = 'es';
try {
  if (localStorage.getItem('lomazo-language') === 'en') language = 'en';
} catch {
  // The switch still works when browser storage is unavailable.
}
let formatNumber;
let formatDay;
let formatFullDay;

function t(message, values = {}) {
  const translation = language === 'en' ? english[message] || message : message;
  return translation.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
}

function translateMarkup(root) {
  for (const element of root.querySelectorAll('[data-locale]')) {
    element.dataset.locale ||= element.textContent.trim();
    element.textContent = t(element.dataset.locale);
  }
  for (const element of root.querySelectorAll('[data-locale-label]')) {
    element.setAttribute('aria-label', t(element.dataset.localeLabel));
  }
  for (const element of root.querySelectorAll('[data-locale-placeholder]')) {
    element.placeholder = t(element.dataset.localePlaceholder);
  }
}

function applyLocale() {
  document.documentElement.lang = language;
  document.title = t('Lomazo · Diario de bienestar');
  formatNumber = new Intl.NumberFormat(language, { maximumFractionDigits: 2 });
  formatDay = new Intl.DateTimeFormat(language, { day: 'numeric', month: 'short' });
  formatFullDay = new Intl.DateTimeFormat(language, { day: 'numeric', month: 'short', year: 'numeric' });
  translateMarkup(document);
  for (const button of all('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
}
const journalHeadings = { food: 'Historial de comidas', weight: 'Historial de peso' };
const muscles = {
  shoulders: 'Hombros', arms: 'Brazos', chest: 'Pecho', core: 'Abdomen',
  back: 'Espalda', glutes: 'Glúteos', legs: 'Muslos', calves: 'Pantorrillas'
};
// Las variantes más específicas van antes de los nombres generales.
const exerciseZones = [
  [/\b(?:press (?:militar|de hombros)|overhead press|shoulder press|elevacion(?:es)? (?:lateral(?:es)?|frontal(?:es)?)|(?:lateral|front) raises?|pajaros|face pulls?)\b/, ['shoulders']],
  [/\b(?:press (?:de piernas?|de pierna|de prensa)|prensa(?: de piernas?)?|leg press|sentadillas?|squats?|zancadas?|estocadas?|lunges?)\b/, ['legs', 'glutes']],
  [/\b(?:peso muerto|deadlifts?)\b/, ['legs', 'glutes', 'back']],
  [/\b(?:hip thrusts?|glute bridges?|puentes?(?: de gluteos?)?|patadas? de gluteos?|abducciones? de cadera)\b/, ['glutes']],
  [/\b(?:extension(?:es)? de (?:piernas?|cuadriceps)|curl(?:s)? (?:femoral|de piernas?|de isquiotibiales)|leg (?:extensions?|curls?))\b/, ['legs']],
  [/\b(?:gemelos?|pantorrillas?|elevacion(?:es)? de talones?|calf raises?)\b/, ['calves']],
  [/\b(?:press(?: de)? (?:banca|pecho|inclinado|declinado)|bench press|flexiones?(?: de brazos?)?|lagartijas?|push ups?|aperturas?(?: de pecho)?|pec deck)\b/, ['chest']],
  [/\b(?:dominadas?|pull ups?|chin ups?|remos?|rows?|jalones?(?: al pecho)?|lat pulldowns?)\b/, ['back']],
  [/\b(?:biceps|triceps|curls?|fondos?|dips?)\b/, ['arms']],
  [/\b(?:abdominales?|crunch(?:es)?|planchas?|planks?|rueda abdominal|elevacion(?:es)? de piernas?)\b/, ['core']]
];

function detectExerciseZones(name) {
  const normalized = normalizeName(name)
    .replace(/[^a-z0-9]+/g, ' ').trim();
  return exerciseZones.find(([pattern]) => pattern.test(normalized))?.[1] || [];
}

function normalizeName(name) {
  return name.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

const exerciseMotions = [
  [/\b(?:dominadas?|pull[ -]?ups?)\b/, "dominada"],
  [/\b(?:sentadillas?|squats?)\b/, "sentadilla"],
  [/\b(?:puentes? de gluteos?|glute bridges?)\b/, "puente"],
  [/\b(?:flexiones?(?: de brazos?)?|lagartijas?|push[ -]?ups?)\b/, "flexion"],
  [/\b(?:curl(?: de)? biceps|bicep curls?|biceps? con mancuernas?)\b/, "biceps"]
];

// Sheet coordinates use a 550 × 550 reference grid.
const standardExerciseFrames = [[0, 0], [275, 0], [0, 275], [275, 275]];
const exerciseFrames = {
  biceps: standardExerciseFrames,
  dominada: standardExerciseFrames,
  flexion: standardExerciseFrames,
  puente: standardExerciseFrames,
  sentadilla: [[0, 0], [275, 0], [0, 270], [275, 270]]
};

function exerciseMotion(name) {
  const normalized = normalizeName(name);
  if (/\b(?:supin[oa]s?|pies elevados|decline|inclinad[oa]s?|con salto|jump|bulgara|bulgarian|hack|martillo|hammer)\b/.test(normalized)) return null;
  const asset = exerciseMotions.find(([names]) => names.test(normalized))?.[1];
  return exerciseFrames[asset] ? { asset, frames: exerciseFrames[asset] } : null;
}

const foodIcons = [
  ['🍌', /banana|platano/], ['🍎', /manzana/], ['🍊', /naranja/],
  ['🥑', /aguacate|palta/], ['🥗', /ensalada/], ['🥦', /brocoli/], ['🍅', /tomate/],
  ['🥕', /zanahoria/], ['🥚', /huevo(?:s)? cocido|huevo(?:s)? duro/], ['🍳', /huevo|tortilla/],
  ['🥛', /leche/], ['🥣', /yogur|avena/], ['🌰', /almendra|nuez|nueces/],
  ['🍚', /arroz/], ['🍝', /pasta|fideo|espagueti/], ['🍞', /\bpan(?:es)?\b|tostadas?/],
  ['🍗', /pollo|pavo/], ['🍤', /camaron|camarones|langostino|gamba/], ['🐟', /pescado|atun|merluza/],
  ['🥩', /carne|bife|ternera|cerdo/], ['🥔', /patata|\bpapas?\b/],
  ['🫘', /lenteja|garbanzo|frijol|poroto/], ['🍓', /fresa|frutilla/],
  ['🍐', /\bperas?\b/], ['🍍', /\bpinas?\b|anana/], ['🍇', /\buvas?\b/],
  ['🥒', /pepino/], ['🌽', /maiz|choclo/], ['🧀', /queso/],
  ['🍕', /pizza/], ['🍔', /hamburguesa/], ['🥪', /sandwich|bocadillo/],
  ['🍲', /sopa|caldo|guiso/], ['🍫', /chocolate/], ['☕', /\bcafe\b/]
];
// Valores aproximados en kcal por 100 g de porción comestible.
const catalog = new Map(Object.entries({
  'Aguacate': 160, 'Almendras': 579, 'Arroz blanco cocido': 130,
  'Avena seca': 389, 'Banana': 89, 'Brócoli crudo': 34, 'Huevo cocido': 155,
  'Leche entera': 61, 'Lentejas cocidas': 116, 'Manzana': 52,
  'Naranja': 47, 'Pan integral': 247, 'Pasta cocida': 158, 'Patata cocida': 87,
  'Pechuga de pollo asada': 165, 'Plátano': 89, 'Salmón cocido': 206,
  'Tomate': 18, 'Yogur natural entero': 61, 'Zanahoria cruda': 41
}));

function catalogMatch(name) {
  const normalized = normalizeName(name);
  return [...catalog.keys()].find(item =>
    normalizeName(item) === normalized || normalizeName(english[item] || item) === normalized);
}
let entries = [];
let kind = 'training';
let editing = null;
let register = false;
let saving = false;
let saveToastTimer;
let activeUser = null;
let activeUserName = '';
let loadingUser = null;
const weekdays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const routineTable = 'lomazo_routine';
const routineDialog = $('#routine-dialog');
const routineForm = $('#routine-form');
const routineExercises = $('#routine-exercises');
const silhouetteDialog = $('#silhouette-dialog');
const silhouetteForm = $('#silhouette-form');
const neutralSilhouette = { style: 'neutral', shape: 2, evolution: false, start: null, baselineDay: null };
let silhouette = neutralSilhouette;
let silhouetteBusy = false;
let silhouetteSource = null;
let weeklyRoutine = new Map();
let routineState = 'loading';
let routineDraft = null;
let routineBusy = false;
const tables = { training: 'lomazo_training', food: 'lomazo_food', weight: 'lomazo_weight' };
const demoMode = window.lomazoDemo?.active === true;
const client = demoMode ? window.lomazoDemo.createClient() : window.supabase?.createClient(
  'https://agasofnybnxwtaizuvxe.supabase.co',
  'sb_publishable_n3jCscTAzNLN6CmX4IAUFQ_Q8Lur_V6'
);

function localDay() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function dayLabel(day) {
  return formatDay.format(new Date(day + 'T12:00:00'));
}

function weekdayLabel(weekday, inSentence = false) {
  const name = t(weekdays[weekday - 1]);
  return inSentence && language === 'es' ? name.toLowerCase() : name;
}

function showMessage(node, message = '') {
  node.textContent = message;
  node.hidden = !message;
}

function clearSaveToast() {
  clearTimeout(saveToastTimer);
  $('#save-toast').textContent = '';
}

function showSaveToast() {
  clearSaveToast();
  $('#save-toast').textContent = t('Guardaste los cambios');
  saveToastTimer = setTimeout(clearSaveToast, 4000);
}

function node(tag, content = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = content;
  element.className = className;
  return element;
}

function messageFor(error) {
  const messages = {
    invalid_credentials: t('El correo o la contraseña son incorrectos.'),
    email_not_confirmed: t('Confirma tu correo antes de iniciar sesión.'),
    email_address_not_authorized: t('Supabase no tiene permitido enviar correos a esa dirección.'),
    user_already_exists: t('Ya existe una cuenta con ese correo.'),
    signup_disabled: t('El registro de cuentas está desactivado en Supabase.'),
    over_email_send_rate_limit: t('Espera un momento antes de pedir otro correo.'),
    weak_password: t('Elige una contraseña más segura.'),
    PGRST205: t('Falta preparar la base de datos. Ejecuta supabase.sql en el SQL Editor de Supabase.'),
    '23505': t('Ya hay un registro para esa fecha. Puedes corregirlo desde el historial.'),
    '23514': t('Revisa los valores del registro.')
  };
  return messages[error?.code] || t('No se pudo completar la operación. Verifica tu conexión e vuelve a intentarlo.');
}

async function readEntries(kind, table, user) {
  const result = [];
  const pageSize = 500;
  for (let start = 0; ; start += pageSize) {
    const { data, error } = await client.from(table).select('id, day, details, created_at')
      .eq('user_id', user).order('day', { ascending: false })
      .order('created_at', { ascending: false }).order('id').range(start, start + pageSize - 1);
    if (error) throw error;
    result.push(...data.map(entry => ({ ...entry, kind })));
    if (data.length < pageSize) return result;
  }
}

function showAuth() {
  clearSaveToast();
  entries = [];
  editing = null;
  $('#dashboard').hidden = true;
  $('#logout').hidden = true;
  $('#auth').hidden = false;
  $('#auth-form').reset();
}

function accountName(account) {
  const profile = account?.user_metadata;
  for (const candidate of [profile?.given_name, profile?.first_name]) {
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
  }
  for (const candidate of [profile?.name, profile?.full_name]) {
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim().split(/\s+/)[0];
  }
  const handle = account?.email?.split('@')[0] || '';
  const name = handle.match(/\p{L}[\p{L}\p{M}]*/u)?.[0];
  return name ? name.replace(/^\p{L}/u, initial => initial.toLocaleUpperCase()) : '';
}

function renderGreeting() {
  $('#dashboard-greeting').textContent = activeUserName ?
    t('Hola, {name}', { name: activeUserName }) : t('Hola');
}

async function switchAccount(account) {
  const user = account?.id ?? null;
  activeUserName = accountName(account);
  renderGreeting();
  if (user === activeUser) return;
  activeUser = user;
  silhouette = readSilhouette(account?.user_metadata?.lomazo_silhouette);
  loadingUser = user;
  entries = [];
  editing = null;
  weeklyRoutine = new Map();
  routineState = 'loading';
  if (routineDialog.open) routineDialog.close();
  if (entryDialog.open) entryDialog.close();
  if (silhouetteDialog.open) silhouetteDialog.close();
  showMessage($('#journal-status'));
  if (!user) {
    showAuth();
    return;
  }
  $('#auth').hidden = true;
  $('#logout').hidden = false;
  $('#dashboard').hidden = false;
  renderRecords();
  void loadWeeklyRoutine(user);
  try {
    const groups = await Promise.all(Object.entries(tables).map(([kind, table]) => readEntries(kind, table, user)));
    if (activeUser !== user) return;
    entries = groups.flat();
    renderRecords();
  } catch (error) {
    if (activeUser === user) showMessage($('#notice'), messageFor(error));
  } finally {
    if (activeUser === user) {
      loadingUser = null;
      renderRecords();
    }
  }
}

async function saveEntry(user, kind, day, details, id) {
  const table = client.from(tables[kind]);
  const record = { day, details, user_id: user };
  let operation;
  if (id) {
    operation = table.update({ day, details }).eq('id', id).eq('user_id', user);
  } else if (kind === 'weight') {
    operation = table.upsert(record, { onConflict: 'user_id,day' });
  } else {
    operation = table.insert(record);
  }
  const { data, error } = await operation.select('id, day, details, created_at').single();
  if (error) throw error;
  return { ...data, kind };
}

function setAuthMode() {
  $('#auth-title').textContent = register ? t('Crear una cuenta') : t('Iniciar sesión');
  $('#auth-submit').textContent = register ? t('Crear cuenta') : t('Entrar');
  $('#auth-toggle').textContent = register ? t('Ya tengo una cuenta') : t('Crear una cuenta');
  $('#auth-form').elements.password.autocomplete = register ? 'new-password' : 'current-password';
}

$('#auth-toggle').addEventListener('click', () => {
  register = !register;
  showMessage($('#notice'));
  setAuthMode();
});
$('#auth-form').addEventListener('submit', async event => {
  event.preventDefault();
  const button = $('#auth-submit');
  button.disabled = true;
  showMessage($('#notice'));
  try {
    const credentials = Object.fromEntries(new FormData(event.currentTarget));
    const { data, error } = register
      ? await client.auth.signUp({ ...credentials, options: { emailRedirectTo: location.origin + '/' } })
      : await client.auth.signInWithPassword(credentials);
    if (error) throw error;
    $('#auth-form').reset();
    if (data.session) {
      await switchAccount(data.session.user);
    } else {
      register = false;
      setAuthMode();
      showMessage($('#notice'), t('Revisa tu correo y confirma la cuenta para iniciar sesión.'));
    }
  } catch (error) {
    showMessage($('#notice'), messageFor(error));
  } finally {
    button.disabled = false;
  }
});
$('#auth-demo').addEventListener('click', () => window.lomazoDemo?.start());
if (demoMode) {
  $('#demo-note').hidden = false;
  $('#logout').dataset.locale = 'Salir de la demo';
  $('#logout').textContent = t('Salir de la demo');
}
$('#logout').addEventListener('click', async () => {
  try {
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) throw error;
    register = false;
    setAuthMode();
    await switchAccount(null);
    showMessage($('#notice'));
  } catch (error) {
    showMessage($('#notice'), messageFor(error));
  }
});

function renumberSets(editor) {
  const sets = [...editor.querySelectorAll('.set')];
  sets.forEach((set, index) => {
    set.querySelector('strong').textContent = t('Serie {n}', { n: index + 1 });
    const remove = set.querySelector('button');
    remove.hidden = sets.length === 1;
    remove.setAttribute('aria-label', t('Quitar serie {n}', { n: index + 1 }));
  });
  editor.querySelector('.add-set').disabled = sets.length >= 50;
}

function addSet(editor, values = {}, focus = false) {
  const group = node('fieldset', '', 'set');
  const title = node('legend', '', 'set-header');
  title.append(node('strong'));
  const remove = node('button', editor.matches('.routine-exercise') ? '×' : t('Quitar'), 'quiet');
  remove.type = 'button';
  remove.addEventListener('click', () => {
    group.remove();
    renumberSets(editor);
    editor.querySelector('.add-set').focus();
  });
  const inputs = node('div', '', 'set-inputs');
  for (const [name, label, min, max, step] of [
    ['kg', t('Peso (kg)'), 0, 2000, 0.01], ['reps', t('Repeticiones'), 1, 1000, 1]
  ]) {
    const wrapper = node('label', label);
    const input = node('input');
    Object.assign(input, { name, min, max, step, type: 'number', value: values[name] ?? '', required: true,
      inputMode: name === 'kg' ? 'decimal' : 'numeric' });
    wrapper.append(input);
    inputs.append(wrapper);
  }
  const row = node('div', '', 'set-row');
  row.append(inputs, remove);
  group.append(title, row);
  editor.querySelector('.sets').append(group);
  renumberSets(editor);
  if (focus) inputs.querySelector('input').focus();
}

function setupExerciseEditor(editor, details) {
  translateMarkup(editor);
  editor.querySelector('[name=exercise]').value = details?.name || '';
  for (const set of details?.sets || [{}]) addSet(editor, set);
  editor.querySelector('.add-set').addEventListener('click', () => addSet(editor, {}, true));
}

function readExercise(editor) {
  const input = editor.querySelector('[name=exercise]');
  return {
    name: input.value.trim(),
    sets: [...editor.querySelectorAll('.set')].map(set => ({
      kg: set.querySelector('[name=kg]').valueAsNumber,
      reps: set.querySelector('[name=reps]').valueAsNumber
    }))
  };
}

function weekdayFor(day) {
  return (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7 + 1;
}

async function loadWeeklyRoutine(user) {
  try {
    const { data, error } = await client.from(routineTable).select('weekday, exercises').eq('user_id', user);
    if (error) throw error;
    if (activeUser !== user) return;
    weeklyRoutine = new Map(data.map(row => [row.weekday, row.exercises]));
    routineState = 'ready';
  } catch (error) {
    if (activeUser !== user) return;
    routineState = ['PGRST205', '42P01'].includes(error.code) ? 'missing' : 'error';
  }
  renderRecords();
}

function renderWeeklyRoutine() {
  stopExercisePreview();
  $('#weekly-routine').hidden = kind !== 'training';
  const days = $('#routine-days');
  days.replaceChildren();
  const day = dateInput.value;
  const weekday = weekdayFor(day);
  if (routineState !== 'ready') {
    const statuses = {
      loading: t('Cargando tu rutina semanal…'),
      missing: t('Ejecuta el archivo supabase.sql actualizado para habilitar tu rutina semanal.'),
      error: t('No pudimos cargar tu rutina. Actualiza la página para reintentar.')
    };
    $('#routine-status').textContent = statuses[routineState];
    return;
  }
  $('#routine-status').textContent = t('Elige un día de esta semana o usa el lápiz para editar tu rutina.') +
    ' ' + t('Pasa el cursor por un ejercicio o toca su figura para ver el movimiento.');
  weekdays.forEach((_, index) => {
    const key = index + 1;
    const name = weekdayLabel(key);
    const target = dayForWeekday(day, key);
    const exercises = trainingFor(target).map(row => row.details);
    const card = node('article', '', 'routine-day');
    const header = node('div', '', 'routine-day-header');
    const button = node('button', name, 'routine-day-select');
    button.type = 'button';
    button.dataset.weekday = key;
    button.setAttribute('aria-pressed', String(key === weekday));
    card.classList.toggle('routine-day-active', key === weekday);
    if (exercises.length) {
      const list = node('ul', '', 'routine-day-names');
      for (const exercise of exercises) {
        const item = node('li', '', 'routine-day-exercise');
        const copy = node('div', '', 'routine-exercise-copy');
        copy.append(node('span', exercise.name, 'routine-exercise-name'),
          node('span', summarizeSets(exercise.sets), 'routine-set-summary'));
        const preview = createExercisePreview(exercise.name, item);
        if (preview) item.append(preview);
        item.append(copy);
        list.append(item);
      }
      card.append(list);
    } else {
      card.append(node('p', target < localDay() ? t('Sin registro') : t('Descanso'), 'routine-day-empty'));
    }
    card.addEventListener('click', event => {
      const control = event.target.closest('button');
      if (control && control !== button) return;
      dateInput.value = target;
      datePicker.open = false;
      renderRecords();
      if (control === button && event.detail === 0) {
        document.querySelector('[data-weekday="' + key + '"]').focus({ preventScroll: true });
      }
    });
    const edit = node('button', '✎', 'quiet routine-day-edit');
    edit.type = 'button';
    edit.setAttribute('aria-label', t('Editar rutina del {day}', { day: weekdayLabel(key, true) }));
    edit.addEventListener('click', () => openRoutine(key));
    header.append(button, edit);
    card.prepend(header);
    days.append(card);
  });
}

let exercisePreview = null;

function stopExercisePreview() {
  if (!exercisePreview) return;
  cancelAnimationFrame(exercisePreview.frame);
  exercisePreview.reset();
  exercisePreview = null;
}

function createExercisePreview(name, row) {
  const motion = exerciseMotion(name);
  if (!motion) return null;
  const label = t('Ver el movimiento de {name}', { name });
  const button = node('button', '', 'exercise-preview');
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.setAttribute('aria-pressed', 'false');
  button.title = label;

  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const sheet = document.createElementNS(namespace, 'image');
  sheet.setAttribute('href', '/ejercicio-' + motion.asset + '.png');
  sheet.setAttribute('width', '550');
  sheet.setAttribute('height', '550');
  svg.append(sheet);
  button.append(svg);

  function draw(index) {
    const [x, y] = motion.frames[index];
    svg.setAttribute('viewBox', [x, y, 275, 275].join(' '));
  }

  let finalPose = false;
  draw(0);

  function play(mode) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finalPose = !finalPose;
      draw(finalPose ? 2 : 0);
      button.setAttribute('aria-pressed', String(finalPose));
      return;
    }
    if (exercisePreview?.button === button) return;
    stopExercisePreview();
    const order = [0, 1, 2, 3];
    let started;
    let lastIndex = 0;
    const playback = { button, mode, frame: 0, reset() {
      draw(0);
      button.setAttribute('aria-pressed', 'false');
    } };
    exercisePreview = playback;
    button.setAttribute('aria-pressed', 'true');
    function tick(now) {
      started ??= now;
      if (!button.isConnected) {
        stopExercisePreview();
        return;
      }
      const index = order[Math.floor((now - started) / 340) % order.length];
      if (index !== lastIndex) {
        draw(index);
        lastIndex = index;
      }
      playback.frame = requestAnimationFrame(tick);
    }
    playback.frame = requestAnimationFrame(tick);
  }
  row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) play('hover');
  });
  row.addEventListener('pointerleave', () => {
    if (exercisePreview?.button === button && exercisePreview.mode === 'hover') stopExercisePreview();
  });
  button.addEventListener('click', event => {
    if (exercisePreview?.button === button) {
      if (exercisePreview.mode !== 'hover' || event.detail === 0) stopExercisePreview();
    } else {
      play('toggle');
    }
  });
  return button;
}

function appendRoutineExercise(details, focus = false) {
  const editor = node('details', '', 'routine-exercise');
  editor.name = 'routine-exercise';
  const heading = node('summary', details?.name || t('Nuevo ejercicio'));
  const remove = node('button', t('Quitar ejercicio'), 'quiet routine-remove');
  remove.type = 'button';
  const content = node('div', '', 'routine-exercise-content');
  content.append($('#training').content.cloneNode(true), remove);
  editor.append(heading, content);
  setupExerciseEditor(editor, details);
  const name = editor.querySelector('[name=exercise]');
  name.addEventListener('input', () => { heading.textContent = name.value.trim() || t('Nuevo ejercicio'); });
  remove.addEventListener('click', () => {
    editor.remove();
    $('#routine-add').disabled = false;
    $('#routine-add').focus();
  });
  routineExercises.append(editor);
  $('#routine-add').disabled = routineExercises.children.length >= 30;
  if (focus) {
    editor.open = true;
    name.focus();
  }
}

function dayForWeekday(day, weekday) {
  const target = new Date(day + 'T00:00:00Z');
  target.setUTCDate(target.getUTCDate() + weekday - weekdayFor(day));
  return target.toISOString().slice(0, 10);
}

function recordedTraining(day) {
  return entries.filter(entry => entry.kind === 'training' && entry.day === day);
}

function trainingFor(day) {
  const recorded = recordedTraining(day);
  if (recorded.length) return recorded;
  return (weeklyRoutine.get(weekdayFor(day)) || []).map(details => ({ details }));
}

function openRoutine(weekday, day = null) {
  if (!activeUser || routineState !== 'ready' || routineBusy || loadingUser) return;
  datePicker.open = false;
  const recorded = day ? recordedTraining(day) : [];
  routineDraft = { weekday, day, previous: recorded.map(row => row.id) };
  routineExercises.replaceChildren();
  $('#routine-add').disabled = false;
  const exercises = day ? trainingFor(day) : (weeklyRoutine.get(weekday) || []).map(details => ({ details }));
  for (const { details, id } of exercises) {
    appendRoutineExercise(details);
    if (id) routineExercises.lastElementChild.dataset.entryId = id;
  }
  if (day && !exercises.length) appendRoutineExercise();
  if (routineExercises.children.length === 1) routineExercises.firstElementChild.open = true;
  const weekdayName = weekdayLabel(weekday, true);
  $('#routine-dialog-title').textContent = day ? t('Entrenamiento del {date}', { date: dayLabel(day) }) :
    t('Rutina del {day}', { day: weekdayName });
  $('#routine-dialog-help').textContent = !day ?
    t('Estos ejercicios quedan como punto de partida para los próximos {day}.', { day: weekdayName }) :
    day === localDay() ? t('Lo que guardes hoy quedará como punto de partida para la próxima semana.') :
      t('Los cambios se guardan en esta fecha.');
  $('#routine-save').textContent = t('Guardar');
  showMessage($('#routine-error'));
  showMessage($('#journal-status'));
  routineDialog.showModal();
}

$('#edit-training').addEventListener('click', () => {
  const day = dateInput.value;
  openRoutine(weekdayFor(day), day <= localDay() ? day : null);
});
$('#routine-add').addEventListener('click', () => appendRoutineExercise(null, true));
$('#routine-cancel').addEventListener('click', () => routineDialog.close());
$('#routine-close').addEventListener('click', () => routineDialog.close());
routineDialog.addEventListener('cancel', event => {
  if (routineBusy) event.preventDefault();
});
routineDialog.addEventListener('close', () => { routineDraft = null; });
routineForm.addEventListener('invalid', event => {
  if (event.target === routineForm.querySelector('input:invalid')) {
    const editor = event.target.closest('details');
    if (editor) editor.open = true;
  }
}, true);
routineForm.addEventListener('submit', async event => {
  event.preventDefault();
  const user = activeUser;
  const draft = routineDraft;
  if (!user || !draft || routineBusy) return;
  const { weekday, day } = draft;
  const editors = [...routineExercises.children];
  const exercises = editors.map(readExercise);
  if (exercises.some(exercise => !exercise.name) || (day && !exercises.length && !draft.previous.length)) {
    showMessage($('#routine-error'), t('Escribe un nombre para cada ejercicio y agrega al menos uno para guardar.'));
    return;
  }
  routineBusy = true;
  routineExercises.inert = true;
  for (const id of ['routine-add', 'routine-save', 'routine-cancel', 'routine-close']) $('#' + id).disabled = true;
  showMessage($('#routine-error'));
  try {
    if (day) {
      const rows = exercises.map((details, index) => ({
        id: editors[index].dataset.entryId ||= crypto.randomUUID(), details
      }));
      const updateRoutine = day === localDay();
      const { data, error } = await client.rpc('lomazo_save_training_day', {
        p_day: day, p_previous: draft.previous, p_exercises: rows, p_update_routine: updateRoutine
      });
      if (error) throw error;
      if (activeUser !== user || routineDraft !== draft) return;
      entries = [...data.map(row => ({ ...row, kind: 'training' })),
        ...entries.filter(entry => entry.kind !== 'training' || entry.day !== day)];
      entries.sort((a, b) => b.day.localeCompare(a.day) || b.created_at.localeCompare(a.created_at));
      if (updateRoutine) weeklyRoutine.set(weekday, exercises);
      renderRecords();
    } else {
      const { error } = await client.from(routineTable).upsert({ user_id: user, weekday, exercises });
      if (error) throw error;
      if (activeUser !== user || routineDraft !== draft) return;
      weeklyRoutine.set(weekday, exercises);
      renderRecords();
    }
    routineDialog.close();
    showMessage($('#journal-status'), t('Guardaste los cambios.'));
  } catch (error) {
    if (activeUser === user && routineDraft === draft) {
      const messages = {
        PGRST202: t('Ejecuta el archivo supabase.sql actualizado y vuelve a intentarlo.'),
        '40001': t('El entrenamiento cambió en otro navegador. Actualiza la página antes de volver a editar.')
      };
      showMessage($('#routine-error'), messages[error.code] || messageFor(error));
    }
  } finally {
    routineBusy = false;
    routineExercises.inert = false;
    $('#routine-add').disabled = routineExercises.children.length >= 30;
    $('#routine-save').disabled = false;
    $('#routine-cancel').disabled = false;
    $('#routine-close').disabled = false;
  }
});

function setupFood(details) {
  const { food, grams, calories } = form.elements;
  let manual = details !== null;
  function updateCatalog() {
    const options = [...new Set([...catalog.keys()].map(name => t(name)))].map(name => {
      const option = node('option');
      option.value = name;
      return option;
    });
    $('#catalog').replaceChildren(...options);
  }
  updateCatalog();
  if (details) {
    food.value = details.name;
    grams.value = details.grams;
    calories.value = details.calories ?? '';
  }
  function estimate() {
    const name = catalogMatch(food.value);
    const portion = grams.valueAsNumber;
    const estimated = name && portion > 0 ? Math.round(catalog.get(name) * portion / 100) : null;
    if (!manual) calories.value = estimated ?? '';
    $('#estimate').textContent = estimated === null
      ? t('Puedes indicar las calorías si las conoces.')
      : t('Estimación del catálogo: {kcal} kcal. Puedes ajustar el valor.', { kcal: formatNumber.format(estimated) });
  }
  food.addEventListener('input', () => { manual = false; estimate(); });
  grams.addEventListener('input', estimate);
  calories.addEventListener('input', () => { manual = true; });
  food.addEventListener('localechange', () => { updateCatalog(); estimate(); });
  estimate();
}

function renderForm() {
  clearSaveToast();
  const details = editing?.details || null;
  $('#form-title').textContent = entryFormTitle();
  showMessage($('#form-error'));
  fields.replaceChildren(document.getElementById(kind).content.cloneNode(true));
  translateMarkup(fields);
  if (kind === 'food') {
    setupFood(details);
  } else {
    form.elements.kg.value = details?.kg ?? '';
  }
}

function todayWeight(day = localDay()) {
  return entries.find(entry => entry.kind === 'weight' && entry.day === day);
}

function entryAction(weight) {
  if (kind === 'food') return t('Agregar comida');
  return t(weight ? 'Editar peso de hoy' : 'Agregar peso');
}

function entryFormTitle() {
  return editing && (kind === 'food' || editing.day !== localDay()) ?
    t('Editar registro') : entryAction(editing);
}

function openEntry(entry = null) {
  if (saving || loadingUser || !activeUser || kind === 'training') return;
  editing = entry;
  datePicker.open = false;
  renderForm();
  entryDialog.showModal();
  fields.querySelector('input').focus({ preventScroll: true });
}

function chart(history) {
  const canvas = node('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', t('Gráfica de peso. Los valores exactos están en el historial debajo.'));
  const draw = () => {
    if (!canvas.isConnected) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = devicePixelRatio || 1;
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    const points = [...history].reverse();
    const low = Math.min(...points.map(point => point.details.kg));
    const high = Math.max(...points.map(point => point.details.kg));
    const duration = new Date(points.at(-1).day) - new Date(points[0].day);
    const bounds = { left: 48, right: width - 9, top: 14, bottom: height - 22 };
    ctx.font = '12px system-ui';
    ctx.fillStyle = '#bbc7b6';
    ctx.strokeStyle = '#b5c4ae38';
    const ticks = high === low ? [[high, (bounds.top + bounds.bottom) / 2]] :
      [[high, bounds.top], [low, bounds.bottom]];
    for (const [value, y] of ticks) {
      ctx.fillText(formatNumber.format(value), 0, y + 4);
      ctx.beginPath();
      ctx.moveTo(bounds.left, y);
      ctx.lineTo(bounds.right, y);
      ctx.stroke();
    }
    const coordinates = points.map(point => [
      bounds.left + (bounds.right - bounds.left) * (duration ? (new Date(point.day) - new Date(points[0].day)) / duration : .5),
      high === low ? (bounds.top + bounds.bottom) / 2 : bounds.bottom - (bounds.bottom - bounds.top) * (point.details.kg - low) / (high - low)
    ]);
    const firstLabel = dayLabel(points[0].day);
    const labelX = duration ? bounds.left : coordinates[0][0] - ctx.measureText(firstLabel).width / 2;
    ctx.fillText(firstLabel, labelX, height - 3);
    if (duration && width >= 180) {
      const lastLabel = dayLabel(points.at(-1).day);
      ctx.fillText(lastLabel, bounds.right - ctx.measureText(lastLabel).width, height - 3);
    }
    if (coordinates.length > 1) {
      const area = ctx.createLinearGradient(0, bounds.top, 0, bounds.bottom);
      area.addColorStop(0, '#d5f67555');
      area.addColorStop(1, '#d5f67508');
      ctx.beginPath();
      coordinates.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.lineTo(coordinates.at(-1)[0], bounds.bottom);
      ctx.lineTo(coordinates[0][0], bounds.bottom);
      ctx.closePath();
      ctx.fillStyle = area;
      ctx.fill();
    }
    ctx.strokeStyle = '#d5f675';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    coordinates.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.stroke();
    ctx.fillStyle = '#d5f675';
    for (const [x, y] of coordinates) {
      ctx.beginPath();
      ctx.arc(x, y, coordinates.length === 1 ? 5 : 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  };
  requestAnimationFrame(draw);
  return { canvas, draw };
}

let redrawChart = null;
window.addEventListener('resize', () => redrawChart?.());

function readSilhouette(value) {
  if (!value || !['neutral', 'feminine', 'masculine'].includes(value.style) ||
      !Number.isInteger(value.shape) || value.shape < 0 || value.shape > 4) return neutralSilhouette;
  return {
    style: value.style,
    shape: value.shape,
    evolution: value.evolution === true,
    start: /^\d{4}-\d{2}-\d{2}$/.test(value.start) ? value.start : null,
    baselineDay: /^\d{4}-\d{2}-\d{2}$/.test(value.baselineDay) ? value.baselineDay : null
  };
}

function weightToDate(today = localDay()) {
  return entries.filter(entry => entry.kind === 'weight' && entry.day <= today);
}

function displayedSilhouette() {
  if (!silhouette.evolution || !silhouette.start) return silhouette;
  const weights = weightToDate();
  const history = weights.filter(entry => entry.day >= silhouette.start);
  const anchor = silhouette.baselineDay ?
    weights.find(entry => entry.day === silhouette.baselineDay) : history.at(-1);
  if (!anchor) return silhouette;
  const afterBaseline = history.filter(entry => entry.day > (silhouette.baselineDay ? silhouette.start : anchor.day));
  if (afterBaseline.length < 3) return silhouette;

  // Use the median of the last three days to smooth isolated fluctuations.
  const median = afterBaseline.slice(0, 3).map(entry => entry.details.kg).sort((a, b) => a - b)[1];
  const change = (median - anchor.details.kg) / anchor.details.kg;
  const steps = Math.sign(change) * Math.floor((Math.abs(change) + Number.EPSILON) / .05);
  return { ...silhouette, shape: Math.min(4, Math.max(0, silhouette.shape + steps)) };
}

let bodyMapId = 0;

function silhouetteScale(y, { style, shape }) {
  const fullness = (shape - 2) / 2;
  const neutral = style === 'neutral';
  // The second value is the width at the midpoint, and the third controls build.
  const widths = [
    [0, 1, 0], [135, 1, 0], [205, neutral ? .95 : 1, .14], [270, 1, .22],
    [365, neutral ? 1.06 : 1, .33], [490, neutral ? 1.04 : 1, .29],
    [610, 1, .22], [710, 1, .14], [815, 1, .12], [950, 1, .04], [1024, 1, 0]
  ];
  const index = widths.findIndex(([height]) => height >= y);
  const [top, start, startRange] = widths[index - 1];
  const [bottom, end, endRange] = widths[index];
  const progress = (y - top) / (bottom - top);
  const blend = progress * progress * (3 - 2 * progress);
  return start + startRange * fullness + blend * (end - start + (endRange - startRange) * fullness);
}

function bodyMap(view, highlighted = [], preference = displayedSilhouette()) {
  const figure = node('figure', '', 'body-figure ' + view);
  const shape = $('#body-map').content.cloneNode(true);
  const svg = shape.querySelector('svg');
  const image = shape.querySelector('.body-render');
  if (preference.style === 'feminine') image.setAttribute('href', '/lomazo-anatomia-femenina.png');
  if (view === 'rear') image.setAttribute('x', '-640');
  for (const path of shape.querySelectorAll('[data-zone]')) {
    path.classList.toggle('worked', highlighted.includes(path.dataset.zone));
  }
  const namespace = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(namespace, 'defs');
  const artwork = document.createElementNS(namespace, 'g');
  artwork.id = 'silhouette-art-' + ++bodyMapId;
  const crop = document.createElementNS(namespace, 'svg');
  crop.setAttribute('x', '180');
  crop.setAttribute('width', '540');
  crop.setAttribute('height', '1024');
  crop.setAttribute('viewBox', '180 0 540 1024');
  crop.append(...svg.children);
  artwork.append(crop);
  defs.append(artwork);
  svg.append(defs);
  svg.setAttribute('viewBox', '115 0 670 1024');
  // Crop horizontal bands of the same artwork so the highlights follow the figure.
  const bandHeight = 16;
  for (let y = 0; y < 1024; y += bandHeight) {
    const strip = document.createElementNS(namespace, 'svg');
    strip.setAttribute('x', '115');
    strip.setAttribute('y', y);
    strip.setAttribute('width', '670');
    strip.setAttribute('height', bandHeight + .4);
    strip.setAttribute('viewBox', '115 ' + y + ' 670 ' + (bandHeight + .4));
    const slice = document.createElementNS(namespace, 'use');
    const scale = silhouetteScale(y + bandHeight / 2, preference);
    slice.setAttribute('href', '#' + artwork.id);
    slice.setAttribute('transform', 'translate(450 0) scale(' + scale + ' 1) translate(-450 0)');
    strip.append(slice);
    svg.append(strip);
  }
  figure.append(shape);
  return figure;
}

function silhouetteOption(style, shape, current) {
  const label = node('label', '', 'silhouette-choice');
  const input = node('input', '', 'sr-only');
  input.type = 'radio';
  input.name = 'silhouette';
  input.value = style + ':' + shape;
  input.checked = current.style === style && (style === 'neutral' || current.shape === shape);
  label.append(input);
  if (style === 'neutral') {
    label.append(node('span', t('Figura neutra')));
  } else {
    const name = t(style === 'feminine' ? 'Rasgos femeninos' : 'Rasgos masculinos');
    input.setAttribute('aria-label', t('{style}, opción {n} de 5', { style: name, n: shape + 1 }));
    label.append(bodyMap('front', [], { style, shape }));
  }
  return label;
}

function openSilhouette(event) {
  if (loadingUser || silhouetteBusy || !activeUser) return;
  silhouetteSource = event.currentTarget;
  const current = displayedSilhouette();
  const options = $('#silhouette-options');
  options.replaceChildren();
  for (const [style, title] of [['feminine', 'Rasgos femeninos'], ['masculine', 'Rasgos masculinos']]) {
    const row = node('div', '', 'silhouette-row');
    for (let shape = 0; shape < 5; shape++) row.append(silhouetteOption(style, shape, current));
    options.append(node('h3', t(title)), row);
  }
  options.append(silhouetteOption('neutral', 2, current));
  $('#silhouette-evolution').checked = current.evolution;
  showMessage($('#silhouette-error'));
  silhouetteDialog.showModal();
  silhouetteForm.elements.silhouette.forEach(option => {
    if (option.checked) option.focus({ preventScroll: true });
  });
}

for (const selector of ['#silhouette-close', '#silhouette-cancel']) {
  $(selector).addEventListener('click', () => { if (!silhouetteBusy) silhouetteDialog.close(); });
}
silhouetteDialog.addEventListener('cancel', event => { if (silhouetteBusy) event.preventDefault(); });
silhouetteDialog.addEventListener('close', () => {
  if (activeUser && kind === 'training') {
    const trigger = silhouetteSource?.isConnected ? silhouetteSource : $('#choose-silhouette');
    trigger?.focus({ preventScroll: true });
  }
  silhouetteSource = null;
});
silhouetteForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (silhouetteBusy || !activeUser || !silhouetteDialog.open) return;
  const [style, value] = silhouetteForm.elements.silhouette.value.split(':');
  const current = displayedSilhouette();
  const shape = style === 'neutral' && current.style === 'neutral' ? current.shape : Number(value);
  const evolution = $('#silhouette-evolution').checked;
  if (style === current.style && shape === current.shape && evolution === current.evolution) {
    silhouetteDialog.close();
    return;
  }
  const user = activeUser;
  const today = localDay();
  const next = {
    style, shape, evolution,
    start: evolution ? today : null,
    baselineDay: evolution ? weightToDate(today)[0]?.day ?? null : null
  };
  const controls = all('#silhouette-form input, #silhouette-form button');
  silhouetteBusy = true;
  for (const control of controls) control.disabled = true;
  showMessage($('#silhouette-error'));
  try {
    const { error } = await client.auth.updateUser({ data: { lomazo_silhouette: next } });
    if (error) throw error;
    if (activeUser !== user) return;
    silhouette = next;
    silhouetteDialog.close();
    renderRecords();
    showSaveToast();
  } catch {
    if (activeUser === user) showMessage($('#silhouette-error'), t('No se pudo guardar la silueta. Inténtalo de nuevo.'));
  } finally {
    silhouetteBusy = false;
    for (const control of controls) control.disabled = false;
  }
});

function muscleSummary(exercises, emptyMessage) {
  const detected = new Set(exercises.flatMap(({ name }) => detectExerciseZones(name)));
  const worked = Object.keys(muscles).filter(key => detected.has(key));
  const panel = node('div', '', 'visual-summary anatomy-summary');
  const maps = node('div', '', 'body-pair');
  for (const [view, caption] of [['front', t('Frente')], ['rear', t('Espalda')]]) {
    const figure = bodyMap(view, worked);
    figure.append(node('figcaption', caption));
    maps.append(figure);
  }
  const heading = node('div', '', 'anatomy-heading');
  const choose = node('button', t('Elegir silueta'), 'quiet');
  choose.id = 'choose-silhouette';
  choose.type = 'button';
  choose.disabled = Boolean(loadingUser);
  choose.addEventListener('click', openSilhouette);
  heading.append(node('h4', t('Zonas trabajadas')), choose);
  panel.append(heading, maps,
    node('p', worked.length ? worked.map(key => t(muscles[key])).join(' · ') :
      (exercises.length ? t('Lomazo no reconoció las zonas de estos ejercicios.') : emptyMessage), 'hint'));
  return panel;
}

function summarizeSets(sets) {
  if (!sets.length) return '';
  const range = key => {
    const values = sets.map(set => set[key]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    return [min === max, formatNumber.format(min) + (min === max ? '' : '–' + formatNumber.format(max))];
  };
  const [sameReps, reps] = range('reps');
  const [sameWeight, kg] = range('kg');
  if (sameReps && sameWeight) return sets.length + ' × ' + reps + ' · ' + kg + ' kg';
  return t(sets.length === 1 ? '{n} serie · {reps} reps · {kg} kg' : '{n} series · {reps} reps · {kg} kg',
    { n: sets.length, reps, kg });
}

function exerciseDescription(details) {
  const description = node('div', '', 'training-exercise');
  description.append(node('strong', details.name));
  const rows = node('div', '', 'training-series');
  details.sets.forEach((set, index) =>
    rows.append(node('span', t('Serie {n}', { n: index + 1 }) + ' · ' + formatNumber.format(set.kg) + ' kg × ' + set.reps, 'meta')));
  description.append(rows);
  return description;
}

function foodSummary(records) {
  const panel = node('div', '', 'visual-summary anatomy-summary food-visual');
  const plate = node('div', '', 'food-plate');
  const featured = records.slice(0, 8);
  const density = featured.length <= 1 ? 'single' : featured.length <= 4 ? 'few' : 'many';
  const icons = node('div', '', 'food-icons ' + density);
  icons.setAttribute('aria-hidden', 'true');
  for (const { details } of featured) {
    const normalized = normalizeName(catalogMatch(details.name) || details.name);
    const item = node('span', '', 'food-icon');
    item.title = details.name;
    if (/\bsalmon(?:es)?\b/.test(normalized)) {
      item.append($('#salmon-illustration').content.cloneNode(true));
    } else {
      item.textContent = foodIcons.find(([, pattern]) => pattern.test(normalized))?.[0] || '🍽️';
    }
    icons.append(item);
  }
  if (!records.length) icons.append(node('span', '🍴', 'food-icon'));
  plate.append(icons);
  panel.append(node('h4', t('Tu plato del día')), plate);
  if (records.length > featured.length) {
    panel.append(node('p', t('Y {n} más en el historial.', { n: records.length - featured.length }), 'hint'));
  }
  return panel;
}

function renderRecords() {
  renderWeeklyRoutine();
  const training = kind === 'training';
  const today = localDay();
  datePicker.hidden = !training;
  const editTraining = $('#edit-training');
  const content = $('#records-content');
  content.classList.toggle('training-content', training);
  editTraining.hidden = !training;
  const addEntry = $('#add-entry');
  addEntry.hidden = training;
  addEntry.disabled = Boolean(loadingUser) || saving;
  if (!training) addEntry.textContent = entryAction(kind === 'weight' && todayWeight(today));
  showMessage($('#journal-status'));
  const list = $('#entries');
  list.classList.toggle('meal-history', kind === 'food');
  const summary = $('#summary');
  list.replaceChildren();
  summary.replaceChildren();
  redrawChart = null;
  if (training) {
    const day = dateInput.value;
    const weekday = weekdayLabel(weekdayFor(day));
    const exercises = trainingFor(day).map(row => row.details);
    const recorded = recordedTraining(day).length > 0;
    $('#records-title').textContent = day === today ? t('Hoy') + ' · ' + weekday : weekday + ' · ' + dayLabel(day);
    editTraining.disabled = Boolean(loadingUser) || routineState !== 'ready';
    if (!recorded && exercises.length) {
      showMessage($('#journal-status'), day <= today ? t('Rutina habitual · sin sesión guardada') : t('Rutina habitual'));
    }
    const empty = day < today ? t('No hay entrenamiento registrado para esta fecha.') :
      t('Todavía no hay ejercicios para este día.');
    summary.append(muscleSummary(exercises, empty));
    for (const exercise of exercises) {
      const item = node('li');
      item.append(exerciseDescription(exercise));
      list.append(item);
    }
    return;
  }
  $('#records-title').textContent = t(journalHeadings[kind]);
  const relevant = entries.filter(entry => entry.kind === kind);
  if (kind === 'food') {
    const mealsToday = relevant.filter(entry => entry.day === today);
    const plateSummary = foodSummary(mealsToday);
    summary.append(plateSummary);
    const known = mealsToday.filter(entry => entry.details.calories !== null);
    const total = known.reduce((sum, entry) => sum + entry.details.calories, 0);
    if (known.length) plateSummary.append(node('p', formatNumber.format(total) + ' kcal', 'metric'));
    const unknown = mealsToday.length - known.length;
    if (unknown) plateSummary.append(node('p', unknown === 1 ? t('1 alimento sin calorías anotadas.') :
      t('{n} alimentos sin calorías anotadas.', { n: unknown }), 'hint'));
    const groups = new Map([[today, []]]);
    for (const entry of relevant) {
      if (!groups.has(entry.day)) groups.set(entry.day, []);
      groups.get(entry.day).push(entry);
    }
    for (const [day, meals] of groups) {
      const group = node('li', '', 'meal-history-day');
      group.append(node('h4', day === today ? t('Hoy') : fullDayLabel(day)));
      if (meals.length) {
        const mealList = node('ul', '', 'records');
        for (const entry of meals) mealList.append(entryListItem(entry));
        group.append(mealList);
      } else {
        group.append(node('p', t('Todavía no has agregado comidas hoy.'), 'hint'));
      }
      list.append(group);
    }
    return;
  }
  const history = relevant.filter(entry => entry.day <= today);
  const latest = history[0];
  const panel = node('div', '', 'visual-summary anatomy-summary weight-visual');
  const measures = node('div', '', 'weight-measures');
  measures.append(node('h4', t('Evolución de peso')));
  panel.append(bodyMap('neutral'), measures);
  summary.append(panel);
  if (latest) {
    const stats = node('div', '', 'weight-stats');
    const weight = node('p', formatNumber.format(latest.details.kg), 'metric');
    weight.append(node('span', ' kg', 'weight-unit'));
    stats.append(weight);
    measures.append(stats);
    const start = new Date(today);
    start.setUTCDate(start.getUTCDate() - 6);
    const week = history.filter(entry => entry.day >= start.toISOString().slice(0, 10));
    const delta = week.length >= 2 ? Math.round((week[0].details.kg - week.at(-1).details.kg) * 100) / 100 : null;
    if (delta !== null) {
      const change = node('div', '', 'weight-change');
      const amount = (delta > 0 ? '+' : '') + formatNumber.format(delta) + ' kg';
      change.append(node('strong', amount), node('span', t('Cambio en 7 días')));
      stats.append(change);
      measures.append(node('p', t('Del {start} al {end}', { start: dayLabel(week.at(-1).day), end: dayLabel(week[0].day) }), 'hint'));
    } else {
      measures.append(node('p', t('Registra tu peso dos veces en siete días para ver el cambio.'), 'hint'));
    }
    const { canvas, draw } = chart(history);
    redrawChart = draw;
    panel.append(canvas);
  } else {
    measures.append(node('p', t('Todavía no has anotado tu peso.'), 'hint'));
  }
  if (!relevant.length) {
    const item = node('li', '', 'journal-empty');
    item.append(node('p', t('Todavía no has anotado tu peso.'), 'hint'));
    list.append(item);
  }
  for (const entry of relevant) list.append(entryListItem(entry));
}

function fullDayLabel(day) {
  return formatFullDay.format(new Date(day + 'T12:00:00'));
}

function entryListItem(entry) {
  const { details } = entry;
  const description = node('div');
  description.append(node('strong', entry.kind === 'weight' ? formatNumber.format(details.kg) + ' kg' : details.name));
  if (entry.kind === 'food') description.append(node('span', formatNumber.format(details.grams) + ' g · ' +
    (details.calories === null ? t('Calorías sin anotar') : formatNumber.format(details.calories) + ' kcal'), 'meta'));
  if (entry.kind === 'weight') {
    const date = node('time', fullDayLabel(entry.day), 'meta');
    date.dateTime = entry.day;
    description.append(date);
  }
  const edit = node('button', t('Editar'), 'quiet');
  edit.type = 'button';
  edit.setAttribute('aria-label', t('Editar {name}', {
    name: details.name || t('el peso del {date}', { date: dayLabel(entry.day) })
  }));
  edit.addEventListener('click', () => openEntry(entry));
  const item = node('li');
  item.append(description, edit);
  return item;
}

for (const button of all('[data-kind]')) {
  button.addEventListener('click', () => {
    if (saving || kind === button.dataset.kind) return;
    kind = button.dataset.kind;
    for (const tab of all('[data-kind]')) tab.setAttribute('aria-pressed', String(tab === button));
    editing = null;
    datePicker.open = false;
    clearSaveToast();
    renderRecords();
  });
}
dateInput.value = localDay();
dateInput.addEventListener('change', () => {
  if (!dateInput.value) dateInput.value = localDay();
  if (datePicker.open) {
    datePicker.open = false;
    datePicker.querySelector('summary').focus({ preventScroll: true });
  }
  editing = null;
  clearSaveToast();
  renderRecords();
});
datePicker.addEventListener('keydown', event => {
  if (event.key === 'Escape' && datePicker.open) {
    datePicker.open = false;
    datePicker.querySelector('summary').focus();
  }
});
$('#add-entry').addEventListener('click', () => openEntry(kind === 'weight' ? todayWeight() : null));
for (const selector of ['#cancel', '#entry-close']) {
  $(selector).addEventListener('click', () => entryDialog.close());
}
entryDialog.addEventListener('cancel', event => {
  if (saving) event.preventDefault();
});
entryDialog.addEventListener('close', () => { editing = null; });
form.addEventListener('submit', async event => {
  event.preventDefault();
  const user = activeUser;
  if (!entryDialog.open || saving || !user || loadingUser || kind === 'training') return;
  const data = form.elements;
  let details;
  if (kind === 'food') {
    details = { name: data.food.value.trim(), grams: data.grams.valueAsNumber,
      calories: data.calories.value === '' ? null : data.calories.valueAsNumber };
  } else {
    details = { kg: data.kg.valueAsNumber };
  }
  const day = editing?.day ?? localDay();
  const button = $('#save');
  saving = true;
  button.disabled = true;
  $('#cancel').disabled = true;
  $('#entry-close').disabled = true;
  clearSaveToast();
  showMessage($('#notice'));
  showMessage($('#form-error'));
  try {
    const saved = await saveEntry(user, kind, day, details, editing?.id);
    if (activeUser !== user) return;
    entries = [saved, ...entries.filter(entry => entry.id !== saved.id || entry.kind !== saved.kind)];
    entries.sort((a, b) => b.day.localeCompare(a.day) || b.created_at.localeCompare(a.created_at));
    entryDialog.close();
    renderRecords();
    showSaveToast();
  } catch (error) {
    if (activeUser === user) showMessage($('#form-error'), messageFor(error));
  } finally {
    saving = false;
    button.disabled = Boolean(loadingUser);
    $('#cancel').disabled = false;
    $('#entry-close').disabled = false;
    $('#add-entry').disabled = Boolean(loadingUser);
    if (!entryDialog.open && activeUser === user) $('#add-entry').focus({ preventScroll: true });
  }
});

applyLocale();
setAuthMode();
for (const button of all('[data-language]')) {
  button.addEventListener('click', () => {
    if (language === button.dataset.language) return;
    const previous = language;
    language = button.dataset.language;
    try {
      localStorage.setItem('lomazo-language', language);
    } catch {
      // The active language is kept for the current page.
    }
    applyLocale();
    setAuthMode();
    renderGreeting();
    for (const selector of ['#notice', '#form-error', '#save-toast']) {
      const element = $(selector);
      const message = element.textContent;
      const original = previous === 'es' ? message : Object.keys(english).find(key => english[key] === message);
      if (original && message) element.textContent = t(original);
    }
    if (activeUser) {
      if (entryDialog.open) $('#form-title').textContent = entryFormTitle();
      form.elements.food?.dispatchEvent(new Event('localechange'));
      renderRecords();
    }
  });
}

if (!client) {
  showAuth();
  $('#auth-submit').disabled = true;
  showMessage($('#notice'), t('No se pudo cargar la conexión con Supabase. Actualiza la página.'));
} else {
  client.auth.onAuthStateChange((event, session) => {
    setTimeout(() => {
      const user = session?.user || null;
      if (event === 'INITIAL_SESSION' && !user && !activeUser) showAuth();
      else void switchAccount(user);
    }, 0);
  });
}
