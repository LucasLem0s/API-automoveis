import axios from 'axios';

// ⚠️ IMPORTANTE: use o IP da sua máquina na rede, não 127.0.0.1
// No Windows, digite 'ipconfig' no terminal e veja algo como: 192.168.x.x
const api = axios.create({
  baseURL: 'https://apiautomoveis.webapptech.site/api', // substitua pelo seu IP
});

export default api;
