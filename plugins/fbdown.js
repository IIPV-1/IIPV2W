const { cmd, commands } = require("../command");
const getFbVideoInfo = require("fb-downloader-scrapper");

cmd(
  {
    pattern: "fb",
    alias: ["facebook"],
    react: "📥",
    desc: "Descargar video de Facebook",
    category: "download",
    filename: __filename,
  },
  async (
    iipv,
    mek,
    m,
    {
      from,
      quoted,
      body,
      isCmd,
      command,
      args,
      q,
      isGroup,
      sender,
      senderNumber,
      botNumber2,
      botNumber,
      pushname,
      isMe,
      isOwner,
      groupMetadata,
      groupName,
      participants,
      groupAdmins,
      isBotAdmins,
      isAdmins,
      reply,
    }
  ) => {
    try {
      if (!q) return reply("*Por favor proporciona una URL válida de Facebook*");

      // Validate the Facebook URL format
      const fbRegex = /(https?:\/\/)?(www\.)?(facebook|fb)\.com\/.+/;
      if (!fbRegex.test(q))
        return reply("*URL de Facebook inválida! Por favor verifica e intenta nuevamente.*");

      // Fetch video details
      reply("*Descargando tu video...*");

      const result = await getFbVideoInfo(q);

      if (!result || (!result.sd && !result.hd)) {
        return reply("*Error al descargar el video. Por favor intenta más tarde.*");
      }

      const { title, sd, hd } = result;

      // Prepare and send the message with video details
      let desc = `
*📥 IIPV - DESCARGADOR DE VIDEOS*

📝 *Título*: ${title || "Desconocido"}
🎬 *Calidad*: ${hd ? "HD Disponible" : "Solo SD"}

> Descargado por IIPV
        `;
      await iipv.sendMessage(
        from,
        {
          image: {
            url: "https://i.ibb.co/rKHvQdFr/IIPV-FB.png",
          },
          caption: desc,
        },
        { quoted: mek }
      );
      // Send the video if available
      if (hd) {
        await iipv.sendMessage(
          from,
          { video: { url: hd }, caption: "---------- VIDEO HD ----------" },
          { quoted: mek }
        );
        await iipv.sendMessage(
          from,
          { video: { url: sd }, caption: "---------- VIDEO SD ----------" },
          { quoted: mek }
        );
      } else if (sd) {
        await iipv.sendMessage(
          from,
          { video: { url: sd }, caption: "---------- VIDEO SD ----------" },
          { quoted: mek }
        );
      } else {
        return reply("*No se encontró video descargable!*");
      }

      return reply("*¡Gracias por usar IIPV!*");
    } catch (e) {
      console.error(e);
      reply(`*Error:* ${e.message || e}`);
    }
  }
);