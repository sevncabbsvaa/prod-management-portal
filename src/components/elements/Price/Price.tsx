import { formatPrice } from '../../../utils/productHelpers'

import type { PriceProps } from './types'

function Price({ value, className = '' }: PriceProps) {
  return <span className={className}>{formatPrice(value)}</span>
}

export default Price