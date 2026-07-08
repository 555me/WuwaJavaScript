"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoPressureTriggerEntity = void 0;
const IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class PressureTriggerRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.dv0 = 0;
        this.wf = !1;
        this.dv0 = t.CurrentOccupantId;
        this.wf = t.Dirty
    }
    Restore()
    {
        super.Restore();
        this.Entity.RestoreOccupantStateForRollback(this.dv0; this.wf);
        this.Entity.SyncPresentationForRollback()
    }
}
class WuWaGoPressureTriggerEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, e, s, i)
    {
        super(IComponent_1.EWuWaGoEntityType.PressureTrigger, t, e, s);
        this.EnterActionList = [];
        this.ExitActionList = [];
        this.dv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.wf = !1;
        this.Hp0 = (t, e, s) =>
        {
            this.VN0(s)
        };
        this.EnterActionList = i.EnterActionList ?? [];
        this.ExitActionList = i.ExitActionList ?? []
    }
    get CurrentOccupantId()
    {
        return this.dv0
    }
    get Dirty()
    {
        return this.wf
    }
    get IsOccupied()
    {
        return this.dv0 !== WuWaGoDefine_1.INVALID_UNIT_ID
    }
    Destroy()
    {
        this.dv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.wf = !1, super.Destroy()
    }
    CaptureRollback()
    {
        return new PressureTriggerRollbackCapture(this)
    }
    RestoreOccupantStateForRollback(t, e)
    {
        this.dv0 = t;
        this.wf = e
    }
    SyncPresentationForRollback()
    {
        this.SwitchSceneItemStateByGameplayEntityState(this.State, !1, !0)
    }
    OnBeforeStandGridChanged(t, e)
    {
        t?.RemoveOccupiedUnitChangedListener(this.Hp0)
    }
    OnAfterStandGridChanged(t, e)
    {
        e && (e.AddOccupiedUnitChangedListener(this.Hp0); this.VN0(e.OccupiedUnitId))
    }
    VN0(t)
    {
        this.dv0 !== t && (this.MarkRollbackDirty(); this.dv0 = t; this.wf = !0)
    }
    ConsumeDirtyFlag()
    {
        var t = this.wf;
        return t && (this.MarkRollbackDirty(); this.wf = !1), t
    }
    RestoreInitialStateForGameOver()
    {
        this.RestoreInitialStateWithStateChanged()
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
}
exports.WuWaGoPressureTriggerEntity = WuWaGoPressureTriggerEntity;
//# sourceMappingURL=WuWaGoPressureTriggerEntity.js.map
