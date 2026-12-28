import { computed } from 'vue'
import Button from '../src/components/Button.vue'
import NotesButton from './readme/BaseButton.md?raw'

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

export const BaseButton = {
  args: {
    name: 'デフォルトのボタン',
    color: 'gray',
    size: 'wide'
  }
}

export const UniqueButton = {
  argTypes: {
    uniqueColor: { control: 'color' },
    uniqueSize: { control: 'number' }
  },
  args: {
    name: 'ユニークボタン',
    uniqueColor: '#CCC',
    uniqueSize: 200
  },
  render: (args) => ({
    components: { Button },
    setup () {
      const uniqueStyleObject = computed(() => ({
        backgroundColor: args.uniqueColor,
        width: args.uniqueSize + 'px'
      }))
      return { args, uniqueStyleObject }
    },
    template: `<Button
      :name="args.name"
      :style="uniqueStyleObject"
    />`
  })
}
