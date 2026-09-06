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
        this.opy = new Map
    }
    npy(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",").map(Number) : []
    }
    spy(e)
    {
        let r = this.opy.get(e.Id);
        return r || (r = this.npy(e.LimitParams?.get("Mode")); this.opy.set(e.Id, r)), r
    }
    Check(e, r)
    {
        var a = this.spy(e);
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
