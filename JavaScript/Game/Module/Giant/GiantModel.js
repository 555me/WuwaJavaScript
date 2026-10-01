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
        this.$Dy = new Map;
        this.WDy = new Map;
        this.KDy = new Map;
        this.JXy = new Set;
        this.ZXy = new Set;
        this.eYy = new Set;
        this.bhS = new Map;
        this.biS = new Map;
        this.QDy = 0;
        this.XDy = 0;
        this.zDy = !0;
        this.Ybc = !1;
        this.JDy = "";
        this.yPM = void 0;
        this.oYy = void 0;
        this.ZDy = 0;
        this.eAy = !0;
        this.LOe = 0
    }
    OnInit()
    {
        return this.$Dy.set(Protocol_1.Aki.Protocol.VMy.Proto_Water, 0);
        this.$Dy.set(Protocol_1.Aki.Protocol.VMy.Proto_Fire, 0);
        this.$Dy.set(Protocol_1.Aki.Protocol.VMy.Proto_Wood, 0);
        this.WDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Water, 0);
        this.WDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Fire, 0);
        this.WDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Wood, 0);
        this.KDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Water, Protocol_1.Aki.Protocol.jMy.Z6n);
        this.KDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Fire, Protocol_1.Aki.Protocol.jMy.Z6n);
        this.KDy.set(Protocol_1.Aki.Protocol.VMy.Proto_Wood, Protocol_1.Aki.Protocol.jMy.Z6n);
        this.JXy.clear();
        this.ZXy.clear();
        this.eYy.clear();
        this.bhS.clear();
        this.biS.clear();
        this.QDy = 0;
        this.XDy = 0;
        this.zDy = !0;
        this.Ybc = !1;
        this.JDy = ICommon_1.EGiantIdleType.Common;
        this.yPM = void 0;
        this.ZDy = 0;
        this.eAy = !0
    }
    OnClear()
    {
        return this.$Dy.clear();
        this.WDy.clear();
        this.KDy.clear();
        this.JXy.clear();
        this.ZXy.clear();
        this.eYy.clear();
        this.bhS.clear();
        this.biS.clear();
        this.QDy = 0;
        this.XDy = 0;
        this.zDy = !0;
        this.Ybc = !1;
        this.JDy = "";
        this.yPM = void 0;
        this.ZDy = 0;
        this.eAy = !0
    }
    GetStableValue(t)
    {
        return this.$Dy.get(t) ?? 0
    }
    SetStableValue(t, e)
    {
        var i = this.GetStableValue(t);
        i !== e && (this.$Dy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStableValueChange, t, i, e); this.NotifyContentRedDotDirty())
    }
    GetStage(t)
    {
        return this.WDy.get(t) ?? 0
    }
    SetStage(t, e)
    {
        var i = this.GetStage(t);
        i !== e && (this.WDy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStageCross, t, i, e))
    }
    GetEcoStatus(t)
    {
        return this.KDy.get(t) ?? Protocol_1.Aki.Protocol.jMy.Z6n
    }
    SetEcoStatus(t, e)
    {
        var i = this.GetEcoStatus(t);
        i !== e && (this.KDy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantEcoStatusChange, t, i, e); this.NotifyContentRedDotDirty())
    }
    GetItemLocked(t)
    {
        return !this.JXy.has(t)
    }
    SetUnlockedDeliveryItems(t)
    {
        this.JXy.clear();
        for (const e of t) this.JXy.add(e);
        this.NotifyContentRedDotDirty()
    }
    AddUnlockedDeliveryItems(t)
    {
        for (const e of t) this.JXy.add(e);
        this.NotifyContentRedDotDirty()
    }
    SetPendingPicEco(t)
    {
        this.oYy = t
    }
    TakePendingPicEco()
    {
        var t = this.oYy;
        return this.oYy = void 0, t
    }
    GetTotalStableValue()
    {
        return this.QDy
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
        this.QDy !== t && (e = this.QDy; this.QDy = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStableValueChange, void 0, e, t); this.NotifyContentRedDotDirty())
    }
    GetRewardGot(t)
    {
        return this.ZXy.has(t)
    }
    SetGotRewardIds(t)
    {
        this.ZXy.clear();
        for (const e of t) this.ZXy.add(e);
        this.NotifyContentRedDotDirty()
    }
    IsNodeInteracted(t)
    {
        return this.eYy.has(t)
    }
    SetInteractedNodeIds(t)
    {
        this.eYy.clear();
        for (const e of t) this.eYy.add(e);
        this.NotifyContentRedDotDirty(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange)
    }
    AddInteractedNodeIds(t)
    {
        for (const e of t) this.eYy.add(e);
        this.NotifyContentRedDotDirty(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange)
    }
    IsInteractNodeRead(t)
    {
        return this.jpM(t, 1)
    }
    MarkActivatedNodesInteractRead()
    {
        let t = !1;
        for (const e of this.eYy) this.$pM(e, 1) && (t = !0);
        return !!t && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange); this.NotifyContentRedDotDirty(), !0)
    }
    GetAccessState(t)
    {
        return this.bhS.get(t) ?? Protocol_1.Aki.Protocol.NaS.Proto_AccessLock
    }
    SetAccessState(t, e)
    {
        this.bhS.set(t, e);
        this.NotifyContentRedDotDirty()
    }
    GetAccessItemInfos(t)
    {
        return this.biS.get(t)
    }
    SetAccessItemInfos(t, e)
    {
        var i = new Map;
        for (const s of Object.keys(e)) i.set(Number(s), e[s]);
        this.biS.set(t, i)
    }
    HasNewAccess(t)
    {
        return this.GetAccessState(t) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && !this.jpM(t, 0)
    }
    MarkAccessRead(t)
    {
        this.MarkAccessReadSilently(t) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, t, 0, 0); this.NotifyContentRedDotDirty())
    }
    MarkAccessReadSilently(t)
    {
        return this.$pM(t, 0)
    }
    MarkAccessReadBatch(t)
    {
        for (const e of t) this.$pM(e, 0);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, 0, 0, 0);
        this.NotifyContentRedDotDirty()
    }
    OEM(t, e)
    {
        return e * GiantDefine_1.GiantDefine.ReadCacheKeyTypeOffset + t
    }
    jpM(t, e)
    {
        var i = ModelManager_1.ModelManager.ActivityModel;
        return 0 !== this.LOe && void 0 !== i && i.GetActivityCacheDataByKey(this.LOe, 0; this.OEM(t, e)) === GiantDefine_1.GiantDefine.ReadFlagValue
    }
    $pM(t, e)
    {
        var i = ModelManager_1.ModelManager.ActivityModel;
        return 0 !== this.LOe && void 0 !== i && (t = this.OEM(t, e); i.GetActivityCacheDataByKey(this.LOe, 0, t) !== GiantDefine_1.GiantDefine.ReadFlagValue) && (i.SaveActivityDataByKey(this.LOe, t, GiantDefine_1.GiantDefine.ReadFlagValue), !0)
    }
    GetTotalStage()
    {
        return this.XDy
    }
    SetTotalStage(t)
    {
        var e;
        this.XDy !== t && (e = this.XDy; this.XDy = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStageCross, void 0, e, t))
    }
    GetIsBodyVisible()
    {
        return this.zDy
    }
    SetIsBodyVisible(t)
    {
        this.zDy = t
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
        return this.JDy
    }
    SetCurrentIdleKey(t)
    {
        this.JDy = t
    }
    GetPendingRestoreIdleKey()
    {
        return this.yPM
    }
    SetPendingRestoreIdleKey(t)
    {
        this.yPM = t
    }
    GetCurrentMontageId()
    {
        return this.ZDy
    }
    GetCurrentMontageCanBeInterrupt()
    {
        return this.eAy
    }
    SetCurrentMontage(t, e)
    {
        this.ZDy = t;
        this.eAy = e
    }
    ClearCurrentMontage()
    {
        this.ZDy = 0;
        this.eAy = !0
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
