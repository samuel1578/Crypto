'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import MotionEngine from './motion-engine'

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <MotionEngine />
      {children}
    </MotionConfig>
  )
}
