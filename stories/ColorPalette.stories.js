import ColorPalette from '../src/components/ColorPalette.vue'

export default {
  title: 'Variables',
  component: ColorPalette
}

export const Palette = () => ({
  components: { ColorPalette },
  template: '<ColorPalette />'
})
