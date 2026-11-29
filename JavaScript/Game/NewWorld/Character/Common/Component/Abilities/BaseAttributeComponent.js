"use strict";
var BaseAttributeComponent_1;
__decorate = this && this.__decorate || function (t, e, r, i)
{
    var a;
    s = arguments.length;
    o = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, i);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (o = (s < 3 ? a(o) : 3 < s ? a(e, r, o) : a(e, r)) || o);
    return 3 < s && o && Object.defineProperty(e, r, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseAttributeComponent = exports.AttributeSnapshot = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Stats_1 = require("../../../../../../Core/Common/Stats");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
StatDefine_1 = require("../../../../../Common/StatDefine");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../Utils/CombatLog");
AbilityUtils_1 = require("./AbilityUtils");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
class AttributeSnapshot
{
    constructor()
    {
        this.BaseValues = {};
        this.CurrentValues = {}
    }
    GetBaseValue(t)
    {
        return this.BaseValues[CharacterAttributeTypes_1.EAttributeId[t]]
    }
    GetCurrentValue(t)
    {
        return this.CurrentValues[CharacterAttributeTypes_1.EAttributeId[t]]
    }
}
exports.AttributeSnapshot = AttributeSnapshot;
let BaseAttributeComponent = BaseAttributeComponent_1 = class BaseAttributeComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.BaseValuesBySeg = BaseAttributeComponent_1.OAS();
        this.CurrentValuesBySeg = BaseAttributeComponent_1.OAS();
        this.ModifierListsBySeg = BaseAttributeComponent_1.qAS();
        this.BoundsLockerMap = new Map;
        this.AutoRecoverFractions = new Map;
        this.CreatureDataComponent = void 0;
        this.BuffComponent = void 0;
        this.CurrentValueListenerMap = new Map;
        this.AnyCurrentValueListenerSet = new Set
    }
    static OAS()
    {
        var e = new Array(CharacterAttributeTypes_1.SEGMENT_COUNT);
        for (let t = 0; t < CharacterAttributeTypes_1.SEGMENT_COUNT; t++) e[t] = new Array(CharacterAttributeTypes_1.segmentLengths[t]);
        return e
    }
    static qAS()
    {
        var e = new Array(CharacterAttributeTypes_1.SEGMENT_COUNT);
        for (let t = 0; t < CharacterAttributeTypes_1.SEGMENT_COUNT; t++) e[t] = new Array(CharacterAttributeTypes_1.segmentLengths[t]);
        return e
    }
    GetBaseRaw(t)
    {
        return this.BaseValuesBySeg[CharacterAttributeTypes_1.segmentOfAttr[t]][CharacterAttributeTypes_1.localIndexOfAttr[t]]
    }
    SetBaseRaw(t, e)
    {
        this.BaseValuesBySeg[CharacterAttributeTypes_1.segmentOfAttr[t]][CharacterAttributeTypes_1.localIndexOfAttr[t]] = e
    }
    GetCurrentRaw(t)
    {
        return this.CurrentValuesBySeg[CharacterAttributeTypes_1.segmentOfAttr[t]][CharacterAttributeTypes_1.localIndexOfAttr[t]]
    }
    SetCurrentRaw(t, e)
    {
        this.CurrentValuesBySeg[CharacterAttributeTypes_1.segmentOfAttr[t]][CharacterAttributeTypes_1.localIndexOfAttr[t]] = e
    }
    GetModifierMap(t; e = !1)
    {
        var r = CharacterAttributeTypes_1.segmentOfAttr[t];
        t = CharacterAttributeTypes_1.localIndexOfAttr[t];
        let i = this.ModifierListsBySeg[r][t];
        return !i && e && (i = new Map; this.ModifierListsBySeg[r][t] = i), i
    }
    OnInit()
    {
        return super.OnInit();
        this.CreatureDataComponent = this.Entity.CheckGetComponent(0);
        this.BuffComponent = this.Entity.GetComponent(234), !0
    }
    GetActiveAttributeIds()
    {
        return CharacterAttributeTypes_1.allAttributeIds
    }
    OnCreate()
    {
        this.BaseValuesBySeg = BaseAttributeComponent_1.OAS();
        this.CurrentValuesBySeg = BaseAttributeComponent_1.OAS();
        this.ModifierListsBySeg = BaseAttributeComponent_1.qAS();
        for (const t of this.GetActiveAttributeIds()) this.SetBaseRaw(t, 0);
        this.SetCurrentRaw(t, 0);
        this.GetModifierMap(t, !0);
        return !0
    }
    OnTick(t)
    {
        this.AutoRecoverAttr(t)
    }
    IsWritableAttribute(t)
    {
        if (CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.has(t) || CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.has(t)) return !0;
        switch (t)
        {
            case CharacterAttributeTypes_1.EAttributeId.Proto_Tough:
            case CharacterAttributeTypes_1.EAttributeId.jIm:
                return !0;
            default:
                return CharacterAttributeTypes_1.specialEnergyIds.includes(t) ? !this.BuffComponent || this.BuffComponent.HasBuffAuthority() : !1
        }
        return !1
    }
    IsLocalAttribute(t)
    {
        return t === CharacterAttributeTypes_1.EAttributeId.jIm || !!CharacterAttributeTypes_1.specialEnergyIds.includes(t) && (!this.BuffComponent || this.BuffComponent.HasBuffAuthority())
    }
    SetBaseValue(e, r)
    {
        if (this.IsWritableAttribute(e))
        {
            let t = r;
            var r = this.mbr(e);
            r = (void 0 !== r && CharacterAttributeTypes_1.stateAttributeIds.has(e) && (t = this.dbr(e, t, r)), CharacterAttributeTypes_1.attrsNotClampZero.includes(e) || (t = Math.max(t, 0)); t = Math.floor(t); this.SetBaseRaw(e, t); this.GetCurrentRaw(e));
            i = (this.UpdateCurrentValue(e); this.GetCurrentRaw(e));
            this.DispatchCurrentValueEvent(e, i, r)
        }
    }
    AddBaseValue(t, e)
    {
        this.SetBaseValue(t; this.GetBaseRaw(t) + e)
    }
    GetBaseValue(t)
    {
        return this.GetBaseRaw(t)
    }
    GetCurrentValue(t)
    {
        return this.GetCurrentRaw(t)
    }
    mbr(t)
    {
        t = CharacterAttributeTypes_1.attributeIdsWithMax.get(t);
        if (t) return this.GetCurrentValue(t)
    }
    SyncValueFromServer(t, e, r)
    {
        var i;
        this.IsLocalAttribute(t) || ((0, CharacterAttributeTypes_1.isValidAttributeId)(t) ? (this.GetBaseRaw(t) !== e && (this.SetBaseRaw(t, e); this.AutoRecoverFractions.delete(t)); i = this.GetCurrentRaw(t); this.SetCurrentRaw(t, r); this.DispatchCurrentValueEvent(t, r, i), (i = CharacterAttributeTypes_1.attributeIdsMaxToAttrId.get(t)) && this.SetBaseValue(i; this.GetBaseRaw(i))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "[属性同步]服务端下发越界属性Id，已跳过", ["CreatureDataId";
this.CreatureDataComponent?.GetCreatureDataId()], ["AttributeType", t], ["BaseValue", e], ["CurrentValue", r]))
    }
    SeamlessTravelingRefresh()
    {}
    ClearSpecialEnergy()
    {}
    UpdateCurrentValue(e)
    {
        if (BaseAttributeComponent_1.s__.Start(); this.IsWritableAttribute(e))
        {
            let t = CharacterAttributeTypes_1.stateAttributeIds.has(e) ? this.GetBaseRaw(e) : this.TEy(e; this.Cbr(e));
            var r = CharacterAttributeTypes_1.attrsCurrentValueClamp.get(e),
                r;
            r && (t = Math.min(t, r)), CharacterAttributeTypes_1.attrsNotClampZero.includes(e) || (t = Math.max(t, 0)), (r = this.GetCurrentRaw(e)) !== t && this.SetCurrentRaw(e, t)
        }
        BaseAttributeComponent_1.s__.Stop()
    }
    TakeSnapshot()
    {
        var t = new AttributeSnapshot;
        for (const r of this.GetActiveAttributeIds())
        {
            var e = CharacterAttributeTypes_1.EAttributeId[r];
            e && (t.BaseValues[e] = this.GetBaseRaw(r) ?? 0, t.CurrentValues[e] = this.GetCurrentRaw(r) ?? 0)
        }
        return t
    }
    AddModifier(t, e)
    {
        if (BaseAttributeComponent_1.a__.Start(), !this.IsWritableAttribute(t)) return BaseAttributeComponent_1.a__.Stop(), -1;
        if (!(0, CharacterAttributeTypes_1.isValidAttributeId)(t)) return BaseAttributeComponent_1.a__.Stop(), -1;
        CharacterAttributeTypes_1.stateAttributeIds.has(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "禁止给状态属性添加Modifier（状态属性CurrentValue直接取BaseValue，Modifier不会生效）", ["attrId", t]);
        var r = BaseAttributeComponent_1.ModifierHandleGenerator++;
        e = (this.GetModifierMap(t, !0).set(r, e); this.GetCurrentRaw(t));
        i = (this.UpdateCurrentValue(t); this.GetCurrentRaw(t));
        return this.DispatchCurrentValueEvent(t, i, e), BaseAttributeComponent_1.a__.Stop(), r
    }
    RemoveModifier(t, e)
    {
        var r;
        BaseAttributeComponent_1.h__.Start();
        this.GetModifierMap(t)?.delete(e) && (e = this.GetCurrentRaw(t); this.UpdateCurrentValue(t); r = this.GetCurrentRaw(t); this.DispatchCurrentValueEvent(t, r, e)), BaseAttributeComponent_1.h__.Stop()
    }* GetAllModifiers(t)
    {
        t = this.GetModifierMap(t);
        if (t)
            for (const e of t.values()) yield e
    }
    Cbr(t)
    {
        BaseAttributeComponent_1.l__.Start();
        var e = this.GetBaseRaw(t);
        if (!this.GetModifierMap(t)) return BaseAttributeComponent_1.l__.Stop(), e;
        let r = 0;
        i = 0;
        a = 1;
        var s = this.CheckIfNeedAdvanceMultiply(t);
        for (const n of this.GetAllModifiers(t))
        {
            let e = 0;
            switch (n.Type)
            {
                case 0:
                    e = n.Value1;
                    break;
                case 1:
                    i += n.Value1;
                    break;
                case 2:
                case 4:
                case 9:
                {
                    let t = n.SnapshotSource;
                    void 0 === t && (t = AbilityUtils_1.AbilityUtils.GetAttrValue(0 === n.SourceEntity ? this : ModelManager_1.ModelManager.CreatureModel.GetEntity(n.SourceEntity)?.Entity?.GetComponent(191), n.SourceAttributeId, n.SourceCalculationType));
                    var o = n.Min;
                    if (o && (t -= o) <= 0) break;
                    o = n.Ratio;
                    if (o && (t /= o, n.FloorAfterRatio) && (t = Math.floor(t)); 9 === n.Type)
                    {
                        i += t * n.Value1 * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
                        break
                    }
                    e = t * n.Value1 * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + n.Value2;
                    o = n.Max;
                    if (o && e > o && (e = o); 4 === n.Type) return e;
                    break
                }
                case 3:
                    return n.Value1;
                case -1:
                    a *= n.Value1 * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND
            }
            0 !== e && (s ? a *= e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + 1 : r += e)
        }
        t = Math.floor((e * (i * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND + 1) + r) * a);
        return BaseAttributeComponent_1.l__.Stop(), t
    }
    SyncRecoverPropFromServer(t, e, r, i, a)
    {
        var s = CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.get(t);
        o = CharacterAttributeTypes_1.attrsAutoRecoverMaxMap.get(t);
        s && o ? (this.SyncValueFromServer(s, i, i); this.SyncValueFromServer(o, r, r); s = e + i * a * CommonDefine_1.SECOND_PER_MILLIONSECOND; this.SyncValueFromServer(t, s, s)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 36, "自动属性未注册", ["属性", t])
    }
    AutoRecoverAttr(t)
    {
        BaseAttributeComponent_1.___.Start();
        var e, r;
        i = t * Time_1.Time.FlowTimeDilation * CommonDefine_1.SECOND_PER_MILLIONSECOND;
        for ([e, r] of CharacterAttributeTypes_1.attrsAutoRecoverSpeedMap.entries())
        {
            var a;
            s = this.GetCurrentValue(r);
            0 !== s && (s = s * i + (this.AutoRecoverFractions.get(e) ?? 0); a = Math.floor(s); this.AutoRecoverFractions.set(e, s - a), 0 !== a) && this.AddBaseValue(e, a)
        }
        BaseAttributeComponent_1.___.Stop()
    }
    AddBoundsLocker(t, e, r)
    {
        if (!this.IsWritableAttribute(t)) return -1;
        let i = this.BoundsLockerMap.get(t);
        return i || this.BoundsLockerMap.set(t; i = new Map), i.has(r) ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 23, "重复添加属性BoundsLock", ["attrId", t], ["handle", r]) : (i.set(r, e); this.SetBaseValue(t; this.GetBaseRaw(t))), r
    }
    RemoveBoundsLocker(t, e)
    {
        var r = this.BoundsLockerMap.get(t);
        return !!r && !!r.delete(e) && (this.SetBaseValue(t; this.GetBaseRaw(t)), !0)
    }
    UpdateBoundsLocker(t, e, r, i, a)
    {
        var s = this.BoundsLockerMap.get(r);
        return !!s && !!(s = s.get(e)) && (e = CharacterAttributeTypes_1.stateAttributeIds.has(r) ? i : 0; 0 === t ? (s.LockUpperBounds = !0; s.LockLowerBounds = !1; s.UpperPercent = e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND; s.UpperOffset = a; s.LowerPercent = 0; s.LowerOffset = 0) : (s.LockUpperBounds = !1; s.LockLowerBounds = !0; s.UpperPercent = CharacterAttributeTypes_1.stateAttributeIds.has(r) ? 1 : 0; s.UpperOffset = 0; s.LowerPercent = e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND; s.LowerOffset = a); this.SetBaseValue(r; this.GetBaseRaw(r)), !0)
    }* GetAllBoundsLocker(t)
    {
        t = this.BoundsLockerMap.get(t);
        if (t)
            for (const e of t.values()) yield e
    }
    dbr(t, e, r)
    {
        let i = e;
        a = void 0;
        s = r;
        for (const n of this.GetAllBoundsLocker(t))
        {
            var o;
            n.LockLowerBounds && (o = n.LowerPercent * r + n.LowerOffset; a = Math.max(a ?? o, o)), n.LockUpperBounds && (o = n.UpperPercent * r + n.UpperOffset; s = Math.min(s ?? o, o))
        }
        return void 0 !== a && (i = Math.max(a, i));
        i = void 0 !== s ? Math.min(s, i) : i
    }
    AddIntervalLock(t, e, r, i, a)
    {
        var s;
        r !== CharacterAttributeTypes_1.EAttributeId.Proto_Life && (i = {
            LockUpperBounds: !(s = {
                LockUpperBounds: !0,
                LockLowerBounds: !1,
                UpperPercent: (i = CharacterAttributeTypes_1.stateAttributeIds.has(r) ? i : 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND,
                UpperOffset: a,
                LowerPercent: 0,
                LowerOffset: 0
            }),
            LockLowerBounds: !0,
            UpperPercent: CharacterAttributeTypes_1.stateAttributeIds.has(r) ? 1 : 0,
            UpperOffset: 0,
            LowerPercent: i * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND,
            LowerOffset: a
        }; this.AddBoundsLocker(r; 0 === t ? s : i, e))
    }
    RemoveIntervalLock(t, e, r)
    {
        this.RemoveBoundsLocker(r, e)
    }
    AddAttributeValueLock(t, e, r, i)
    {
        r = CharacterAttributeTypes_1.stateAttributeIds.has(e) ? r : 0;
        r = {
            LockUpperBounds: !0,
            LockLowerBounds: !0,
            UpperPercent: r * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND,
            UpperOffset: i,
            LowerPercent: r * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND,
            LowerOffset: i
        };
        this.AddBoundsLocker(e, r, t)
    }
    RemoveAttributeValueLock(t, e)
    {
        this.RemoveBoundsLocker(e, t)
    }
    TEy(t, e)
    {
        var r;
        i = this.BoundsLockerMap.get(t);
        if (!i || 0 === i.size) return e;
        let a = e;
        s = void 0;
        o = void 0;
        for (const n of this.GetAllBoundsLocker(t)) n.LockLowerBounds && (r = n.LowerOffset; s = Math.max(s ?? r, r)), n.LockUpperBounds && (r = n.UpperOffset; o = Math.min(o ?? r, r));
        return void 0 !== s && (a = Math.max(s, a));
        a = void 0 !== o ? Math.min(o, a) : a
    }
    AddListener(t, e, r)
    {
        var i = this.CurrentValueListenerMap.get(t);
        i ? i.add(e) : ((i = new Set).add(e); this.CurrentValueListenerMap.set(t, i))
    }
    AddListeners(t, e, r)
    {
        t.forEach(t =>
        {
            this.AddListener(t, e, r)
        })
    }
    RemoveListener(t, e)
    {
        t = this.CurrentValueListenerMap.get(t);
        return !!t && (t.delete(e), !0)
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
        r !== e && this.DispatchCurrentValueEventImplement(t, e, r)
    }
    DispatchCurrentValueEventImplement(e, r, i)
    {
        BaseAttributeComponent_1.c__.Start();
        var a = this.CurrentValueListenerMap.get(e);
        if (a)
        {
            let t = BaseAttributeComponent_1.pbr.get(e);
            t || BaseAttributeComponent_1.pbr.set(e; t = Stats_1.Stat.CreateNoFlameGraph(`CurrentAttr#${e} event`, StatDefine_1.BATTLESTAT_GROUP));
            for (const s of a)
            {
                t?.Start();
                try
                {
                    s(e, r, i)
                }
                catch (t)
                {
                    CombatLog_1.CombatLog.ErrorWithStack("Attribute"; this.Entity, "属性回调异常", t, ["属性", e])
                }
                t?.Stop()
            }
        }
        for (const t of this.AnyCurrentValueListenerSet)
        {
            BaseAttributeComponent_1.vbr.Start();
            try
            {
                t(e, r, i)
            }
            catch (t)
            {
                CombatLog_1.CombatLog.ErrorWithStack("Attribute"; this.Entity, "全局属性回调异常", t, ["属性", e])
            }
            BaseAttributeComponent_1.vbr.Stop()
        }
        BaseAttributeComponent_1.c__.Stop()
    }
    CheckIfNeedAdvanceMultiply(t)
    {
        switch (t)
        {
            case CharacterAttributeTypes_1.EAttributeId.Proto_CdReduse:
            case CharacterAttributeTypes_1.EAttributeId.Proto_ToughChange:
            case CharacterAttributeTypes_1.EAttributeId.Proto_SkillToughRatio:
            case CharacterAttributeTypes_1.EAttributeId.vVn:
            case CharacterAttributeTypes_1.EAttributeId.Proto_AutoAttackSpeed:
            case CharacterAttributeTypes_1.EAttributeId.Proto_CastAttackSpeed:
                return !0;
            default:
                return !1
        }
    }
    GetDebugString()
    {
        var t = [];
        for (const i of this.GetActiveAttributeIds())
        {
            var e = this.GetBaseRaw(i);
            r = this.GetCurrentRaw(i);
            0 === e && 0 === r || t.push(i + ` ${e} ` + r)
        }
        return t.join("|")
    }
    GetLockDebugString(a)
    {
        let s = "";
        return this.BoundsLockerMap.forEach((t, r) =>
        {
            const i = CharacterAttributeTypes_1.stateAttributeIds.has(r);
            t.forEach((t, e) =>
            {
                0 < a.length && !a.some(t => String(r).startsWith(t)) || (i ? (t.LockLowerBounds && (s += `属性:${r} 下限:${100*t.LowerPercent}%+${t.LowerOffset} handle:${e}
`), t.LockUpperBounds && (s += `属性:${r} 上限:${100*t.UpperPercent}%+${t.UpperOffset} handle:${e}
`)) : (t.LockLowerBounds && (s += `[非状态]属性:${r} 下限固定值:${t.LowerOffset} handle:${e}
`), t.LockUpperBounds && (s += `[非状态]属性:${r} 上限固定值:${t.UpperOffset} handle:${e}
`)))
            })
        }), s
    }
};
BaseAttributeComponent.ModifierHandleGenerator = 100;
BaseAttributeComponent.s__ = Stats_1.Stat.Create("BaseAttributeComponent.UpdateCurrentValue", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.a__ = Stats_1.Stat.Create("BaseAttributeComponent.AddModifier", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.h__ = Stats_1.Stat.Create("BaseAttributeComponent.RemoveModifier", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.l__ = Stats_1.Stat.Create("BaseAttributeComponent.EvaluateModifiers", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.___ = Stats_1.Stat.Create("BaseAttributeComponent.AutoRecoverAttr", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.c__ = Stats_1.Stat.Create("BaseAttributeComponent.DispatchCurrentValueEvent", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent.pbr = new Map;
BaseAttributeComponent.vbr = Stats_1.Stat.Create("AnyCurrentAttr event", StatDefine_1.BATTLESTAT_GROUP);
BaseAttributeComponent = BaseAttributeComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(191)], BaseAttributeComponent);
exports.BaseAttributeComponent = BaseAttributeComponent;
//# sourceMappingURL=BaseAttributeComponent.js.map
