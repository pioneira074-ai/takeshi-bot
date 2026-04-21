/**
 * Menu do bot
 *
 * @author Dev Gui
 */
import pkg from "../package.json" with { type: "json" };
import { BOT_NAME } from "./config.js";
import { getPrefix } from "./utils/database.js";
import { readMore } from "./utils/index.js";

export function menuMessage(groupJid) {
  const date = new Date();

  const prefix = getPrefix(groupJid);


  return `╭━━⪩ BEM VINDO! ⪨━━${readMore()}
╓ ▢
╟ ▢ ➺ • ${BOT_NAME}
╟ ▢ ➺ • Data: ${date.toLocaleDateString("pt-br")}
╟ ▢ ➺ • Hora: ${date.toLocaleTimeString("pt-br")}
╟ ▢ ➺ • Prefixo: ${prefix}
╟ ▢ ➺ • Versão: ${pkg.version}
╟ ▢
╟ ╰━━─「🪐」─━━
╟
╠  ⊹₊˚‧︵‿₊୨ᰔ୧₊‿︵‧˚₊⊹
╟
╟ ╭━━⪩ ❀˖° DONO𝜗ৎ ⪨━━
╟ ▢
╟ ▢ დ • ${prefix}exec
╟ ▢ დ • ${prefix}get-group-id
╟ ▢ დ • ${prefix}off
╟ ▢ დ • ${prefix}on
╟ ▢ დ • ${prefix}set-menu-image
╟ ▢ დ • ${prefix}set-prefix
╟ ▢ დ • ${prefix}set-spider-api-token
╟ ▢
╟ ╰━━─「🌌」─━━
╟
╠
╟
╟ ╭━━⪩ 𓆩♱𓆪 ADMINS☣︎ ⪨━━
╟ ▢
╟ ▢‎‎ ꫂ᭪݁ • ${prefix}abrir
╟ ▢‎‎ ‎ꫂ᭪݁ • ${prefix}add-auto-responder
╟ ▢ ‎ꫂ᭪݁ • ${prefix}agendar-mensagem
╟ ▢‎ ‎ꫂ᭪݁ • ${prefix}anti-audio (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-document (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-event (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-image (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-link (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-lottie-sticker (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-product (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-sticker (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}anti-video (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}auto-responder (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}auto-sticker (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}ban
╟ ▢ ‎ꫂ᭪݁ • ${prefix}delete
╟ ▢ ‎ꫂ᭪݁ • ${prefix}delete-auto-responder
╟ ▢ ‎ꫂ᭪݁ • ${prefix}exit (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}fechar
╟ ▢ ‎ꫂ᭪݁ • ${prefix}hidetag
╟ ▢ ‎ꫂ᭪݁ • ${prefix}limpar
╟ ▢ ‎ꫂ᭪݁ • ${prefix}link-grupo
╟ ▢ ‎ꫂ᭪݁ • ${prefix}list-auto-responder
╟ ▢ ‎ꫂ᭪݁ • ${prefix}mute
╟ ▢ ‎ꫂ᭪݁ • ${prefix}only-admin (1/0)
╟ ▢ ‎ꫂ᭪݁ • ${prefix}promover
╟ ▢ ‎ꫂ᭪݁ • ${prefix}rebaixar
╟ ▢ ‎ꫂ᭪݁ • ${prefix}revelar
╟ ▢ ‎ꫂ᭪݁ • ${prefix}saldo
╟ ▢ ‎ꫂ᭪݁ • ${prefix}set-proxy
╟ ▢ ‎ꫂ᭪݁ • ${prefix}unmute
╟ ▢ ‎ꫂ᭪݁ • ${prefix}welcome (1/0)
╟ ▢
╟ ╰━━─「⭐」─━━
╟
╠
╟
╟ ╭━━⪩ 𐔌՞ ܸ.ˬ.ܸ՞𐦯ꫂ❁ PRINCIPAL˙𐃷˙ ⪨━━
╟ ▢
╟ ▢ 𖹭.• ${prefix}attp
╟ ▢ 𖹭.• ${prefix}brat
╟ ▢ 𖹭.• ${prefix}cep
╟ ▢ 𖹭.• ${prefix}exemplos-de-mensagens
╟ ▢ 𖹭.• ${prefix}fake-chat
╟ ▢ 𖹭.• ${prefix}gerar-link
╟ ▢ 𖹭.• ${prefix}info
╟ ▢ 𖹭.• ${prefix}meu-lid
╟ ▢ 𖹭.• ${prefix}perfil
╟ ▢ 𖹭.• ${prefix}ping
╟ ▢ 𖹭.• ${prefix}raw-message
╟ ▢ 𖹭.• ${prefix}rename
╟ ▢ 𖹭.• ${prefix}sticker
╟ ▢ 𖹭.• ${prefix}suporte
╟ ▢ 𖹭.• ${prefix}to-gif
╟ ▢ 𖹭.• ${prefix}to-image
╟ ▢ 𖹭.• ${prefix}to-mp3
╟ ▢ 𖹭.• ${prefix}ttp
╟ ▢ 𖹭.• ${prefix}yt-search
╟ ▢
╟ ╰━━─「🚀」─━━
╟
╠
╟
╟ ╭━━⪩ DOWNLOADS ‣ˎˊ˗ ⪨━━
╟ ▢
╟ ▢ ▹• ${prefix}facebook
╟ ▢ ▹• ${prefix}instagram
╟ ▢ ▹• ${prefix}play-audio
╟ ▢ ▹• ${prefix}play-video
╟ ▢ ▹• ${prefix}pinterest
╟ ▢ ▹• ${prefix}tik-tok
╟ ▢ ▹• ${prefix}yt-mp3
╟ ▢ ▹• ${prefix}yt-mp4
╟ ▢
╟ ╰━━─「🎶」─━━
╟
╠
╟
╟ ╭━━⪩ ↬❄ BRINCADEIRAS❀⪨━━
╟ ▢
╟ ▢ ❅• ${prefix}abracar
╟ ▢ ❅• ${prefix}beijar
╟ ▢ ❅• ${prefix}dado
╟ ▢ ❅• ${prefix}jantar
╟ ▢ ❅• ${prefix}lutar
╟ ▢ ❅• ${prefix}matar
╟ ▢ ❅• ${prefix}socar
╟ ▢
╟ ╰━━─「🎡」─━━
╟
╠
╟
╟ ╭━━⪩ ᯓ IA𓆰𓆪⪨━━
╟ ▢
╟ ▢ㅤᵕ̈• ${prefix}flux
╟ ▢ㅤᵕ̈• ${prefix}gemini
╟ ▢ㅤᵕ̈• ${prefix}gpt-5-mini
╟ ▢ㅤᵕ̈• ${prefix}ia-sticker
╟ ▢
╟ ╰━━─「🚀」─━━
╟
╠
╟
╟ ╭━━⪩ °‧🫧⋆.ೃ࿔*:･CANVAS ⪨━━
╟ ▢
╟ ▢ ⚡︎• ${prefix}blur
╟ ▢ ⚡︎• ${prefix}bolsonaro
╟ ▢ ⚡︎• ${prefix}cadeia
╟ ▢ ⚡︎• ${prefix}contraste
╟ ▢ ⚡︎• ${prefix}espelhar
╟ ▢ ⚡︎• ${prefix}gray
╟ ▢ ⚡︎• ${prefix}inverter
╟ ▢ ⚡︎• ${prefix}pixel
╟ ▢ ⚡︎• ${prefix}rip
╟ ▢
╟ ╰━━─「❇」─━━`;
}
