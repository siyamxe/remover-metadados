/**
 * Privacy Policy and Terms of Use copy for the Metadata Remover site.
 * Written per locale in plain language. Site copy rule applies in
 * every language: no hyphens or dashes in visible copy.
 */

import type { Locale } from './dict';

export interface LegalSection {
  h: string;
  paras: string[];
}

export interface LegalContent {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  kicker: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  backLabel: string;
}

export interface LegalPair {
  privacy: LegalContent;
  terms: LegalContent;
}

const LEGAL: Record<Locale, LegalPair> = {
  pt: {
    privacy: {
      metaTitle: 'Política de Privacidade',
      metaDesc: 'Como o Remover Metadados trata os seus arquivos e os seus dados. Seus arquivos nunca saem do seu aparelho.',
      h1: 'Política de Privacidade',
      kicker: 'Legal',
      updated: 'Última atualização: dezembro de 2026',
      intro: 'Esta página explica, em linguagem simples, o que acontece com os seus arquivos e com os seus dados quando você usa o Remover Metadados.',
      sections: [
        {
          h: 'Resumo',
          paras: [
            'Seus arquivos nunca saem do seu aparelho. A remoção de metadados acontece por completo no seu navegador, no seu computador ou no seu telefone. Não enviamos os seus arquivos para nenhum servidor, não os guardamos e não os compartilhamos com ninguém.',
            'Não pedimos cadastro, não pedimos nome, e-mail ou senha. Você usa a ferramenta sem criar uma conta.',
          ],
        },
        {
          h: 'Seus arquivos ficam no seu aparelho',
          paras: [
            'Quando você envia um arquivo para a ferramenta, ele é lido apenas na memória do seu próprio navegador. A limpeza dos metadados é feita ali mesmo, no seu aparelho. O arquivo limpo é baixado por você, direto do seu navegador.',
            'Não fazemos upload dos seus arquivos. Não guardamos cópias. Não temos acesso ao conteúdo dos seus arquivos, às suas fotos ou aos seus documentos.',
          ],
        },
        {
          h: 'O que a ferramenta faz com os metadados',
          paras: [
            'A ferramenta lê os metadados do arquivo para mostrar o que está escondido nele, como dados de câmera, localização, autor e datas. Depois, ela remove os campos que você escolheu remover e cria uma cópia limpa do arquivo.',
            'As fotos e as páginas do documento não mudam. Apenas os campos escondidos são removidos. O perfil de cor ICC da imagem é mantido, a menos que você escolha removê-lo.',
          ],
        },
        {
          h: 'Análise de uso',
          paras: [
            'Usamos o Google Tag Manager, com o identificador GTM-MN4R7SQD, para medir como o site é usado, por exemplo quantas páginas são visitadas. Isso nos ajuda a melhorar o site.',
            'A análise de uso não recebe os seus arquivos e não recebe o conteúdo deles. Ela registra apenas visitas e eventos gerais do site, como é comum em sites de ferramentas gratuitas.',
          ],
        },
        {
          h: 'Contato e mudanças nesta política',
          paras: [
            'Se você tiver dúvidas sobre esta política, escreva para hello@removermetadadosonline.com.',
            'Podemos atualizar esta página quando o site mudar. A data no topo da página mostra quando ela foi atualizada pela última vez.',
          ],
        },
      ],
      backLabel: 'Voltar às ferramentas',
    },
    terms: {
      metaTitle: 'Termos de Uso',
      metaDesc: 'Termos de uso do Remover Metadados. Ferramenta gratuita, sem cadastro, usada por sua conta e risco.',
      h1: 'Termos de Uso',
      kicker: 'Legal',
      updated: 'Última atualização: dezembro de 2026',
      intro: 'Estes termos explicam as regras para usar o Remover Metadados. Ao usar o site, você concorda com eles.',
      sections: [
        {
          h: 'O que é esta ferramenta',
          paras: [
            'O Remover Metadados é uma ferramenta gratuita que remove metadados de imagens e de arquivos PDF, direto no seu navegador. Ela também mostra os metadados de um arquivo, sem alterar o arquivo original.',
            'A ferramenta é gratuita, sem cadastro e sem limite de uso.',
          ],
        },
        {
          h: 'Use por sua conta e risco',
          paras: [
            'Você usa a ferramenta por sua conta e risco. Antes de limpar um arquivo, guarde uma cópia do original em um lugar seguro, caso precise dele depois.',
            'A remoção de metadados não pode ser desfeita depois que o arquivo limpo é baixado. O arquivo original no seu aparelho não é alterado, apenas a cópia limpa é criada.',
          ],
        },
        {
          h: 'Sua responsabilidade',
          paras: [
            'Você é responsável pelos arquivos que coloca na ferramenta. Use apenas arquivos que você tem o direito de usar e de compartilhar.',
            'Confira o arquivo limpo antes de usá-lo ou de enviá-lo para outra pessoa, e confirme que ele ficou como você esperava.',
          ],
        },
        {
          h: 'Uso aceitável',
          paras: [
            'Não use a ferramenta para fins ilegais. Não use a ferramenta para esconder informações com o objetivo de enganar alguém, cometer fraude ou violar a lei.',
            'Não tente quebrar o site, sobrecarregá-lo ou acessar partes dele que não são públicas.',
          ],
        },
        {
          h: 'Sem garantia',
          paras: [
            'A ferramenta é oferecida como está, sem garantia de qualquer tipo. Não garantimos que ela estará sempre disponível, sem erros ou adequada para um uso específico.',
            'Não somos responsáveis por perdas ou danos causados pelo uso da ferramenta, incluindo a perda de arquivos ou de metadados.',
          ],
        },
        {
          h: 'Mudanças e contato',
          paras: [
            'Podemos mudar a ferramenta e estes termos a qualquer momento. A data no topo da página mostra quando os termos foram atualizados pela última vez.',
            'Se você tiver dúvidas sobre estes termos, escreva para hello@removermetadadosonline.com.',
          ],
        },
      ],
      backLabel: 'Voltar às ferramentas',
    },
  },
  en: {
    privacy: {
      metaTitle: 'Privacy Policy',
      metaDesc: 'How Remove Metadata treats your files and your data. Your files never leave your device.',
      h1: 'Privacy Policy',
      kicker: 'Legal',
      updated: 'Last updated: December 2026',
      intro: 'This page explains, in plain language, what happens to your files and your data when you use Remove Metadata.',
      sections: [
        {
          h: 'Summary',
          paras: [
            'Your files never leave your device. Metadata removal happens entirely in your browser, on your own computer or phone. We do not send your files to any server, we do not store them, and we do not share them with anyone.',
            'We do not ask you to sign up, and we do not ask for your name, email or password. You use the tool without creating an account.',
          ],
        },
        {
          h: 'Your files stay on your device',
          paras: [
            'When you drop a file into the tool, it is read only in the memory of your own browser. The metadata is cleaned right there, on your device. The clean copy is downloaded by you, straight from your browser.',
            'We do not upload your files. We do not keep copies. We have no access to the content of your files, your photos or your documents.',
          ],
        },
        {
          h: 'What the tool does with metadata',
          paras: [
            'The tool reads the metadata of a file to show what is hidden inside it, such as camera data, location, author and dates. Then it removes the fields you chose to remove and creates a clean copy of the file.',
            'The photo pixels and the document pages do not change. Only the hidden fields are removed. The ICC colour profile of an image is kept, unless you choose to remove it.',
          ],
        },
        {
          h: 'Usage analytics',
          paras: [
            'We use Google Tag Manager, with the identifier GTM-MN4R7SQD, to measure how the site is used, for example how many pages are visited. This helps us improve the site.',
            'Usage analytics never receives your files or their content. It only records visits and general site events, as is common on free tool sites.',
          ],
        },
        {
          h: 'Contact and changes to this policy',
          paras: [
            'If you have questions about this policy, write to hello@removermetadadosonline.com.',
            'We may update this page when the site changes. The date at the top of the page shows when it was last updated.',
          ],
        },
      ],
      backLabel: 'Back to the tools',
    },
    terms: {
      metaTitle: 'Terms of Use',
      metaDesc: 'Terms of use for Remove Metadata. A free tool, no sign up, used at your own risk.',
      h1: 'Terms of Use',
      kicker: 'Legal',
      updated: 'Last updated: December 2026',
      intro: 'These terms explain the rules for using Remove Metadata. By using the site, you agree to them.',
      sections: [
        {
          h: 'What this tool is',
          paras: [
            'Remove Metadata is a free tool that removes metadata from images and PDF files, right in your browser. It also shows the metadata of a file, without changing the original file.',
            'The tool is free, with no sign up and no usage limit.',
          ],
        },
        {
          h: 'Use at your own risk',
          paras: [
            'You use the tool at your own risk. Before you clean a file, keep a copy of the original somewhere safe, in case you need it later.',
            'Metadata removal cannot be undone after the clean file is downloaded. The original file on your device is not changed, only the clean copy is created.',
          ],
        },
        {
          h: 'Your responsibility',
          paras: [
            'You are responsible for the files you put into the tool. Only use files that you have the right to use and to share.',
            'Check the clean file before you use it or send it to someone else, and confirm that it came out the way you expected.',
          ],
        },
        {
          h: 'Acceptable use',
          paras: [
            'Do not use the tool for illegal purposes. Do not use the tool to hide information in order to mislead someone, commit fraud or break the law.',
            'Do not try to break the site, overload it or access parts of it that are not public.',
          ],
        },
        {
          h: 'No warranty',
          paras: [
            'The tool is provided as is, without warranty of any kind. We do not guarantee that it will always be available, free of errors or fit for a particular purpose.',
            'We are not responsible for losses or damage caused by using the tool, including the loss of files or metadata.',
          ],
        },
        {
          h: 'Changes and contact',
          paras: [
            'We may change the tool and these terms at any time. The date at the top of the page shows when the terms were last updated.',
            'If you have questions about these terms, write to hello@removermetadadosonline.com.',
          ],
        },
      ],
      backLabel: 'Back to the tools',
    },
  },
  es: {
    privacy: {
      metaTitle: 'Política de Privacidad',
      metaDesc: 'Cómo Remove Metadata trata tus archivos y tus datos. Tus archivos nunca salen de tu dispositivo.',
      h1: 'Política de Privacidad',
      kicker: 'Legal',
      updated: 'Última actualización: diciembre de 2026',
      intro: 'Esta página explica, en lenguaje sencillo, qué pasa con tus archivos y tus datos cuando usas Remove Metadata.',
      sections: [
        {
          h: 'Resumen',
          paras: [
            'Tus archivos nunca salen de tu dispositivo. La eliminación de metadatos ocurre por completo en tu navegador, en tu propio ordenador o teléfono. No enviamos tus archivos a ningún servidor, no los guardamos y no los compartimos con nadie.',
            'No pedimos registro, y no pedimos tu nombre, tu correo ni tu contraseña. Usas la herramienta sin crear una cuenta.',
          ],
        },
        {
          h: 'Tus archivos se quedan en tu dispositivo',
          paras: [
            'Cuando sueltas un archivo en la herramienta, se lee solo en la memoria de tu propio navegador. Los metadatos se limpian ahí mismo, en tu dispositivo. La copia limpia la descargas tú, directo desde tu navegador.',
            'No subimos tus archivos. No guardamos copias. No tenemos acceso al contenido de tus archivos, tus fotos o tus documentos.',
          ],
        },
        {
          h: 'Qué hace la herramienta con los metadatos',
          paras: [
            'La herramienta lee los metadatos de un archivo para mostrar lo que está escondido en él, como datos de cámara, ubicación, autor y fechas. Luego elimina los campos que elegiste eliminar y crea una copia limpia del archivo.',
            'Los píxeles de la foto y las páginas del documento no cambian. Solo se eliminan los campos escondidos. El perfil de color ICC de una imagen se mantiene, a menos que elijas eliminarlo.',
          ],
        },
        {
          h: 'Análisis de uso',
          paras: [
            'Usamos Google Tag Manager, con el identificador GTM-MN4R7SQD, para medir cómo se usa el sitio, por ejemplo cuántas páginas se visitan. Esto nos ayuda a mejorar el sitio.',
            'El análisis de uso nunca recibe tus archivos ni su contenido. Solo registra visitas y eventos generales del sitio, como es habitual en sitios de herramientas gratuitas.',
          ],
        },
        {
          h: 'Contacto y cambios en esta política',
          paras: [
            'Si tienes dudas sobre esta política, escribe a hello@removermetadadosonline.com.',
            'Podemos actualizar esta página cuando el sitio cambie. La fecha en la parte superior muestra cuándo se actualizó por última vez.',
          ],
        },
      ],
      backLabel: 'Volver a las herramientas',
    },
    terms: {
      metaTitle: 'Términos de Uso',
      metaDesc: 'Términos de uso de Remove Metadata. Herramienta gratuita, sin registro, usada bajo tu propia responsabilidad.',
      h1: 'Términos de Uso',
      kicker: 'Legal',
      updated: 'Última actualización: diciembre de 2026',
      intro: 'Estos términos explican las reglas para usar Remove Metadata. Al usar el sitio, aceptas estos términos.',
      sections: [
        {
          h: 'Qué es esta herramienta',
          paras: [
            'Remove Metadata es una herramienta gratuita que elimina metadatos de imágenes y archivos PDF, directo en tu navegador. También muestra los metadatos de un archivo, sin cambiar el archivo original.',
            'La herramienta es gratuita, sin registro y sin límite de uso.',
          ],
        },
        {
          h: 'Uso bajo tu propia responsabilidad',
          paras: [
            'Usas la herramienta bajo tu propia responsabilidad. Antes de limpiar un archivo, guarda una copia del original en un lugar seguro, por si la necesitas después.',
            'La eliminación de metadatos no se puede deshacer después de descargar el archivo limpio. El archivo original en tu dispositivo no cambia, solo se crea la copia limpia.',
          ],
        },
        {
          h: 'Tu responsabilidad',
          paras: [
            'Tú eres responsable de los archivos que pones en la herramienta. Usa solo archivos que tengas derecho a usar y a compartir.',
            'Revisa el archivo limpio antes de usarlo o enviarlo a otra persona, y confirma que quedó como esperabas.',
          ],
        },
        {
          h: 'Uso aceptable',
          paras: [
            'No uses la herramienta para fines ilegales. No uses la herramienta para ocultar información con el fin de engañar a alguien, cometer fraude o violar la ley.',
            'No intentes romper el sitio, sobrecargarlo ni acceder a partes que no son públicas.',
          ],
        },
        {
          h: 'Sin garantía',
          paras: [
            'La herramienta se ofrece tal cual, sin garantía de ningún tipo. No garantizamos que estará siempre disponible, sin errores o adecuada para un uso concreto.',
            'No somos responsables de pérdidas o daños causados por el uso de la herramienta, incluida la pérdida de archivos o de metadatos.',
          ],
        },
        {
          h: 'Cambios y contacto',
          paras: [
            'Podemos cambiar la herramienta y estos términos en cualquier momento. La fecha en la parte superior muestra cuándo se actualizaron los términos por última vez.',
            'Si tienes dudas sobre estos términos, escribe a hello@removermetadadosonline.com.',
          ],
        },
      ],
      backLabel: 'Volver a las herramientas',
    },
  },
  fr: {
    privacy: {
      metaTitle: 'Politique de Confidentialité',
      metaDesc: 'Comment Remove Metadata traite vos fichiers et vos données. Vos fichiers ne quittent jamais votre appareil.',
      h1: 'Politique de Confidentialité',
      kicker: 'Légal',
      updated: 'Dernière mise à jour : décembre 2026',
      intro: 'Cette page explique, en langage simple, ce qui arrive à vos fichiers et à vos données quand vous utilisez Remove Metadata.',
      sections: [
        {
          h: 'Résumé',
          paras: [
            'Vos fichiers ne quittent jamais votre appareil. La suppression des métadonnées se fait entièrement dans votre navigateur, sur votre propre ordinateur ou téléphone. Nous n’envoyons vos fichiers vers aucun serveur, nous ne les conservons pas et nous ne les partageons avec personne.',
            'Nous ne demandons pas d’inscription, et nous ne demandons ni votre nom, ni votre e-mail, ni votre mot de passe. Vous utilisez l’outil sans créer de compte.',
          ],
        },
        {
          h: 'Vos fichiers restent sur votre appareil',
          paras: [
            'Quand vous déposez un fichier dans l’outil, il est lu uniquement dans la mémoire de votre propre navigateur. Les métadonnées sont nettoyées là même, sur votre appareil. La copie propre est téléchargée par vous, directement depuis votre navigateur.',
            'Nous ne téléversons pas vos fichiers. Nous ne gardons pas de copies. Nous n’avons pas accès au contenu de vos fichiers, de vos photos ou de vos documents.',
          ],
        },
        {
          h: 'Ce que l’outil fait des métadonnées',
          paras: [
            'L’outil lit les métadonnées d’un fichier pour montrer ce qui est caché dedans, comme les données d’appareil photo, la localisation, l’auteur et les dates. Ensuite, il supprime les champs que vous avez choisi de supprimer et crée une copie propre du fichier.',
            'Les pixels de la photo et les pages du document ne changent pas. Seuls les champs cachés sont supprimés. Le profil de couleur ICC d’une image est conservé, sauf si vous choisissez de le supprimer.',
          ],
        },
        {
          h: 'Analyse d’utilisation',
          paras: [
            'Nous utilisons Google Tag Manager, avec l’identifiant GTM-MN4R7SQD, pour mesurer comment le site est utilisé, par exemple combien de pages sont visitées. Cela nous aide à améliorer le site.',
            'L’analyse d’utilisation ne reçoit jamais vos fichiers ni leur contenu. Elle enregistre seulement les visites et les événements généraux du site, comme c’est l’usage sur les sites d’outils gratuits.',
          ],
        },
        {
          h: 'Contact et modifications de cette politique',
          paras: [
            'Si vous avez des questions sur cette politique, écrivez à hello@removermetadadosonline.com.',
            'Nous pouvons mettre à jour cette page quand le site change. La date en haut de la page indique quand elle a été mise à jour pour la dernière fois.',
          ],
        },
      ],
      backLabel: 'Retour aux outils',
    },
    terms: {
      metaTitle: 'Conditions d’Utilisation',
      metaDesc: 'Conditions d’utilisation de Remove Metadata. Outil gratuit, sans inscription, utilisé à vos propres risques.',
      h1: 'Conditions d’Utilisation',
      kicker: 'Légal',
      updated: 'Dernière mise à jour : décembre 2026',
      intro: 'Ces conditions expliquent les règles pour utiliser Remove Metadata. En utilisant le site, vous les acceptez.',
      sections: [
        {
          h: 'Ce qu’est cet outil',
          paras: [
            'Remove Metadata est un outil gratuit qui supprime les métadonnées des images et des fichiers PDF, directement dans votre navigateur. Il montre aussi les métadonnées d’un fichier, sans modifier le fichier d’origine.',
            'L’outil est gratuit, sans inscription et sans limite d’utilisation.',
          ],
        },
        {
          h: 'Utilisation à vos propres risques',
          paras: [
            'Vous utilisez l’outil à vos propres risques. Avant de nettoyer un fichier, gardez une copie de l’original dans un endroit sûr, au cas où vous en auriez besoin plus tard.',
            'La suppression des métadonnées ne peut pas être annulée après le téléchargement du fichier propre. Le fichier d’origine sur votre appareil n’est pas modifié, seule la copie propre est créée.',
          ],
        },
        {
          h: 'Votre responsabilité',
          paras: [
            'Vous êtes responsable des fichiers que vous placez dans l’outil. Utilisez uniquement des fichiers que vous avez le droit d’utiliser et de partager.',
            'Vérifiez le fichier propre avant de l’utiliser ou de l’envoyer à quelqu’un d’autre, et confirmez qu’il est bien comme vous l’attendiez.',
          ],
        },
        {
          h: 'Utilisation acceptable',
          paras: [
            'N’utilisez pas l’outil à des fins illégales. N’utilisez pas l’outil pour cacher des informations dans le but de tromper quelqu’un, de commettre une fraude ou d’enfreindre la loi.',
            'N’essayez pas de casser le site, de le surcharger ou d’accéder à des parties qui ne sont pas publiques.',
          ],
        },
        {
          h: 'Sans garantie',
          paras: [
            'L’outil est fourni tel quel, sans garantie d’aucune sorte. Nous ne garantissons pas qu’il sera toujours disponible, sans erreur ou adapté à un usage précis.',
            'Nous ne sommes pas responsables des pertes ou des dommages causés par l’utilisation de l’outil, y compris la perte de fichiers ou de métadonnées.',
          ],
        },
        {
          h: 'Modifications et contact',
          paras: [
            'Nous pouvons modifier l’outil et ces conditions à tout moment. La date en haut de la page indique quand les conditions ont été mises à jour pour la dernière fois.',
            'Si vous avez des questions sur ces conditions, écrivez à hello@removermetadadosonline.com.',
          ],
        },
      ],
      backLabel: 'Retour aux outils',
    },
  },
  de: {
    privacy: {
      metaTitle: 'Datenschutzerklärung',
      metaDesc: 'Wie Remove Metadata Ihre Dateien und Ihre Daten behandelt. Ihre Dateien verlassen Ihr Gerät nie.',
      h1: 'Datenschutzerklärung',
      kicker: 'Rechtliches',
      updated: 'Zuletzt aktualisiert: Dezember 2026',
      intro: 'Diese Seite erklärt in einfacher Sprache, was mit Ihren Dateien und Ihren Daten passiert, wenn Sie Remove Metadata nutzen.',
      sections: [
        {
          h: 'Zusammenfassung',
          paras: [
            'Ihre Dateien verlassen Ihr Gerät nie. Das Entfernen von Metadaten geschieht vollständig in Ihrem Browser, auf Ihrem eigenen Computer oder Telefon. Wir senden Ihre Dateien an keinen Server, wir speichern sie nicht und wir geben sie an niemanden weiter.',
            'Wir verlangen keine Anmeldung und wir fragen weder nach Ihrem Namen, noch nach Ihrer E-Mail Adresse oder Ihrem Passwort. Sie nutzen das Tool ohne ein Konto zu erstellen.',
          ],
        },
        {
          h: 'Ihre Dateien bleiben auf Ihrem Gerät',
          paras: [
            'Wenn Sie eine Datei in das Tool ziehen, wird sie nur im Speicher Ihres eigenen Browsers gelesen. Die Metadaten werden genau dort, auf Ihrem Gerät, bereinigt. Die bereinigte Kopie laden Sie selbst herunter, direkt aus Ihrem Browser.',
            'Wir laden Ihre Dateien nicht hoch. Wir behalten keine Kopien. Wir haben keinen Zugriff auf den Inhalt Ihrer Dateien, Ihrer Fotos oder Ihrer Dokumente.',
          ],
        },
        {
          h: 'Was das Tool mit Metadaten macht',
          paras: [
            'Das Tool liest die Metadaten einer Datei, um zu zeigen, was in ihr verborgen ist, zum Beispiel Kameradaten, Standort, Autor und Daten. Danach entfernt es die Felder, die Sie entfernen möchten, und erstellt eine bereinigte Kopie der Datei.',
            'Die Pixel des Fotos und die Seiten des Dokuments ändern sich nicht. Nur die verborgenen Felder werden entfernt. Das ICC Farbprofil eines Bildes bleibt erhalten, es sei denn, Sie wählen es abzuwählen.',
          ],
        },
        {
          h: 'Nutzungsanalyse',
          paras: [
            'Wir nutzen Google Tag Manager mit der Kennung GTM-MN4R7SQD, um zu messen, wie die Website genutzt wird, zum Beispiel wie viele Seiten besucht werden. Das hilft uns, die Website zu verbessern.',
            'Die Nutzungsanalyse erhält niemals Ihre Dateien oder deren Inhalt. Sie erfasst nur Besuche und allgemeine Ereignisse der Website, wie es auf kostenlosen Tool Websites üblich ist.',
          ],
        },
        {
          h: 'Kontakt und Änderungen an dieser Erklärung',
          paras: [
            'Wenn Sie Fragen zu dieser Erklärung haben, schreiben Sie an hello@removermetadadosonline.com.',
            'Wir können diese Seite aktualisieren, wenn sich die Website ändert. Das Datum oben auf der Seite zeigt, wann sie zuletzt aktualisiert wurde.',
          ],
        },
      ],
      backLabel: 'Zurück zu den Tools',
    },
    terms: {
      metaTitle: 'Nutzungsbedingungen',
      metaDesc: 'Nutzungsbedingungen für Remove Metadata. Ein kostenloses Tool, ohne Anmeldung, Nutzung auf eigene Gefahr.',
      h1: 'Nutzungsbedingungen',
      kicker: 'Rechtliches',
      updated: 'Zuletzt aktualisiert: Dezember 2026',
      intro: 'Diese Bedingungen erklären die Regeln für die Nutzung von Remove Metadata. Wer die Website nutzt, stimmt ihnen zu.',
      sections: [
        {
          h: 'Was dieses Tool ist',
          paras: [
            'Remove Metadata ist ein kostenloses Tool, das Metadaten aus Bildern und PDF Dateien entfernt, direkt in Ihrem Browser. Es zeigt auch die Metadaten einer Datei an, ohne die Originaldatei zu verändern.',
            'Das Tool ist kostenlos, ohne Anmeldung und ohne Nutzungsgrenze.',
          ],
        },
        {
          h: 'Nutzung auf eigene Gefahr',
          paras: [
            'Sie nutzen das Tool auf eigene Gefahr. Bevor Sie eine Datei bereinigen, bewahren Sie eine Kopie des Originals an einem sicheren Ort auf, falls Sie es später brauchen.',
            'Das Entfernen von Metadaten kann nach dem Herunterladen der bereinigten Datei nicht rückgängig gemacht werden. Die Originaldatei auf Ihrem Gerät wird nicht verändert, nur die bereinigte Kopie wird erstellt.',
          ],
        },
        {
          h: 'Ihre Verantwortung',
          paras: [
            'Sie sind verantwortlich für die Dateien, die Sie in das Tool geben. Nutzen Sie nur Dateien, die Sie verwenden und weitergeben dürfen.',
            'Prüfen Sie die bereinigte Datei, bevor Sie sie verwenden oder an eine andere Person senden, und bestätigen Sie, dass sie so geworden ist, wie Sie es erwartet haben.',
          ],
        },
        {
          h: 'Akzeptable Nutzung',
          paras: [
            'Nutzen Sie das Tool nicht für illegale Zwecke. Nutzen Sie das Tool nicht, um Informationen zu verbergen, um jemanden zu täuschen, Betrug zu begehen oder gegen das Gesetz zu verstoßen.',
            'Versuchen Sie nicht, die Website zu beschädigen, zu überlasten oder auf Teile zuzugreifen, die nicht öffentlich sind.',
          ],
        },
        {
          h: 'Keine Gewährleistung',
          paras: [
            'Das Tool wird so bereitgestellt, wie es ist, ohne Gewährleistung jeglicher Art. Wir garantieren nicht, dass es immer verfügbar, fehlerfrei oder für einen bestimmten Zweck geeignet ist.',
            'Wir haften nicht für Verluste oder Schäden, die durch die Nutzung des Tools entstehen, einschließlich des Verlusts von Dateien oder Metadaten.',
          ],
        },
        {
          h: 'Änderungen und Kontakt',
          paras: [
            'Wir können das Tool und diese Bedingungen jederzeit ändern. Das Datum oben auf der Seite zeigt, wann die Bedingungen zuletzt aktualisiert wurden.',
            'Wenn Sie Fragen zu diesen Bedingungen haben, schreiben Sie an hello@removermetadadosonline.com.',
          ],
        },
      ],
      backLabel: 'Zurück zu den Tools',
    },
  },
};

export function getLegal(locale: Locale): LegalPair {
  return LEGAL[locale];
}
