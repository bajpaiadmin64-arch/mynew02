import type { ResumeData, Customization } from '../../../types/resume'
import ExecutiveTemplate from './ExecutiveTemplate'
import ModernTemplate from './ModernTemplate'
import MinimalTemplate from './MinimalTemplate'
import CorporateTemplate from './CorporateTemplate'
import ElegantTemplate from './ElegantTemplate'
import CreativeTemplate from './CreativeTemplate'
import ProfessionalTemplate from './ProfessionalTemplate'
import AtsTemplate from './AtsTemplate'
import StudentTemplate from './StudentTemplate'
import TechTemplate from './TechTemplate'
import MinimalBlackTemplate from './MinimalBlackTemplate'
import NavyExecutiveTemplate from './NavyExecutiveTemplate'
import ModernProfessionalTemplate from './ModernProfessionalTemplate'
import BusinessExecutiveTemplate from './BusinessExecutiveTemplate'
import FreshGraduateTemplate from './FreshGraduateTemplate'

export interface TemplateProps {
  data: ResumeData
  customization: Customization
}

export const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<TemplateProps>> = {
  executive: ExecutiveTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  corporate: CorporateTemplate,
  elegant: ElegantTemplate,
  creative: CreativeTemplate,
  professional: ProfessionalTemplate,
  ats: AtsTemplate,
  student: StudentTemplate,
  tech: TechTemplate,
  'minimal-black': MinimalBlackTemplate,
  'navy-executive': NavyExecutiveTemplate,
  'modern-professional': ModernProfessionalTemplate,
  'business-executive': BusinessExecutiveTemplate,
  'fresh-graduate': FreshGraduateTemplate,
}

export function getTemplateComponent(id: string): React.ComponentType<TemplateProps> {
  return TEMPLATE_COMPONENTS[id] ?? ModernTemplate
}
