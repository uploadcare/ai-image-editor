// Used by the plugin's `declare module` block, which the bundled types can only resolve if it's exported here.
export type { AiImageEditorLocale } from './shared/i18n';
export {
  type AiEditorActivityParams,
  type AiImageEditorPluginConfig,
  AiImageEditorPlugin,
  aspectRatiosFromCropPreset,
} from './widgets/ai-image-editor-plugin';
