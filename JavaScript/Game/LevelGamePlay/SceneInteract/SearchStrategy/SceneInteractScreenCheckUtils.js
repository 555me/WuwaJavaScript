"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractScreenCheckUtils = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
CameraController_1 = require("../../../Camera/CameraController");
class SceneInteractScreenCheckUtils
{
    static IsLocationInScreen(e)
    {
        if (!e) return !1;
        var r = this.DWi();
        if (!r) return !1;
        this.jRc.DeepCopy(e);
        e = r.CameraAdjustController;
        return r.CheckPositionInScreen(this.jRc, e.CheckInScreenMinX, e.CheckInScreenMaxX, e.CheckInScreenMinY, e.CheckInScreenMaxY)
    }
    static DWi()
    {
        return CameraController_1.CameraController.MainModel.FightCamera?.GetComponent(5)
    }
}(exports.SceneInteractScreenCheckUtils = SceneInteractScreenCheckUtils).jRc = Vector_1.Vector.Create();
//# sourceMappingURL=SceneInteractScreenCheckUtils.js.map
