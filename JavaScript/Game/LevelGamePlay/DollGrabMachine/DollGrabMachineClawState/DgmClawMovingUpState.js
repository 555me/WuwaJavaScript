"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawMovingUpState = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DollGrabDefine_1 = require("../DollGrabDefine");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawMovingUpState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, i, s, e, h)
    {
        super(t, i, s, h);
        this.jnr = 0;
        this.eM0 = void 0;
        this.ZS0 = 0;
        this.tM0 = 0;
        this.iM0 = 0;
        this.TCy = -1;
        this.StateInternal = 2;
        this.eM0 = e;
        this.NextStateMap.set(0, () => this.Owner.IsMachineActive);
        this.NextStateMap.set(5, () => !this.Owner.IsMachineActive)
    }
    Enter()
    {
        var t;
        !this.IsFirstEnter && ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.IsFirstEnter = !0; t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig; this.jnr = t.钩爪上升速度; this.ZS0 = t.钩爪锁链缩放比例; this.tM0 = 100 * t.钩爪下探距离限制);
        this.iM0 = 0
    }
    Update(t)
    {
        this.TCy < 0 && (this.TCy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_VERTICAL_EVENT_NAME; this.ClawRootActor));
        let i = this.jnr * t / 10;
        this.iM0 += i;
        var t = this.iM0 >= this.tM0;
        s = (t && (i -= this.iM0 - this.tM0), MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, i), i / this.ZS0);
        e = this.eM0.D_GetActorScale3D();
        e.Z -= s;
        this.eM0.D_SetActorScale3D(e);
        this.ClawActor.K2_AddActorWorldOffset(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), !1, void 0, !1), t && this.End()
    }
    Pause()
    {
        0 < this.TCy && (AudioSystem_1.AudioSystem.ExecuteAction(this.TCy, 0); this.TCy = -1)
    }
    Resume()
    {
        this.TCy < 0 && (this.TCy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_VERTICAL_EVENT_NAME; this.ClawRootActor))
    }
    Exit()
    {
        0 < this.TCy && (AudioSystem_1.AudioSystem.ExecuteAction(this.TCy, 0); this.TCy = -1)
    }
}
exports.DgmClawMovingUpState = DgmClawMovingUpState;
//# sourceMappingURL=DgmClawMovingUpState.js.map
