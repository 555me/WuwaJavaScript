"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleRendererFactory = void 0;
const Log_1 = require("../../../Core/Common/Log");
DebugDrawRenderer_1 = require("./BubbleRenderers/DebugDrawRenderer");
class BubbleRendererFactory
{
    static Register(e, r)
    {
        this.CrS.set(e, r)
    }
    static Create(e)
    {
        var e = e ?? 1;
        r = this.CrS.get(e);
        return r ? r() : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[BubbleRendererFactory] 未注册的表现方案类型，回退 Debug", ["type", e]), new DebugDrawRenderer_1.DebugDrawRenderer)
    }
}(exports.BubbleRendererFactory = BubbleRendererFactory).CrS = new Map([[0, () => new DebugDrawRenderer_1.DebugDrawRenderer], [1, () => new DebugDrawRenderer_1.DebugDrawRenderer]]);
//# sourceMappingURL=BubbleRendererFactory.js.map
