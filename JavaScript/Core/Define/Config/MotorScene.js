"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorScene = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorScene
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
    get UnlockItem()
    {
        return this.unlockitem()
    }
    get DefaultFlag()
    {
        return this.defaultflag()
    }
    get SceneId()
    {
        return this.sceneid()
    }
    get SceneName()
    {
        return this.scenename()
    }
    get SceneIcon()
    {
        return this.sceneicon()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMotorScene(t, e)
    {
        return (e || new MotorScene).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockitem()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultflag()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    sceneid(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    scenename(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    sceneicon(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MotorScene = MotorScene;
//# sourceMappingURL=MotorScene.js.map
