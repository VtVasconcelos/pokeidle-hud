// Banco que recebe as fichas. Vazio = nada é enviado, mesmo com a permissão ligada.
// Ao preencher, ponha também o endereço em "host_permissions" no manifest.json (ex.: "https://SEU-PROJETO.supabase.co/*").
// A chave é a PÚBLICA (publishable): ela só consegue gravar fichas, nunca ler nem apagar. Nunca ponha aqui a chave secreta.
export const BANCO = {url: '', chave: ''};
