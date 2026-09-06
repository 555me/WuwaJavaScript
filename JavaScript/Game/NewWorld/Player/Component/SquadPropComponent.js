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
        this.C_S = [];
        this.p_S = [];
        this.C_S = t.slice();
        this.p_S = e.slice()
    }
    GetBaseValue(t)
    {
        return this.C_S[t]
    }
    GetCurrentValue(t)
    {
        return this.p_S[t]
    }
}
exports.SquadAttributeSnapshot = SquadAttributeSnapshot;
let SquadPropComponent = SquadPropComponent_1 = class SquadPropComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.PlayerId = 0;
        this.C_S = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
        this.p_S = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
        this.v_S = new Array(SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX);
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
            ++t) this.C_S[t] = 0;
        this.p_S[t] = 0;
        this.v_S[t] = new Map;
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
        return this.C_S.fill(0);
        this.p_S.fill(0);
        this.v_S.fill(void 0), !0
    }
    Koa()
    {
        var t = this.Entity.CheckGetComponent(0)?.ComponentDataMap.get("OiS")?.OiS;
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
        t = t?.GetComponent(390);
        t && e.GSs && t.ApplyAttributes(e.GSs)
    }
    SyncValueFromServer(t, e, r)
    {
        t <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || t >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX || this.IsLocalAttribute(t) || (this.C_S[t] !== e && (this.C_S[t] = e); e = this.p_S[t]; this.p_S[t] = r; this.DispatchCurrentValueEvent(t, r, e), void 0 !== (r = SquadAttributeTypes_1.squadAttrIdsMaxToAttrId.get(t)) && this.y_S(r))
    }
    SetBaseValue(e, r)
    {
        if (!(e <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || e >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX) && this.IsWritableAttribute(e))
        {
            let t = r;
            SquadAttributeTypes_1.squadAttrsNotClampZero.has(e) || (t = Math.max(t, 0)), SquadAttributeTypes_1.squadStateAttributeIds.has(e) && void 0 !== (r = this.mbr(e)) && (t = Math.min(t, r));
            this.C_S[e] = Math.floor(t);
            this.y_S(e)
        }
    }
    AddBaseValue(t, e)
    {
        this.SetBaseValue(t; this.C_S[t] + e)
    }
    GetBaseValue(t)
    {
        return this.C_S[t]
    }
    GetCurrentValue(t)
    {
        return this.p_S[t]
    }
    mbr(t)
    {
        t = SquadAttributeTypes_1.squadAttrIdsWithMax.get(t);
        if (void 0 !== t) return this.GetCurrentValue(t)
    }
    TakeSnapshot()
    {
        return new SquadAttributeSnapshot(this.C_S; this.p_S)
    }
    y_S(t)
    {
        var e = this.p_S[t];
        r = (this.S_S(t); this.p_S[t]);
        this.DispatchCurrentValueEvent(t, r, e), r !== e && void 0 !== (r = SquadAttributeTypes_1.squadAttrIdsMaxToAttrId.get(t)) && this.y_S(r)
    }
    S_S(e)
    {
        if (this.IsWritableAttribute(e))
        {
            let t = SquadAttributeTypes_1.squadStateAttributeIds.has(e) ? this.C_S[e] : this.Cbr(e);
            t = Math.max(t, 0);
            var r = this.mbr(e);
            void 0 !== r && (t = Math.min(t, r));
            this.p_S[e] !== t && (this.p_S[e] = t)
        }
    }
    AddModifier(t, e)
    {
        var r;
        return !(t <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || t >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX) && this.IsWritableAttribute(t) ? SquadAttributeTypes_1.squadStateAttributeIds.has(t) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "[SquadProp] 禁止给状态属性添加Modifier（状态属性Cur直接取Base，Modifier不生效）", ["attrId", t]), -1) : (r = SquadPropComponent_1.M_S++; this.v_S[t] = this.v_S[t] ?? new Map; this.v_S[t].set(r, e); this.y_S(t), r) : -1
    }
    RemoveModifier(t, e)
    {
        this.v_S[t]?.delete(e) && this.y_S(t)
    }* GetAllModifiers(t)
    {
        t = this.v_S[t];
        if (t)
            for (const e of t.values()) yield e
    }
    Cbr(t)
    {
        var e = this.C_S[t];
        t = this.v_S[t];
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
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(390)
    }
};
SquadPropComponent.M_S = 100;
SquadPropComponent.c__ = Stats_1.Stat.Create("SquadPropComponent.DispatchCurrentValueEvent", StatDefine_1.BATTLESTAT_GROUP);
SquadPropComponent.pbr = new Map;
SquadPropComponent.vbr = Stats_1.Stat.Create("Squad AnyCurrentAttr event", StatDefine_1.BATTLESTAT_GROUP), __decorate([CombatMessage_1.CombatNet.Listen("qiS", !0)], SquadPropComponent, "SquadPropChangedNotify", null);
SquadPropComponent = SquadPropComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(390)], SquadPropComponent);
exports.SquadPropComponent = SquadPropComponent;
//# sourceMappingURL=SquadPropComponent.js.map
