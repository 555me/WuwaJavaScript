"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoSpikeTrapEntity = void 0;
const IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class SpikeTrapRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.QQd = 0;
        this.yv0 = 0;
        this.Sv0 = 0;
        this.wf = !1;
        this.QQd = t.CurrentStepCount;
        this.yv0 = t.PeekOccupantId();
        this.Sv0 = t.PeekPrevOccupantId();
        this.wf = t.PeekIsDirty()
    }
    Restore()
    {
        super.Restore();
        this.Entity.RestoreOccupantTrackingForRollback(this.QQd; this.yv0; this.Sv0; this.wf)
    }
}
class WuWaGoSpikeTrapEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, e, i, s)
    {
        super(IComponent_1.EWuWaGoEntityType.SpikeTrap, t, e, i);
        this.QQd = 0;
        this.yv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Sv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.wf = !1;
        this.Yp0 = (t, e, i) =>
        {
            this.u30(i)
        }
    }
    get IsCompleted()
    {
        return "关卡.Common.状态.完成" === this.State
    }
    get CurrentStepCount()
    {
        return this.QQd
    }
    Destroy()
    {
        this.QQd = 0;
        this.yv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Sv0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.wf = !1, super.Destroy()
    }
    CaptureRollback()
    {
        return new SpikeTrapRollbackCapture(this)
    }
    PeekOccupantId()
    {
        return this.yv0
    }
    PeekPrevOccupantId()
    {
        return this.Sv0
    }
    PeekIsDirty()
    {
        return this.wf
    }
    RestoreOccupantTrackingForRollback(t, e, i, s)
    {
        this.QQd = t;
        this.yv0 = e;
        this.Sv0 = i;
        this.wf = s;
        this.SyncPresentationForRollback()
    }
    SyncPresentationForRollback()
    {
        this.SwitchSceneItemStateByGameplayEntityState(this.State, !1, !0)
    }
    OnBeforeStandGridChanged(t, e)
    {
        t?.RemoveOccupiedUnitChangedListener(this.Yp0)
    }
    OnAfterStandGridChanged(t, e)
    {
        e && e.AddOccupiedUnitChangedListener(this.Yp0)
    }
    u30(t)
    {
        this.yv0 !== t && (this.MarkRollbackDirty(); this.Sv0 = this.yv0; this.yv0 = t; this.wf = !0)
    }
    ResetOccupantTrackingBaseline(t)
    {
        this.yv0 = t;
        this.Sv0 = t;
        this.wf = !1
    }
    ConsumeEnterOccupantId()
    {
        var t, e;
        if (this.wf) return this.MarkRollbackDirty();
        this.wf = !1;
        t = this.Sv0 !== WuWaGoDefine_1.INVALID_UNIT_ID;
        e = this.yv0 !== WuWaGoDefine_1.INVALID_UNIT_ID, !t && e ? this.yv0 : void 0
    }
    OnStepped()
    {
        if ("关卡.Common.状态.完成" !== this.State)
        {
            if (this.MarkRollbackDirty(); this.QQd++; 1 === this.QQd) return this.SetState("关卡.Common.状态.激活"), !1;
            this.SetState("关卡.Common.状态.完成")
        }
        return !0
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
exports.WuWaGoSpikeTrapEntity = WuWaGoSpikeTrapEntity;
//# sourceMappingURL=WuWaGoSpikeTrapEntity.js.map
