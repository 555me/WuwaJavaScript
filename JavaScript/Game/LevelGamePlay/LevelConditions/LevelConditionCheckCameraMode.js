"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckCameraMode = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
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
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode;
        s = a.includes(t);
        switch (e.LimitParamsOpe?.get("Mode") ?? "")
        {
            case "!=":
                return !s;
            case "=":
            case "":
                return s;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckCameraMode = LevelConditionCheckCameraMode;
//# sourceMappingURL=LevelConditionCheckCameraMode.js.map
