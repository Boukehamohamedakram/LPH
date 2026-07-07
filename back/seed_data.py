import os
import django
import sys

# Setup Django
sys.path.insert(0, '.')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from associations.models import Association, DomaineIntervention, Territoire
from articles.models import Article
from faq.models import FAQAssociation, FAQZakat
from django.contrib.auth.models import User
from django.utils.text import slugify

print("Seeding data...")

# --- Territoires ---
pays = ["France", "Algerie", "Maroc", "Tunisie", "Senegal", "Mali", "Mauritanie"]
territoires = []
for p in pays:
    t, _ = Territoire.objects.get_or_create(name=p)
    territoires.append(t)
print(f"{len(territoires)} territories created")

# --- Domaines d'intervention ---
domaines_noms = ["Education", "Sante", "Alimentation", "Eau potable", "Refugies", "Orphelins", "Construction"]
domaines = []
for d in domaines_noms:
    obj, _ = DomaineIntervention.objects.get_or_create(name=d)
    domaines.append(obj)
print(f"{len(domaines)} domains created")

# --- Associations ---
associations_data = [
    {
        "nom": "Secours Islamique France",
        "description": "Organisation humanitaire internationale d'aide au développement et de secours d'urgence.",
        "site_url": "https://www.secours-islamique.org",
        "lieu": "Clichy",
        "domaine": "Alimentation",
        "territoires": ["France", "Mali", "Sénégal"],
        "pays_intervention": 3,
        "fondee": "1986-01-01",
        "partenaire_depuis": "1990-01-01",
        "recu_fiscal": True,
    },
    {
        "nom": "Association Musulmane de Bienfaisance",
        "description": "Aide aux familles démunies, distribution alimentaire et soutien scolaire.",
        "site_url": "https://www.amb-france.org",
        "lieu": "Paris",
        "domaine": "Éducation",
        "territoires": ["France", "Maroc", "Algérie"],
        "pays_intervention": 3,
        "fondee": "2002-01-01",
        "partenaire_depuis": "2005-01-01",
        "recu_fiscal": False,
    },
    {
        "nom": "Fondation Al-Khair",
        "description": "Soutien aux orphelins et construction d'écoles dans les pays en développement.",
        "site_url": "https://www.fondation-alkhair.org",
        "lieu": "Lyon",
        "domaine": "Orphelins",
        "territoires": ["Algérie", "Mali", "Mauritanie"],
        "pays_intervention": 3,
        "fondee": "1998-01-01",
        "partenaire_depuis": "2001-01-01",
        "recu_fiscal": True,
    },
    {
        "nom": "Human Appeal France",
        "description": "Aide humanitaire d'urgence et programmes de développement durable.",
        "site_url": "https://www.humanappeal.fr",
        "lieu": "Lille",
        "domaine": "Santé",
        "territoires": ["Tunisie", "Sénégal", "Mali"],
        "pays_intervention": 3,
        "fondee": "2010-01-01",
        "partenaire_depuis": "2013-01-01",
        "recu_fiscal": False,
    },
    {
        "nom": "Chemin du Savoir",
        "description": "Financement de bourses scolaires et construction d'écoles pour enfants défavorisés.",
        "site_url": "https://www.chemindustsavoir.org",
        "lieu": "Bordeaux",
        "domaine": "Éducation",
        "territoires": ["Maroc", "Sénégal"],
        "pays_intervention": 2,
        "fondee": "2005-01-01",
        "partenaire_depuis": "2008-01-01",
        "recu_fiscal": True,
    },
]

for data in associations_data:
    domaine, _ = DomaineIntervention.objects.get_or_create(name=data["domaine"])
    assoc, created = Association.objects.get_or_create(
        nom=data["nom"],
        defaults={
            "description": data["description"],
            "site_url": data["site_url"],
            "lieu": data["lieu"],
            "domaine_intervention": domaine,
            "pays_intervention": data["pays_intervention"],
            "fondee": data["fondee"],
            "partenaire_depuis": data["partenaire_depuis"],
            "recu_fiscal": data["recu_fiscal"],
        }
    )
    if created:
        for territory_name in data["territoires"]:
            territory, _ = Territoire.objects.get_or_create(name=territory_name)
            assoc.territoires.add(territory)
        assoc.save()

print(f"{len(associations_data)} associations created")

