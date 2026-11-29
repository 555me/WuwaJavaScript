"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ICommon_1 = require("../../../UniverseEditor/Interface/ICommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
GiantConfig_1 = require("./GiantConfig");
GiantDefine_1 = require("./GiantDefine");
class GiantModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Cqy = new Map;
        this.pqy = new Map;
        this.vqy = new Map;
        this.jlS = new Set;
        this.$lS = new Set;
        this.WlS = new Set;
        this.qMS = new Map;
        this.qgS = new Map;
        this.yqy = 0;
        this.Sqy = 0;
        this.Eqy = !0;
        this.Ybc = !1;
        this.Iqy = "";
        this.I0E = void 0;
        this.YlS = void 0;
        this.Tqy = 0;
        this.Rqy = !0;
        this.LOe = 0
    }
    OnInit()
    {
        return this.Cqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Water, 0);
        this.Cqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Fire, 0);
        this.Cqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Wood, 0);
        this.pqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Water, 0);
        this.pqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Fire, 0);
        this.pqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Wood, 0);
        this.vqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Water, Protocol_1.Aki.Protocol.Tby.Z6n);
        this.vqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Fire, Protocol_1.Aki.Protocol.Tby.Z6n);
        this.vqy.set(Protocol_1.Aki.Protocol.Eby.Proto_Wood, Protocol_1.Aki.Protocol.Tby.Z6n);
        this.jlS.clear();
        this.$lS.clear();
        this.WlS.clear();
        this.qMS.clear();
        this.qgS.clear();
        this.yqy = 0;
        this.Sqy = 0;
        this.Eqy = !0;
        this.Ybc = !1;
        this.Iqy = ICommon_1.EGiantIdleType.Common;
        this.I0E = void 0;
        this.Tqy = 0;
        this.Rqy = !0
    }
    OnClear()
    {
        return this.Cqy.clear();
        this.pqy.clear();
        this.vqy.clear();
        this.jlS.clear();
        this.$lS.clear();
        this.WlS.clear();
        this.qMS.clear();
        this.qgS.clear();
        this.yqy = 0;
        this.Sqy = 0;
        this.Eqy = !0;
        this.Ybc = !1;
        this.Iqy = "";
        this.I0E = void 0;
        this.Tqy = 0;
        this.Rqy = !0
    }
    GetStableValue(t)
    {
        return this.Cqy.get(t) ?? 0
    }
    SetStableValue(t, e)
    {
        var i = this.GetStableValue(t);
        i !== e && (this.Cqy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStableValueChange, t, i, e); this.NotifyContentRedDotDirty())
    }
    GetStage(t)
    {
        return this.pqy.get(t) ?? 0
    }
    SetStage(t, e)
    {
        var i = this.GetStage(t);
        i !== e && (this.pqy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStageCross, t, i, e))
    }
    GetEcoStatus(t)
    {
        return this.vqy.get(t) ?? Protocol_1.Aki.Protocol.Tby.Z6n
    }
    SetEcoStatus(t, e)
    {
        var i = this.GetEcoStatus(t);
        i !== e && (this.vqy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantEcoStatusChange, t, i, e); this.NotifyContentRedDotDirty())
    }
    GetItemLocked(t)
    {
        return !this.jlS.has(t)
    }
    SetUnlockedDeliveryItems(t)
    {
        this.jlS.clear();
        for (const e of t) this.jlS.add(e);
        this.NotifyContentRedDotDirty()
    }
    AddUnlockedDeliveryItems(t)
    {
        for (const e of t) this.jlS.add(e);
        this.NotifyContentRedDotDirty()
    }
    SetPendingPicEco(t)
    {
        this.YlS = t
    }
    TakePendingPicEco()
    {
        var t = this.YlS;
        return this.YlS = void 0, t
    }
    GetTotalStableValue()
    {
        return this.yqy
    }
    CanChangeMood()
    {
        var t = this.GetTotalStableValue();
        for (const e of GiantConfig_1.GiantConfig.GetTotalNodes())
            if (t >= e.Goal && !this.IsNodeInteracted(e.Id)) return !0;
        return !1
    }
    SetTotalStableValue(t)
    {
        var e;
        this.yqy !== t && (e = this.yqy; this.yqy = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStableValueChange, void 0, e, t); this.NotifyContentRedDotDirty())
    }
    GetRewardGot(t)
    {
        return this.$lS.has(t)
    }
    SetGotRewardIds(t)
    {
        this.$lS.clear();
        for (const e of t) this.$lS.add(e);
        this.NotifyContentRedDotDirty()
    }
    IsNodeInteracted(t)
    {
        return this.WlS.has(t)
    }
    SetInteractedNodeIds(t)
    {
        this.WlS.clear();
        for (const e of t) this.WlS.add(e);
        this.NotifyContentRedDotDirty(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange)
    }
    AddInteractedNodeIds(t)
    {
        for (const e of t) this.WlS.add(e);
        this.NotifyContentRedDotDirty(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange)
    }
    IsInteractNodeRead(t)
    {
        return this.iXM(t, 1)
    }
    MarkActivatedNodesInteractRead()
    {
        let t = !1;
        for (const e of this.WlS) this.rXM(e, 1) && (t = !0);
        return !!t && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange); this.NotifyContentRedDotDirty(), !0)
    }
    GetAccessState(t)
    {
        return this.qMS.get(t) ?? Protocol_1.Aki.Protocol.EMS.Proto_AccessLock
    }
    SetAccessState(t, e)
    {
        this.qMS.set(t, e);
        this.NotifyContentRedDotDirty()
    }
    GetAccessItemInfos(t)
    {
        return this.qgS.get(t)
    }
    SetAccessItemInfos(t, e)
    {
        var i = new Map;
        for (const s of Object.keys(e)) i.set(Number(s), e[s]);
        this.qgS.set(t, i)
    }
    HasNewAccess(t)
    {
        return this.GetAccessState(t) !== Protocol_1.Aki.Protocol.EMS.Proto_AccessLock && !this.iXM(t, 0)
    }
    MarkAccessRead(t)
    {
        this.MarkAccessReadSilently(t) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, t, 0, 0); this.NotifyContentRedDotDirty())
    }
    MarkAccessReadSilently(t)
    {
        return this.rXM(t, 0)
    }
    MarkAccessReadBatch(t)
    {
        for (const e of t) this.rXM(e, 0);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, 0, 0, 0);
        this.NotifyContentRedDotDirty()
    }
    QrE(t, e)
    {
        return e * GiantDefine_1.GiantDefine.ReadCacheKeyTypeOffset + t
    }
    iXM(t, e)
    {
        var i = ModelManager_1.ModelManager.ActivityModel;
        return 0 !== this.LOe && void 0 !== i && i.GetActivityCacheDataByKey(this.LOe, 0; this.QrE(t, e)) === GiantDefine_1.GiantDefine.ReadFlagValue
    }
    rXM(t, e)
    {
        var i = ModelManager_1.ModelManager.ActivityModel;
        return 0 !== this.LOe && void 0 !== i && (t = this.QrE(t, e); i.GetActivityCacheDataByKey(this.LOe, 0, t) !== GiantDefine_1.GiantDefine.ReadFlagValue) && (i.SaveActivityDataByKey(this.LOe, t, GiantDefine_1.GiantDefine.ReadFlagValue), !0)
    }
    GetTotalStage()
    {
        return this.Sqy
    }
    SetTotalStage(t)
    {
        var e;
        this.Sqy !== t && (e = this.Sqy; this.Sqy = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStageCross, void 0, e, t))
    }
    GetIsBodyVisible()
    {
        return this.Eqy
    }
    SetIsBodyVisible(t)
    {
        this.Eqy = t
    }
    GetIsUnlocked()
    {
        return this.Ybc
    }
    SetIsUnlocked(t)
    {
        this.Ybc = t
    }
    GetCurrentIdleKey()
    {
        return this.Iqy
    }
    SetCurrentIdleKey(t)
    {
        this.Iqy = t
    }
    GetPendingRestoreIdleKey()
    {
        return this.I0E
    }
    SetPendingRestoreIdleKey(t)
    {
        this.I0E = t
    }
    GetCurrentMontageId()
    {
        return this.Tqy
    }
    GetCurrentMontageCanBeInterrupt()
    {
        return this.Rqy
    }
    SetCurrentMontage(t, e)
    {
        this.Tqy = t;
        this.Rqy = e
    }
    ClearCurrentMontage()
    {
        this.Tqy = 0;
        this.Rqy = !0
    }
    SetActivityId(t)
    {
        this.LOe = t
    }
    GetActivityId()
    {
        return this.LOe
    }
    NotifyContentRedDotDirty()
    {
        0 < this.LOe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe)
    }
}
exports.GiantModel = GiantModel;
//# sourceMappingURL=GiantModel.js.map
