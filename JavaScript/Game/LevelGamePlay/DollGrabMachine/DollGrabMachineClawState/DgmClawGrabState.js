"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawGrabState = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DollGrabDefine_1 = require("../DollGrabDefine");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawGrabState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, s, i, h)
    {
        super(t, s, i, h);
        this.Rhp = void 0;
        this.jnr = 0;
        this.Lhp = 0;
        this.bhp = 0;
        this.whp = 0;
        this.Php = 0;
        this.jio = void 0;
        this.gCv = !1;
        this.vDv = -1;
        this.X2n = !1;
        this.uwa = () =>
        {
            this.Owner.CheckTouchGetItemInClawTrigger();
            this.End(), (this.Owner.IsMachineActive || this.X2n) && this.Owner.ChangeClawState(0)
        };
        this.StateInternal = 3;
        this.NextStateMap.set(2, () => 1 === this.Owner.LastClawState);
        this.NextStateMap.set(0, () => 4 === this.Owner.LastClawState && this.Owner.IsMachineActive);
        this.NextStateMap.set(5, () => 4 === this.Owner.LastClawState && !this.Owner.IsMachineActive)
    }
    Enter()
    {
        var t;
        !this.IsFirstEnter && (this.IsFirstEnter = !0; this.Rhp = this.Owner.ClawAnimSeqActor; this.jio = ModelManager_1.ModelManager.DollGrabModel; t = this.jio.DollGrabMachineGlobalConfig) && (this.jnr = t.钩爪移动速度; this.Lhp = 100 * t.钩爪X轴移动距离限制 * .5 + 100 * t.钩爪X轴起始偏移; this.bhp = 100 * t.钩爪X轴移动距离限制 * -.5 + 100 * t.钩爪X轴起始偏移; this.whp = 100 * t.钩爪Y轴移动距离限制 * .5 + 100 * t.钩爪Y轴起始偏移; this.Php = 100 * t.钩爪Y轴移动距离限制 * -.5 + 100 * t.钩爪Y轴起始偏移);
        this.Rhp && this.Rhp.SequencePlayer && (this.Rhp.SequencePlayer.OnFinished.Add(this.uwa); this.Rhp.SequencePlayer.PlayReverse());
        this.gCv = this.jio.ClawReleaseStateCanMoveTimeLeave <= 0
    }
    Update(t)
    {
        var s, i;
        0 < this.jio.ClawReleaseStateCanMoveTimeLeave && (this.jio.ClawReleaseStateCanMoveTimeLeave -= t; this.jio.ClawReleaseStateCanMoveTimeLeave <= 0) && (this.gCv = !0);
        4 === this.Owner.LastClawState && this.gCv && (s = (i = this.Owner.ClawMoveDirection).X * this.jnr * t / 10; i = i.Y * this.jnr * t / 10, MathUtils_1.MathUtils.IsNearlyZero(s) && MathUtils_1.MathUtils.IsNearlyZero(i) ? 0 < this.vDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.vDv, 0); this.vDv = -1) : (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.ClawRootActor.D_K2_GetActorLocation()); t = MathUtils_1.MathUtils.CommonTempVector2, MathUtils_1.MathUtils.InverseTransformPosition(this.OwnerLocation; this.OwnerRotation; this.OwnerScale, MathUtils_1.MathUtils.CommonTempVector, t), t.X += s, t.Y += i; this.vDv < 0 && (this.vDv = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CLAW_MOVE_HORIZONTAL_EVENT_NAME; this.ClawRootActor)); t.X = MathUtils_1.MathUtils.Clamp(t.X; this.bhp; this.Lhp); t.Y = MathUtils_1.MathUtils.Clamp(t.Y; this.Php; this.whp); this.ClawRootActor.D_K2_SetActorRelativeLocation(t.ToUeVector(), !1, void 0, !1)))
    }
    Exit()
    {
        this.Rhp && this.Rhp.SequencePlayer && this.Rhp.SequencePlayer.OnFinished.Remove(this.uwa), 0 < this.vDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.vDv, 0); this.vDv = -1);
        this.X2n = !1
    }
    Pause()
    {
        0 < this.vDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.vDv, 0); this.vDv = -1);
        this.X2n = !0
    }
    Resume()
    {
        this.X2n = !1
    }
}
exports.DgmClawGrabState = DgmClawGrabState;
//# sourceMappingURL=DgmClawGrabState.js.map
