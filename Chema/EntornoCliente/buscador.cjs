'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { Script } = require('node:vm');
const readline = require('node:readline');

const INDEX = '.buscador-indice.json';
const VERSION = 4;
const INLINE = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const SCRIPT_SRC = /(?:^|\s)src\s*=\s*(['"])([^'"]+)\1/i;
const LIMIT = 512 * 1024;
const EXTENSIONS = new Set('.js .cjs .mjs .ts .html .htm .css .json .java .php .sql .txt .md .ejs .pug .py .ini .conf .cfg .toml .yaml .yml .xml .properties .pdf'.split(' '));
const IGNORE = new Set(['node_modules', 'vendor', 'dist', 'build', 'coverage', '__pycache__']);
const STOP = new Set('a al algo amb an and ara as cada cal com como con const cual cuando da de del dels des do donde dos el els en es esta este esto for function hacer haz i if in is it la las le let les li lo los mas me mi molt most my new no o of on one or para per pero por pot que qui se ser si sin sobre su sus te the this to tu un una unes unos var y you return and archivo ejercicio programa aplicacion codigo quiero necesito'.split(' '));
const GROUPS = {
    agregar: 'agregar anadir anyadir afegir insertar insert add create crea crear post append appendchild',
    eliminar: 'eliminar borrar suprimir esborrar delete remove treure',
    modificar: 'modificar actualizar editar update patch put',
    mostrar: 'mostrar listar llistar obtener get find select render imprimir',
    validar: 'validar comprobar verificar validate checkvalidity',
    herencia: 'herencia herencia extends super inheritance heretar',
    clase: 'clase clases class classes classe',
    privado: 'privado privados privada privadas private',
    constructor: 'constructor constructores constructors',
    getter: 'getters getter',
    setter: 'setters setter',
    evento: 'evento eventos esdeveniment esdeveniments addeventlistener onclick listener',
    clic: 'clic click pulsar pulse',
    casilla: 'casilla casillas checkbox checkboxes checked marcar marcado seleccionados seleccionadas',
    lista: 'lista listas llista llistes list ul',
    tabla: 'tabla tablas taula table tbody',
    fila: 'fila filas row rows tr',
    ordenar: 'ordenar reordenar subir bajar sort ascendente descendente insertbefore',
    desplegable: 'desplegable desplegables dropdown option options',
    copiar: 'copiar copy clonenode',
    mover: 'mover trasladar move',
    vaciar: 'vaciar buidar clear',
    filtrar: 'filtrar filtro filter filtrado filtratge',
    tarea: 'tarea tareas tasca tasques task tasks',
    contacto: 'contacto contactos contacte contactes agenda',
    producto: 'producto productos producte productes product products',
    inventario: 'inventario inventari stock',
    total: 'total totales suma sumar sumatori sum reduce',
    multiplicar: 'multiplicar multiplicando multiplicacion multiply multiplication',
    comida: 'comer comida comidas alimento gramos kilos',
    array: 'array arrays arreglo arreglos vector vectors',
    cadena: 'cadena cadenas string strings cadenes',
    fecha: 'fecha fechas date dates data dates',
    aleatorio: 'aleatorio aleatoria random azar',
    ruta: 'ruta rutas route routes endpoint endpoints',
    javascript: 'javascript js ecmascript',
    node: 'node nodejs',
    asincrono: 'asincrono asincrona async await promesa promesas promise',
};
const ALIASES = new Map(Object.entries(GROUPS).flatMap(([concept, words]) =>
    words.split(' ').map(word => [word, concept])));
// GET como palabra suelta también puede ser un getter. Se interpreta según el contexto.
ALIASES.delete('get');
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const headingKey = text => normalize(text).match(/[\p{L}\d]+/gu)?.join(' ') || '';
function tokens(text) {
    const words = normalize(text).match(/[\p{L}][\p{L}\d]{1,}/gu) || [];
    return words.filter(word => !STOP.has(word));
}
function features(text) {
    const result = new Set();
    for (const word of tokens(text)) {
        result.add(ALIASES.get(word) || word);
    }
    return result;
}
function countTerms(text, weight, counts, splitIdentifiers = false) {
    for (const word of tokens(text)) {
        const key = ALIASES.get(word) || word;
        counts[key] = (counts[key] || 0) + weight;
    }
    if (splitIdentifiers) {
        const parts = text.match(/\b[a-z]+(?:[A-Z][a-z0-9]*)+\b/g) || [];
        for (const part of parts) {
            countTerms(part.replace(/([a-z0-9])([A-Z])/g, '$1 $2'), weight * 0.4, counts);
        }
    }
}
function hash(text) {
    return createHash('sha256').update(text).digest('hex');
}

function findSections(text) {
    const headings = [...text.matchAll(/^[ \t]*\/\/[ \t]*#{2,6}[ \t]+([^\r\n]+)/gm)];
    let line = 1;
    let previousStart = 0;
    return headings.map((match, index) => {
        const start = match.index;
        line += text.slice(previousStart, start).split('\n').length - 1;
        previousStart = start;
        return {
            title: match[1].trim(),
            line,
            start,
            end: headings[index + 1]?.index ?? text.length,
        };
    });
}

function readText(file, warnings) {
    if (path.extname(file).toLowerCase() !== '.pdf') {
        const bytes = fs.readFileSync(file);
        let data;
        try {
            data = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        } catch {
            data = new TextDecoder('windows-1252').decode(bytes);
        }
        return data.includes('\0') ? '' : data.replace(/^\uFEFF/, '');
    }
    // Nombre fijo de ejecutable, argumentos separados y sin shell.
    const result = spawnSync('pdftotext', ['-enc', 'UTF-8', file, '-'], {
        encoding: 'utf8', timeout: 5000, maxBuffer: LIMIT, windowsHide: true,
    });
    if (result.status === 0) return result.stdout;
    warnings.add(result.error?.code === 'ENOENT'
        ? 'PDF omitidos. Para indexar PDF de texto, puedes instalar pdftotext localmente y actualizar el índice.'
        : 'Algún PDF no se pudo extraer. Los PDF escaneados requieren OCR previo.');
    return null;
}

function inspect(text, extension) {
    const code = Object.create(null);
    const notes = Object.create(null);
    const programming = /\.(?:[cm]?js|ts|html?|css|java|php|py|sql|ejs|pug)$/.test(extension);
    if (programming) {
        for (const line of text.split(/\r?\n/)) {
            const target = /^\s*(?:\/\/|\/\*|\*|<!--|#\s|--)/.test(line) ? notes : code;
            countTerms(line, 1, target, target === code);
        }
    } else {
        countTerms(text, 1, notes);
    }
    const technologies = new Set();
    const languages = { '.java': 'java', '.py': 'python', '.php': 'php', '.sql': 'sql',
        '.css': 'css', '.ejs': 'ejs', '.pug': 'pug', '.ts': 'typescript', '.json': 'json' };
    if (languages[extension]) technologies.add(languages[extension]);
    if (/^\.[cm]?js$/.test(extension) || /<script\b/i.test(text)) technologies.add('javascript');
    if (/^\.html?$/.test(extension)) technologies.add('html');
    if (/\b(?:document\.(?:getElementById|querySelector|createElement)|addEventListener|window\.onload)\b/.test(text)) technologies.add('dom');
    if (/\b(?:require\s*\(|module\.exports|process\.argv|node:)/.test(text)) technologies.add('node');
    if (/\b(?:require\s*\(\s*['"]express['"]|from\s*['"]express['"]|express\s*\(\s*\))/.test(text)) {
        technologies.add('express');
        technologies.add('node');
    }
    const abilities = [];
    for (const [concept, pattern] of Object.entries({
        agregar: /\b(?:appendChild|insertBefore|append|push)\s*\(/,
        eliminar: /\.(?:remove|removeChild|splice|delete)\s*\(/,
        herencia: /\bclass\s+\w+\s+extends\b/,
        privado: /this\.#[\p{L}_]/u,
        casilla: /\b(?:checkbox|checked)\b/,
        filtrar: /\.filter\s*\(|style\.display\s*=|classList\.contains\s*\(/,
        ordenar: /\.(?:sort|insertBefore)\s*\(/,
        total: /\.reduce\s*\(|(?:suma|total)\s*(?:\+=|=\s*(?:suma|total)\s*\+)/i,
        multiplicar: /[\w.)]\s+\*\s*[\w(]|\w\s*\*=|\b\w+\.\w+\s*\*\s*\w+\.\w+/,
        fecha: /\bnew Date\s*\(/,
        cadena: /\.(?:substring|slice|split|charAt|replace)\s*\(/,
        evento: /addEventListener\s*\(/,
    })) {
        if (pattern.test(text)) abilities.push(concept);
    }
    for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
        if (/\.(?:get|post|put|patch|delete)\s*\(/.test(text) &&
            new RegExp('\\.' + method + '\\s*\\(\\s*[\'"]/').test(text)) abilities.push('http_' + method);
    }
    const scripts = /^\.html?$/.test(extension)
        ? [...text.matchAll(INLINE)].map(match => match[1].match(SCRIPT_SRC)?.[2]).filter(Boolean)
        : [];
    const sections = /^\.(?:js|cjs)$/.test(extension) ? findSections(text) : [];
    return { code, notes, technologies: [...technologies], abilities, scripts, sections,
        hash: hash(text.trim()), programming };
}

function refresh(root, cache = true) {
    const indexFile = path.join(root, INDEX);
    const previous = new Map();
    const warnings = new Set();
    let changed = 0;
    let reused = 0;
    let skipped = 0;
    if (cache) {
        try {
            const saved = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
            if (saved.kind === 'buscador-local' && saved.version === VERSION) {
                for (const item of saved.files) previous.set(item.file, item);
            }
        } catch (error) {
            if (error.code !== 'ENOENT') warnings.add('Índice anterior ilegible. Se reconstruyó en memoria.');
        }
    }
    const documents = [];
    const dirs = [root];
    while (dirs.length) {
        const dir = dirs.pop();
        let entries;
        try {
            entries = fs.readdirSync(dir, { withFileTypes: true });
        } catch {
            skipped++;
            continue;
        }
        for (const entry of entries) {
            if (entry.name.startsWith('.') && entry.name !== '.editorconfig') continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory() && !IGNORE.has(entry.name.toLowerCase())) dirs.push(full);
            if (!entry.isFile() || full === __filename || /(?:\.min\.[^.]|^bootstrap(?:\.[\w-]+)?\.(?:css|js)$)/i.test(entry.name)) continue;
            const extension = path.extname(entry.name).toLowerCase();
            if (['.zip', '.docx'].includes(extension)) {
                warnings.add('ZIP y DOCX omitidos. Extrae o exporta los archivos de texto a una carpeta local para indexarlos.');
            }
            if (!EXTENSIONS.has(extension) && !['.editorconfig', 'Makefile', 'Dockerfile'].includes(entry.name)) continue;
            const file = path.relative(root, full);
            try {
                const stat = fs.statSync(full);
                if (stat.size > LIMIT) {
                    skipped++;
                    continue;
                }
                const old = previous.get(file);
                if (old && old.size === stat.size && old.mtime === stat.mtimeMs && old.ctime === stat.ctimeMs) {
                    documents.push(old);
                    reused++;
                    continue;
                }
                const content = readText(full, warnings);
                if (content === null) continue;
                changed++;
                if (!content.trim()) continue;
                documents.push({ file, extension, size: stat.size, mtime: stat.mtimeMs, ctime: stat.ctimeMs,
                    ...inspect(content, extension) });
            } catch {
                skipped++;
            }
        }
    }
    if (skipped) warnings.add(String(skipped) + ' archivos o carpetas omitidos por tamaño o acceso.');
    if (cache && (changed || previous.size !== documents.length)) {
        let staged;
        let created = false;
        try {
            // Reserva un archivo exclusivo y reemplaza únicamente el índice propio.
            if (fs.existsSync(indexFile) && !previous.size) {
                const old = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
                if (old.kind !== 'buscador-local') throw new Error('Archivo de índice ajeno');
            }
            staged = path.join(root, INDEX + '.' + process.pid + '.tmp');
            const fd = fs.openSync(staged, 'wx');
            created = true;
            try {
                fs.writeFileSync(fd, JSON.stringify({ kind: 'buscador-local', version: VERSION, files: documents }));
            } finally {
                fs.closeSync(fd);
            }
            fs.renameSync(staged, indexFile);
            staged = undefined;
        } catch {
            warnings.add('No se pudo guardar el índice. Las búsquedas siguen disponibles en memoria.');
        } finally {
            if (staged && created) {
                try { fs.unlinkSync(staged); } catch {}
            }
        }
    }
    return { root, documents, warnings, changed, reused };
}

function buildSearch(index) {
    const postings = new Map();
    const sectionsByTitle = new Map();
    const documentsByFile = new Map(index.documents.map(doc => [doc.file, doc]));
    let lengthSum = 0;
    for (const doc of index.documents) {
        for (const section of doc.sections) {
            const key = headingKey(section.title);
            if (!sectionsByTitle.has(key)) sectionsByTitle.set(key, []);
            sectionsByTitle.get(key).push({ doc, section });
        }
        const linked = doc.scripts.map(script => documentsByFile.get(path.normalize(path.join(path.dirname(doc.file), script)))).filter(Boolean);
        doc.availableAbilities = [...new Set([doc, ...linked].flatMap(item => item.abilities))];
        doc.availableTechnologies = [...new Set([doc, ...linked].flatMap(item => item.technologies))];
        doc.length = Object.values(doc.code).reduce((sum, n) => sum + n, 0) +
            Object.values(doc.notes).reduce((sum, n) => sum + n, 0) * 0.75;
        lengthSum += doc.length;
        const filename = Object.create(null);
        countTerms(doc.file, 1, filename, true);
        for (const term of new Set([...Object.keys(doc.code), ...Object.keys(doc.notes), ...Object.keys(filename), ...doc.abilities])) {
            if (!postings.has(term)) postings.set(term, []);
            postings.get(term).push([doc, (doc.code[term] || 0) + 1.6 * (doc.notes[term] || 0) +
                2.4 * (filename[term] || 0) + (doc.abilities.includes(term) ? 2.5 : 0)]);
        }
    }
    return { ...index, postings, documentsByFile, sectionsByTitle, avgLength: lengthSum / (index.documents.length || 1) || 1 };
}

function understand(text) {
    const normalized = normalize(text);
    const terms = features(text);
    const technologies = [];
    for (const [name, re] of Object.entries({
        express: /\bexpress\b/, node: /\bnode(?:[ .-]?js)?\b/,
        javascript: /\b(?:javascript|js)\b/, html: /\bhtml\b/, css: /\bcss\b/,
        dom: /\bdom\b/, python: /\bpython\b/, java: /\bjava\b/, php: /\bphp\b/,
        sql: /\bsql\b/, typescript: /\btypescript\b/, ejs: /\bejs\b/, pug: /\bpug\b/,
    })) {
        if (re.test(normalized)) {
            technologies.push(name);
            terms.delete(name);
        }
    }
    if (technologies.includes('express') && !technologies.includes('node')) technologies.push('node');
    const verbs = new Set();
    if (technologies.includes('express') || terms.has('ruta')) {
        for (const match of normalized.matchAll(/\b(get|post|delete|put|patch)\b/g)) {
            verbs.add(match[1]);
            terms.add('http_' + match[1]);
        }
    }
    if (terms.has('clase') && !terms.has('lista') && !terms.has('ruta')) terms.delete('agregar');
    const concepts = [...terms].filter(term => Object.hasOwn(GROUPS, term) || term.startsWith('http_'));
    return { terms, technologies, concepts, verbs, normalized };
}

function rank(index, query) {
    const scores = new Map();
    const size = index.documents.length;
    let availableWeight = 0;
    for (const term of query.terms) {
        const entries = index.postings.get(term);
        if (!entries) continue;
        const idf = Math.log(1 + (size - entries.length + 0.5) / (entries.length + 0.5));
        const weight = idf * (query.concepts.includes(term) ? 1.25 : 1);
        availableWeight += weight;
        for (const [doc, tf] of entries) {
            const hit = scores.get(doc) || { doc, score: 0, matches: [], weight: 0 };
            const norm = 1.2 * (0.25 + 0.75 * doc.length / index.avgLength);
            hit.score += weight * 2.2 * tf / (tf + norm);
            hit.weight += weight;
            hit.matches.push(term);
            scores.set(doc, hit);
        }
    }
    const seen = new Set();
    const strict = query.technologies.filter(tech => !['html', 'css', 'javascript', 'dom'].includes(tech));
    return [...scores.values()].filter(hit =>
        strict.every(tech => hit.doc.availableTechnologies.includes(tech))
    ).map(hit => {
        hit.coverage = hit.weight / availableWeight;
        hit.score *= (0.4 + 0.6 * hit.coverage) * (hit.doc.programming ? 1 : 0.72);
        if (query.terms.has('multiplicar') && query.terms.has('total') &&
            !query.technologies.some(tech => ['dom', 'html', 'css'].includes(tech)) &&
            !query.concepts.some(term => ['lista', 'tabla', 'evento', 'casilla'].includes(term)) &&
            hit.doc.availableTechnologies.includes('dom')) hit.score *= 0.55;
        for (const tech of query.technologies) {
            if (hit.doc.availableTechnologies.includes(tech)) hit.score *= 1.28;
            else if (!['node', 'html', 'javascript', 'css'].includes(tech) || hit.doc.programming) hit.score *= 0.48;
        }
        return hit;
    }).sort((a, b) => b.score - a.score || a.doc.file.localeCompare(b.doc.file))
        .filter(({ doc }) => {
            if (seen.has(doc.hash)) return false;
            seen.add(doc.hash);
            return true;
        }).slice(0, 12);
}

function loadOriginal(index, doc) {
    const file = path.join(index.root, doc.file);
    const resolved = fs.realpathSync(file);
    const relative = path.relative(fs.realpathSync(index.root), resolved);
    if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
        throw new Error('El original ya no está dentro de la carpeta indexada.');
    }
    const stat = fs.statSync(resolved);
    if (stat.size !== doc.size || stat.mtimeMs !== doc.mtime || stat.ctimeMs !== doc.ctime) {
        throw new Error('El original cambió. Actualiza el índice antes de abrirlo.');
    }
    return readText(resolved, new Set()) || '';
}

function htmlSolution(index, doc, content) {
    const sources = [doc.file];
    const scriptCount = [...content.matchAll(INLINE)].length;
    let unresolved = false;
    const code = content.replace(INLINE, (tag, attrs, body) => {
        const ref = attrs.match(SCRIPT_SRC)?.[2];
        if (!/(?:^|\s)src\s*=/i.test(attrs)) return tag;
        if (!ref || body.trim() || !/^(?:\.\.?\/)?[\p{L}\d_ -]+(?:\/[\p{L}\d_. -]+)*\.js$/iu.test(ref) ||
            /\b(?:async|integrity)\b|type\s*=\s*['"]module/i.test(attrs)) {
            unresolved = true;
            return tag;
        }
        const sibling = path.normalize(path.join(path.dirname(doc.file), ref));
        const dependency = index.documentsByFile.get(sibling);
        if (!dependency) {
            unresolved = true;
            return tag;
        }
        const script = loadOriginal(index, dependency);
        if (/<\/script|(?:^|\n)\s*(?:import|export)\b/i.test(script)) {
            unresolved = true;
            return tag;
        }
        sources.push(dependency.file);
        // Para una página con un solo script, espera al DOM y conserva el código legible.
        if (/\bdefer\b/i.test(attrs)) {
            if (scriptCount !== 1 || /\bon[a-z]+\s*=/i.test(content)) {
                unresolved = true;
                return tag;
            }
            return '<script>\ndocument.addEventListener("DOMContentLoaded", () => {\n' + script + '\n});\n</script>';
        }
        return '<script>\n' + script + '\n</script>';
    });
    if (unresolved || /performance\.|document\.currentScript/.test(code)) return null;
    if (!/<script\b/i.test(code)) return null;
    for (const [, attrs, body] of code.matchAll(INLINE)) {
        if (/\btype\s*=/.test(attrs) && !/\btype\s*=\s*['"](?:text|application)\/javascript['"]/i.test(attrs)) return null;
        new Script(body);
    }
    // src/href de otros recursos quedan relativos al HTML original.
    const relativeAssets = /<(?:img|link|iframe|audio|video|source)\b[^>]*(?:src|href)\s*=/i.test(content);
    return { code, extension: '.html', sources, label: sources.length > 1 ? 'HTML y script local reunidos' : 'Ejercicio HTML recuperado',
        warnings: [
            'Revisa los comentarios del original y las diferencias con el enunciado.',
            ...(relativeAssets ? ['Conserva las rutas relativas a imágenes, hojas de estilo u otros recursos del original.'] : []),
        ] };
}

function arrayTemplate(index, query) {
    if (!query.terms.has('array') || !/\b(?:sumar|suma|sum)\b/.test(query.normalized) ||
        query.technologies.some(tech => !['javascript', 'node'].includes(tech))) return null;
    const supported = new Set('recorrer array total elemento elementos mostrar numero numeros numerico numericos valor valores reducir calcular acumulador'.split(' '));
    if ([...query.terms].some(term => !supported.has(term))) return null;
    const reference = index.documentsByFile.get('resumenJS.js');
    if (!reference) return null;
    try {
        if (!loadOriginal(index, reference).includes('array.reduce((acumulador, x) => acumulador + x, 0)')) return null;
    } catch {
        return null;
    }
    return {
        label: 'Plantilla de suma de un array adaptada de los apuntes',
        code: 'const numeros = [5, 10, 15]; // Sustituye por tus datos.\n' +
            'const total = numeros.reduce((acumulador, numero) => acumulador + numero, 0);\n' +
            'console.log(total);\n',
        extension: '.js',
        sources: [reference.file],
        warnings: ['El array de ejemplo contiene números. Si los datos llegan como texto, conviértelos antes de sumar.'],
    };
}

function expressTemplate(query) {
    if (!query.technologies.includes('express') ||
        query.technologies.some(tech => !['express', 'node', 'javascript'].includes(tech)) ||
        /\b(?:sql|mysql|mongodb|postgres|sqlite|persist\w*|base de datos|archivo|login|autentic\w*|middleware|controlador|jwt|pagina\w*|vista|frontend|cantidades|precios|stock|precio|cantidad|categoria|filtros?|buscar|ordenar|paginacion)\b/.test(query.normalized) ||
        /\b(?:por id|by id)\b/.test(query.normalized) && !query.verbs.has('delete')) return null;
    const entities = ['productos', 'tareas', 'contactos', 'usuarios', 'libros', 'mascotas'];
    const mentions = entities.filter(name => new RegExp('\\b' + name + '\\b').test(query.normalized));
    if (mentions.length !== 1 || !query.verbs.size || [...query.verbs].some(verb => !['get', 'post', 'delete'].includes(verb))) return null;
    const entity = mentions[0];
    const supported = new Set([
        'crear', 'agregar', 'mostrar', 'eliminar', 'ruta', 'http_get', 'http_post', 'http_delete',
        'get', 'id', 'identificador', 'nombre', 'api', 'rest', 'json', 'servidor', 'memoria', 'aplicacion',
        'sencilla', 'sencillo', 'simple', 'gestionar', 'todos', 'todas', 'producto', 'tarea', 'contacto', entity,
    ]);
    if ([...query.terms].some(term => !supported.has(term))) return null;
    const route = '/' + entity;
    const lines = [
        "const express = require('express');",
        'const app = express();', 'app.use(express.json());', '',
        'const ' + entity + ' = [];',
    ];
    if (query.verbs.has('post')) lines.push('let siguienteId = 1;');
    if (query.verbs.has('get')) lines.push('', "app.get('" + route + "', (req, res) => {",
        '    res.json(' + entity + ');', '});');
    if (query.verbs.has('post')) lines.push('', "app.post('" + route + "', (req, res) => {",
        '    const nombre = req.body?.nombre;', "    if (typeof nombre !== 'string' || !nombre.trim()) {",
        "        return res.status(400).json({ error: 'El nombre es obligatorio' });", '    }',
        '    const nuevo = { id: siguienteId++, nombre: nombre.trim() };', '    ' + entity + '.push(nuevo);',
        '    res.status(201).json(nuevo);', '});');
    if (query.verbs.has('delete')) lines.push('', "app.delete('" + route + "/:id', (req, res) => {",
        '    const id = Number(req.params.id);', '    const posicion = ' + entity + '.findIndex(item => item.id === id);',
        '    if (posicion === -1) {', "        return res.status(404).json({ error: 'Registro no encontrado' });", '    }',
        '    ' + entity + '.splice(posicion, 1);', '    res.sendStatus(204);', '});');
    lines.push('', 'app.listen(3000);', '');
    return { code: lines.join('\n'), extension: '.cjs', sources: [], label: 'Plantilla programada de Express',
        warnings: ['Necesita Express ya instalado para ejecutar el código propuesto. El buscador no lo necesita.',
            'Usa memoria local, admite únicamente el campo nombre y pierde los datos al cerrar la aplicación.'] };
}

function propose(index, query, results) {
    const exactSections = index.sectionsByTitle.get(headingKey(query.normalized)) || [];
    for (const { doc, section } of exactSections) {
        try {
            const code = loadOriginal(index, doc).slice(section.start, section.end).trimEnd() + '\n';
            if (!/^\s*[^/\s]/m.test(code)) continue;
            new Script(code);
            return {
                code, extension: doc.extension, sources: [doc.file + ':' + section.line],
                label: 'Fragmento de los apuntes · ' + section.title,
                technologies: inspect(code, doc.extension).technologies,
                warnings: ['El fragmento conserva los nombres y selectores del original. Adáptalos a tu ejercicio.'],
            };
        } catch {
            // Si el bloque no se puede extraer o analizar, conserva la búsqueda general.
        }
    }
    const array = arrayTemplate(index, query);
    if (array) return array;
    const express = expressTemplate(query);
    if (express && !results.some(hit => hit.doc.technologies.includes('express') &&
        [...query.verbs].every(verb => hit.doc.abilities.includes('http_' + verb)))) return express;
    const top = results[0];
    if (!top || top.matches.length < Math.min(2, query.terms.size) || top.coverage < 0.63) return null;
    if (query.technologies.some(tech => !top.doc.availableTechnologies.includes(tech) &&
        !(['html', 'css'].includes(tech) && top.doc.technologies.includes('dom')))) return null;
    if ([...query.verbs].some(verb => !top.doc.abilities.includes('http_' + verb))) return null;
    const functional = query.concepts.filter(term =>
        ['agregar', 'eliminar', 'herencia', 'privado', 'casilla', 'filtrar', 'ordenar', 'total', 'multiplicar', 'fecha', 'cadena', 'evento'].includes(term));
    if (functional.some(term => !top.doc.availableAbilities.includes(term))) return null;
    const unknown = [...query.terms].filter(term => !index.postings.has(term));
    if (unknown.length > Math.max(2, Math.floor(query.terms.size / 3))) return null;
    try {
        let doc = top.doc;
        if (doc.technologies.includes('dom') && /^\.[cm]?js$/.test(doc.extension)) {
            const basename = path.basename(doc.file);
            const siblings = index.documents.filter(item => /^\.html?$/.test(item.extension) && path.dirname(item.file) === path.dirname(doc.file));
            doc = siblings.find(item => {
                const markup = loadOriginal(index, item);
                return [...markup.matchAll(INLINE)].some(match =>
                    match[1].match(SCRIPT_SRC)?.[2]?.replace(/^\.\//, '') === basename);
            });
            if (!doc) return null;
        }
        const content = loadOriginal(index, doc);
        if (/^\.html?$/.test(doc.extension)) return htmlSolution(index, doc, content);
        if (!doc.programming || !content || /\.(?:css|ejs|pug)$/.test(doc.extension)) return null;
        if (/^\.(?:js|cjs)$/.test(doc.extension) && !/^\s*(?:import|export)\b/m.test(content)) new Script(content);
        return { code: content, extension: doc.extension, sources: [doc.file], label: 'Ejercicio completo recuperado',
            warnings: ['Revisa los nombres, requisitos y dependencias del original antes de adaptarlo al enunciado.'] };
    } catch {
        return null;
    }
}

function printResults(results, limit = 5) {
    if (!results.length) console.log('Sin coincidencias relevantes.');
    for (const [i, hit] of results.slice(0, limit).entries()) {
        console.log((i + 1) + '. ' + hit.doc.file + ' | relevancia ' + hit.score.toFixed(2) +
            ' | ' + hit.matches.slice(0, 10).join(', '));
    }
}

function runQuery(index, prompt) {
    const query = understand(prompt);
    const results = rank(index, query);
    const proposal = propose(index, query, results);
    console.log('\nTecnología detectada: ' + (query.technologies.join(', ') || proposal?.technologies?.join(', ') ||
        (results[0]?.doc.technologies.join(', ') || 'sin identificar') + (results[0]?.doc.technologies.length ? ' (según el mejor resultado)' : '')));
    console.log('Conceptos: ' + (query.concepts.join(', ') || 'sin identificar'));
    console.log('\nEjercicios relacionados:');
    printResults(results);
    if (!proposal) {
        console.log('\nNo se encontró una propuesta con suficiente cobertura. Puedes consultar los originales.');
    } else {
        console.log('\nCódigo propuesto · ' + proposal.label);
        console.log('Archivos originales utilizados: ' + (proposal.sources.join(', ') || 'ninguno, plantilla programada'));
        for (const warning of proposal.warnings) console.log('Aviso: ' + warning);
        console.log('\n' + proposal.code);
    }
    return { results, proposal };
}

function saveProposal(root, proposal, name) {
    if (!/^[\p{L}\d][\p{L}\d _.-]*$/u.test(name) || name.endsWith('.') || name.endsWith(' ') ||
        /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name)) {
        throw new Error('Usa solo un nombre de archivo válido, sin carpetas.');
    }
    const extension = path.extname(name);
    if (extension && extension.toLowerCase() !== proposal.extension) throw new Error('Usa la extensión ' + proposal.extension + '.');
    const file = path.join(root, extension ? name : name + proposal.extension);
    fs.writeFileSync(file, proposal.code, { encoding: 'utf8', flag: 'wx' });
    return file;
}

async function main() {
    const args = process.argv.slice(2);
    const cache = !args.includes('--sin-indice');
    const queryAt = args.indexOf('--buscar');
    const root = __dirname;
    const update = () => {
        const index = buildSearch(refresh(root, cache));
        console.log('Archivos indexados: ' + index.documents.length + ' (' + index.changed + ' leídos, ' + index.reused + ' reutilizados)');
        for (const warning of index.warnings) console.log('Aviso: ' + warning);
        return index;
    };
    console.log('========================================\n    ASISTENTE LOCAL DE PROGRAMACIÓN\n========================================');
    let index = update();
    if (queryAt !== -1) {
        const prompt = args[queryAt + 1];
        if (!prompt?.trim() || prompt.startsWith('--')) throw new Error('Indica un enunciado tras --buscar.');
        runQuery(index, prompt);
        return;
    }
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    // Iterar líneas también admite entradas redirigidas y termina limpiamente al llegar a EOF.
    let state = 'query';
    let current;
    const menu = '\n1. Buscar otro ejercicio\n2. Mostrar alternativas\n3. Mostrar original\n4. Guardar propuesta\n5. Actualizar índice\n6. Salir\n> ';
    process.stdout.write('\nIntroduce el enunciado: ');
    try {
        for await (const line of rl) {
            const input = line.trim();
            if (state === 'query') {
                if (input) {
                    current = runQuery(index, input);
                    state = 'menu';
                    process.stdout.write(menu);
                } else process.stdout.write('Introduce el enunciado: ');
                continue;
            }
            try {
                if (state === 'original') {
                    const selected = current.results[Number(input) - 1];
                    if (!selected) throw new Error('Número de resultado inválido.');
                    console.log('\n' + selected.doc.file + '\n' + loadOriginal(index, selected.doc));
                    state = 'menu';
                } else if (state === 'save') {
                    console.log('Guardado en ' + saveProposal(root, current.proposal, input));
                    state = 'menu';
                } else if (input === '1') {
                    state = 'query';
                    process.stdout.write('\nIntroduce el enunciado: ');
                    continue;
                } else if (input === '2') {
                    printResults(current.results, 12);
                } else if (input === '3' && current.results.length) {
                    printResults(current.results, 12);
                    state = 'original';
                    process.stdout.write('Número del archivo: ');
                    continue;
                } else if (input === '4' && current.proposal) {
                    state = 'save';
                    process.stdout.write('Nombre del archivo nuevo (' + current.proposal.extension + '): ');
                    continue;
                } else if (input === '5') {
                    index = update();
                    state = 'query';
                    process.stdout.write('\nIntroduce el enunciado: ');
                    continue;
                } else if (input === '6') break;
                else console.log('Opción no disponible para esta búsqueda.');
            } catch (error) {
                console.log('Aviso: ' + (error.code === 'EEXIST' ? 'Ese archivo ya existe. Elige otro nombre.' : error.message));
                state = 'menu';
            }
            process.stdout.write(menu);
        }
    } finally {
        rl.close();
    }
}

module.exports = { refresh, buildSearch, understand, rank, propose, saveProposal };
if (require.main === module) {
    main().catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}
