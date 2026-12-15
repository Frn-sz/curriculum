// Conta opcional: guarda progresso e planejamento no Firestore, em users/{uid}.
// Só carrega para quem já entrou ou abriu a página Conta.
// A chave do Firebase é pública por natureza; quem protege os dados é firestore.rules.
const SDK = "https://www.gstatic.com/firebasejs/13.5.1/firebase-";
const CONFIG = {
  apiKey: "AIzaSyAwAxdhQoTVih01Ai5SlxM8bGKBlZ5E_5w",
  authDomain: "curriculum-2a85c.firebaseapp.com",
  projectId: "curriculum-2a85c",
  appId: "1:23594027420:web:06e0dcd189098d3f2fe059",
};
const KEY = "curriculum:conta:v1";
const VAZIO = { progresso: {}, plano: '{"dias":[1,2,3,4,5]}' };

// {id: true|false} com o que precisa mudar em `de` para ficar igual a `para`.
export function diferenca(de, para) {
  const d = {};
  for (const id of new Set([...Object.keys(de), ...Object.keys(para)])) {
    if (!!de[id] !== !!para[id]) d[id] = !!para[id];
  }
  return d;
}

// Aplica sobre a conta o que mudou aqui desde a última sincronização (base).
// Sem base é a primeira entrada neste navegador: as marcações somam e o planejamento da conta prevalece.
export function juntar(base, aqui, conta) {
  const progresso = { ...conta.progresso };
  for (const [id, on] of Object.entries(diferenca(base?.progresso || {}, aqui.progresso))) {
    if (on) progresso[id] = true; else delete progresso[id];
  }
  const daqui = base ? aqui.plano !== base.plano : !conta.plano;
  return { progresso, plano: daqui ? aqui.plano : conta.plano };
}

// ler() e gravar({progresso, plano}) acessam os dados da página; plano é texto JSON, vazio sem nada no plano. avisar(estado) redesenha a conta.
export async function abrir({ ler, gravar, avisar }) {
  const [{ initializeApp }, A, F] = await Promise.all(["app", "auth", "firestore"].map(m => import(`${SDK}${m}.js`)));
  const app = initializeApp(CONFIG);
  const auth = A.getAuth(app), db = F.getFirestore(app);
  let parar, ref, conta, ultimo, enviando = 0, falhou = false;

  const lerBase = () => JSON.parse(localStorage.getItem(KEY) || "null");
  lerBase(); // sem localStorage não há conta: falha aqui, antes de entrar
  const pendente = () => {
    const base = lerBase(), aqui = ler();
    return !base || aqui.plano !== base.plano || Object.keys(diferenca(base.progresso, aqui.progresso)).length > 0;
  };
  const estado = () => avisar({ pronta: true, email: auth.currentUser?.email, salvo: !falhou && !enviando && !!auth.currentUser && !pendente(), falhou });

  function enviar() {
    if (!conta || falhou) return estado();
    const aqui = ler(), d = diferenca(conta.progresso, aqui.progresso), muda = {};
    if (Object.keys(d).length) muda.progresso = Object.fromEntries(Object.entries(d).map(([id, on]) => [id, on || F.deleteField()]));
    if (aqui.plano !== conta.plano) muda.plano = aqui.plano;
    if (!Object.keys(muda).length) return estado();
    conta = aqui;
    enviando++;
    // Uma escrita de uma entrada anterior pode terminar depois que a conta mudou.
    const sessao = ref;
    F.setDoc(ref, muda, { merge: true }).then(
      () => { if (ref === sessao) { enviando--; receber(); } },
      e => { if (ref === sessao) parou(e); });
    estado();
  }

  // Só vale o que o servidor confirmou, e só quando não há escrita nossa a caminho.
  function receber() {
    if (!ultimo || enviando || falhou) return;
    const base = lerBase(), primeira = !conta;
    gravar(primeira ? juntar(base, ler(), ultimo) : ultimo);
    conta = ultimo;
    localStorage.setItem(KEY, JSON.stringify({ uid: auth.currentUser.uid, ...conta }));
    ultimo = null;
    enviar();
  }

  function parou(e) { console.error(e); falhou = true; parar?.(); estado(); }

  A.onAuthStateChanged(auth, user => {
    parar?.();
    conta = ultimo = ref = undefined; enviando = 0; falhou = false;
    if (!user) return estado();
    // Os dados deste navegador são de outra conta: não misture.
    const base = lerBase();
    if (base && base.uid !== user.uid) { localStorage.removeItem(KEY); gravar(VAZIO); }
    ref = F.doc(db, "users", user.uid);
    parar = F.onSnapshot(ref, { includeMetadataChanges: true }, s => {
      if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
      ultimo = { progresso: s.get("progresso") || {}, plano: s.get("plano") || "" };
      receber();
    }, parou);
    estado();
  });

  return {
    mudou: enviar,
    entrar: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
    // false quando ainda há algo que só existe neste navegador.
    async sair() {
      if (enviando || pendente()) return false;
      await A.signOut(auth);
      localStorage.removeItem(KEY);
      gravar(VAZIO);
      return true;
    },
  };
}
