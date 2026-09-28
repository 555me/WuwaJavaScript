"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawMovingDownState = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DollGrabDefine_1 = require("../DollGrabDefine");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawMovingDownState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, i, s, e, h)
    {
        super(t, i, s, h);
        this.Ahp = 0;
        this.jnr = 0;
        this.JS0 = 0;
        this.ZS0 = 0;
        this.eM0 = void 0;
        this.Tmy = -1;
        this.eM0 = e;
        this.StateInternal = 1;
        this.NextStateMap.set(3, void 0)
    }
    Enter()
    {
        var t;
        !this.IsFirstEnter && ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.IsFirstEnter = !0; t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig; this.jnr = t.钩爪下探速度; this.ZS0 = t.钩爪锁链缩放比例; this.Ahp = 100 * t.钩爪下探距离限制);
        this.Owner.StartClawTriggerOverlap();
        this.JS0 = 0
    }
    Update(t)
    {
        this.Tmy < 0 && (this.Tmy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_VERTICAL_EVENT_NAME; this.ClawRootActor));
        let i = this.jnr * t / 10;
        this.JS0 += i;
        this.JS0 >= this.Ahp && (i -= this.JS0 - this.Ahp), MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, -i);
        var t = i / this.ZS0;
        s = this.eM0.D_GetActorScale3D();
        s.Z += t;
        this.eM0.D_SetActorScale3D(s);
        this.ClawActor.K2_AddActorWorldOffset(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), !1, void 0, !1);
        this.JS0 >= this.Ahp && this.End()
    }
    Pause()
    {
        0 < this.Tmy && (AudioSystem_1.AudioSystem.ExecuteAction(this.Tmy, 0); this.Tmy = -1)
    }
    Resume()
    {
        this.Tmy < 0 && (this.Tmy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_VERTICAL_EVENT_NAME; this.ClawRootActor))
    }
    Exit()
    {
        0 < this.Tmy && (AudioSystem_1.AudioSystem.ExecuteAction(this.Tmy, 0); this.Tmy = -1)
    }
}
exports.DgmClawMovingDownState = DgmClawMovingDownState;
//# sourceMappingURL=DgmClawMovingDownState.js.map
