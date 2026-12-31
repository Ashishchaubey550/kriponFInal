let answer
// 3D scenes need WebGL and a visitor who has not asked for less motion.
export function canAnimate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    if (answer === undefined) {
        try {
            const context = document.createElement('canvas').getContext('webgl2')
            answer = Boolean(context)
            context?.getExtension('WEBGL_lose_context')?.loseContext()
        } catch {
            answer = false
        }
    }
    return answer
}
