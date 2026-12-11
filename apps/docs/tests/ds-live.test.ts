import { describe, expect, it } from 'vitest'
import { sliderPlugins } from '@/lib/ds-live'

describe('ds-live: the docs start the slider examples from their HTML', () => {
  it('loads pagination for the dots slot and arrows for the arrows slot, and nothing for a missing slot', () => {
    expect(sliderPlugins({ dots: true, arrows: true })).toEqual(['pagination', 'arrows'])
    expect(sliderPlugins({ dots: false, arrows: true })).toEqual(['arrows'])
    expect(sliderPlugins({ dots: true, arrows: false })).toEqual(['pagination'])
    expect(sliderPlugins({ dots: false, arrows: false })).toEqual([])
  })
})
