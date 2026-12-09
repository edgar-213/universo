/* Sus ideas también tienen un lugar en este pequeño universo. */
(() => {
  const lugar=document.querySelector('.suenos-compartidos');if(!lugar)return;
  const caja=crear('section','ideas-nuestras'),titulo=crear('h4','','Tú también puedes soñar aquí, mi niña ♡');
  const intro=crear('p','','Lyly, tú también puedes agregar un plan: una salida, una ocurrencia o algo que sueñes vivir conmigo. Me encantará descubrir tus ideas. Lu también puede dejar las suyas.');
  const abrir=crear('button','sueno-cumplido','＋ Un plan que sueño contigo'),estado=crear('p','ideas-estado'),lista=crear('div','ideas-lista');
  abrir.type='button';abrir.setAttribute('aria-expanded','false');estado.setAttribute('role','status');
  const form=crear('form','idea-formulario');form.hidden=true;form.id='form-nuevo-plan';abrir.setAttribute('aria-controls',form.id);
  const campos={};
  for(const [id,nombre,tipo,max] of [['titulo','¿Qué te gustaría vivir juntos?','text',90],['mensaje','Unas palabras para acompañar tu idea (opcional)','textarea',600],['fecha','¿Para cuándo? (opcional)','date',10]]){
    const label=crear('label','',nombre),input=crear(tipo==='textarea'?'textarea':'input');input.id='idea-'+id;input.name=id;if(tipo!=='textarea')input.type=tipo;else input.rows=3;
    if(tipo!=='date')input.maxLength=max;input.required=id==='titulo';label.htmlFor=input.id;campos[id]=input;form.append(label,input);
  }
  campos.titulo.placeholder='Preparar galletas juntos';campos.mensaje.placeholder='Y llenarte la cara de harina, muejeje…';
  const acciones=crear('div','idea-acciones'),guardar=crear('button','sueno-cumplido','Compartir nuestro plan'),cancelar=crear('button','espacio-salir','Cerrar sin guardar');guardar.type='submit';cancelar.type='button';acciones.append(guardar,cancelar);form.append(acciones);
  caja.append(titulo,intro,abrir,form,estado,lista);lugar.append(caja);
  let usuario=null,listo=false,ideas=[],editando=null,ocupado=false;
  function cerrar(){form.hidden=true;abrir.setAttribute('aria-expanded','false');editando=null;form.reset();abrir.focus({preventScroll:true});}
  function editar(idea=null){editando=idea?.id||null;for(const k of Object.keys(campos))campos[k].value=idea?.[k]||'';guardar.textContent=idea?'Guardar mis cambios':'Compartir nuestro plan';form.hidden=false;abrir.setAttribute('aria-expanded','true');campos.titulo.focus();}
  abrir.addEventListener('click',()=>{if(listo&&!ocupado)editar();});cancelar.addEventListener('click',cerrar);
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!listo||ocupado||!usuario)return;
    const datos=Object.fromEntries(Object.entries(campos).map(([k,input])=>[k,input.value.trim()]));
    if(!datos.titulo){campos.titulo.setCustomValidity('Escribe un nombre para su plan.');campos.titulo.reportValidity();return;}
    ocupado=true;controles();estado.textContent='Guardando su nueva ilusión…';
    try{await window.EspacioLyly.guardarIdea(datos,editando);cerrar();estado.textContent='♡ Su plan ya tiene un lugar en este universo.';}
    catch{estado.textContent='No se pudo guardar. Tus palabras siguen en el formulario; revisa la conexión y las reglas de Firebase.';}
    finally{ocupado=false;controles();}
  });
  campos.titulo.addEventListener('input',()=>campos.titulo.setCustomValidity(''));
  function controles(){abrir.disabled=!listo||ocupado;guardar.disabled=!listo||ocupado;cancelar.disabled=ocupado;Object.values(campos).forEach(c=>c.disabled=ocupado);lista.querySelectorAll('button').forEach(b=>b.disabled=!listo||ocupado);}
  function pintar(){
    lista.replaceChildren();
    const ordenadas=[...ideas].sort((a,b)=>(a.creadoEn?.seconds||0)-(b.creadoEn?.seconds||0)||a.id.localeCompare(b.id));
    for(const idea of ordenadas){
      const tarjeta=crear('article','idea-compartida'+(idea.cumplido?' idea-vivida':''));
      tarjeta.append(crear('p','idea-autoria','Una idea de '+(idea.autorAlias==='Lu'?'Lu':'Lyly')+' ♡'),crear('h5','',idea.titulo));
      if(idea.mensaje)tarjeta.append(crear('p','idea-texto',idea.mensaje));
      if(/^\d{4}-\d{2}-\d{2}$/.test(idea.fecha||'')){const [y,m,d]=idea.fecha.split('-');tarjeta.append(crear('p','idea-fecha','Para el '+d+'/'+m+'/'+y));}
      const botones=crear('div','idea-acciones'),hecho=crear('button','sueno-cumplido',idea.cumplido?'♡ Ya lo vivimos · desmarcar':'Marcar como cumplido');hecho.type='button';hecho.setAttribute('aria-pressed',String(idea.cumplido));
      hecho.addEventListener('click',async()=>{if(!listo||ocupado)return;ocupado=true;controles();try{await window.EspacioLyly.cumplirIdea(idea.id,!idea.cumplido);}catch{estado.textContent='No se pudo confirmar el cambio. Revisa tu conexión.';}finally{ocupado=false;controles();}});botones.append(hecho);
      if(idea.autor===usuario?.uid){const editarBoton=crear('button','espacio-salir','Editar mi idea');editarBoton.type='button';editarBoton.addEventListener('click',()=>editar(idea));botones.append(editarBoton);}
      tarjeta.append(botones);lista.append(tarjeta);
    }
    controles();
  }
  window.IdeasLyly={
    sesion(u){const cambio=usuario?.uid!==u?.uid;usuario=u;listo=false;ideas=[];pintar();if(cambio){form.hidden=true;form.reset();editando=null;abrir.setAttribute('aria-expanded','false');}estado.textContent=u?'Conectando sus ideas…':'Entren a su espacio con Google para agregar sus propios planes.';},
    recibir(datos){ideas=datos;pintar();},
    conexion(si,texto){listo=si;estado.textContent=texto;controles();}
  };
  window.IdeasLyly.sesion(null);
})();
