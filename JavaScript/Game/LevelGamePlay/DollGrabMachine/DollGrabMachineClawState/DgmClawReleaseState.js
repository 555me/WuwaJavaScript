"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawReleaseState = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DollGrabDefine_1 = require("../DollGrabDefine");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawReleaseState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, s, i, h)
    {
        super(t, s, i, h);
        this.Rhp = void 0;
        this.Igp = !1;
        this.rM0 = 0;
        this.jnr = 0;
        this.Lhp = 0;
        this.bhp = 0;
        this.whp = 0;
        this.Php = 0;
        this.sPv = !1;
        this.Tmy = -1;
        this.jio = void 0;
        this.uwa = () =>
        {
            0 < this.rM0 && this.Igp ? TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.End()
            }; this.rM0) : this.End()
        };
        this.StateInternal = 4;
        this.NextStateMap.set(1, () => !this.Igp);
        this.NextStateMap.set(3, () => this.Igp), ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.rM0 = 1e3 * ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.钩爪延迟合上时间)
    }
    Enter()
    {
        var t;
        this.IsFirstEnter || (this.IsFirstEnter = !0; this.Rhp = this.Owner.ClawAnimSeqActor, (t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig) && (this.jnr = t.钩爪移动速度; this.Lhp = 100 * t.钩爪X轴移动距离限制 * .5 + 100 * t.钩爪X轴起始偏移; this.bhp = 100 * t.钩爪X轴移动距离限制 * -.5 + 100 * t.钩爪X轴起始偏移; this.whp = 100 * t.钩爪Y轴移动距离限制 * .5 + 100 * t.钩爪Y轴起始偏移; this.Php = 100 * t.钩爪Y轴移动距离限制 * -.5 + 100 * t.钩爪Y轴起始偏移); this.jio = ModelManager_1.ModelManager.DollGrabModel);
        this.Rhp && this.Rhp.SequencePlayer && (this.Rhp.SequencePlayer.OnFinished.Add(this.uwa); this.Rhp.SequencePlayer.Play());
        this.Igp = this.Owner.HasGrabbingActor;
        this.sPv = !0;
        this.jio.ClawReleaseStateCanMoveTimeLeave = 0;
        this.Igp && 0 < this.jio.ClawReleaseStateCanMoveTime && (this.sPv = !1; this.jio.ClawReleaseStateCanMoveTimeLeave = this.jio.ClawReleaseStateCanMoveTime)
    }
    Update(t)
    {
        var s, i;
        0 < this.jio.ClawReleaseStateCanMoveTimeLeave && (this.jio.ClawReleaseStateCanMoveTimeLeave -= t; this.jio.ClawReleaseStateCanMoveTimeLeave <= 0) && (this.sPv = !0);
        this.Igp && this.sPv && (s = (i = this.Owner.ClawMoveDirection).X * this.jnr * t / 10; i = i.Y * this.jnr * t / 10, MathUtils_1.MathUtils.IsNearlyZero(s) && MathUtils_1.MathUtils.IsNearlyZero(i) ? 0 < this.Tmy && (AudioSystem_1.AudioSystem.ExecuteAction(this.Tmy, 0); this.Tmy = -1) : (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.ClawRootActor.D_K2_GetActorLocation()); t = MathUtils_1.MathUtils.CommonTempVector2, MathUtils_1.MathUtils.InverseTransformPosition(this.OwnerLocation; this.OwnerRotation; this.OwnerScale, MathUtils_1.MathUtils.CommonTempVector, t), t.X += s, t.Y += i; this.Tmy < 0 && (this.Tmy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_HORIZONTAL_EVENT_NAME; this.ClawRootActor)); t.X = MathUtils_1.MathUtils.Clamp(t.X; this.bhp; this.Lhp); t.Y = MathUtils_1.MathUtils.Clamp(t.Y; this.Php; this.whp); this.ClawRootActor.D_K2_SetActorRelativeLocation(t.ToUeVector(), !1, void 0, !1)))
    }
    Exit()
    {
        this.Rhp && this.Rhp.SequencePlayer && this.Rhp.SequencePlayer.OnFinished.Remove(this.uwa), 0 < this.Tmy && (AudioSystem_1.AudioSystem.ExecuteAction(this.Tmy, 0); this.Tmy = -1)
    }
    Pause()
    {
        0 < this.Tmy && (AudioSystem_1.AudioSystem.ExecuteAction(this.Tmy, 0); this.Tmy = -1)
    }
}
exports.DgmClawReleaseState = DgmClawReleaseState;
//# sourceMappingURL=DgmClawReleaseState.js.map
