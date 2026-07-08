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
        this.eW0 = void 0;
        this.T21 = !1;
        this.pd0 = 0;
        this.Jav = !1;
        this.eW0 = [];
        for (const s of t.Footprints) this.eW0.push(s.Id);
        this.T21 = t.IsTracking;
        this.pd0 = t.LastSeenPlayerGridId;
        this.Jav = t.HasObservedPlayer
    }
    Restore()
    {
        super.Restore();
        this.Role.ClearFootprints();
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        for (const e of this.eW0)
        {
            var s = t?.GetGridById(e);
            s && this.Role.PushFootprint(s)
        }
        this.Role.SetIsTracking(this.T21);
        this.Role.SetLastSeenPlayerGridId(this.pd0);
        this.Role.SetHasObservedPlayer(this.Jav)
    }
}
class WuWaGoMoveMonster extends WuWaGoRole_1.WuWaGoRole
{
    constructor(t, s)
    {
        super("DiffractionEnemy", t, s);
        this.Actionable = !0;
        this.MoveAbility = !0;
        this.hz0 = [];
        this.lz0 = !1;
        this._z0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Zav = !1
    }
    get Footprints()
    {
        return this.hz0
    }
    get IsTracking()
    {
        return this.lz0
    }
    get LastSeenPlayerGridId()
    {
        return this._z0
    }
    get HasObservedPlayer()
    {
        return this.Zav
    }
    PushFootprint(t)
    {
        this.MarkRollbackDirty();
        this.hz0.push(t)
    }
    ClearFootprints()
    {
        0 !== this.hz0.length && (this.MarkRollbackDirty(); this.hz0.length = 0)
    }
    ShiftFootprint()
    {
        if (0 !== this.hz0.length) return this.MarkRollbackDirty();
        this.hz0.shift()
    }
    SetIsTracking(t)
    {
        this.lz0 !== t && (this.MarkRollbackDirty(); this.lz0 = t)
    }
    SetLastSeenPlayerGridId(t)
    {
        this._z0 !== t && (this.MarkRollbackDirty(); this._z0 = t)
    }
    SetHasObservedPlayer(t)
    {
        this.Zav !== t && (this.MarkRollbackDirty(); this.Zav = t)
    }
    CaptureRollback()
    {
        return new MoveMonsterRollbackCapture(this)
    }
}
exports.WuWaGoMoveMonster = WuWaGoMoveMonster;
//# sourceMappingURL=WuWaGoMoveMonster.js.map
