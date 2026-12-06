import { mediaSource, storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { hasConfiguredMediaStorage, mediaStorageRequiredReason } from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  mediaSources: Value.multiselect({
    name: i18n('Media Storage'),
    description: i18n(
      '- FileBrowser Quantum: mounted at /mnt/filebrowser\n- NextExplorer: mounted at /mnt/nextexplorer\nSelect the same storage Sonarr and Radarr use.',
    ),
    values: {
      filebrowser: i18n('FileBrowser Quantum'),
      nextexplorer: i18n('NextExplorer'),
    } satisfies Record<(typeof mediaSource.options)[number], string>,
    default: [],
  }),
})

export const mediaStorage = sdk.Action.withInput(
  'media-storage',

  async () => ({
    name: i18n('Media Storage'),
    description: i18n(
      'Choose which file managers hold the TV and movie libraries Bazarr adds subtitles to. Each one is mounted read-write at the same path Sonarr and Radarr use, and changing the selection restarts Bazarr. Shared volumes are not chosen here: give Bazarr access to one in StartOS and it is mounted at /mnt/volumes/<volume name>.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({
    mediaSources: (await storeJson.read((s) => s.mediaSources).once()) ?? [],
  }),

  async ({ effects, input: { mediaSources } }) => {
    const grants = await sdk.getSharedVolumes(effects).once()
    if (!hasConfiguredMediaStorage(mediaSources, grants)) {
      throw new Error(mediaStorageRequiredReason())
    }
    await storeJson.merge(effects, { mediaSources })
  },
)
