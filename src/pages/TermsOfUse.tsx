import { Link } from 'react-router-dom'
import LegalPage, { Highlight, List, P, strong, Table, Todo, type LegalSection } from '../components/LegalPage'

// À compléter avant publication (affiché en surbrillance sur la page)
const COMPANY = '[Raison sociale]'
const CONTACT = '[adresse e-mail de contact]'
const UPDATED = '[date de mise à jour]'

const SECTIONS: LegalSection[] = [
  {
    id: 'presentation',
    title: 'Présentation',
    content: (
      <>
        <P>
          Photiva est une plateforme en ligne éditée par <Todo>{COMPANY}</Todo>, <Todo>[forme juridique]</Todo>,
          immatriculée sous le numéro <Todo>[RCCM]</Todo>, dont le siège est situé à{' '}
          <Todo>[adresse, Abidjan, Côte d'Ivoire]</Todo> (ci-après « Photiva » ou « nous »).
        </P>
        <P>
          Photiva permet aux photographes de publier les photos de leurs événements dans des galeries en ligne, et
          aux invités de retrouver les photos sur lesquelles ils apparaissent grâce à une recherche par selfie.
        </P>
        <P>
          Contact : <Todo>{CONTACT}</Todo>
        </P>
      </>
    ),
  },
  {
    id: 'acceptation',
    title: 'Acceptation des conditions',
    content: (
      <P>
        L'utilisation de Photiva implique l'acceptation pleine et entière des présentes conditions : en créant un
        compte pour les photographes, en consultant une galerie ou en utilisant la recherche par selfie pour les
        invités. Si vous n'acceptez pas ces conditions, n'utilisez pas le service.
      </P>
    ),
  },
  {
    id: 'utilisateurs',
    title: 'Les utilisateurs',
    content: (
      <List
        items={[
          <>{strong('Photographe')} : professionnel ou amateur qui crée un compte pour publier des événements et des photos.</>,
          <>{strong('Invité')} : toute personne qui consulte une galerie publique à partir d'un lien ou d'un QR code, sans compte.</>,
          <>{strong('Administrateur')} : membre de l'équipe Photiva chargé du bon fonctionnement de la plateforme.</>,
        ]}
      />
    ),
  },
  {
    id: 'compte',
    title: 'Compte photographe',
    content: (
      <List
        items={[
          "Le photographe fournit des informations exactes et à jour (nom, prénom, e-mail, et le cas échéant téléphone, ville et entreprise).",
          'Il est responsable de la confidentialité de son mot de passe et de toute activité réalisée depuis son compte.',
          "Photiva peut suspendre ou désactiver un compte en cas de manquement aux présentes conditions, d'usage frauduleux ou de contenu illicite.",
        ]}
      />
    ),
  },
  {
    id: 'contenus',
    title: 'Contenus publiés par les photographes',
    content: (
      <List
        items={[
          <>
            {strong('Droits sur les photos.')} Le photographe déclare être l'auteur des photos publiées ou détenir les
            droits nécessaires. Il en reste seul propriétaire : Photiva ne revendique aucun droit dessus.
          </>,
          <>
            {strong('Licence accordée à Photiva.')} Pour la seule durée de la publication, le photographe autorise
            Photiva à héberger, redimensionner, afficher et transmettre ses photos aux invités, uniquement pour le
            fonctionnement du service.
          </>,
          <>
            {strong("Droit à l'image.")} Le photographe s'engage à avoir informé les personnes photographiées et
            l'organisateur de l'événement de la publication des photos et de la recherche par visage, et à avoir obtenu
            leur accord lorsque c'est nécessaire.
          </>,
          <>
            {strong('Contenus interdits')} : contenus illicites, violents, pornographiques, diffamatoires, portant
            atteinte à la dignité ou à la vie privée, ou photos de mineurs sans l'accord de leurs représentants légaux.
          </>,
          <>
            {strong('Visibilité.')} Chaque événement peut être public (accessible à toute personne disposant du lien) ou
            privé. Le photographe peut supprimer à tout moment une photo ou un événement entier.
          </>,
        ]}
      />
    ),
  },
  {
    id: 'invites',
    title: 'Utilisation par les invités',
    content: (
      <List
        items={[
          <>L'invité peut consulter la galerie et télécharger les photos pour un {strong('usage personnel et privé')}.</>,
          'Toute utilisation commerciale, revente ou republication des photos nécessite l’accord du photographe.',
          <>L'invité s'engage à n'utiliser la recherche par selfie {strong('que pour son propre visage')}, ou avec l'accord de la personne concernée.</>,
        ]}
      />
    ),
  },
  {
    id: 'selfie',
    title: 'Recherche par selfie',
    content: (
      <>
        <Highlight>
          <strong className="font-semibold text-ink-50">Votre selfie n'est jamais conservé.</strong> Il sert
            uniquement le temps de la recherche, puis il est effacé. Il n'est ni enregistré, ni associé à votre identité.
        </Highlight>
        <List
          items={[
            <>
              {strong('Fonctionnement.')} À l'import des photos, Photiva détecte les visages et calcule pour chacun une
              empreinte numérique : une suite de nombres qui ne permet pas de reconstituer l'image du visage. Le selfie de
              l'invité est converti de la même façon, puis comparé aux empreintes de l'événement.
            </>,
            <>
              {strong('Empreintes des photos.')} Elles sont conservées tant que la photo est en ligne et supprimées
              définitivement avec la photo ou l'événement.
            </>,
            <>
              {strong('Fiabilité.')} La recherche est automatique et peut se tromper (photos manquées ou photos d'une autre
              personne). La galerie complète reste toujours accessible.
            </>,
            <>
              {strong('Opposition.')} Toute personne photographiée peut demander le retrait d'une photo ou de son
              empreinte faciale auprès du photographe ou de Photiva (voir <a href="#signalement" className="text-brand-400 underline-offset-4 hover:underline">Signalement</a>).
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'donnees',
    title: 'Données personnelles',
    content: (
      <>
        <P>
          Photiva traite les données personnelles conformément à la{' '}
          {strong('loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel')} en
          Côte d'Ivoire.
        </P>

        <Table
          head={['Données', 'Personnes', 'Finalité']}
          rows={[
            ['Nom, prénom, e-mail, mot de passe chiffré, téléphone, ville, entreprise', 'Photographes', 'Gestion du compte'],
            ['Photos et empreintes faciales', 'Personnes photographiées', 'Galerie et recherche par selfie'],
            ['Nombre de recherches et de téléchargements par événement', 'Invités (anonyme)', 'Statistiques pour le photographe'],
            ['Journaux de connexion (date, adresse IP, navigateur)', 'Photographes, administrateurs', 'Sécurité'],
          ]}
        />

        <List
          items={[
            <>
              {strong('Hébergement.')} Les données sont hébergées par des prestataires techniques (
              <Todo>MongoDB Atlas, Cloudinary, Render, Vercel</Todo>), dont certains peuvent les stocker hors de Côte
              d'Ivoire, avec des garanties de sécurité adaptées.
            </>,
            <>
              {strong('Conservation.')} Les données du compte sont conservées tant que le compte est actif. Les photos et
              empreintes faciales le sont jusqu'à leur suppression par le photographe. Les journaux de connexion sont
              conservés <Todo>12 mois</Todo>.
            </>,
            <>
              {strong('Vos droits.')} Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression
              de vos données, en écrivant à <Todo>{CONTACT}</Todo>. Vous pouvez également saisir l'ARTCI (Autorité de
              Régulation des Télécommunications/TIC de Côte d'Ivoire).
            </>,
            "Photiva ne vend aucune donnée personnelle et n'utilise pas les empreintes faciales à d'autres fins que la recherche dans la galerie de l'événement concerné.",
          ]}
        />
      </>
    ),
  },
  {
    id: 'tarifs',
    title: 'Offres et tarifs',
    content: (
      <List
        items={[
          <>
            Photiva propose une offre gratuite (Découverte) et des offres payantes (Pro, Studio), décrites sur la{' '}
            <Link to="/#pricing" className="text-brand-400 underline-offset-4 hover:underline">page Tarifs</Link>.
          </>,
          <>Les prix sont indiqués en francs CFA. Photiva peut les modifier en prévenant les photographes <Todo>30 jours</Todo> à l'avance.</>,
          <Todo>Conditions de paiement, de renouvellement et de résiliation à compléter lors de la mise en place du paiement.</Todo>,
        ]}
      />
    ),
  },
  {
    id: 'signalement',
    title: 'Signalement et retrait de contenu',
    content: (
      <P>
        Toute personne peut signaler un contenu illicite ou demander le retrait d'une photo la concernant en écrivant à{' '}
        <Todo>{CONTACT}</Todo>, en précisant le lien de la galerie et la photo concernée. Photiva s'engage à traiter la
        demande dans un délai raisonnable et peut retirer le contenu sans préavis.
      </P>
    ),
  },
  {
    id: 'responsabilite',
    title: 'Disponibilité et responsabilité',
    content: (
      <List
        items={[
          "Photiva s'efforce d'assurer l'accès au service en continu, sans pouvoir le garantir : des interruptions peuvent survenir (maintenance, panne, hébergeur).",
          <>Il appartient au photographe de {strong('conserver ses propres copies')} de ses photos : Photiva n'est pas un service de sauvegarde.</>,
          "Photiva n'est pas responsable des contenus publiés par les photographes, de l'usage que les invités font des photos téléchargées, ni des erreurs de la reconnaissance faciale.",
        ]}
      />
    ),
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    content: (
      <P>
        Le nom Photiva, le logo, le design et le code de la plateforme sont la propriété de <Todo>{COMPANY}</Todo>.
        Toute reproduction sans autorisation est interdite.
      </P>
    ),
  },
  {
    id: 'modification',
    title: 'Modification des conditions',
    content: (
      <P>
        Photiva peut modifier les présentes conditions. Les photographes en sont informés par e-mail ou dans leur
        tableau de bord. La poursuite de l'utilisation du service vaut acceptation des nouvelles conditions.
      </P>
    ),
  },
  {
    id: 'droit',
    title: 'Droit applicable et litiges',
    content: (
      <P>
        Les présentes conditions sont soumises au {strong('droit ivoirien')}. En cas de litige, les parties recherchent
        d'abord une solution amiable ; à défaut, les tribunaux compétents d'{strong('Abidjan')} seront saisis.
      </P>
    ),
  },
]

export default function TermsOfUse() {
  return (
    <LegalPage
      documentTitle="Conditions d'utilisation"
      title="Conditions générales d'utilisation"
      intro="Les règles du jeu, écrites simplement : ce que vous pouvez faire sur Photiva, ce que nous faisons de vos photos et de vos données, et vos droits."
      updated={<Todo>{UPDATED}</Todo>}
      sections={SECTIONS}
      contact={
        <>
          <p className="font-body font-semibold text-ink-50">Une question sur ces conditions ?</p>
          <p className="mt-1 text-sm text-ink-400">
            Écrivez-nous à <Todo>{CONTACT}</Todo>, nous vous répondrons rapidement. Pour vos données personnelles, voir aussi la{' '}
            <Link to="/confidentialite" className="text-brand-400 underline-offset-4 hover:underline">politique de confidentialité</Link>.
          </p>
        </>
      }
    />
  )
}
