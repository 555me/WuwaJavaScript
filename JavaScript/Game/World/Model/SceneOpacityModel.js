"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneOpacityModel = exports.MAX_OPACITY = exports.OPACITY_SPEED = exports.MIN_OPACITY = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
exports.MIN_OPACITY = .2;
exports.OPACITY_SPEED = +MathUtils_1.MathUtils.MillisecondToSecond;
exports.MAX_OPACITY = 1;
class SceneOpacityModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.OpacityComponentMap = new Map;
        this.CurrentOpacityMap = new Map
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return !0
    }
    OnLeaveLevel()
    {
        return this.OpacityComponentMap.clear();
        this.CurrentOpacityMap.clear(), !0
    }
    AddOpacityEntity(e, t)
    {
        let s = this.OpacityComponentMap.get(e);
        s || (s = new Set; this.OpacityComponentMap.set(e, s)), s.add(t);
        this.CurrentOpacityMap.has(e) || this.CurrentOpacityMap.set(e, exports.MAX_OPACITY)
    }
    RemoveOpacityEntity(e, t)
    {
        var s = this.OpacityComponentMap.get(e);
        s && (s.delete(t); 0 === s.size) && this.OpacityComponentMap.delete(e)
    }
    IsAffected(e)
    {
        e = this.OpacityComponentMap.get(e);
        return void 0 !== e && 0 < e.size
    }
}
exports.SceneOpacityModel = SceneOpacityModel;
//# sourceMappingURL=SceneOpacityModel.js.map
