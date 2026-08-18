"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiSceneCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntVector_1 = require("./SubType/IntVector");
class UiSceneCsv
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get SceneList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.scenelistLength(); this.scenelist, this)
    }
    get WorldOffset()
    {
        return this.worldoffset()
    }
    get MainScene()
    {
        return this.mainscene()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsUiSceneCsv(t, e)
    {
        return (e || new UiSceneCsv).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {
        var e = this.J7.__offset(this.z7, 4);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    GetScenelistAt(t)
    {
        return this.scenelist(t)
    }
    scenelist(t, e)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, e) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    scenelistLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    worldoffset(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        return e ? (t || new IntVector_1.IntVector).__init(this.J7.__indirect(this.z7 + e); this.J7) : null
    }
    mainscene(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.UiSceneCsv = UiSceneCsv;
//# sourceMappingURL=UiSceneCsv.js.map
