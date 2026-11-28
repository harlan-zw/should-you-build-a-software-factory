import antfu from '@antfu/eslint-config'

export default antfu({
  type: 'app',
  vue: true,
  typescript: true,
  ignores: ['.nuxt', '.output', 'dist'],
  rules: {
    'no-use-before-define': 'off',
    'ts/explicit-function-return-type': 'off',
  },
})
