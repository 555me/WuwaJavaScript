"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractSecondConfirmContext = exports.CustomContext = exports.SplinePointArrivalContext = exports.CombinationContext = exports.ClientEventContext = exports.GeneralLogicTreeContext = exports.FlowActionContext = exports.PlotContext = exports.GmLevelActionContext = exports.GuaranteeContext = exports.TriggerContext = exports.InstanceDungeonContext = exports.LevelPlayContext = exports.QuestContext = exports.DynamicInteractContext = exports.EntityContext = exports.GeneralContext = void 0;
class GeneralContext
{
    constructor()
    {
        this.Type = void 0;
        this.SubType = void 0;
        this.DUe = !1
    }
    Reset()
    {
        this.SubType = void 0
    }
    static GetObj(t, e, n)
    {
        let s = void 0;
        r = GeneralContext.RUe.get(t);
        return r || (r = [], GeneralContext.RUe.set(t, r)), 0 < r.length ? (s = r.pop()).DUe = !1 : s = new n;
        s.SubType = e, s
    }
    Release()
    {
        if (this.Reset(), !this.DUe)
        {
            let t = GeneralContext.RUe.get(this.Type);
            t || (t = [], GeneralContext.RUe.set(this.Type, t)), t.push(this);
            this.DUe = !0
        }
    }
    static Copy(e)
    {
        if (e)
        {
            let t = void 0;
            switch (e.Type)
            {
                case 2:
                    t = QuestContext.Create(e.QuestId, e.SubType);
                    break;
                case 3:
                    t = LevelPlayContext.Create(e.LevelPlayId, e.SubType);
                    break;
                case 1:
                    t = EntityContext.Create(e.EntityId, e.SubType);
                    break;
                case 4:
                    t = InstanceDungeonContext.Create(e.InstanceDungeonId, e.SubType);
                    break;
                case 5:
                    t = TriggerContext.Create(e.TriggerEntityId, e.OtherEntityId, e.SubType, e.TriggerType);
                    break;
                case 6:
                    t = GeneralLogicTreeContext.Create(e.BtType, e.TreeIncId, e.TreeConfigId, e.NodeId, e.SubType);
                    break;
                case 7:
                    t = TriggerContext.Create(e.SubType);
                    break;
                case 10:
                    t = ClientEventContext.Create(e.EventName, ...e.Params);
                    break;
                case 11:
                    t = CombinationContext.Create(...e.Contexts);
                    break;
                case 13:
                    t = DynamicInteractContext.Create(e.EntityId, e.FinalContext);
                    break;
                case 9:
                    t = PlotContext.Create(e.FlowIncId, e.SubType);
                    break;
                case 16:
                    t = SplinePointArrivalContext.Create(e.EntityId, e.SplineId, e.PointIndex)
            }
            return t
        }
    }
    static ExtractContext(t, e)
    {
        return t.Type === e ? t : 11 === t.Type && t.GetContextByType(e) || void 0
    }
}(exports.GeneralContext = GeneralContext).RUe = new Map;
class EntityContext extends GeneralContext
{
    constructor()
    {
        super();
        this.EntityId = 0;
        this.ClientExecuteActions = !1;
        this.SequencePath = void 0;
        this.A7M = void 0;
        this.Type = 1
    }
    Reset()
    {
        this.EntityId = 0
    }
    static Create(t = 0, e)
    {
        e = GeneralContext.GetObj(1, e, EntityContext);
        return e.EntityId = t, e
    }
    AddSubParam(t, e)
    {
        this.A7M || (this.A7M = new Map);
        this.A7M.set(t, e)
    }
    GetSubParam(t)
    {
        return this.A7M?.get(t)
    }
}
exports.EntityContext = EntityContext;
class DynamicInteractContext extends GeneralContext
{
    constructor()
    {
        super();
        this.EntityId = 0;
        this.FinalContext = void 0;
        this.Type = 13
    }
    Reset()
    {
        this.EntityId = 0
    }
    static Create(t = 0, e, n)
    {
        n = GeneralContext.GetObj(13, n, DynamicInteractContext);
        return n.EntityId = t;
        n.FinalContext = e, n
    }
}
exports.DynamicInteractContext = DynamicInteractContext;
class QuestContext extends GeneralContext
{
    constructor()
    {
        super();
        this.QuestId = 0;
        this.Type = 2
    }
    Reset()
    {
        this.QuestId = 0
    }
    static Create(t = 0, e)
    {
        e = GeneralContext.GetObj(2, e, QuestContext);
        return e.QuestId = t, e
    }
}
exports.QuestContext = QuestContext;
class LevelPlayContext extends GeneralContext
{
    constructor()
    {
        super();
        this.LevelPlayId = 0;
        this.Type = 3
    }
    Reset()
    {
        this.LevelPlayId = 0
    }
    static Create(t = 0, e)
    {
        e = GeneralContext.GetObj(3, e, LevelPlayContext);
        return e.LevelPlayId = t, e
    }
}
exports.LevelPlayContext = LevelPlayContext;
class InstanceDungeonContext extends GeneralContext
{
    constructor()
    {
        super();
        this.InstanceDungeonId = 0;
        this.Type = 4
    }
    Reset()
    {
        this.InstanceDungeonId = 0
    }
    static Create(t = 0, e, n)
    {
        n = GeneralContext.GetObj(4, n, InstanceDungeonContext);
        return n.InstanceDungeonId = t, n
    }
}
exports.InstanceDungeonContext = InstanceDungeonContext;
class TriggerContext extends GeneralContext
{
    constructor()
    {
        super();
        this.TriggerEntityId = 0;
        this.OtherEntityId = 0;
        this.TriggerType = 0;
        this.IsClientTrigger = !1;
        this.Type = 5
    }
    static Create(t = 0; e = 0, n, s, r)
    {
        n = GeneralContext.GetObj(5, n, TriggerContext);
        return n.TriggerEntityId = t;
        n.OtherEntityId = e;
        n.TriggerType = s ?? 0;
        n.IsClientTrigger = r ?? !1, n
    }
}
exports.TriggerContext = TriggerContext;
class GuaranteeContext extends GeneralContext
{
    constructor()
    {
        super();
        this.GuaranteeReason = 0;
        this.Type = 7
    }
    static Create(t; e = 0)
    {
        t = GeneralContext.GetObj(7, t, GuaranteeContext);
        return t.GuaranteeReason = e, t
    }
}
exports.GuaranteeContext = GuaranteeContext;
class GmLevelActionContext extends GeneralContext
{
    constructor()
    {
        super();
        this.Type = 8
    }
    Reset()
    {}
    static Create(t)
    {
        return GeneralContext.GetObj(8, t, GmLevelActionContext)
    }
}
exports.GmLevelActionContext = GmLevelActionContext;
class PlotContext extends GeneralContext
{
    constructor()
    {
        super();
        this.FlowIncId = 0;
        this.Type = 9
    }
    Reset()
    {
        this.FlowIncId = 0
    }
    static Create(t, e)
    {
        e = GeneralContext.GetObj(9, e, PlotContext);
        return e.FlowIncId = t, e
    }
}
exports.PlotContext = PlotContext;
class FlowActionContext extends GeneralContext
{
    constructor()
    {
        super();
        this.FlowActionId = 0;
        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0;
        this.Type = 15
    }
    Reset()
    {
        this.FlowActionId = 0;
        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0
    }
    static Create(t, e)
    {
        e = GeneralContext.GetObj(15, e, FlowActionContext);
        return e.FlowActionId = t.uHn;
        e.FlowListName = t.v5n;
        e.FlowId = t.M5n;
        e.StateId = t.S5n, e
    }
}
exports.FlowActionContext = FlowActionContext;
class GeneralLogicTreeContext extends GeneralContext
{
    constructor()
    {
        super();
        this.TreeIncId = BigInt(0);
        this.TreeConfigId = 0;
        this.NodeId = 0;
        this.BtType = 0;
        this.Type = 6
    }
    Reset()
    {
        this.TreeIncId = BigInt(0);
        this.NodeId = 0
    }
    static Create(t; e = BigInt(0); n = 0; s = 0, r)
    {
        r = GeneralContext.GetObj(6, r, GeneralLogicTreeContext);
        return r.BtType = t;
        r.TreeIncId = e;
        r.TreeConfigId = n;
        r.NodeId = s, r
    }
}
exports.GeneralLogicTreeContext = GeneralLogicTreeContext;
class ClientEventContext extends GeneralContext
{
    constructor()
    {
        super();
        this.EventName = void 0;
        this.Params = void 0;
        this.Type = 10
    }
    GetEventHandleParams()
    {
        return this.Params
    }
    Reset()
    {
        this.EventName = void 0;
        this.Params = void 0
    }
    static Create(t, ...e)
    {
        var n = GeneralContext.GetObj(10, void 0, ClientEventContext);
        return n.EventName = t;
        n.Params = e, n
    }
}
exports.ClientEventContext = ClientEventContext;
class CombinationContext extends GeneralContext
{
    constructor()
    {
        super();
        this.Contexts = void 0;
        this.Type = 11
    }
    Reset()
    {
        this.Contexts = void 0
    }
    static Create(...t)
    {
        var e = GeneralContext.GetObj(11, void 0, CombinationContext);
        e.Contexts = [];
        for (const n of t) 11 === n.Type ? n.Contexts && e.Contexts.push(...n.Contexts) : e.Contexts.push(n);
        return e
    }
    GetContextByType(e)
    {
        if (this.Contexts)
            for (let t = this.Contexts.length - 1; 0 <= t; t--)
            {
                var n = this.Contexts[t];
                if (n.Type === e) return n
            }
    }
}
exports.CombinationContext = CombinationContext;
class SplinePointArrivalContext extends GeneralContext
{
    constructor()
    {
        super();
        this.EntityId = 0;
        this.SplineId = 0;
        this.PointIndex = 0;
        this.Type = 16
    }
    Reset()
    {
        super.Reset();
        this.EntityId = 0;
        this.SplineId = 0;
        this.PointIndex = 0
    }
    static Create(t, e, n)
    {
        var s = GeneralContext.GetObj(16, void 0, SplinePointArrivalContext);
        return s.EntityId = t;
        s.SplineId = e;
        s.PointIndex = n, s
    }
}
exports.SplinePointArrivalContext = SplinePointArrivalContext;
class CustomContext extends GeneralContext
{
    constructor()
    {
        super();
        this.jWc = void 0;
        this.Type = 12;
        this.jWc = {}
    }
    SetValueRestricted(t, e)
    {
        this.jWc[t] = e
    }
    GetValueRestricted(t)
    {
        var e = this.jWc;
        if (e && t in e) return e[t]
    }
    static Create()
    {
        return GeneralContext.GetObj(12, void 0, CustomContext)
    }
}
exports.CustomContext = CustomContext;
class InteractSecondConfirmContext extends GeneralContext
{
    constructor()
    {
        super();
        this.Handle = 0;
        this.Option = void 0;
        this.ConfirmCallback = void 0;
        this.Type = 14
    }
    static Create(t, e)
    {
        var n = GeneralContext.GetObj(14, void 0, InteractSecondConfirmContext);
        return n.Handle = t;
        n.Option = e, n
    }
}
exports.InteractSecondConfirmContext = InteractSecondConfirmContext;
//# sourceMappingURL=LevelGeneralContextDefine.js.map
