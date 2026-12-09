/* El acceso lo deciden las reglas de Firestore, nunca una lista en la página. */
(() => {
  const planes=window.PlanesLyly,caja=document.querySelector('.suenos-compartidos');
  if(!planes||!window.FIREBASE_CONFIG)return;
  const panel=crear('div','espacio-acceso'),estado=crear('p','espacio-estado'),entrar=crear('button','sueno-cumplido','Entrar a nuestro espacio'),salir=crear('button','espacio-salir','Cerrar sesión');
  entrar.type=salir.type='button';salir.hidden=true;estado.setAttribute('role','status');panel.append(estado,entrar,salir);caja.querySelector('.suenos-cinta').before(panel);
  let sdk,carga,auth,db,usuario,escucha,escuchaIdeas,ciclo=0,listo=false;
  const mensaje=(texto,permitir=false)=>{estado.textContent=texto;listo=permitir;planes.conexion(permitir);};
  const error=e=>e?.code==='permission-denied'?'Esta cuenta no tiene acceso todavía. Revisa que sea una de sus dos cuentas y que las reglas estén publicadas.':e?.code==='auth/unauthorized-domain'?'Falta autorizar este dominio en Firebase Authentication.':e?.code==='auth/popup-blocked'?'Permite la ventana emergente de Google y vuelve a entrar.':e?.code==='auth/popup-closed-by-user'?'Cerraste la ventana de Google. Puedes intentarlo otra vez.':'No se pudo conectar. Revisa tu conexión e inténtalo otra vez.';
  function conectar(u){
    const turno=++ciclo;escucha?.();escuchaIdeas?.();usuario=u;planes.recibir([]);planes.conexion(false);salir.hidden=!u;entrar.hidden=!!u;
    window.IdeasLyly?.sesion(u?{uid:u.uid,alias:u.email?.startsWith('sergiooscategui')?'Lu':'Lyly'}:null);
    if(!u){mensaje('Entra con Google para compartir sus planes.');return;}
    mensaje('Conectando su espacio…');
    escucha=sdk.onSnapshot(sdk.collection(db,'espacios','lyly','planes'),{includeMetadataChanges:true},snap=>{
      if(turno!==ciclo)return;
      if(!snap.metadata.fromCache)planes.recibir(snap.docs.filter(d=>d.data().cumplido===true).map(d=>d.id));
      const confirmado=!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites;
      mensaje(snap.metadata.fromCache?'Esperando conexión para comprobar sus planes…':snap.metadata.hasPendingWrites?'Guardando su recuerdo…':'♡ Sus planes están sincronizados.',confirmado&&navigator.onLine);
    },e=>{if(turno!==ciclo)return;mensaje(error(e));entrar.hidden=false;entrar.textContent='Probar con otra cuenta';});
    escuchaIdeas=sdk.onSnapshot(sdk.collection(db,'espacios','lyly','ideas'),{includeMetadataChanges:true},snap=>{
      if(turno!==ciclo)return;
      if(!snap.metadata.fromCache)window.IdeasLyly?.recibir(snap.docs.map(d=>({id:d.id,...d.data()})));
      window.IdeasLyly?.conexion(!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites&&navigator.onLine,snap.metadata.fromCache?'Conectando sus nuevas ideas…':snap.metadata.hasPendingWrites?'Guardando su idea…':'Sus ideas se comparten entre los dos.');
    },()=>{if(turno===ciclo)window.IdeasLyly?.conexion(false,'Falta publicar las reglas actualizadas para compartir nuevos planes.');});
  }
  async function iniciar(){
    if(carga)return carga;
    carga=(async()=>{
      const base='https://www.gstatic.com/firebasejs/12.11.0/';
      const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
      sdk={...a,...f};auth=a.getAuth(app.initializeApp(window.FIREBASE_CONFIG));db=f.getFirestore(auth.app);
      a.onAuthStateChanged(auth,conectar,e=>mensaje(error(e)));
    })().catch(e=>{carga=null;throw e;});return carga;
  }
  entrar.addEventListener('click',async()=>{
    entrar.disabled=true;
    try{
      if(!sdk){mensaje('Preparando el acceso…');await iniciar();entrar.textContent='Continuar con Google';mensaje('Todo listo. Pulsa Continuar con Google para entrar.');return;}
      const proveedor=new sdk.GoogleAuthProvider();proveedor.setCustomParameters({prompt:'select_account'});
      await sdk.signInWithPopup(auth,proveedor);
    }catch(e){mensaje(error(e));}finally{entrar.disabled=false;}
  });
  salir.addEventListener('click',async()=>{salir.disabled=true;try{await sdk.signOut(auth);}catch(e){mensaje(error(e));}finally{salir.disabled=false;}});
  window.EspacioLyly={async guardar(id,cumplido){
    if(!listo||!usuario||!navigator.onLine)throw Error('sin-conexion');
    mensaje('Guardando su recuerdo…');
    try{await sdk.setDoc(sdk.doc(db,'espacios','lyly','planes',id),{cumplido,actualizadoPor:usuario.uid,actualizadoEn:sdk.serverTimestamp()});}
    catch(e){mensaje(error(e));throw e;}
  },async guardarIdea(datos,id=null){
    if(!usuario||!navigator.onLine)throw Error('sin-conexion');
    const referencia=id?sdk.doc(db,'espacios','lyly','ideas',id):sdk.doc(sdk.collection(db,'espacios','lyly','ideas'));
    const comunes={titulo:datos.titulo,mensaje:datos.mensaje,fecha:datos.fecha,actualizadoPor:usuario.uid,actualizadoEn:sdk.serverTimestamp()};
    if(id)await sdk.updateDoc(referencia,comunes);
    else await sdk.setDoc(referencia,{...comunes,autor:usuario.uid,autorAlias:usuario.email?.startsWith('sergiooscategui')?'Lu':'Lyly',creadoEn:sdk.serverTimestamp(),cumplido:false});
  },async cumplirIdea(id,cumplido){
    if(!usuario||!navigator.onLine)throw Error('sin-conexion');
    await sdk.updateDoc(sdk.doc(db,'espacios','lyly','ideas',id),{cumplido,actualizadoPor:usuario.uid,actualizadoEn:sdk.serverTimestamp()});
  }};
  window.addEventListener('offline',()=>{mensaje('Sin conexión. Vuelve a conectarte para cambiar sus planes.');window.IdeasLyly?.conexion(false,'Sin conexión. Tus palabras siguen aquí; vuelve a conectarte para guardarlas.');});
  window.addEventListener('online',()=>{if(usuario)conectar(usuario);});
  mensaje('Preparando su espacio…');iniciar().catch(e=>mensaje(error(e)));
})();
