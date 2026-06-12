const API_BASE = (window.INSTITUTO_API_BASE || localStorage.getItem('INSTITUTO_API_BASE') || (location.pathname.includes('/frontend') ? `${location.origin}/api` : `${location.origin}/api`)).replace(/\/$/, '');

const modules = {
  dashboard: { title: 'Panel principal' },
  estudiantes: { title: 'Estudiantes', singular: 'Estudiante', endpoint: 'estudiantes', fields: [
    { k: 'nombre_estudiante', l: 'Nombre completo', t: 'text', req: true },
    { k: 'telefono', l: 'Teléfono', t: 'text', req: true },
    { k: 'correo', l: 'Correo electrónico', t: 'email', req: true },
    { k: 'fecha_nacimiento', l: 'Fecha de nacimiento', t: 'date', req: true }
  ]},
  docentes: { title: 'Docentes', singular: 'Docente', endpoint: 'docentes', fields: [
    { k: 'nombre_docente', l: 'Nombre completo', t: 'text', req: true },
    { k: 'telefono', l: 'Teléfono', t: 'text', req: true },
    { k: 'correo', l: 'Correo electrónico', t: 'email', req: true },
    { k: 'especialidad', l: 'Especialidad', t: 'text', req: true }
  ]},
  niveles: { title: 'Niveles', singular: 'Nivel', endpoint: 'niveles', fields: [
    { k: 'nombre_nivel', l: 'Nombre del nivel', t: 'text', req: true },
    { k: 'descripcion', l: 'Descripción', t: 'textarea', req: true }
  ]},
  aulas: { title: 'Aulas', singular: 'Aula', endpoint: 'aulas', fields: [
    { k: 'nombre_aula', l: 'Nombre del aula', t: 'text', req: true },
    { k: 'capacidad', l: 'Capacidad', t: 'number', req: true },
    { k: 'ubicacion', l: 'Ubicación', t: 'text', req: true }
  ]},
  cursos: { title: 'Cursos', singular: 'Curso', endpoint: 'cursos', fields: [
    { k: 'nombre_curso', l: 'Nombre del curso', t: 'text', req: true },
    { k: 'descripcion', l: 'Descripción', t: 'textarea', req: true },
    { k: 'costo', l: 'Costo', t: 'number', req: true },
    { k: 'duracion', l: 'Duración en meses', t: 'number', req: true },
    { k: 'id_nivel', l: 'Nivel', t: 'select', src: 'niveles', req: true },
    { k: 'id_docente', l: 'Docente', t: 'select', src: 'docentes', req: true },
    { k: 'id_aula', l: 'Aula', t: 'select', src: 'aulas', req: true }
  ]},
  horarios: { title: 'Horarios', singular: 'Horario', endpoint: 'horarios', fields: [
    { k: 'dia', l: 'Día', t: 'static', opts: ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'], req: true },
    { k: 'hora_inicio', l: 'Hora inicio', t: 'time', req: true },
    { k: 'hora_fin', l: 'Hora fin', t: 'time', req: true },
    { k: 'id_curso', l: 'Curso', t: 'select', src: 'cursos', req: true }
  ]},
  inscripciones: { title: 'Inscripciones', singular: 'Inscripción', endpoint: 'inscripciones', fields: [
    { k: 'fecha_inscripcion', l: 'Fecha de inscripción', t: 'date', req: true },
    { k: 'estado', l: 'Estado', t: 'static', opts: ['Activo','Pendiente','Finalizado','Retirado'], req: true },
    { k: 'id_estudiante', l: 'Estudiante', t: 'select', src: 'estudiantes', req: true },
    { k: 'id_curso', l: 'Curso', t: 'select', src: 'cursos', req: true }
  ]},
  pagos: { title: 'Pagos', singular: 'Pago', endpoint: 'pagos', fields: [
    { k: 'fecha_pago', l: 'Fecha de pago', t: 'date', req: true },
    { k: 'monto', l: 'Monto', t: 'number', req: true },
    { k: 'metodo_pago', l: 'Método de pago', t: 'static', opts: ['Efectivo','QR','Transferencia','Tarjeta'], req: true },
    { k: 'id_inscripcion', l: 'Inscripción', t: 'select', src: 'inscripciones', req: true }
  ]},
  asistencias: { title: 'Asistencias', singular: 'Asistencia', endpoint: 'asistencias', fields: [
    { k: 'fecha_asistencia', l: 'Fecha de asistencia', t: 'date', req: true },
    { k: 'estado', l: 'Estado', t: 'static', opts: ['Presente','Falta','Tarde','Licencia'], req: true },
    { k: 'id_inscripcion', l: 'Inscripción', t: 'select', src: 'inscripciones', req: true }
  ]},
  notas: { title: 'Notas', singular: 'Nota', endpoint: 'notas', fields: [
    { k: 'tipo_evaluacion', l: 'Tipo de evaluación', t: 'text', req: true },
    { k: 'calificacion', l: 'Calificación', t: 'number', req: true },
    { k: 'fecha_evaluacion', l: 'Fecha de evaluación', t: 'date', req: true },
    { k: 'observacion', l: 'Observación', t: 'textarea', req: false },
    { k: 'id_inscripcion', l: 'Inscripción', t: 'select', src: 'inscripciones', req: true }
  ]}
};
const moduleOrder = ['dashboard','estudiantes','docentes','niveles','aulas','cursos','horarios','inscripciones','pagos','asistencias','notas'];
const primaryKeys = {
  usuarios: 'id_usuario',
  estudiantes: 'id_estudiante',
  docentes: 'id_docente',
  niveles: 'id_nivel',
  aulas: 'id_aula',
  cursos: 'id_curso',
  horarios: 'id_horario',
  inscripciones: 'id_inscripcion',
  pagos: 'id_pago',
  asistencias: 'id_asistencia',
  notas: 'id_nota'
};
const idKeys = ['id_usuario','id_estudiante','id_docente','id_nivel','id_aula','id_curso','id_horario','id_inscripcion','id_pago','id_asistencia','id_nota','id'];
let state = { current: 'dashboard', cache: {}, editing: null, query: '' };
const $ = s => document.querySelector(s);
function getId(row, moduleKey = null){
  if(!row) return '';
  const preferred = moduleKey ? primaryKeys[moduleKey] : null;
  if(preferred && row[preferred] !== undefined) return row[preferred];
  for(const k of idKeys){ if(row[k] !== undefined) return row[k]; }
  return Object.values(row || {})[0];
}
function normalize(data){ if(Array.isArray(data)) return data; if(Array.isArray(data?.data)) return data.data; return []; }
function sortAsc(rows, moduleKey){ return [...rows].sort((a,b)=>Number(getId(a,moduleKey))-Number(getId(b,moduleKey))); }
function displayName(row){
  if(!row) return 'Sin dato';
  if(row.estudiante || row.curso) return `${row.estudiante?.nombre_estudiante || 'Estudiante'} - ${row.curso?.nombre_curso || 'Curso'}`;
  return row.nombre_estudiante || row.nombre_docente || row.nombre_curso || row.nombre_nivel || row.nombre_aula || row.nombre || row.correo || `Registro ${getId(row)}`;
}
async function api(endpoint, options = {}){
  const response = await fetch(`${API_BASE}/${endpoint}`, { headers: { 'Content-Type':'application/json', 'Accept':'application/json' }, ...options });
  if(!response.ok){
    let message = `Error ${response.status} en /api/${endpoint}`;
    try{ const error = await response.json(); message = error.message || error.mensaje || Object.values(error.errors || {}).flat().join(' | ') || message; }catch(e){}
    throw new Error(message);
  }
  return response.status === 204 ? null : await response.json();
}
function toast(message){ const t=$('#toast'); t.textContent=message; t.classList.remove('hidden'); setTimeout(()=>t.classList.add('hidden'),3400); }
function buildMenu(){ const menu=$('#menu'); menu.innerHTML=''; moduleOrder.forEach(key=>{ const b=document.createElement('button'); b.className='menu-btn'; b.textContent=modules[key].title; b.onclick=()=>loadView(key); menu.appendChild(b); }); }
function setActive(key){ document.querySelectorAll('.menu-btn').forEach((b,i)=>b.classList.toggle('active', moduleOrder[i]===key)); $('#pageTitle').textContent=modules[key].title; $('#pageSubtitle').textContent=key==='dashboard'?'Vista general del sistema administrativo':`Administración de ${modules[key].title}`; }
async function checkApi(){ try{ await api('estudiantes'); return true; } catch(e){ return false; } }
function initLogin(){
  const active = sessionStorage.getItem('englishlands_login') === 'true';
  if(active){
    $('#loginScreen').classList.add('hidden');
    $('#appShell').classList.remove('hidden');
    $('#sessionName').textContent = sessionStorage.getItem('englishlands_user') || 'Administrador';
  }
  $('#loginForm').onsubmit = async (e) => {
    e.preventDefault();
    const email = $('#loginEmail').value.trim().toLowerCase();
    const pass = $('#loginPassword').value.trim();
    try{
      const res = await api('login', { method:'POST', body: JSON.stringify({ email, password: pass }) });
      sessionStorage.setItem('englishlands_login','true');
      sessionStorage.setItem('englishlands_user', res?.usuario?.nombre || email);
      $('#sessionName').textContent = res?.usuario?.nombre || email;
      $('#loginScreen').classList.add('hidden');
      $('#appShell').classList.remove('hidden');
      toast('Ingreso correcto');
      loadView('dashboard');
      checkApi();
    }catch(err){
      const allowed = ['admin@englishlands.com'];
      if(allowed.includes(email) && pass === '1234'){
        sessionStorage.setItem('englishlands_login','true');
        sessionStorage.setItem('englishlands_user', email.split('@')[0].replace('.', ' '));
        $('#sessionName').textContent = email.split('@')[0].replace('.', ' ');
        $('#loginScreen').classList.add('hidden');
        $('#appShell').classList.remove('hidden');
        toast('Ingreso correcto');
        loadView('dashboard');
        checkApi();
      } else toast('Correo o contraseña incorrectos');
    }
  };
  $('#logoutBtn').onclick = () => {
    sessionStorage.removeItem('englishlands_login');
    sessionStorage.removeItem('englishlands_user');
    location.reload();
  };
}
async function loadView(key){ state.current=key; state.query=''; setActive(key); $('.sidebar').classList.remove('open'); if(key==='dashboard') return dashboard(); return moduleView(key); }
async function getList(key){
  if(!modules[key].endpoint) return [];
  const data = sortAsc(normalize(await api(modules[key].endpoint)), key);
  state.cache[key] = data;
  return data;
}
async function dashboard(){
  $('#content').innerHTML=`<section class="hero"><div class="hero-text"><div class="eyebrow">Instituto de Inglés Englishlands</div><h1>Sistema de Gestión <span>Englishlands</span></h1><p>Registro y seguimiento académico de estudiantes, docentes, cursos, inscripciones, pagos, asistencias y notas.</p><div class="hero-actions"><button class="btn btn-red" onclick="loadView('estudiantes')">Nuevo estudiante</button><button class="btn btn-white" onclick="loadView('docentes')">Nuevo docente</button><button class="btn btn-red" onclick="loadView('inscripciones')">Inscripciones</button></div></div><div class="hero-visual"><img src="assets/aula-principal.jpg" alt="Aula de inglés" /><img src="assets/logo.png" alt="Logo Englishlands" class="hero-logo" /></div></section><div class="stats-grid" id="stats"></div><div class="panel quick-panel"><h2>Accesos principales</h2><p>Seleccione un módulo para registrar, modificar, consultar o eliminar información.</p><div class="quick-actions"><button class="btn btn-white" onclick="loadView('cursos')">Cursos</button><button class="btn btn-white" onclick="loadView('horarios')">Horarios</button><button class="btn btn-white" onclick="loadView('pagos')">Pagos</button><button class="btn btn-white" onclick="loadView('asistencias')">Asistencias</button><button class="btn btn-white" onclick="loadView('notas')">Notas</button></div></div><div class="panel"><h2>Resumen general</h2><div id="chart" class="chart"></div></div><div class="gallery"><img src="assets/big-ben.jpg" alt="Big Ben" /><img src="assets/estatua-libertad.jpg" alt="Estatua de la Libertad" /><img src="assets/clase-universitaria.jpg" alt="Clase de inglés" /><img src="assets/clase-ingles.jpg" alt="Aula" /></div>`;
  const keys=['estudiantes','docentes','cursos','inscripciones','pagos','asistencias','notas','aulas']; const counts={}; for(const k of keys){ try{ counts[k]=(await getList(k)).length; } catch(e){ counts[k]=0; } }
  $('#stats').innerHTML=keys.slice(0,4).map(k=>`<div class="stat-card"><b>${counts[k]}</b><span>${modules[k].title}</span></div>`).join('');
  const max=Math.max(...Object.values(counts),1); $('#chart').innerHTML=keys.map(k=>`<div class="bar-row"><span>${modules[k].title}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(8,counts[k]/max*100)}%"></div></div><span>${counts[k]}</span></div>`).join('');
}
async function moduleView(key){ const m=modules[key]; $('#content').innerHTML=`<div class="panel"><div class="module-head"><div><h2>Gestión de ${m.title}</h2><p>Listado de registros del módulo seleccionado.</p></div><div class="module-actions"><input id="searchInput" class="search" placeholder="Buscar en ${m.title}" /><button class="btn btn-red" id="newBtn">Registrar</button><button class="btn btn-white" id="refreshBtn">Actualizar</button></div></div><div id="tableBox"></div></div>`; $('#newBtn').onclick=()=>openModal(key); $('#refreshBtn').onclick=()=>refresh(key); $('#searchInput').oninput=e=>{ state.query=e.target.value.toLowerCase(); renderTable(key,state.cache[key]||[]); }; await refresh(key); }
async function refresh(key){ try{ renderTable(key,await getList(key)); } catch(e){ $('#tableBox').innerHTML=`<div class="empty">${e.message}</div>`; } }
function lookup(row,f){ if(f.k==='id_nivel') return row.nivel?.nombre_nivel || row[f.k]; if(f.k==='id_docente') return row.docente?.nombre_docente || row[f.k]; if(f.k==='id_aula') return row.aula?.nombre_aula || row[f.k]; if(f.k==='id_curso') return row.curso?.nombre_curso || row[f.k]; if(f.k==='id_estudiante') return row.estudiante?.nombre_estudiante || row[f.k]; if(f.k==='id_inscripcion') return displayName(row.inscripcion) || row[f.k]; return row[f.k]; }
function renderTable(key,rows){ const m=modules[key]; const filtered=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(state.query||'')); if(!filtered.length){ $('#tableBox').innerHTML='<div class="empty">No existen registros para mostrar.</div>'; return; } const fields=m.fields; $('#tableBox').innerHTML=`<div class="table-wrap"><table><thead><tr><th>ID</th>${fields.map(f=>`<th>${f.l}</th>`).join('')}<th>Acciones</th></tr></thead><tbody>${filtered.map(row=>`<tr><td>${getId(row,key)}</td>${fields.map(f=>`<td>${formatValue(lookup(row,f),f)}</td>`).join('')}<td><div class="actions"><button class="btn btn-white btn-small" onclick="openModal('${key}', ${getId(row,key)})">Editar</button><button class="btn btn-red btn-small" onclick="removeRow('${key}', ${getId(row,key)})">Eliminar</button></div></td></tr>`).join('')}</tbody></table></div>`; }
function formatValue(v,f){ if(v===null||v===undefined||v==='') return 'Sin dato'; if(f.k==='estado') return `<span class="badge ${String(v).toLowerCase().includes('falta')||String(v).toLowerCase().includes('pendiente')?'badge-red':''}">${v}</span>`; return v; }
async function openModal(key,id=null){ const m=modules[key]; const row=id?(state.cache[key]||[]).find(r=>String(getId(r,key))===String(id)):null; state.editing={key,id}; $('#modalTitle').textContent=`${id?'Editar':'Registrar'} ${m.singular}`; const form=$('#entityForm'); form.innerHTML=''; for(const f of m.fields){ let val=row?(row[f.k]??''):''; if(f.t==='time' && typeof val==='string' && val.length>=5) val=val.slice(0,5); const div=document.createElement('div'); div.className=f.t==='textarea'?'field full':'field'; div.innerHTML=`<label>${f.l}</label>`; if(f.t==='textarea') div.innerHTML+=`<textarea name="${f.k}" ${f.req?'required':''}>${val}</textarea>`; else if(f.t==='static') div.innerHTML+=`<select name="${f.k}" ${f.req?'required':''}>${f.opts.map(o=>`<option value="${o}" ${String(val)===o?'selected':''}>${o}</option>`).join('')}</select>`; else if(f.t==='select'){ let opts=[]; try{ opts=normalize(await api(f.src)); }catch(e){} div.innerHTML+=`<select name="${f.k}" ${f.req?'required':''}><option value="">Seleccione una opción</option>${opts.map(o=>`<option value="${getId(o,f.src)}" ${String(val)===String(getId(o,f.src))?'selected':''}>${displayName(o)}</option>`).join('')}</select>`; } else div.innerHTML+=`<input type="${f.t}" name="${f.k}" value="${val||''}" ${f.t==='number'?'step="0.01"':''} ${f.req?'required':''} />`; form.appendChild(div); } form.innerHTML+=`<div class="form-actions"><button type="button" class="btn btn-blue" onclick="closeModal()">Cancelar</button><button class="btn btn-red">Guardar</button></div>`; form.onsubmit=saveForm; $('#modal').classList.remove('hidden'); }
function closeModal(){ $('#modal').classList.add('hidden'); }
async function saveForm(e){ e.preventDefault(); const {key,id}=state.editing; const m=modules[key]; const data=Object.fromEntries(new FormData(e.target).entries()); try{ await api(id?`${m.endpoint}/${id}`:m.endpoint,{method:id?'PUT':'POST',body:JSON.stringify(data)}); toast('Registro guardado correctamente'); closeModal(); await refresh(key); } catch(err){ toast(err.message); } }
async function removeRow(key,id){ if(!confirm('¿Está seguro de eliminar este registro?')) return; try{ await api(`${modules[key].endpoint}/${id}`,{method:'DELETE'}); toast('Registro eliminado correctamente'); await refresh(key); } catch(e){ toast(e.message); } }
$('#mobileMenu').onclick=()=>$('.sidebar').classList.toggle('open'); buildMenu(); initLogin(); checkApi(); loadView('dashboard');
