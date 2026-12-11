// The CSS of the installed @terrahq/design-system, as URLs the browser can load. The Design System docs draw their live
// examples with it, so they always show the version in package.json and need no network.
import style from '@terrahq/design-system?url'
import icons from '@terrahq/design-system/icons.css?url'
import terraforms from '@terrahq/design-system/terraforms.css?url'

export const DS_STYLE_CSS: string = style
export const DS_CSS: string[] = [style, icons, terraforms]
