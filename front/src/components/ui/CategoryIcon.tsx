import EauIcon from "../../assets/icons/water.svg"
import AdhaIcon from "../../assets/icons/eidadha.svg"
import DeveloppementIcon from "../../assets/icons/developpement.svg"
import OrphelinsIcon from "../../assets/icons/orphans.svg"
import FitrIcon from "../../assets/icons/eidfitr.svg"
import UrgenceIcon from "../../assets/icons/emergency.svg"
import SanteIcon from "../../assets/icons/health.svg"
import FidyaIcon from "../../assets/icons/fidya.svg"
import MosqueeIcon from "../../assets/icons/mosquee.svg"
import EducationIcon from "../../assets/icons/education.svg"


export default function CategoryIcon({ type }: { type: string }) {
  const icons: Record<string, string> = {
    "Eau": EauIcon,
    "Eid Al Adha": AdhaIcon,
    "Développement": DeveloppementIcon,
    "Mosquées": MosqueeIcon,
    "Aide aux urgences": UrgenceIcon,
    "Santé": SanteIcon,
    "Eid Al Fitr": FitrIcon,
    "Orphelins": OrphelinsIcon,
    "Éducation": EducationIcon,
  };

  return (
    <span className="inline-flex items-center justify-center">
      <img src={icons[type] ?? FidyaIcon} alt="" className="w-4 h-4" />
    </span>
  );
}
