"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SimpleGameplayHandlerRegistry = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class SimpleGameplayHandlerMap
{
    constructor()
    {
        this.vYo = new Map
    }
    Register(e)
    {
        var r = this.vYo.get(e.Type);
        r && r !== e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneGameplay", 72, `[SimpleGameplayHandlerRegistry] 重复注册 Handler: ${e.Type}, 后者覆盖前者`, ["exist", r], ["new", e]);
        this.vYo.set(e.Type, e)
    }
    Get(e)
    {
        return this.vYo.get(e)
    }
    Unregister(e)
    {
        this.vYo.delete(e)
    }
    GetAllRegisteredTypes()
    {
        return Array.from(this.vYo.keys())
    }
}
class SimpleGameplayHandlerRegistry
{
    static RegisterOpen(e)
    {
        SimpleGameplayHandlerRegistry.Open.Register(e)
    }
}(exports.SimpleGameplayHandlerRegistry = SimpleGameplayHandlerRegistry).Open = new SimpleGameplayHandlerMap;
//# sourceMappingURL=SimpleGameplayHandler.js.map
