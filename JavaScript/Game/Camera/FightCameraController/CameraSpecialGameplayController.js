"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraSpecialGameplayController = void 0;
const ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
CameraControllerBase_1 = require("./CameraControllerBase");
ISpecialGameplayCamera_1 = require("./SpecialGameplay/ISpecialGameplayCamera");
class CameraSpecialGameplayController extends CameraControllerBase_1.CameraControllerBase
{
    constructor()
    {
        super(...arguments);
        this.CameraActor = void 0;
        this.wce = void 0;
        this.nfl = void 0
    }
    Name()
    {
        return "SpecialGameplayController"
    }
    OnInit()
    {
        this.Lock(this)
    }
    UpdateInternal(e)
    {
        this.wce && this.wce.Update(e)
    }
    EnterSpecialGameplayController(e; r = 0; a = 0, t, l, o)
    {
        this.CameraActor || (this.CameraActor = ControllerHolder_1.ControllerHolder.CameraController.SpawnCameraActor()), ControllerHolder_1.ControllerHolder.CameraController.SetViewTarget(this.CameraActor, "EnterSpecialGameplayController", r, a, 0, !1, !1; this.Camera.CameraModel.CameraName), ISpecialGameplayCamera_1.SpecialGameplayCamera.GameplayMap.has(e) ? (this.wce = ISpecialGameplayCamera_1.SpecialGameplayCamera.GameplayMap.get(e)(); 4 === (this.nfl = e) && (r = this.wce, t && r.SetCharacter(t), void 0 !== l && r.SetDefaultMode(l); r.SetPendingLens(o)); this.wce.OnInit(this.CameraActor; this.Camera.CameraModel)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 58, "[特殊玩法相机] 使用空相机", ["gameplayId", e]);
        this.Unlock(this)
    }
    ExitSpecialGameplayController(e = 0)
    {
        this.Camera?.CameraActor?.IsValid() && ControllerHolder_1.ControllerHolder.CameraController.SetViewTarget(this.Camera.CameraActor, "ExitSpecialGameplayController", 0, 0, 0, !1, !1; this.Camera.CameraModel.CameraName), this?.CameraActor && (ActorSystem_1.ActorSystem.Put("CameraSpecialGameplayController.ExitSpecialGameplayController"; this.CameraActor); this.CameraActor = void 0);
        this.wce?.OnDestroy();
        this.wce = void 0;
        this.nfl = void 0;
        this.Lock(this)
    }
    CheckIsInSpecialGameplay(e)
    {
        return this.nfl === e
    }
    GetCurrentGameplay()
    {
        return this.wce
    }
}
exports.CameraSpecialGameplayController = CameraSpecialGameplayController;
//# sourceMappingURL=CameraSpecialGameplayController.js.map
