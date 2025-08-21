import { PluginItem } from "@babel/core"

export function removeDataTestIdPlugin(): PluginItem {
    return {
        visitor: {
            Program(path, state) {
                const forbiddenProps = state.opts.props || [];
                path.traverse({
                    JSXIdentifier(current) {
                        if (forbiddenProps.includes(current.node.name)) {
                            current.parentPath.remove();
                        }
                    }
                })
            }
        }
    }
}