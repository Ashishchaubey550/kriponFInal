import WebsiteDemo from './WebsiteDemo'
import StoreDemo from './StoreDemo'
import AppDemo from './AppDemo'
import DesignDemo from './DesignDemo'
import ChartDemo from './ChartDemo'
import VideoDemo from './VideoDemo'

const demos = { websites: WebsiteDemo, 'online-stores': StoreDemo, apps: AppDemo, design: DesignDemo, dashboards: ChartDemo, video: VideoDemo }

export default function Demo({ id }) {
    const Chosen = demos[id]
    return <Chosen />
}
