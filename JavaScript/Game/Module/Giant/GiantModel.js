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
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
GiantConfig_1 = require("./GiantConfig");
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
        this.rYy = void 0;
        this.VRS = void 0;
        this.QDy = 0;
        this.XDy = 0;
        this.zDy = !0;
        this.Ybc = !1;
        this.JDy = "";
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
        this.rYy = void 0;
        this.VRS = void 0;
        this.QDy = 0;
        this.XDy = 0;
        this.zDy = !0;
        this.Ybc = !1;
        this.JDy = "";
        this.ZDy = 0;
        this.eAy = !0
    }
    GetStableValue(t)
    {
        return this.$Dy.get(t) ?? 0
    }
    SetStableValue(t, e)
    {
        var s = this.GetStableValue(t);
        s !== e && (this.$Dy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStableValueChange, t, s, e); this.NotifyContentRedDotDirty())
    }
    GetStage(t)
    {
        return this.WDy.get(t) ?? 0
    }
    SetStage(t, e)
    {
        var s = this.GetStage(t);
        s !== e && (this.WDy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantStageCross, t, s, e))
    }
    GetEcoStatus(t)
    {
        return this.KDy.get(t) ?? Protocol_1.Aki.Protocol.jMy.Z6n
    }
    SetEcoStatus(t, e)
    {
        var s = this.GetEcoStatus(t);
        s !== e && (this.KDy.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantEcoStatusChange, t, s, e); this.NotifyContentRedDotDirty())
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
        return this.HRS().has(t)
    }
    MarkActivatedNodesInteractRead()
    {
        var t = this.HRS();
        let e = !1;
        for (const s of this.eYy) t.has(s) || (t.add(s); e = !0);
        return !!e && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantInteractReadNodeIds, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantNodeInteractChange); this.NotifyContentRedDotDirty(), !0)
    }
    HRS()
    {
        return void 0 === this.VRS && (this.VRS = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantInteractReadNodeIds) ?? new Set);
        this.VRS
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
        var s = new Map;
        for (const i of Object.keys(e)) s.set(Number(i), e[i]);
        this.biS.set(t, s)
    }
    HasNewAccess(t)
    {
        return this.GetAccessState(t) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && !this.nYy().has(t)
    }
    MarkAccessRead(t)
    {
        this.MarkAccessReadSilently(t) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGiantAccessProgressChange, t, 0, 0); this.NotifyContentRedDotDirty())
    }
    MarkAccessReadSilently(t)
    {
        var e = this.nYy();
        return !e.has(t) && (e.add(t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantAccessReadIds, e), !0)
    }
    MarkAccessReadBatch(t)
    {
        var e = this.nYy();
        let s = !1;
        for (const i of t) e.has(i) || (e.add(i); s = !0);
        s && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantAccessReadIds, e)
    }
    nYy()
    {
        return void 0 === this.rYy && (this.rYy = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantAccessReadIds) ?? new Set);
        this.rYy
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