# --- FAQ Zakat ---
faq_zakat_data = [
    ("Qu'est-ce que la Zakat ?", "La Zakat est le troisième pilier de l'Islam. C'est une aumône obligatoire que tout musulman possédant un minimum de richesse (nissab) doit verser annuellement."),
    ("Qui est obligé de payer la Zakat ?", "Tout musulman adulte, libre, sain d'esprit, possédant le nissab depuis une année lunaire complète (hawl) est tenu de payer la Zakat."),
    ("Quel est le nissab ?", "Le nissab est le seuil minimum de richesse. Il correspond à 85g d'or ou 595g d'argent. Si votre patrimoine dépasse ce seuil après un an, vous devez payer la Zakat."),
    ("Quel est le taux de la Zakat ?", "Le taux standard de la Zakat est de 2,5% de la valeur totale des biens zakatable détenus pendant une année lunaire complète."),
    ("Sur quels biens porte la Zakat ?", "La Zakat s'applique sur l'argent liquide, l'épargne, les investissements, les marchandises commerciales, l'or et l'argent, ainsi que les revenus agricoles et le bétail."),
    ("Peut-on donner sa Zakat à n'importe qui ?", "Non. La Zakat doit être donnée aux 8 catégories mentionnées dans le Coran : les pauvres, les nécessiteux, les collecteurs, les nouveaux convertis, les esclaves, les endettés, les combattants pour Allah, et les voyageurs."),
]

for question, reponse in faq_zakat_data:
    FAQZakat.objects.get_or_create(question=question, defaults={"reponse": reponse})
print(f"{len(faq_zakat_data)} FAQ Zakat created")

# --- FAQ Associations ---
faq_assoc_data = [
    ("Comment choisir une association pour ma Zakat ?", "Vérifiez que l'association est reconnue, transparente dans sa gestion et qu'elle opère dans les catégories éligibles à la Zakat selon la charia."),
    ("Les associations listées sont-elles fiables ?", "Toutes les associations présentes sur notre plateforme ont été vérifiées. Elles sont légalement enregistrées et publient des rapports financiers annuels."),
    ("Puis-je déduire ma Zakat de mes impôts ?", "En France, les dons aux associations reconnues d'utilité publique sont déductibles à hauteur de 66% du montant dans la limite de 20% du revenu imposable."),
    ("Comment ma Zakat est-elle utilisée ?", "Chaque association précise l'utilisation des fonds. Vous pouvez consulter leurs rapports d'activité directement sur leurs sites officiels."),
]

for question, reponse in faq_assoc_data:
    FAQAssociation.objects.get_or_create(question=question, defaults={"reponse": reponse})
print(f"{len(faq_assoc_data)} FAQ Associations created")

# --- Articles ---
articles_data = [
    {
        "titre": "Comment calculer sa Zakat sur l'épargne ?",
        "contenu": "La Zakat sur l'épargne est l'une des formes les plus courantes de cette obligation islamique. Pour la calculer correctement, vous devez d'abord déterminer la valeur totale de votre épargne au moment du calcul, vérifier qu'elle dépasse le nissab, et appliquer le taux de 2,5%. Il est important de prendre en compte tous vos comptes bancaires, placements et liquidités disponibles. La Zakat doit être calculée sur une base annuelle en suivant le calendrier lunaire islamique.",
        "resume": "Guide complet pour calculer votre Zakat sur l'épargne et les liquidités.",
    },
    {
        "titre": "La Zakat al-Fitr : règles et montant",
        "contenu": "La Zakat al-Fitr est une forme particulière de Zakat versée avant la prière de l'Aïd al-Fitr. Contrairement à la Zakat annuelle, elle est obligatoire pour chaque membre du foyer musulman, y compris les enfants. Son montant correspond à environ 2,5 kg de nourriture de base ou son équivalent en argent. Elle doit être versée avant la prière de l'Aïd pour bénéficier à ceux dans le besoin pendant la fête.",
        "resume": "Tout savoir sur la Zakat al-Fitr, son montant et les règles à respecter.",
    },
    {
        "titre": "5 associations humanitaires pour votre Zakat en 2025",
        "contenu": "Choisir la bonne association pour verser sa Zakat est une décision importante. Voici une sélection d'associations sérieuses et transparentes qui opèrent dans les domaines éligibles à la Zakat. Ces organisations travaillent auprès des populations les plus vulnérables à travers le monde, notamment en Afrique, au Moyen-Orient et en Asie du Sud-Est. Elles publient des rapports financiers annuels et sont reconnues pour leur efficacité sur le terrain.",
        "resume": "Sélection des meilleures associations pour verser votre Zakat cette année.",
    },
]

for a in articles_data:
    Article.objects.get_or_create(
        titre=a["titre"],
        defaults={
            "contenu": a["contenu"],
            "resume": a.get("resume", ""),
            "publie": True,
        }
    )
print(f"{len(articles_data)} articles created")

print("\nSeed finished successfully!")
print("Open http://localhost:8000/admin to verify the data.")
