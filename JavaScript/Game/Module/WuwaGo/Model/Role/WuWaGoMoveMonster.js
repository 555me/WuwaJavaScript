"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoMoveMonster = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoRole_1 = require("./WuWaGoRole");
class MoveMonsterRollbackCapture extends WuWaGoRole_1.RoleRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.VW0 = void 0;
        this.T21 = !1;
        this.Td0 = 0;
        this.Tlv = !1;
        this.VW0 = [];
        for (const s of t.Footprints) this.VW0.push(s.Id);
        this.T21 = t.IsTracking;
        this.Td0 = t.LastSeenPlayerGridId;
        this.Tlv = t.HasObservedPlayer
    }
    Restore()
    {
        super.Restore();
        this.Role.ClearFootprints();
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        for (const e of this.VW0)
        {
            var s = t?.GetGridById(e);
            s && this.Role.PushFootprint(s)
        }
        this.Role.SetIsTracking(this.T21);
        this.Role.SetLastSeenPlayerGridId(this.Td0);
        this.Role.SetHasObservedPlayer(this.Tlv)
    }
}
class WuWaGoMoveMonster extends WuWaGoRole_1.WuWaGoRole
{
    constructor(t, s)
    {
        super("DiffractionEnemy", t, s);
        this.Actionable = !0;
        this.MoveAbility = !0;
        this.Yz0 = [];
        this.zz0 = !1;
        this.Jz0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Rlv = !1
    }
    get Footprints()
    {
        return this.Yz0
    }
    get IsTracking()
    {
        return this.zz0
    }
    get LastSeenPlayerGridId()
    {
        return this.Jz0
    }
    get HasObservedPlayer()
    {
        return this.Rlv
    }
    PushFootprint(t)
    {
        this.MarkRollbackDirty();
        this.Yz0.push(t)
    }
    ClearFootprints()
    {
        0 !== this.Yz0.length && (this.MarkRollbackDirty(); this.Yz0.length = 0)
    }
    ShiftFootprint()
    {
        if (0 !== this.Yz0.length) return this.MarkRollbackDirty();
        this.Yz0.shift()
    }
    SetIsTracking(t)
    {
        this.zz0 !== t && (this.MarkRollbackDirty(); this.zz0 = t)
    }
    SetLastSeenPlayerGridId(t)
    {
        this.Jz0 !== t && (this.MarkRollbackDirty(); this.Jz0 = t)
    }
    SetHasObservedPlayer(t)
    {
        this.Rlv !== t && (this.MarkRollbackDirty(); this.Rlv = t)
    }
    CaptureRollback()
    {
        return new MoveMonsterRollbackCapture(this)
    }
}
exports.WuWaGoMoveMonster = WuWaGoMoveMonster;
//# sourceMappingURL=WuWaGoMoveMonster.js.map
