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
        this.cK0 = void 0;
        this.T21 = !1;
        this.Td0 = 0;
        this.Fcv = !1;
        this.cK0 = [];
        for (const s of t.Footprints) this.cK0.push(s.Id);
        this.T21 = t.IsTracking;
        this.Td0 = t.LastSeenPlayerGridId;
        this.Fcv = t.HasObservedPlayer
    }
    Restore()
    {
        super.Restore();
        this.Role.ClearFootprints();
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        for (const e of this.cK0)
        {
            var s = t?.GetGridById(e);
            s && this.Role.PushFootprint(s)
        }
        this.Role.SetIsTracking(this.T21);
        this.Role.SetLastSeenPlayerGridId(this.Td0);
        this.Role.SetHasObservedPlayer(this.Fcv)
    }
}
class WuWaGoMoveMonster extends WuWaGoRole_1.WuWaGoRole
{
    constructor(t, s)
    {
        super("DiffractionEnemy", t, s);
        this.Actionable = !0;
        this.MoveAbility = !0;
        this.iev = [];
        this.oev = !1;
        this.nev = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Ncv = !1
    }
    get Footprints()
    {
        return this.iev
    }
    get IsTracking()
    {
        return this.oev
    }
    get LastSeenPlayerGridId()
    {
        return this.nev
    }
    get HasObservedPlayer()
    {
        return this.Ncv
    }
    PushFootprint(t)
    {
        this.MarkRollbackDirty();
        this.iev.push(t)
    }
    ClearFootprints()
    {
        0 !== this.iev.length && (this.MarkRollbackDirty(); this.iev.length = 0)
    }
    ShiftFootprint()
    {
        if (0 !== this.iev.length) return this.MarkRollbackDirty();
        this.iev.shift()
    }
    SetIsTracking(t)
    {
        this.oev !== t && (this.MarkRollbackDirty(); this.oev = t)
    }
    SetLastSeenPlayerGridId(t)
    {
        this.nev !== t && (this.MarkRollbackDirty(); this.nev = t)
    }
    SetHasObservedPlayer(t)
    {
        this.Ncv !== t && (this.MarkRollbackDirty(); this.Ncv = t)
    }
    CaptureRollback()
    {
        return new MoveMonsterRollbackCapture(this)
    }
}
exports.WuWaGoMoveMonster = WuWaGoMoveMonster;
//# sourceMappingURL=WuWaGoMoveMonster.js.map
