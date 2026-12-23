import Button from '../src/components/Button.vue'
import NotesButton from './readme/BaseButton.md'

export default {
  title: 'Component/Buttons',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: NotesButton
      }
    }
  },
  argTypes: {
    name: { control: 'text' },
    color: {
      control: 'select',
      options: ['gray', 'blue']
    },
    size: {
      control: 'select',
      options: ['wide', 'large', 'small']
    }
  }
}

export const BaseButton = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Button },
  template: `<Button
    :name="name"
    :color="color"
    :size="size"
  />`
})
BaseButton.args = {
  name: 'デフォルトのボタン',
  color: 'gray',
  size: 'wide'
}

export const UniqueButton = (args, { argTypes }) => ({
  props: Object.keys(argTypes),
  components: { Button },
  computed: {
    uniqueStyleObject () {
      return {
        backgroundColor: this.uniqueColor,
        width: this.uniqueSize + 'px'
      }
    }
  },
  template: `<Button
    :name="name"
    :style="uniqueStyleObject"
  />`
})
UniqueButton.argTypes = {
  uniqueColor: { control: 'color' },
  uniqueSize: { control: 'number' }
}
UniqueButton.args = {
  name: 'ユニークボタン',
  uniqueColor: '#CCC',
  uniqueSize: 200
}
