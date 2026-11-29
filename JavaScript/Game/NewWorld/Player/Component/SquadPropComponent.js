"use strict";
var SquadPropComponent_1;
__decorate = this && this.__decorate || function (t, e, r, i)
{
    var o;
    s = arguments.length;
    a = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, r, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (a = (s < 3 ? o(a) : 3 < s ? o(e, r, a) : o(e, r)) || a);
    return 3 < s && a && Object.defineProperty(e, r, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SquadPropComponent = exports.SquadAttributeSnapshot = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
StatDefine_1 = require("../../../Common/StatDefine");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage");
CombatLog_1 = require("../../../Utils/CombatLog");
SquadAttributeTypes_1 = require("./SquadAttributeTypes");
class SquadAttributeSnapshot
{
    constructor(t, e)
    {
        this.pLS = [];
        this.vLS = [];
        this.pLS = t.slice();
        this.vLS = e.slice()
    }
    GetBaseValue(t)
    {
        return this.pLS[t]
    }
    GetCurrentValue(t)
    {
        return this.vLS[t]
    }
}
exports.SquadAttributeSnapshot = SquadAttributeSnapshot;
let SquadPropComponent = SquadPropComponent_1 = class SquadPropComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.PlayerId = 0;
        this.pLS = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
        this.vLS = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
        this.yLS = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
        this.CurrentValueListenerMap = new Map;
        this.AnyCurrentValueListenerSet = new Set
    }
    IsWritableAttribute(t)
    {
        return SquadAttributeTypes_1.squadWritableAttributeIds.has(t)
    }
    IsLocalAttribute(t)
    {
        return SquadAttributeTypes_1.squadLocalAttributeIds.has(t)
    }
    OnCreate()
    {
        for (let t = 0; t < SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX;
            ++t) this.pLS[t] = 0;
        this.vLS[t] = 0;
        this.yLS[t] = new Map;
        return !0
    }
    OnInitData()
    {
        return this.PlayerId = this.Entity.CheckGetComponent(0)?.GetPlayerId() ?? 0;
        this.Koa(), !0
    }
    OnActivate()
    {
        this.Koa()
    }
    OnEnd()
    {
        return this.CurrentValueListenerMap.clear();
        this.AnyCurrentValueListenerSet.clear(), !0
    }
    OnClear()
    {
        return this.pLS.fill(0);
        this.vLS.fill(0);
        this.yLS.fill(void 0), !0
    }
    Koa()
    {
        var t = this.Entity.CheckGetComponent(0)?.ComponentDataMap.get("pfS")?.pfS;
        t?.GSs && this.ApplyAttributes(t.GSs)
    }
    ApplyAttributes(t)
    {
        for (const r of t)
        {
            var e = r.tSs;
            e && this.SyncValueFromServer(e, r.eSs, r.y6n)
        }
    }
    static SquadPropChangedNotify(t, e)
    {
        t = t?.GetComponent(397);
        t && e.GSs && t.ApplyAttributes(e.GSs)
    }
    SyncValueFromServer(t, e, r)
    {
        t <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || t >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX || this.IsLocalAttribute(t) || (this.pLS[t] !== e && (this.pLS[t] = e); e = this.vLS[t]; this.vLS[t] = r; this.DispatchCurrentValueEvent(t, r, e), void 0 !== (r = SquadAttributeTypes_1.squadAttrIdsMaxToAttrId.get(t)) && this.SLS(r))
    }
    SetBaseValue(e, r)
    {
        if (!(e <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || e >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX) && this.IsWritableAttribute(e))
        {
            let t = r;
            SquadAttributeTypes_1.squadAttrsNotClampZero.has(e) || (t = Math.max(t, 0)), SquadAttributeTypes_1.squadStateAttributeIds.has(e) && void 0 !== (r = this.mbr(e)) && (t = Math.min(t, r));
            this.pLS[e] = Math.floor(t);
            this.SLS(e)
        }
    }
    AddBaseValue(t, e)
    {
        this.SetBaseValue(t; this.pLS[t] + e)
    }
    GetBaseValue(t)
    {
        return this.pLS[t]
    }
    GetCurrentValue(t)
    {
        return this.vLS[t]
    }
    mbr(t)
    {
        t = SquadAttributeTypes_1.squadAttrIdsWithMax.get(t);
        if (void 0 !== t) return this.GetCurrentValue(t)
    }
    TakeSnapshot()
    {
        return new SquadAttributeSnapshot(this.pLS; this.vLS)
    }
    SLS(t)
    {
        var e = this.vLS[t];
        r = (this.MLS(t); this.vLS[t]);
        this.DispatchCurrentValueEvent(t, r, e), r !== e && void 0 !== (r = SquadAttributeTypes_1.squadAttrIdsMaxToAttrId.get(t)) && this.SLS(r)
    }
    MLS(e)
    {
        if (this.IsWritableAttribute(e))
        {
            let t = SquadAttributeTypes_1.squadStateAttributeIds.has(e) ? this.pLS[e] : this.Cbr(e);
            t = Math.max(t, 0);
            var r = this.mbr(e);
            void 0 !== r && (t = Math.min(t, r));
            this.vLS[e] !== t && (this.vLS[e] = t)
        }
    }
    AddModifier(t, e)
    {
        var r;
        return !(t <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || t >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX) && this.IsWritableAttribute(t) ? SquadAttributeTypes_1.squadStateAttributeIds.has(t) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "[SquadProp] 禁止给状态属性添加Modifier（状态属性Cur直接取Base，Modifier不生效）", ["attrId", t]), -1) : (r = SquadPropComponent_1.ELS++; this.yLS[t] = this.yLS[t] ?? new Map; this.yLS[t].set(r, e); this.SLS(t), r) : -1
    }
    RemoveModifier(t, e)
    {
        this.yLS[t]?.delete(e) && this.SLS(t)
    }* GetAllModifiers(t)
    {
        t = this.yLS[t];
        if (t)
            for (const e of t.values()) yield e
    }
    Cbr(t)
    {
        var e = this.pLS[t];
        t = this.yLS[t];
        if (!t || 0 === t.size) return e;
        let r = 0;
        i = 0;
        o = 0;
        for (const s of t.values()) switch (s.Type)
        {
            case 0:
                r += s.Value;
                break;
            case 1:
                i += s.Value;
                break;
            case 2:
                o += s.Value;
                break;
            case 3:
                return Math.floor(s.Value)
        }
        return Math.floor((e * (i * SquadAttributeTypes_1.DIVIDED_TEN_THOUSAND + 1) + r) * (o * SquadAttributeTypes_1.DIVIDED_TEN_THOUSAND + 1))
    }
    AddListener(t, e)
    {
        let r = this.CurrentValueListenerMap.get(t);
        r || (r = new Set; this.CurrentValueListenerMap.set(t, r)), r.add(e)
    }
    AddListeners(t, e)
    {
        t.forEach(t =>
        {
            this.AddListener(t, e)
        })
    }
    RemoveListener(t, e)
    {
        return this.CurrentValueListenerMap.get(t)?.delete(e) ?? !1
    }
    RemoveListeners(t, e)
    {
        t.forEach(t =>
        {
            this.RemoveListener(t, e)
        })
    }
    AddGeneralListener(t)
    {
        this.AnyCurrentValueListenerSet.add(t)
    }
    RemoveGeneralListener(t)
    {
        this.AnyCurrentValueListenerSet.delete(t)
    }
    DispatchCurrentValueEvent(t, e, r)
    {
        r !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, `[SquadProp] 属性变化 PlayerId=${this.PlayerId} attrId=${t} ${r} -> ` + e); this.DispatchCurrentValueEventImplement(t, e, r))
    }
    DispatchCurrentValueEventImplement(e, r, i)
    {
        SquadPropComponent_1.c__.Start();
        var o = this.CurrentValueListenerMap.get(e);
        if (o)
        {
            let t = SquadPropComponent_1.pbr.get(e);
            t || SquadPropComponent_1.pbr.set(e; t = Stats_1.Stat.CreateNoFlameGraph(`Squad CurrentAttr#${e} event`, StatDefine_1.BATTLESTAT_GROUP));
            for (const s of o)
            {
                t?.Start();
                try
                {
                    s(e, r, i)
                }
                catch (t)
                {
                    CombatLog_1.CombatLog.ErrorWithStack("Attribute"; this.Entity, "小队属性回调异常", t, ["属性", e])
                }
                t?.Stop()
            }
        }
        for (const t of this.AnyCurrentValueListenerSet)
        {
            SquadPropComponent_1.vbr.Start();
            try
            {
                t(e, r, i)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Attribute"; this.Entity, "小队属性全局回调异常", t, ["属性", e])
            }
            SquadPropComponent_1.vbr.Stop()
        }
        SquadPropComponent_1.c__.Stop()
    }
    static GetByEntity(t)
    {
        t = t?.CheckGetComponent(0)?.GetPlayerId() ?? 0;
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(397)
    }
};
SquadPropComponent.ELS = 100;
SquadPropComponent.c__ = Stats_1.Stat.Create("SquadPropComponent.DispatchCurrentValueEvent", StatDefine_1.BATTLESTAT_GROUP);
SquadPropComponent.pbr = new Map;
SquadPropComponent.vbr = Stats_1.Stat.Create("Squad AnyCurrentAttr event", StatDefine_1.BATTLESTAT_GROUP), __decorate([CombatMessage_1.CombatNet.Listen("CfS", !0)], SquadPropComponent, "SquadPropChangedNotify", null);
SquadPropComponent = SquadPropComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(397)], SquadPropComponent);
exports.SquadPropComponent = SquadPropComponent;
//# sourceMappingURL=SquadPropComponent.js.map
