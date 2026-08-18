"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneUiStorage = void 0;
const Log_1 = require("../../../Core/Common/Log");
class SceneUiInfo
{
    constructor()
    {
        this.CreateView = void 0;
        this.ResourceId = ""
    }
}
class SceneUiStorage
{
    static Get(e)
    {
        return SceneUiStorage.Ady.get(e)
    }
    static Register(e)
    {
        for (const t of e)
        {
            var o = t[0];
            SceneUiStorage.Ady.has(o) ? Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiStorage]重复注册", ["ViewName", o]) : SceneUiStorage.Ady.set(o,
            {
                CreateView: t[1],
                ResourceId: t[2]
            })
        }
    }
}(exports.SceneUiStorage = SceneUiStorage).Ady = new Map;
//# sourceMappingURL=SceneUiDefine.js.map
