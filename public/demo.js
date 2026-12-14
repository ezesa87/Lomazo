// Modo demo de Lomazo: permite probar la app sin cuenta.
// Imita las partes de Supabase que usa app.js y guarda todo solo en este navegador.
// Se activa con el botón "Probar la demo sin cuenta" o abriendo la app con ?demo=1.
(() => {
  // Dentro de otra página (por ejemplo, el caso en la web de Eze) la app se ve como en un celular: sin barra de scroll.
  try { if (window.self !== window.top) document.documentElement.classList.add('is-embedded'); } catch { document.documentElement.classList.add('is-embedded'); }

  const FLAG = 'lomazo-demo';
  const DATA = 'lomazo-demo-data-v1';
  const params = new URLSearchParams(location.search);
  let active = params.has('demo');
  try {
    if (active) sessionStorage.setItem(FLAG, '1');
    else active = sessionStorage.getItem(FLAG) === '1';
  } catch { /* sin almacenamiento: la demo dura lo que dure la página */ }

  const USER = { id: 'demo-user', email: null, user_metadata: {} };
  const tables = ['lomazo_training', 'lomazo_food', 'lomazo_weight', 'lomazo_routine'];
  let memory = null;

  function isoDay(offset) {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  }

  function weekday(day) {
    return (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7 + 1;
  }

  function stamp(day, minutes) {
    return new Date(day + 'T08:00:00Z').getTime() + minutes * 60000;
  }

  function row(day, details, minutes = 0) {
    return { id: crypto.randomUUID(), user_id: USER.id, day, details,
      created_at: new Date(stamp(day, minutes)).toISOString() };
  }

  function sets(kg, reps, count = 3) {
    return Array.from({ length: count }, () => ({ kg, reps }));
  }

  // Tres semanas de ejemplo: peso que baja de a poco, entrenamientos y comidas.
  function seed() {
    const plan = {
      1: [{ name: 'Sentadilla', sets: sets(40, 10) }, { name: 'Flexiones', sets: sets(0, 12) }],
      3: [{ name: 'Dominadas', sets: sets(0, 6) }, { name: 'Curl de bíceps', sets: sets(10, 12) }],
      5: [{ name: 'Puente de glúteos', sets: sets(20, 15) }, { name: 'Sentadilla', sets: sets(45, 8) }]
    };
    const data = Object.fromEntries(tables.map(table => [table, []]));
    const noise = [0, .3, -.2, .1, .4, -.1, .2, 0, -.3, .2, .1, -.2, .3, 0, -.1, .2, -.2, .1, 0, -.1, .1, 0];
    for (let back = 21; back >= 0; back--) {
      const day = isoDay(-back);
      const kg = Math.round((80.4 + back * 0.22 + noise[back]) * 10) / 10;
      data.lomazo_weight.push(row(day, { kg }));
      const exercises = plan[weekday(day)];
      if (exercises && back > 0) exercises.forEach((details, i) => data.lomazo_training.push(row(day, details, 600 + i)));
    }
    const meals = [
      [0, 'Avena seca', 60, 233], [0, 'Banana', 120, 107], [0, 'Pechuga de pollo asada', 150, 248],
      [0, 'Arroz blanco cocido', 180, 234],
      [-1, 'Yogur natural entero', 125, 76], [-1, 'Salmón cocido', 140, 288], [-1, 'Brócoli crudo', 100, 34],
      [-1, 'Pan integral', 60, 148], [-2, 'Huevo cocido', 100, 155], [-2, 'Lentejas cocidas', 200, 232]
    ];
    meals.forEach(([offset, name, grams, calories], i) =>
      data.lomazo_food.push(row(isoDay(offset), { name, grams, calories }, 60 * i)));
    data.lomazo_routine = Object.entries(plan).map(([day, exercises]) =>
      ({ user_id: USER.id, weekday: Number(day), exercises }));
    data.metadata = { lomazo_silhouette: { style: 'masculine', shape: 2, evolution: true,
      start: isoDay(-21), baselineDay: isoDay(-21) } };
    return data;
  }

  function load() {
    if (memory) return memory;
    try { memory = JSON.parse(localStorage.getItem(DATA)); } catch { memory = null; }
    if (!memory || !tables.every(table => Array.isArray(memory[table]))) memory = seed();
    save();
    return memory;
  }

  function save() {
    try { localStorage.setItem(DATA, JSON.stringify(memory)); } catch { /* la demo sigue en memoria */ }
  }

  function pick(record, columns) {
    if (!columns || columns === '*') return { ...record };
    return Object.fromEntries(columns.split(',').map(column => column.trim()).map(column => [column, record[column]]));
  }

  // Constructor de consultas con la misma forma que el de Supabase (solo lo que usa app.js).
  function query(table) {
    const state = { action: 'select', columns: '*', filters: [], orders: [], range: null, single: false };
    const builder = {
      select(columns) { if (state.action === 'select') state.columns = columns; else state.returning = columns; return builder; },
      insert(values) { state.action = 'insert'; state.values = values; return builder; },
      update(values) { state.action = 'update'; state.values = values; return builder; },
      upsert(values, options = {}) { state.action = 'upsert'; state.values = values; state.conflict = options.onConflict; return builder; },
      eq(column, value) { state.filters.push([column, value]); return builder; },
      order(column, options = {}) { state.orders.push([column, options.ascending !== false]); return builder; },
      range(from, to) { state.range = [from, to]; return builder; },
      single() { state.single = true; return builder; },
      then(resolve, reject) { return Promise.resolve().then(run).then(resolve, reject); }
    };

    function run() {
      const data = load();
      const rows = data[table];
      const matches = record => state.filters.every(([column, value]) => record[column] === value);
      let result;
      if (state.action === 'select') {
        result = rows.filter(matches);
        for (const [column, ascending] of [...state.orders].reverse()) {
          result = [...result].sort((a, b) => String(a[column]).localeCompare(String(b[column])) * (ascending ? 1 : -1));
        }
        if (state.range) result = result.slice(state.range[0], state.range[1] + 1);
        result = result.map(record => pick(record, state.columns));
      } else if (state.action === 'insert') {
        const record = { ...state.values, id: crypto.randomUUID(), created_at: new Date().toISOString() };
        rows.push(record);
        result = [record];
      } else if (state.action === 'update') {
        result = rows.filter(matches);
        result.forEach(record => Object.assign(record, state.values));
      } else {
        const keys = table === 'lomazo_routine' ? ['user_id', 'weekday'] : (state.conflict || 'id').split(',');
        let record = rows.find(existing => keys.every(key => existing[key] === state.values[key]));
        if (record) Object.assign(record, state.values);
        else {
          record = { id: crypto.randomUUID(), created_at: new Date().toISOString(), ...state.values };
          rows.push(record);
        }
        result = [record];
      }
      if (state.action !== 'select') {
        save();
        result = result.map(record => pick(record, state.returning));
      }
      if (state.single) {
        return result.length ? { data: result[0], error: null } : { data: null, error: { code: 'PGRST116', message: 'Not found' } };
      }
      return { data: result, error: null };
    }

    return builder;
  }

  function createClient() {
    const session = () => ({ user: { ...USER, user_metadata: { ...load().metadata } } });
    return {
      from: query,
      async rpc(name, args) {
        if (name !== 'lomazo_save_training_day') return { data: null, error: { code: 'PGRST202' } };
        const data = load();
        const created = new Date().toISOString();
        data.lomazo_training = data.lomazo_training.filter(record => record.day !== args.p_day);
        const rows = args.p_exercises.map((item, index) => ({ id: item.id, user_id: USER.id, day: args.p_day,
          details: item.details, created_at: new Date(Date.parse(created) + index).toISOString() }));
        data.lomazo_training.push(...rows);
        if (args.p_update_routine) {
          const day = weekday(args.p_day);
          const exercises = args.p_exercises.map(item => item.details);
          const existing = data.lomazo_routine.find(record => record.weekday === day);
          if (existing) existing.exercises = exercises;
          else data.lomazo_routine.push({ user_id: USER.id, weekday: day, exercises });
        }
        save();
        return { data: rows.map(({ user_id, ...record }) => record), error: null };
      },
      auth: {
        onAuthStateChange(callback) {
          callback('INITIAL_SESSION', session());
          return { data: { subscription: { unsubscribe() {} } } };
        },
        async updateUser({ data: values }) {
          const data = load();
          data.metadata = { ...data.metadata, ...values };
          save();
          return { data: session(), error: null };
        },
        async signOut() {
          exit();
          return { error: null };
        },
        async signUp() { return { data: {}, error: null }; },
        async signInWithPassword() { return { data: {}, error: null }; }
      }
    };
  }

  function start() {
    try { sessionStorage.setItem(FLAG, '1'); } catch { /* sigue igual */ }
    const url = new URL(location.href);
    url.searchParams.set('demo', '1');
    location.href = url.toString();
  }

  function exit() {
    try { sessionStorage.removeItem(FLAG); } catch { /* sigue igual */ }
    const url = new URL(location.href);
    url.searchParams.delete('demo');
    location.href = url.toString();
  }

  window.lomazoDemo = { active, createClient, start, exit };
})();
