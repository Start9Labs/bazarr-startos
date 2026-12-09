import type { T } from '@start9labs/start-sdk'
import {
  uiHostId as radarrHostId,
  uiPort as radarrPort,
} from 'radarr-startos/startos/utils'
import {
  uiHostId as sonarrHostId,
  uiPort as sonarrPort,
} from 'sonarr-startos/startos/utils'
import type { StoreType } from './fileModels/store.json'
import { i18n } from './i18n'

export const uiPort = 6767
export const uiHostId = 'ui-multi'
export const adminUsername = 'admin'
// Shared media paths must match Sonarr, Radarr and Jellyfin.
export const filebrowserMountpoint = '/mnt/filebrowser'
export const nextexplorerMountpoint = '/mnt/nextexplorer'
// Every granted shared volume is mounted here under its name, the path Sonarr
// and Radarr mount it at and report their files by.
export const sharedVolumePath = (name: string) => `/mnt/volumes/${name}`

// A grant counts even when its volume is unavailable.
export function hasConfiguredMediaStorage(
  mediaSources: StoreType['mediaSources'] | undefined,
  grants: readonly T.GrantedSharedVolume[],
): boolean {
  return Boolean(mediaSources?.length || grants.length)
}

export const mediaStorageRequiredReason = () =>
  i18n(
    'Choose the storage that holds your TV and movie libraries, or give Bazarr access to the shared volume they are on',
  )

export const arrApps = {
  sonarr: { hostId: sonarrHostId, port: sonarrPort },
  radarr: { hostId: radarrHostId, port: radarrPort },
} as const

export type ArrId = keyof typeof arrApps

export const publicMountpoint = (id: ArrId) => `/mnt/${id}`
