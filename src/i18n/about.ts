/**
 * About Us and Contact Us copy for the Metadata Remover site.
 * About is the long SEO page about the tool: 800 to 1200 words in the
 * section paragraphs, written per locale, honest, no invented claims,
 * no copied competitor text. Site copy rule applies in every language:
 * no long dashes in visible copy.
 */

import type { Locale } from './dict';

export interface AboutSection {
  h: string;
  paras: string[];
}

export interface AboutContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  kicker: string;
  intro: string;
  sections: AboutSection[];
  backLabel: string;
}

export interface ContactContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  kicker: string;
  intro: string;
  sections: AboutSection[];
  emailLabel: string;
  backLabel: string;
}

export interface AboutPair {
  about: AboutContent;
  contact: ContactContent;
}

export function getAbout(locale: Locale): AboutPair {
  return ABOUT[locale];
}

const ABOUT: Record<Locale, AboutPair> = {
  pt: {
    about: {
      metaTitle: 'Sobre nós · Remover Metadados',
      metaDesc: 'O que é o Remover Metadados, como ele limpa fotos e PDFs direto no navegador e por que seus arquivos nunca saem do seu aparelho.',
      h1: 'Sobre o Remover Metadados',
      kicker: 'Sobre nós',
      intro: 'O Remover Metadados é uma ferramenta gratuita que tira as informações escondidas de fotos e PDFs, direto no seu navegador, sem enviar nada para um servidor.',
      sections: [
        {
          h: 'O que são metadados',
          paras: [
            'Metadados são informações escondidas dentro dos seus arquivos. Uma foto guarda a câmera, a lente, a data e muitas vezes o lugar exato onde foi tirada. Um PDF guarda quem escreveu, com qual programa e quando. Você não vê nada disso ao abrir o arquivo, mas qualquer pessoa que receba o original pode ler.',
            'Essas informações existem porque câmeras, telefones e programas as gravam automaticamente. Cada foto que sai de um telefone carrega um pequeno registro da cena: modelo do aparelho, configurações da foto, data, hora e, em muitos casos, as coordenadas do lugar. Cada documento criado em um editor carrega o nome do autor, o nome do programa e as datas de criação e modificação. Nada disso aparece na tela, mas viaja junto com o arquivo para onde quer que ele vá.',
          ],
        },
        {
          h: 'Por que remover metadados',
          paras: [
            'Porque metadados contam mais sobre você do que a foto ou o documento em si. Uma foto enviada a um comprador pode revelar onde você estava e quando. Um PDF enviado a um cliente pode revelar quem escreveu o rascunho, em qual empresa e com qual programa. Limpar esses campos antes de compartilhar é um hábito simples de privacidade, como fechar a porta ao sair de casa.',
            'O risco não é teórico. Fotos de produtos à venda já revelaram endereços. Currículos em PDF já revelaram o nome de quem escreveu a primeira versão. Documentos enviados a clientes já revelaram o programa usado e a data real da última edição, mesmo quando o conteúdo dizia outra coisa. Em cada caso, o arquivo contava uma segunda história, escrita nos metadados, que ninguém tinha lido antes de enviar.',
          ],
        },
        {
          h: 'Como funciona esta ferramenta',
          paras: [
            'Você solta um arquivo na caixa ou clica para escolher no seu aparelho. A ferramenta lê o arquivo na memória do seu navegador e mostra tudo o que encontrou: câmera, GPS, autor, data, programa e origem. Depois você escolhe o que fazer: remover os metadados, ver os metadados sem mudar nada, ou editar os campos que quer manter com valores novos.',
            'A remoção acontece no nível dos bytes, não na imagem. A ferramenta lê a estrutura do arquivo e retira os blocos de metadados, EXIF, XMP, IPTC, GPS, comentários e blocos de texto do PNG, sem tocar em um único pixel. No PDF, o dicionário de informações e o fluxo XMP são removidos e o documento é reconstruído sem eles. As páginas, o texto e as imagens ficam exatamente como estavam.',
            'Antes de baixar, você vê a lista completa do que foi encontrado e o que foi removido. Depois de baixar, pode abrir a cópia limpa no visualizador de metadados e confirmar: os campos sumiram, o conteúdo continua igual. Se um campo que você esperava não aparece na lista, é porque o arquivo original não o tinha, e nada foi inventado.',
          ],
        },
        {
          h: 'O que sai e o que fica',
          paras: [
            'O que sai: dados EXIF, XMP e IPTC, modelo da câmera e da lente, data e hora, configurações da foto, comentários e blocos de texto do PNG, localização GPS e, no PDF, autor, título, programa que criou o arquivo e datas. Tudo o que estava escondido no arquivo sai, campo por campo.',
            'O que fica: os pixels da foto, as páginas do PDF, o texto e as imagens do documento e o perfil de cores ICC. A limpeza é sem perdas, então a foto continua com a mesma qualidade e as mesmas cores, e o PDF continua com o mesmo texto, pesquisável e selecionável como antes. O arquivo que sai tem o mesmo conteúdo, só sem o que estava escondido nele.',
          ],
        },
        {
          h: 'Ver antes de limpar',
          paras: [
            'O visualizador de metadados é só de leitura: ele mostra os metadados, mas não muda nada no arquivo. Você solta uma foto, um PDF, um vídeo ou um áudio e vê tudo o que ele carrega. O arquivo original fica intocado, e nada é enviado para lugar nenhum.',
            'A maioria das pessoas se surpreende com o que encontra. Uma foto de telefone pode revelar o endereço aproximado de onde foi tirada. Um PDF pode revelar o nome de quem escreveu o primeiro rascunho. Um vídeo pode revelar o aparelho e a data da gravação. Ver antes de compartilhar transforma uma decisão no escuro em uma escolha informada.',
          ],
        },
        {
          h: 'Editar em vez de apagar',
          paras: [
            'Às vezes você não quer apagar os metadados, quer corrigi-los. Em um PDF você edita título, autor, assunto, palavras chave e criador. Os novos valores vão para o dicionário de informações do documento, e o fluxo XMP antigo é removido, para não contradizer os novos valores. As páginas, o texto e as imagens do PDF ficam exatamente como estavam.',
            'Em uma foto você edita a descrição, o comentário da foto. No JPG o comentário vai para o segmento COM, no PNG vai para o bloco de texto Description, no WebP vai para a descrição EXIF. Câmera, GPS, datas e outros campos EXIF não mudam aqui. Use o removedor de metadados para tirar esses campos.',
          ],
        },
        {
          h: 'Privacidade por desenho',
          paras: [
            'A maioria dos removedores online pede que você envie o arquivo para um servidor, e é o servidor que limpa e devolve. Seu arquivo sobe, é processado longe de você e depois volta. Aqui o trabalho acontece no seu aparelho, dentro do seu navegador. Seus arquivos nunca saem da sua máquina, então não há nada para guardar, nada para vazar e nenhuma fila para esperar.',
            'Não pedimos cadastro, não pedimos nome, email ou senha. Não há conta, não há histórico de arquivos e não há registro do que você limpou. A única medição é anônima, feita pelo Google Tag Manager, e conta apenas quantas páginas foram visitadas, para sabermos se a ferramenta está sendo útil.',
          ],
        },
        {
          h: 'Quando usar o Remover Metadados',
          paras: [
            'Use sempre que um arquivo for sair do seu aparelho: anúncios de venda, fotos de perfil, imagens para clientes, currículos, contratos e documentos enviados por email ou mensagem. Fotos de produtos revelam onde foram tiradas, fotos de família revelam quando e com qual aparelho, PDFs revelam quem escreveu e quando.',
            'Use também antes de publicar qualquer coisa. Uma foto postada em uma rede social carrega os mesmos metadados do original, a menos que a rede os remova por conta própria, e nem todas removem. Limpar antes de publicar leva segundos e evita que uma imagem conte mais sobre você do que você queria contar.',
          ],
        },
      ],
      backLabel: 'Voltar para as ferramentas',
    },
    contact: {
      metaTitle: 'Contato · Remover Metadados',
      metaDesc: 'Fale com a equipe do Remover Metadados: dúvidas, problemas e sugestões por email, sem cadastro.',
      h1: 'Contato',
      kicker: 'Contato',
      intro: 'Tem uma dúvida, encontrou um problema ou quer sugerir alguma coisa? Escreva para nós. Não é preciso criar uma conta.',
      sections: [
        {
          h: 'Email',
          paras: [
            'O nosso email é hello@removermetadadosonline.com. É o único canal de contato, e a única informação que pedimos é a sua mensagem. Não há formulário, não há cadastro e não há lista de email.',
          ],
        },
        {
          h: 'O que incluir na mensagem',
          paras: [
            'Conte o que aconteceu em poucas linhas. Se a ferramenta não limpou um arquivo, diga qual é o formato do arquivo, JPG, PNG, WebP ou PDF, e o que você esperava que acontecesse. Se encontrou um erro na página, diga em qual página e o que estava fazendo quando o erro apareceu.',
            'Se puder, anexe o arquivo original, ou uma cópia dele, para que possamos testar. Se o arquivo tiver informações que você não quer compartilhar, limpe uma cópia primeiro, ou descreva o problema sem anexar nada. Nunca envie senhas ou dados pessoais.',
          ],
        },
        {
          h: 'O que acontece depois',
          paras: [
            'Lemos todas as mensagens e respondemos quando há algo a responder. Se for um problema na ferramenta, tentamos reproduzir e corrigir. Se for uma sugestão, ela entra na lista do que pode ser feito nas próximas fases, como a limpeza de metadados de vídeo.',
            'Não prometemos prazo de resposta, porque este é um projeto pequeno. Mas nenhuma mensagem fica sem leitura.',
          ],
        },
      ],
      emailLabel: 'Escrever um email',
      backLabel: 'Voltar para as ferramentas',
    },
  },
  en: {
    about: {
      metaTitle: 'About Us · Remove Metadata',
      metaDesc: 'What Remove Metadata is, how it cleans photos and PDFs right in your browser, and why your files never leave your device.',
      h1: 'About Remove Metadata',
      kicker: 'About Us',
      intro: 'Remove Metadata is a free tool that takes the hidden information out of photos and PDFs, right in your browser, without sending anything to a server.',
      sections: [
        {
          h: 'What metadata is',
          paras: [
            'Metadata is information hidden inside your files. A photo stores the camera, the lens, the date, and often the exact place it was taken. A PDF stores who wrote it, with which program, and when. You see none of this when you open the file, but anyone who receives the original can read it.',
            'This information exists because cameras, phones and programs record it automatically. Every photo that comes out of a phone carries a small record of the scene: the device model, the photo settings, the date, the time, and in many cases the coordinates of the place. Every document made in an editor carries the author name, the program name, and the creation and modification dates. None of it shows on screen, but it travels with the file wherever the file goes.',
          ],
        },
        {
          h: 'Why remove metadata',
          paras: [
            'Because metadata says more about you than the photo or the document itself. A photo sent to a buyer can reveal where you were and when. A PDF sent to a client can reveal who wrote the draft, at which company, and with which program. Cleaning these fields before sharing is a simple privacy habit, like closing the door when you leave the house.',
            'The risk is not theoretical. Photos of products for sale have revealed home addresses. CVs in PDF have revealed the name of whoever wrote the first version. Documents sent to clients have revealed the program used and the real date of the last edit, even when the content said something else. In each case, the file told a second story, written in the metadata, that nobody had read before sending it.',
          ],
        },
        {
          h: 'How this tool works',
          paras: [
            'You drop a file in the box or click to choose one from your device. The tool reads the file in your browser memory and shows everything it found: camera, GPS, author, date, program and origin. Then you choose what to do: remove the metadata, view the metadata without changing anything, or edit the fields you want to keep with new values.',
            'Removal happens at the byte level, not in the image. The tool reads the file structure and takes out the metadata blocks, EXIF, XMP, IPTC, GPS, comments and PNG text chunks, without touching a single pixel. In a PDF, the Info dictionary and the XMP stream are removed and the document is rebuilt without them. The pages, the text and the images stay exactly as they were.',
            'Before you download, you see the full list of what was found and what was removed. After you download, you can open the clean copy in the metadata viewer and check: the fields are gone, the content is unchanged. If a field you expected does not appear in the list, it is because the original file did not have it, and nothing was made up.',
          ],
        },
        {
          h: 'What leaves and what stays',
          paras: [
            'What leaves: EXIF, XMP and IPTC data, camera and lens model, date and time, photo settings, comments and PNG text chunks, GPS location, and in a PDF the author, title, program that created the file, and dates. Everything hidden in the file leaves, field by field.',
            'What stays: the pixels of the photo, the pages of the PDF, the text and the images of the document, and the ICC colour profile. Cleaning is lossless, so the photo keeps the same quality and the same colours, and the PDF keeps the same text, searchable and selectable as before. The file that comes out has the same content, only without what was hidden in it.',
          ],
        },
        {
          h: 'Look before you clean',
          paras: [
            'The metadata viewer is read only: it shows the metadata but changes nothing in the file. You drop in a photo, a PDF, a video or an audio file and see everything it carries. The original file stays untouched, and nothing is sent anywhere.',
            'Most people are surprised by what they find. A phone photo can reveal the approximate address of where it was taken. A PDF can reveal the name of whoever wrote the first draft. A video can reveal the device and the recording date. Looking before you share turns a decision in the dark into an informed choice.',
          ],
        },
        {
          h: 'Edit instead of deleting',
          paras: [
            'Sometimes you do not want to delete the metadata, you want to correct it. In a PDF you edit the title, author, subject, keywords and creator. The new values go into the document Info dictionary, and the old XMP stream is removed, so it cannot contradict the new values. The pages, text and images of the PDF stay exactly as they were.',
            'In a photo you edit the description, the photo comment. In JPEG the comment goes into the COM segment, in PNG into the Description text chunk, in WebP into the EXIF description. Camera, GPS, dates and other EXIF fields do not change here. Use the metadata remover to take those fields out.',
          ],
        },
        {
          h: 'Privacy by design',
          paras: [
            'Most online removers ask you to upload the file to a server, and the server cleans it and sends it back. Your file goes up, gets processed far away from you, and then comes back. Here the work happens on your device, inside your browser. Your files never leave your machine, so there is nothing to store, nothing to leak, and no queue to wait in.',
            'We do not ask for sign up, and we do not ask for your name, email or password. There is no account, no file history, and no record of what you cleaned. The only measurement is anonymous, done with Google Tag Manager, and it counts only how many pages were visited, so we know whether the tool is being useful.',
          ],
        },
        {
          h: 'When to use Remove Metadata',
          paras: [
            'Use it whenever a file is about to leave your device: sale listings, profile photos, images for clients, CVs, contracts and documents sent by email or message. Product photos reveal where they were taken, family photos reveal when and with which device, PDFs reveal who wrote them and when.',
            'Use it before you publish anything too. A photo posted on a social network carries the same metadata as the original, unless the network removes it on its own, and not all of them do. Cleaning before you publish takes seconds and stops an image from saying more about you than you wanted it to say.',
          ],
        },
      ],
      backLabel: 'Back to the tools',
    },
    contact: {
      metaTitle: 'Contact · Remove Metadata',
      metaDesc: 'Talk to the Remove Metadata team: questions, problems and suggestions by email, no sign up.',
      h1: 'Contact',
      kicker: 'Contact',
      intro: 'Have a question, found a problem, or want to suggest something? Write to us. You do not need to create an account.',
      sections: [
        {
          h: 'Email',
          paras: [
            'Our email is hello@removermetadadosonline.com. It is the only contact channel, and the only thing we ask for is your message. There is no form, no sign up, and no email list.',
          ],
        },
        {
          h: 'What to include in your message',
          paras: [
            'Say what happened in a few lines. If the tool did not clean a file, tell us the file format, JPEG, PNG, WebP or PDF, and what you expected to happen. If you found an error on a page, tell us which page and what you were doing when the error appeared.',
            'If you can, attach the original file, or a copy of it, so we can test it. If the file has information you do not want to share, clean a copy first, or describe the problem without attaching anything. Never send passwords or personal data.',
          ],
        },
        {
          h: 'What happens next',
          paras: [
            'We read every message and reply when there is something to reply to. If it is a problem with the tool, we try to reproduce it and fix it. If it is a suggestion, it goes on the list of what can be done in the next phases, like cleaning video metadata.',
            'We do not promise a reply time, because this is a small project. But no message goes unread.',
          ],
        },
      ],
      emailLabel: 'Write an email',
      backLabel: 'Back to the tools',
    },
  },
  es: {
    about: {
      metaTitle: 'Sobre nosotros · Eliminar Metadatos',
      metaDesc: 'Qué es Eliminar Metadatos, cómo limpia fotos y PDF directamente en tu navegador y por qué tus archivos nunca salen de tu dispositivo.',
      h1: 'Sobre Eliminar Metadatos',
      kicker: 'Sobre nosotros',
      intro: 'Eliminar Metadatos es una herramienta gratuita que quita la información oculta de fotos y PDF, directamente en tu navegador, sin enviar nada a un servidor.',
      sections: [
        {
          h: 'Qué son los metadatos',
          paras: [
            'Los metadatos son información oculta dentro de tus archivos. Una foto guarda la cámara, el objetivo, la fecha y muchas veces el lugar exacto donde fue tomada. Un PDF guarda quién lo escribió, con qué programa y cuándo. No ves nada de esto al abrir el archivo, pero cualquier persona que reciba el original puede leerlo.',
            'Esta información existe porque las cámaras, los teléfonos y los programas la graban de forma automática. Cada foto que sale de un teléfono lleva un pequeño registro de la escena: el modelo del dispositivo, los ajustes de la foto, la fecha, la hora y, en muchos casos, las coordenadas del lugar. Cada documento creado en un editor lleva el nombre del autor, el nombre del programa y las fechas de creación y modificación. Nada de esto aparece en pantalla, pero viaja con el archivo a donde vaya.',
          ],
        },
        {
          h: 'Por qué eliminar metadatos',
          paras: [
            'Porque los metadatos dicen más de ti que la foto o el documento en sí. Una foto enviada a un comprador puede revelar dónde estabas y cuándo. Un PDF enviado a un cliente puede revelar quién escribió el borrador, en qué empresa y con qué programa. Limpiar estos campos antes de compartir es un hábito sencillo de privacidad, como cerrar la puerta al salir de casa.',
            'El riesgo no es teórico. Fotos de productos en venta han revelado direcciones. Currículos en PDF han revelado el nombre de quien escribió la primera versión. Documentos enviados a clientes han revelado el programa usado y la fecha real de la última edición, aunque el contenido dijera otra cosa. En cada caso, el archivo contaba una segunda historia, escrita en los metadatos, que nadie había leído antes de enviarlo.',
          ],
        },
        {
          h: 'Cómo funciona esta herramienta',
          paras: [
            'Suelta un archivo en el cuadro o pulsa para elegir uno de tu dispositivo. La herramienta lee el archivo en la memoria de tu navegador y muestra todo lo que encontró: cámara, GPS, autor, fecha, programa y origen. Después eliges qué hacer: eliminar los metadatos, ver los metadatos sin cambiar nada, o editar los campos que quieres conservar con valores nuevos.',
            'La eliminación ocurre a nivel de bytes, no en la imagen. La herramienta lee la estructura del archivo y quita los bloques de metadatos, EXIF, XMP, IPTC, GPS, comentarios y bloques de texto de PNG, sin tocar un solo píxel. En un PDF, el diccionario de información y el flujo XMP se eliminan y el documento se reconstruye sin ellos. Las páginas, el texto y las imágenes quedan exactamente como estaban.',
            'Antes de descargar, ves la lista completa de lo que se encontró y lo que se eliminó. Después de descargar, puedes abrir la copia limpia en el visor de metadatos y comprobarlo: los campos desaparecieron, el contenido sigue igual. Si un campo que esperabas no aparece en la lista, es porque el archivo original no lo tenía, y no se inventó nada.',
          ],
        },
        {
          h: 'Qué sale y qué queda',
          paras: [
            'Qué sale: datos EXIF, XMP e IPTC, modelo de cámara y objetivo, fecha y hora, ajustes de la foto, comentarios y bloques de texto de PNG, ubicación GPS y, en un PDF, autor, título, programa que creó el archivo y fechas. Todo lo que estaba oculto en el archivo sale, campo por campo.',
            'Qué queda: los píxeles de la foto, las páginas del PDF, el texto y las imágenes del documento, y el perfil de color ICC. La limpieza no tiene pérdidas, así que la foto mantiene la misma calidad y los mismos colores, y el PDF mantiene el mismo texto, con búsqueda y selección como antes. El archivo que sale tiene el mismo contenido, solo sin lo que estaba oculto en él.',
          ],
        },
        {
          h: 'Mira antes de limpiar',
          paras: [
            'El visor de metadatos es solo de lectura: muestra los metadatos, pero no cambia nada en el archivo. Suelta una foto, un PDF, un vídeo o un audio y ves todo lo que lleva. El archivo original queda intacto, y nada se envía a ningún lugar.',
            'La mayoría de la gente se sorprende con lo que encuentra. Una foto de teléfono puede revelar la dirección aproximada de donde fue tomada. Un PDF puede revelar el nombre de quien escribió el primer borrador. Un vídeo puede revelar el dispositivo y la fecha de grabación. Mirar antes de compartir convierte una decisión a ciegas en una elección informada.',
          ],
        },
        {
          h: 'Editar en vez de borrar',
          paras: [
            'A veces no quieres borrar los metadatos, quieres corregirlos. En un PDF editas el título, el autor, el asunto, las palabras clave y el creador. Los valores nuevos van al diccionario de información del documento, y el flujo XMP antiguo se elimina, para que no contradiga los valores nuevos. Las páginas, el texto y las imágenes del PDF quedan exactamente como estaban.',
            'En una foto editas la descripción, el comentario de la foto. En JPEG el comentario va al segmento COM, en PNG al bloque de texto Description, en WebP a la descripción EXIF. La cámara, el GPS, las fechas y otros campos EXIF no cambian aquí. Usa el eliminador de metadatos para quitar esos campos.',
          ],
        },
        {
          h: 'Privacidad por diseño',
          paras: [
            'La mayoría de los eliminadores en línea te piden que subas el archivo a un servidor, y el servidor lo limpia y lo devuelve. Tu archivo sube, se procesa lejos de ti y luego vuelve. Aquí el trabajo ocurre en tu dispositivo, dentro de tu navegador. Tus archivos nunca salen de tu máquina, así que no hay nada que guardar, nada que filtrar y ninguna cola que esperar.',
            'No pedimos registro, y no pedimos tu nombre, tu email ni tu contraseña. No hay cuenta, no hay historial de archivos y no hay registro de lo que limpiaste. La única medición es anónima, hecha con Google Tag Manager, y cuenta solo cuántas páginas se visitaron, para saber si la herramienta está siendo útil.',
          ],
        },
        {
          h: 'Cuándo usar Eliminar Metadatos',
          paras: [
            'Úsalo siempre que un archivo vaya a salir de tu dispositivo: anuncios de venta, fotos de perfil, imágenes para clientes, currículos, contratos y documentos enviados por email o mensaje. Las fotos de productos revelan dónde se tomaron, las fotos de familia revelan cuándo y con qué dispositivo, los PDF revelan quién los escribió y cuándo.',
            'Úsalo también antes de publicar cualquier cosa. Una foto publicada en una red social lleva los mismos metadatos que el original, a menos que la red los elimine por su cuenta, y no todas lo hacen. Limpiar antes de publicar lleva segundos y evita que una imagen diga más de ti de lo que querías decir.',
          ],
        },
      ],
      backLabel: 'Volver a las herramientas',
    },
    contact: {
      metaTitle: 'Contacto · Eliminar Metadatos',
      metaDesc: 'Habla con el equipo de Eliminar Metadatos: dudas, problemas y sugerencias por email, sin registro.',
      h1: 'Contacto',
      kicker: 'Contacto',
      intro: '¿Tienes una duda, encontraste un problema o quieres sugerir algo? Escríbenos. No hace falta crear una cuenta.',
      sections: [
        {
          h: 'Email',
          paras: [
            'Nuestro email es hello@removermetadadosonline.com. Es el único canal de contacto, y lo único que pedimos es tu mensaje. No hay formulario, no hay registro y no hay lista de correo.',
          ],
        },
        {
          h: 'Qué incluir en tu mensaje',
          paras: [
            'Cuenta lo que pasó en pocas líneas. Si la herramienta no limpió un archivo, dinos el formato del archivo, JPEG, PNG, WebP o PDF, y lo que esperabas que pasara. Si encontraste un error en una página, dinos en qué página y qué estabas haciendo cuando apareció el error.',
            'Si puedes, adjunta el archivo original, o una copia de él, para que podamos probarlo. Si el archivo tiene información que no quieres compartir, limpia primero una copia, o describe el problema sin adjuntar nada. Nunca envíes contraseñas ni datos personales.',
          ],
        },
        {
          h: 'Qué pasa después',
          paras: [
            'Leemos todos los mensajes y respondemos cuando hay algo que responder. Si es un problema con la herramienta, intentamos reproducirlo y corregirlo. Si es una sugerencia, entra en la lista de lo que se puede hacer en las próximas fases, como la limpieza de metadatos de vídeo.',
            'No prometemos un plazo de respuesta, porque este es un proyecto pequeño. Pero ningún mensaje queda sin leer.',
          ],
        },
      ],
      emailLabel: 'Escribir un email',
      backLabel: 'Volver a las herramientas',
    },
  },
  fr: {
    about: {
      metaTitle: 'À propos · Supprimer les Métadonnées',
      metaDesc: 'Ce que Supprimer les Métadonnées est, comment il nettoie les photos et les PDF directement dans votre navigateur, et pourquoi vos fichiers ne quittent jamais votre appareil.',
      h1: 'À propos de Supprimer les Métadonnées',
      kicker: 'À propos',
      intro: 'Supprimer les Métadonnées est un outil gratuit qui retire les informations cachées des photos et des PDF, directement dans votre navigateur, sans rien envoyer à un serveur.',
      sections: [
        {
          h: 'Ce que sont les métadonnées',
          paras: [
            'Les métadonnées sont des informations cachées dans vos fichiers. Une photo enregistre l’appareil, l’objectif, la date et souvent le lieu exact où elle a été prise. Un PDF enregistre qui l’a écrit, avec quel programme et quand. Vous ne voyez rien de tout cela en ouvrant le fichier, mais toute personne qui reçoit l’original peut le lire.',
            'Ces informations existent parce que les appareils photo, les téléphones et les programmes les enregistrent automatiquement. Chaque photo qui sort d’un téléphone porte un petit relevé de la scène : le modèle de l’appareil, les réglages de la photo, la date, l’heure et, dans beaucoup de cas, les coordonnées du lieu. Chaque document créé dans un éditeur porte le nom de l’auteur, le nom du programme et les dates de création et de modification. Rien de cela ne s’affiche à l’écran, mais cela voyage avec le fichier partout où il va.',
          ],
        },
        {
          h: 'Pourquoi supprimer les métadonnées',
          paras: [
            'Parce que les métadonnées en disent plus sur vous que la photo ou le document lui-même. Une photo envoyée à un acheteur peut révéler où vous étiez et quand. Un PDF envoyé à un client peut révéler qui a écrit le brouillon, dans quelle entreprise et avec quel programme. Nettoyer ces champs avant de partager est une habitude simple de confidentialité, comme fermer la porte en sortant de chez soi.',
            'Le risque n’est pas théorique. Des photos de produits à vendre ont déjà révélé des adresses. Des CV en PDF ont déjà révélé le nom de celui qui avait écrit la première version. Des documents envoyés à des clients ont déjà révélé le programme utilisé et la date réelle de la dernière modification, même quand le contenu disait autre chose. Dans chaque cas, le fichier racontait une deuxième histoire, écrite dans les métadonnées, que personne n’avait lue avant de l’envoyer.',
          ],
        },
        {
          h: 'Comment fonctionne cet outil',
          paras: [
            'Vous déposez un fichier dans le cadre ou vous cliquez pour en choisir un sur votre appareil. L’outil lit le fichier dans la mémoire de votre navigateur et montre tout ce qu’il a trouvé : appareil, GPS, auteur, date, programme et origine. Ensuite vous choisissez quoi faire : supprimer, voir ou modifier les métadonnées.',
            'La suppression se fait au niveau des octets, pas dans l’image. L’outil retire les blocs de métadonnées, EXIF, XMP, IPTC, GPS, commentaires et blocs de texte PNG, sans toucher à un seul pixel. Dans un PDF, le dictionnaire d’informations et le flux XMP sont supprimés et le document est reconstruit sans eux, avec les pages et le texte intacts.',
            'Avant de télécharger, vous voyez la liste complète de ce qui a été trouvé et de ce qui a été supprimé. Après le téléchargement, vous pouvez ouvrir la copie propre dans le visualiseur de métadonnées et vérifier : les champs ont disparu, le contenu est inchangé. Si un champ que vous attendiez n’apparaît pas dans la liste, c’est parce que le fichier original ne l’avait pas, et rien n’a été inventé.',
          ],
        },
        {
          h: 'Ce qui part et ce qui reste',
          paras: [
            'Ce qui part : les données EXIF, XMP et IPTC, le modèle de l’appareil et de l’objectif, la date et l’heure, les réglages de la photo, les commentaires et les blocs de texte PNG, la localisation GPS et, dans un PDF, l’auteur, le titre, le programme qui a créé le fichier et les dates. Tout ce qui était caché dans le fichier part, champ par champ.',
            'Ce qui reste : les pixels de la photo, les pages du PDF, le texte et les images du document, et le profil de couleurs ICC. Le nettoyage est sans perte, donc la photo garde la même qualité et les mêmes couleurs, et le PDF garde le même texte, que l’on peut toujours rechercher et sélectionner comme avant. Le fichier qui sort a le même contenu, seulement sans ce qui y était caché.',
          ],
        },
        {
          h: 'Regarder avant de nettoyer',
          paras: [
            'Le visualiseur de métadonnées est en lecture seule : il montre les métadonnées, mais ne change rien dans le fichier. Vous déposez une photo, un PDF, une vidéo ou un fichier audio et vous voyez tout ce qu’il porte. Le fichier original reste intact, et rien n’est envoyé nulle part.',
            'La plupart des gens sont surpris par ce qu’ils trouvent. Une photo de téléphone peut révéler l’adresse approximative de l’endroit où elle a été prise. Un PDF peut révéler le nom de celui qui a écrit le premier brouillon. Une vidéo peut révéler l’appareil et la date d’enregistrement. Regarder avant de partager transforme une décision dans le noir en un choix éclairé.',
          ],
        },
        {
          h: 'Modifier au lieu de supprimer',
          paras: [
            'Parfois vous ne voulez pas supprimer les métadonnées, vous voulez les corriger. Dans un PDF vous modifiez le titre, l’auteur, le sujet, les mots clés et le créateur. Les nouvelles valeurs vont dans le dictionnaire d’informations du document, et l’ancien flux XMP est supprimé, pour ne pas contredire les nouvelles valeurs',
            'Dans une photo vous modifiez la description, le commentaire de la photo. En JPEG le commentaire va dans le segment COM, en PNG dans le bloc de texte Description, en WebP dans la description EXIF. L’appareil, le GPS, les dates et les autres champs EXIF ne changent pas ici. Utilisez le suppresseur de métadonnées pour retirer ces champs.',
          ],
        },
        {
          h: 'La confidentialité par conception',
          paras: [
            'La plupart des suppresseurs en ligne vous demandent d’envoyer le fichier à un serveur, et c’est le serveur qui nettoie et qui renvoie. Votre fichier monte, il est traité loin de vous, puis il revient. Ici le travail se fait sur votre appareil, dans votre navigateur. Vos fichiers ne quittent jamais votre machine, donc il n’y a rien à stocker, rien à fuiter et aucune file d’attente.',
            'Nous ne demandons pas d’inscription, et nous ne demandons ni votre nom, ni votre email, ni votre mot de passe. Il n’y a pas de compte, pas d’historique de fichiers et pas de trace de ce que vous avez nettoyé. La seule mesure est anonyme, faite avec Google Tag Manager, et elle compte seulement combien de pages ont été visitées, pour savoir si l’outil est utile.',
          ],
        },
        {
          h: 'Quand utiliser Supprimer les Métadonnées',
          paras: [
            'Utilisez-le chaque fois qu’un fichier va quitter votre appareil : annonces de vente, photos de profil, images pour des clients, CV, contrats et documents envoyés par email ou par message. Les photos de produits révèlent où elles ont été prises, les photos de famille révèlent quand et avec quel appareil, les PDF révèlent qui les a écrits et quand.',
            'Utilisez-le aussi avant de publier quoi que ce soit. Une photo publiée sur un réseau social porte les mêmes métadonnées que l’original, sauf si le réseau les retire, et tous ne le font pas. Nettoyer avant de publier prend quelques secondes.',
          ],
        },
      ],
      backLabel: 'Retour aux outils',
    },
    contact: {
      metaTitle: 'Contact · Supprimer les Métadonnées',
      metaDesc: 'Parler à l’équipe de Supprimer les Métadonnées : questions, problèmes et suggestions par email, sans inscription.',
      h1: 'Contact',
      kicker: 'Contact',
      intro: 'Vous avez une question, vous avez trouvé un problème, ou vous voulez suggérer quelque chose ? Écrivez-nous. Il n’est pas nécessaire de créer un compte.',
      sections: [
        {
          h: 'Email',
          paras: [
            'Notre email est hello@removermetadadosonline.com. C’est le seul canal de contact, et la seule chose que nous demandons est votre message. Il n’y a pas de formulaire, pas d’inscription et pas de liste de diffusion.',
          ],
        },
        {
          h: 'Quoi inclure dans votre message',
          paras: [
            'Dites ce qui s’est passé en quelques lignes. Si l’outil n’a pas nettoyé un fichier, dites-nous le format du fichier, JPEG, PNG, WebP ou PDF, et ce que vous attendiez. Si vous avez trouvé une erreur sur une page, dites-nous sur quelle page et ce que vous faisiez quand l’erreur est apparue.',
            'Si vous pouvez, joignez le fichier original, ou une copie, pour que nous puissions le tester. Si le fichier contient des informations que vous ne voulez pas partager, nettoyez d’abord une copie, ou décrivez le problème sans rien joindre. N’envoyez jamais de mots de passe ni de données personnelles.',
          ],
        },
        {
          h: 'Que se passe-t-il ensuite',
          paras: [
            'Nous lisons tous les messages et nous répondons quand il y a quelque chose à répondre. Si c’est un problème avec l’outil, nous essayons de le reproduire et de le corriger. Si c’est une suggestion, elle va sur la liste de ce qui peut être fait dans les prochaines phases, comme le nettoyage des métadonnées vidéo.',
            'Nous ne promettons pas de délai de réponse, parce que c’est un petit projet. Mais aucun message ne reste sans lecture.',
          ],
        },
      ],
      emailLabel: 'Écrire un email',
      backLabel: 'Retour aux outils',
    },
  },
  de: {
    about: {
      metaTitle: 'Über uns · Metadaten Entfernen',
      metaDesc: 'Was Metadaten Entfernen ist, wie es Fotos und PDFs direkt im Browser bereinigt und warum Ihre Dateien Ihr Gerät nie verlassen.',
      h1: 'Über Metadaten Entfernen',
      kicker: 'Über uns',
      intro: 'Metadaten Entfernen ist ein kostenloses Werkzeug, das die versteckten Informationen aus Fotos und PDFs nimmt, direkt in Ihrem Browser, ohne etwas an einen Server zu senden.',
      sections: [
        {
          h: 'Was Metadaten sind',
          paras: [
            'Metadaten sind Informationen, die in Ihren Dateien versteckt sind. Ein Foto speichert die Kamera, das Objektiv, das Datum und oft den genauen Ort, an dem es aufgenommen wurde. Ein PDF speichert, wer es geschrieben hat, mit welchem Programm und wann. Sie sehen nichts davon, wenn Sie die Datei öffnen, aber jeder, der das Original erhält, kann es lesen.',
            'Diese Informationen gibt es, weil Kameras, Telefone und Programme sie automatisch aufzeichnen. Jedes Foto, das aus einem Telefon kommt, trägt einen kleinen Datensatz der Szene: das Gerätemodell, die Fotoeinstellungen, Datum, Uhrzeit und in vielen Fällen die Koordinaten des Ortes. Jedes Dokument, das in einem Editor erstellt wird, trägt den Autorennamen, den Programmnamen und die Erstellungs- und Änderungsdaten. Nichts davon erscheint auf dem Bildschirm, aber es reist mit der Datei, wohin sie auch geht.',
          ],
        },
        {
          h: 'Warum Metadaten entfernen',
          paras: [
            'Weil Metadaten mehr über Sie verraten als das Foto oder das Dokument selbst. Ein Foto, das an einen Käufer gesendet wird, kann verraten, wo Sie waren und wann. Ein PDF, das an einen Kunden gesendet wird, kann verraten, wer den Entwurf geschrieben hat, in welchem Unternehmen und mit welchem Programm. Diese Felder vor dem Teilen zu bereinigen, ist eine einfache Gewohnheit zum Schutz der Privatsphäre, wie das Schließen der Tür beim Verlassen des Hauses.',
            'Das Risiko ist nicht theoretisch. Fotos von Produkten zum Verkauf haben schon Adressen verraten. Lebensläufe als PDF haben schon den Namen dessen verraten, der die erste Fassung geschrieben hat. Dokumente, die an Kunden gesendet wurden, haben schon das verwendete Programm und das echte Datum der letzten Bearbeitung verraten, auch wenn der Inhalt etwas anderes sagte. In jedem Fall erzählte die Datei eine zweite Geschichte, geschrieben in den Metadaten, die niemand vor dem Senden gelesen hatte.',
          ],
        },
        {
          h: 'Wie dieses Werkzeug funktioniert',
          paras: [
            'Sie ziehen eine Datei in das Feld oder klicken, um eine von Ihrem Gerät zu wählen. Das Werkzeug liest die Datei im Speicher Ihres Browsers und zeigt alles, was es gefunden hat: Kamera, GPS, Autor, Datum, Programm und Herkunft. Dann wählen Sie, was zu tun ist: die Metadaten entfernen, die Metadaten ansehen, ohne etwas zu ändern, oder die Felder, die Sie behalten wollen, mit neuen Werten bearbeiten.',
            'Die Entfernung geschieht auf Byte-Ebene, nicht im Bild. Das Werkzeug liest die Dateistruktur und nimmt die Metadatenblöcke heraus, EXIF, XMP, IPTC, GPS, Kommentare und PNG-Textblöcke, ohne einen einzigen Pixel zu berühren. In einem PDF werden das Info-Wörterbuch und der XMP-Datenstrom entfernt und das Dokument ohne sie neu aufgebaut. Die Seiten, der Text und die Bilder bleiben genau wie sie waren.',
            'Vor dem Herunterladen sehen Sie die vollständige Liste dessen, was gefunden und was entfernt wurde. Nach dem Herunterladen können Sie die bereinigte Kopie im Metadaten-Betrachter öffnen und prüfen: Die Felder sind weg, der Inhalt ist unverändert. Wenn ein Feld, das Sie erwartet haben, nicht in der Liste erscheint, dann hatte die Originaldatei es nicht, und nichts wurde erfunden.',
          ],
        },
        {
          h: 'Was weggeht und was bleibt',
          paras: [
            'Was weggeht: EXIF-, XMP- und IPTC-Daten, Kamera- und Objektivmodell, Datum und Uhrzeit, Fotoeinstellungen, Kommentare und PNG-Textblöcke, GPS-Standort und in einem PDF der Autor, der Titel, das Programm, das die Datei erstellt hat, und Daten. Alles, was in der Datei versteckt war, geht weg, Feld für Feld.',
            'Was bleibt: die Pixel des Fotos, die Seiten des PDFs, der Text und die Bilder des Dokuments und das ICC-Farbprofil. Die Bereinigung ist verlustfrei, also behält das Foto die gleiche Qualität und die gleichen Farben, und das PDF behält den gleichen Text, durchsuchbar und auswählbar wie zuvor. Die Datei, die herauskommt, hat den gleichen Inhalt, nur ohne das, was in ihr versteckt war.',
          ],
        },
        {
          h: 'Vor dem Bereinigen ansehen',
          paras: [
            'Der Metadaten-Betrachter ist nur lesend: Er zeigt die Metadaten, ändert aber nichts in der Datei. Sie ziehen ein Foto, ein PDF, ein Video oder eine Audiodatei hinein und sehen alles, was sie trägt. Die Originaldatei bleibt unberührt, und nichts wird irgendwohin gesendet.',
            'Die meisten Menschen sind überrascht von dem, was sie finden. Ein Telefonfoto kann die ungefähre Adresse verraten, an der es aufgenommen wurde. Ein PDF kann den Namen dessen verraten, der den ersten Entwurf geschrieben hat. Ein Video kann das Gerät und das Aufnahmedatum verraten. Vor dem Teilen anzusehen, macht aus einer Entscheidung im Dunkeln eine informierte Wahl.',
          ],
        },
        {
          h: 'Bearbeiten statt löschen',
          paras: [
            'Manchmal wollen Sie die Metadaten nicht löschen, sondern korrigieren. In einem PDF bearbeiten Sie Titel, Autor, Betreff, Schlüsselwörter und Ersteller. Die neuen Werte gehen in das Info-Wörterbuch des Dokuments, und der alte XMP-Datenstrom wird entfernt, damit er den neuen Werten nicht widerspricht. Die Seiten, der Text und die Bilder des PDFs bleiben genau wie sie waren.',
            'In einem Foto bearbeiten Sie die Beschreibung, den Fotokommentar. In JPEG geht der Kommentar in das COM-Segment, in PNG in den Description-Textblock, in WebP in die EXIF-Beschreibung. Kamera, GPS, Daten und andere EXIF-Felder ändern sich hier nicht. Verwenden Sie den Metadaten-Entferner, um diese Felder zu entfernen.',
          ],
        },
        {
          h: 'Datenschutz durch Design',
          paras: [
            'Die meisten Online-Entferner bitten Sie, die Datei auf einen Server hochzuladen, und der Server bereinigt sie und sendet sie zurück. Ihre Datei geht hoch, wird weit weg von Ihnen verarbeitet und kommt dann zurück. Hier geschieht die Arbeit auf Ihrem Gerät, in Ihrem Browser. Ihre Dateien verlassen Ihre Maschine nie, also gibt es nichts zu speichern, nichts, was lecken könnte, und keine Warteschlange.',
            'Wir bitten nicht um eine Anmeldung, und wir bitten weder um Ihren Namen noch um Ihre E-Mail oder Ihr Passwort. Es gibt kein Konto, keinen Dateiverlauf und keine Aufzeichnung dessen, was Sie bereinigt haben. Die einzige Messung ist anonym, gemacht mit Google Tag Manager, und sie zählt nur, wie viele Seiten besucht wurden, damit wir wissen, ob das Werkzeug nützlich ist.',
          ],
        },
        {
          h: 'Wann Sie Metadaten Entfernen verwenden',
          paras: [
            'Verwenden Sie es immer, wenn eine Datei Ihr Gerät verlassen soll: Verkaufsanzeigen, Profilfotos, Bilder für Kunden, Lebensläufe, Verträge und Dokumente, die per E-Mail oder Nachricht gesendet werden. Produktfotos verraten, wo sie aufgenommen wurden, Familienfotos verraten, wann und mit welchem Gerät, PDFs verraten, wer sie geschrieben hat und wann.',
            'Verwenden Sie es auch, bevor Sie etwas veröffentlichen. Ein Foto, das in einem sozialen Netzwerk veröffentlicht wird, trägt die gleichen Metadaten wie das Original, es sei denn, das Netzwerk entfernt sie selbst, und nicht alle tun das. Vor dem Veröffentlichen zu bereinigen, dauert Sekunden und verhindert, dass ein Bild mehr über Sie sagt, als Sie wollten.',
          ],
        },
      ],
      backLabel: 'Zurück zu den Werkzeugen',
    },
    contact: {
      metaTitle: 'Kontakt · Metadaten Entfernen',
      metaDesc: 'Sprechen Sie mit dem Team von Metadaten Entfernen: Fragen, Probleme und Vorschläge per E-Mail, ohne Anmeldung.',
      h1: 'Kontakt',
      kicker: 'Kontakt',
      intro: 'Haben Sie eine Frage, haben Sie ein Problem gefunden oder möchten Sie etwas vorschlagen? Schreiben Sie uns. Sie müssen kein Konto erstellen.',
      sections: [
        {
          h: 'E-Mail',
          paras: [
            'Unsere E-Mail ist hello@removermetadadosonline.com. Sie ist der einzige Kontaktkanal, und das Einzige, worum wir bitten, ist Ihre Nachricht. Es gibt kein Formular, keine Anmeldung und keine E-Mail-Liste.',
          ],
        },
        {
          h: 'Was Sie in Ihre Nachricht schreiben sollten',
          paras: [
            'Sagen Sie in wenigen Zeilen, was passiert ist. Wenn das Werkzeug eine Datei nicht bereinigt hat, nennen Sie uns das Dateiformat, JPEG, PNG, WebP oder PDF, und was Sie erwartet haben. Wenn Sie einen Fehler auf einer Seite gefunden haben, nennen Sie uns die Seite und was Sie taten, als der Fehler erschien.',
            'Wenn Sie können, hängen Sie die Originaldatei oder eine Kopie davon an, damit wir sie testen können. Wenn die Datei Informationen enthält, die Sie nicht teilen möchten, bereinigen Sie zuerst eine Kopie oder beschreiben Sie das Problem, ohne etwas anzuhängen. Senden Sie niemals Passwörter oder persönliche Daten.',
          ],
        },
        {
          h: 'Was danach passiert',
          paras: [
            'Wir lesen jede Nachricht und antworten, wenn es etwas zu antworten gibt. Wenn es ein Problem mit dem Werkzeug ist, versuchen wir, es nachzustellen und zu beheben. Wenn es ein Vorschlag ist, kommt er auf die Liste dessen, was in den nächsten Phasen gemacht werden kann, wie die Bereinigung von Videometadaten.',
            'Wir versprechen keine Antwortzeit, weil dies ein kleines Projekt ist. Aber keine Nachricht bleibt ungelesen.',
          ],
        },
      ],
      emailLabel: 'Eine E-Mail schreiben',
      backLabel: 'Zurück zu den Werkzeugen',
    },
  },
};
