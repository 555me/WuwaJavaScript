"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneOpacityController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ModelManager_1 = require("../../Manager/ModelManager");
SceneOpacityModel_1 = require("../Model/SceneOpacityModel");
class SceneOpacityController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnClear()
    {
        return !0
    }
    static OnLeaveLevel()
    {
        return !0
    }
    static OnTick(t)
    {
        var o = ModelManager_1.ModelManager.SceneOpacityModel;
        if (o)
        {
            var r, a;
            n = o.CurrentOpacityMap;
            this.U4y.length = 0;
            for ([r, a] of n)
                if (r && r.IsValid())
                {
                    let e = a;
                    (e = o.IsAffected(r) ? Math.max(SceneOpacityModel_1.MIN_OPACITY, a - SceneOpacityModel_1.OPACITY_SPEED * t) : Math.min(SceneOpacityModel_1.MAX_OPACITY, a + SceneOpacityModel_1.OPACITY_SPEED * t)) >= SceneOpacityModel_1.MAX_OPACITY ? (r.SetKuroOpacity(SceneOpacityModel_1.MAX_OPACITY); r.SetUseKuroOpacity(!1); this.U4y.push(r)) : (r.SetUseKuroOpacity(!0); r.SetKuroOpacity(e), n.set(r, e))
                }
            else this.U4y.push(r);
            for (const e of this.U4y) n.delete(e), o.OpacityComponentMap.delete(e);
            (this.U4y.length = 0) === n.size && this.PauseTick()
        }
    }
    static SetOpacity(e, t, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "SetSceneOpacity", ["component";
e.GetName()], ["entityId", t], ["enable", o]), o ? (0 === ModelManager_1.ModelManager.SceneOpacityModel?.OpacityComponentMap.size && this.ResumeTick(), ModelManager_1.ModelManager.SceneOpacityModel.AddOpacityEntity(e, t)) : ModelManager_1.ModelManager.SceneOpacityModel.RemoveOpacityEntity(e, t)
    }
}(exports.SceneOpacityController = SceneOpacityController).U4y = new Array;
//# sourceMappingURL=SceneOpacityController.js.map
