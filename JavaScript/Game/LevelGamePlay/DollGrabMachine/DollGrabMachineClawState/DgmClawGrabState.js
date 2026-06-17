"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawGrabState = void 0;
const DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawGrabState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, s, i, e)
    {
        super(t, s, i, e);
        this.Rhp = void 0;
        this.uwa = () =>
        {
            this.Owner.CheckTouchGetItemInClawTrigger();
            this.End();
            this.Owner.IsMachineActive && this.Owner.ChangeClawState(0)
        };
        this.StateInternal = 3;
        this.NextStateMap.set(2, () => 1 === this.Owner.LastClawState);
        this.NextStateMap.set(0, () => 4 === this.Owner.LastClawState)
    }
    Enter()
    {
        this.IsFirstEnter || (this.IsFirstEnter = !0; this.Rhp = this.Owner.ClawAnimSeqActor);
        this.Rhp && this.Rhp.SequencePlayer && (this.Rhp.SequencePlayer.OnFinished.Add(this.uwa); this.Rhp.SequencePlayer.PlayReverse())
    }
    Exit()
    {
        this.Rhp && this.Rhp.SequencePlayer && this.Rhp.SequencePlayer.OnFinished.Remove(this.uwa)
    }
}
exports.DgmClawGrabState = DgmClawGrabState;
//# sourceMappingURL=DgmClawGrabState.js.map
