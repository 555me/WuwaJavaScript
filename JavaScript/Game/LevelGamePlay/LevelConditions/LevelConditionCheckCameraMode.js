"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckCameraMode = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCameraMode extends LevelGeneralBase_1.LevelConditionBase
{
    constructor()
    {
        super(...arguments);
        this.jYv = new Map
    }
    $Yv(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",").map(Number) : []
    }
    WYv(e)
    {
        let r = this.jYv.get(e.Id);
        return r || (r = this.$Yv(e.LimitParams?.get("Mode")); this.jYv.set(e.Id, r)), r
    }
    Check(e, r)
    {
        var a = this.WYv(e);
        if (0 === a.length) return !1;
        var o = ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode;
        t = a.includes(o);
        a = e.LimitParamsOpe?.get("Mode") ?? "";
        let s = !1;
        switch (a)
        {
            case "!=":
                s = !t;
                break;
            case "=":
            case "":
                s = t
        }
        return s && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckCameraMode]条件满足: 相机模式命中", ["条件Id", e.Id], ["当前模式", o], ["操作符", a]), s
    }
}
exports.LevelConditionCheckCameraMode = LevelConditionCheckCameraMode;
//# sourceMappingURL=LevelConditionCheckCameraMode.js.map
