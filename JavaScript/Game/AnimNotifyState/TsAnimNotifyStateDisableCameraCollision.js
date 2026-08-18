"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateDisableCameraCollision extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, r, t)
    {
        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !(!(e = e.CharacterActorComponent)?.Valid || !e?.IsAutonomousProxy || (ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.LockCameraCollision(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "关闭相机碰撞"), 0))
    }
    K2_NotifyEnd(e, r)
    {
        var e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !(!(e = e.CharacterActorComponent)?.Valid || !e?.IsAutonomousProxy || (ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.UnlockCameraCollision(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 58, "启用相机碰撞"), 0))
    }
    GetNotifyName()
    {
        return "关闭相机碰撞"
    }
}
exports.default = TsAnimNotifyStateDisableCameraCollision;
//# sourceMappingURL=TsAnimNotifyStateDisableCameraCollision.js.map
