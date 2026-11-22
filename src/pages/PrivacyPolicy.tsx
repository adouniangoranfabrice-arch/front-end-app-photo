import { Link } from 'react-router-dom'
import LegalPage, { Highlight, List, P, strong, Table, Todo, type LegalSection } from '../components/LegalPage'

// À compléter avant publication (affiché en surbrillance sur la page)
const COMPANY = '[Raison sociale]'
const CONTACT = '[adresse e-mail de contact]'
const UPDATED = '[date de mise à jour]'

const SECTIONS: LegalSection[] = [
  {
    id: 'essentiel',
    title: "L'essentiel",
    content: (
      <>
        <P>
          Photiva aide les photographes à partager leurs galeries d'événements et permet aux invités de retrouver leurs
          photos grâce à un selfie. Cette page explique, sans jargon, quelles données nous traitons, pourquoi, et comment
          vous gardez la main dessus.
        </P>
        <List
          items={[
            <>{strong('Votre selfie n’est jamais enregistré')} : il est analysé le temps de la recherche, puis effacé.</>,
            <>{strong('Aucun compte n’est demandé aux invités')}, et aucune donnée ne permet de les identifier.</>,
            <>{strong('Nous ne vendons aucune donnée')} et n'affichons aucune publicité.</>,
            <>{strong('La reconnaissance faciale fonctionne sur nos propres serveurs')} : aucun service externe d'analyse de visages n'est utilisé.</>,
            <>{strong('Tout se supprime')} : quand une photo ou un événement est supprimé, les visages détectés le sont aussi.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'responsable',
    title: 'Responsable du traitement',
    content: (
      <>
        <P>
          Le responsable du traitement est <Todo>{COMPANY}</Todo>, <Todo>[forme juridique]</Todo>, immatriculée sous le
          numéro <Todo>[RCCM]</Todo>, dont le siège est situé à <Todo>[adresse, Abidjan, Côte d'Ivoire]</Todo>.
        </P>
        <P>
          Pour toute question sur vos données : <Todo>{CONTACT}</Todo>.
        </P>
        <P>
          Les photographes restent responsables des photos qu'ils publient et de l'information des personnes
          photographiées (voir <Link to="/conditions-utilisation#contenus" className="text-brand-400 underline-offset-4 hover:underline">conditions d'utilisation</Link>).
          Photiva agit alors comme prestataire technique pour leur compte.
        </P>
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Données que nous traitons',
    content: (
      <>
        <Table
          head={['Qui', 'Données', 'Origine']}
          rows={[
            [
              'Photographes',
              'Prénom, nom, e-mail, mot de passe (haché, jamais lisible), et si renseignés : téléphone, ville, entreprise, site web, présentation',
              'Formulaire d’inscription et profil',
            ],
            [
              'Photographes',
              'Événements (nom, type, date, lieu, photo de couverture) et photos (fichier, nom, taille, dimensions)',
              'Imports depuis le tableau de bord',
            ],
            [
              'Personnes photographiées',
              'Position de chaque visage sur la photo et son empreinte numérique (512 nombres)',
              'Analyse automatique des photos importées',
            ],
            [
              'Invités',
              'Selfie (traité en mémoire, non conservé). Nombre de recherches et de photos téléchargées par événement, sans identifiant',
              'Galerie publique',
            ],
            [
              'Photographes, administrateurs',
              'Journal d’activité : action effectuée, date, adresse IP, navigateur',
              'Connexions et actions dans l’application',
            ],
          ]}
        />
        <P>
          Nous ne collectons ni données bancaires (aucun paiement en ligne pour le moment), ni données de localisation,
          ni contacts du téléphone.
        </P>
      </>
    ),
  },
  {
    id: 'reconnaissance-faciale',
    title: 'Reconnaissance faciale',
    content: (
      <>
        <Highlight>
          <strong className="font-semibold text-ink-50">Une empreinte faciale n'est pas une photo.</strong> C'est une
          suite de 512 nombres qui décrit les traits d'un visage. Elle permet de comparer deux visages, mais pas de
          reconstituer l'image.
        </Highlight>
        <List
          items={[
            <>
              {strong('À l’import.')} Chaque photo est analysée : les visages sont détectés (un visage n'est retenu que si la
              détection est suffisamment sûre) et une empreinte est calculée pour chacun.
            </>,
            <>
              {strong('Pendant une recherche.')} Le selfie de l'invité est converti en empreinte, comparée uniquement aux
              visages {strong('du même événement')}. Les photos au-dessus d'un seuil de ressemblance sont affichées. Le
              selfie et son empreinte sont ensuite effacés.
            </>,
            <>
              {strong('Aucune identification.')} Les empreintes ne sont reliées à aucun nom ni à aucun compte. Elles ne
              servent jamais à rechercher une personne d'un événement à l'autre, ni à constituer un fichier de personnes.
            </>,
            <>
              {strong('Suppression.')} Les empreintes sont supprimées définitivement avec la photo ou l'événement. Toute
              personne peut demander le retrait de son empreinte ou d'une photo (voir{' '}
              <a href="#vos-droits" className="text-brand-400 underline-offset-4 hover:underline">vos droits</a>).
            </>,
            <>
              {strong('Cadre légal.')} Ces données biométriques sont traitées conformément à la loi n° 2013-450 et aux
              formalités prévues auprès de l'ARTCI (<Todo>[référence de la déclaration ou de l'autorisation ARTCI]</Todo>).
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'finalites',
    title: 'Pourquoi nous les utilisons',
    content: (
      <Table
        head={['Finalité', 'Base légale']}
        rows={[
          ['Créer et gérer le compte photographe, publier les galeries', 'Exécution du contrat (conditions d’utilisation)'],
          ['Permettre la recherche par selfie', 'Consentement de l’invité, qui choisit de lancer la recherche'],
          ['Fournir des statistiques aux photographes (recherches, téléchargements)', 'Intérêt légitime, données anonymes'],
          ['Sécuriser la plateforme, prévenir les abus', 'Intérêt légitime'],
          ['Répondre aux demandes des autorités', 'Obligation légale'],
        ]}
      />
    ),
  },
  {
    id: 'destinataires',
    title: 'Qui y a accès',
    content: (
      <>
        <List
          items={[
            <>{strong('Le photographe')} : ses propres événements, photos et statistiques. Il ne voit jamais les selfies des invités.</>,
            <>{strong('Les invités')} : les photos des galeries publiques dont ils ont le lien.</>,
            <>{strong('Les administrateurs Photiva')} : les données nécessaires au bon fonctionnement et à la sécurité du service.</>,
            <>{strong('Nos prestataires techniques')}, uniquement pour héberger le service :</>,
          ]}
        />
        <Table
          head={['Prestataire', 'Rôle']}
          rows={[
            [<Todo>MongoDB Atlas</Todo>, 'Base de données (comptes, événements, empreintes faciales, statistiques)'],
            [<Todo>Cloudinary</Todo>, 'Stockage et affichage des photos'],
            [<Todo>Render</Todo>, 'Serveur de l’application, y compris l’analyse des visages'],
            [<Todo>Vercel</Todo>, 'Hébergement du site web'],
          ]}
        />
        <P>
          Certains de ces prestataires peuvent stocker des données hors de Côte d'Ivoire. Nous les choisissons pour leurs
          garanties de sécurité et encadrons ces transferts conformément à la loi n° 2013-450.
        </P>
      </>
    ),
  },
  {
    id: 'conservation',
    title: 'Combien de temps nous les gardons',
    content: (
      <Table
        head={['Données', 'Durée']}
        rows={[
          ['Selfie de l’invité', 'Aucune conservation : effacé après la recherche'],
          ['Compte photographe', <>Tant que le compte est actif, puis suppression <Todo>30 jours</Todo> après sa clôture</>],
          ['Photos et empreintes faciales', 'Jusqu’à leur suppression par le photographe (ou la clôture du compte)'],
          ['Statistiques de recherches et de téléchargements', 'Tant que l’événement existe'],
          ['Journal d’activité', <Todo>12 mois</Todo>],
        ]}
      />
    ),
  },
  {
    id: 'securite',
    title: 'Sécurité',
    content: (
      <List
        items={[
          'Tous les échanges passent par une connexion chiffrée (https).',
          'Les mots de passe sont hachés avec bcrypt : personne, pas même notre équipe, ne peut les lire.',
          "L'accès au tableau de bord nécessite une session de connexion limitée dans le temps, et chaque rôle (photographe, administrateur) n'accède qu'à ce qui le concerne.",
          'Le selfie est traité en mémoire et n’est jamais écrit sur un disque.',
          'Les empreintes faciales ne quittent jamais le serveur : la galerie ne reçoit que la liste des photos correspondantes.',
        ]}
      />
    ),
  },
  {
    id: 'vos-droits',
    title: 'Vos droits',
    content: (
      <>
        <P>Conformément à la loi n° 2013-450, vous disposez des droits suivants sur vos données :</P>
        <List
          items={[
            <>{strong('Accès')} : savoir quelles données vous concernent.</>,
            <>{strong('Rectification')} : corriger des informations inexactes.</>,
            <>{strong('Opposition et suppression')} : demander le retrait d'une photo où vous apparaissez, ou de votre empreinte faciale.</>,
            <>{strong('Retrait du consentement')} : il suffit de ne plus utiliser la recherche par selfie ; rien n'est conservé.</>,
          ]}
        />
        <P>
          Pour exercer ces droits, écrivez à <Todo>{CONTACT}</Todo> en précisant votre demande et, s'il s'agit d'une
          photo, le lien de la galerie. Nous répondons sous <Todo>30 jours</Todo>. Vous pouvez aussi vous adresser
          directement au photographe de l'événement.
        </P>
        <P>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l'{strong('ARTCI')} (Autorité de
          Régulation des Télécommunications/TIC de Côte d'Ivoire).
        </P>
      </>
    ),
  },
  {
    id: 'mineurs',
    title: 'Mineurs',
    content: (
      <P>
        La création d'un compte photographe est réservée aux personnes majeures. Les photos d'enfants (baptêmes,
        anniversaires…) ne doivent être publiées qu'avec l'accord de leurs parents. Un parent peut demander à tout moment
        le retrait d'une photo ou de l'empreinte faciale de son enfant.
      </P>
    ),
  },
  {
    id: 'navigateur',
    title: 'Cookies et stockage du navigateur',
    content: (
      <>
        <P>
          Photiva n'utilise {strong('aucun cookie publicitaire ni outil de suivi')}. Seules quelques informations
          techniques sont gardées dans votre navigateur :
        </P>
        <Table
          head={['Élément', 'Rôle', 'Qui']}
          rows={[
            ['Jeton de connexion', 'Vous garder connecté à votre tableau de bord', 'Photographes, administrateurs'],
            ['Rôle du compte', 'Afficher le bon tableau de bord', 'Photographes, administrateurs'],
            ['Thème (clair / sombre)', 'Se souvenir de votre préférence d’affichage', 'Tous'],
          ]}
        />
        <P>Ces informations sont effacées à la déconnexion, ou en vidant les données du site dans votre navigateur.</P>
      </>
    ),
  },
  {
    id: 'modifications',
    title: 'Modifications',
    content: (
      <P>
        Nous pouvons faire évoluer cette politique, par exemple à l'arrivée d'une nouvelle fonctionnalité. La date de
        mise à jour figure en haut de la page ; en cas de changement important, les photographes sont prévenus par e-mail
        ou dans leur tableau de bord.
      </P>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPage
      documentTitle="Politique de confidentialité"
      kicker="Vos données"
      title="Politique de confidentialité"
      intro="Ce que nous faisons de vos données, et surtout ce que nous n'en faisons pas. En particulier pour la recherche par selfie."
      updated={<Todo>{UPDATED}</Todo>}
      sections={SECTIONS}
      contact={
        <>
          <p className="font-body font-semibold text-ink-50">Une question sur vos données ?</p>
          <p className="mt-1 text-sm text-ink-400">
            Écrivez-nous à <Todo>{CONTACT}</Todo>. Consultez aussi nos{' '}
            <Link to="/conditions-utilisation" className="text-brand-400 underline-offset-4 hover:underline">conditions d'utilisation</Link>.
          </p>
        </>
      }
    />
  )
}
