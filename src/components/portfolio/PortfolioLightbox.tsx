'use client'

import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

type PortfolioLightboxProps = {
  open: boolean
  close: () => void
  slides: { src: string; title?: string }[]
}

export default function PortfolioLightbox({
  open,
  close,
  slides,
}: PortfolioLightboxProps) {
  return <Lightbox open={open} close={close} slides={slides} />
}
