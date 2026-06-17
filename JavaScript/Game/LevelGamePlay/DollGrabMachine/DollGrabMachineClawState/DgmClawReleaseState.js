"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawReleaseState = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawReleaseState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, e, s, i)
    {
        super(t, e, s, i);
        this.Rhp = void 0;
        this.Igp = !1;
        this.RM0 = 0;
        this.uwa = () =>
        {
            0 < this.RM0 && this.Igp ? TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.End()
            }; this.RM0) : this.End()
        };
        this.StateInternal = 4;
        this.NextStateMap.set(1, () => !this.Igp);
        this.NextStateMap.set(3, () => this.Igp), ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.RM0 = 1e3 * ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.钩爪延迟合上时间)
    }
    Enter()
    {
        this.IsFirstEnter || (this.IsFirstEnter = !0; this.Rhp = this.Owner.ClawAnimSeqActor);
        this.Rhp && this.Rhp.SequencePlayer && (this.Rhp.SequencePlayer.OnFinished.Add(this.uwa); this.Rhp.SequencePlayer.Play());
        this.Igp = this.Owner.HasGrabbingActor
    }
    Exit()
    {
        this.Rhp && this.Rhp.SequencePlayer && this.Rhp.SequencePlayer.OnFinished.Remove(this.uwa)
    }
}
exports.DgmClawReleaseState = DgmClawReleaseState;
//# sourceMappingURL=DgmClawReleaseState.js.map
