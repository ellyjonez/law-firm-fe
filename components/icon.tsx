import { Icon, IconProps } from '@chakra-ui/react'
import { IconType } from 'react-icons'

interface GeneralIconProps extends IconProps {
  icon: IconType;
}

export const GeneralIcon: React.FC<GeneralIconProps> = ({ icon, ...props }) => (
  <Icon as={icon} {...props} />
)
