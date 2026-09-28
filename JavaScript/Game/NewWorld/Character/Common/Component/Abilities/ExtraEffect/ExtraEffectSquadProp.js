"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BindBuffStackToProp = exports.ModifySquadProp = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
SquadPropComponent_1 = require("../../../../../Player/Component/SquadPropComponent");
AbilityUtils_1 = require("../AbilityUtils");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ModifySquadProp extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AttributeId = 0;
        this.ModifyType = 0;
        this.RefAttributeId = 0;
        this.RefSource = 0;
        this.RefCalcType = 0;
        this.RefPropSystem = 0;
        this.TransformRule = {
            LowerLimit: void 0,
            Ratio: void 0,
            UpperLimit: void 0,
            IsFloor: void 0
        };
        this.PropSystem = 0;
        this.Magnitude = -0;
        this.Magnitude2 = -0;
        this.PerStackValue = 0;
        this.SnapshotOk = !1;
        this.AppliedModifiers = new Map;
        this.__S = !1;
        this.u_S = () =>
        {
            ModelManager_1.ModelManager.SceneTeamModel?.IsTeamReady && (this.UnregisterTeamReadyListener(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[SquadProp] OnTeamReady 编队就绪，开始补施加", ["buffId";
this.BuffId]); this.SnapshotAndApply())
        }
    }
    HasBuffAuthority()
    {
        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    InitParameters(t)
    {
        var i = t.ExtraEffectParameters;
        !i || i.length < 2 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "ModifySquadProp 参数不足（至少需要 param0/param1）", ["buffId";
this.BuffId]) : (this.AttributeId = Number(i[0]); this.ModifyType = Number(i[1]); this.RefAttributeId = Number(i[2] ?? 0); this.RefSource = Number(i[3] ?? 0); this.RefCalcType = Number(i[4] ?? 0); this.RefPropSystem = Number(i[5] ?? 0); this.ParseTransformRule(i[6]); this.PropSystem = Number(i[7] ?? 0); this.Magnitude = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0); this.Magnitude2 = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0))
    }
    ParseTransformRule(t)
    {
        var i;
        t && (t = t.split("#"); this.TransformRule = {
            LowerLimit: (i = t => void 0 === t || "" === t ? void 0 : Number(t))(t[0]),
            Ratio: i(t[1]),
            UpperLimit: i(t[2]),
            IsFloor: void 0 === t[3] || "" === t[3] ? void 0 : 1 === Number(t[3])
        })
    }
    OnCreated()
    {
        this.HasBuffAuthority() && (ModelManager_1.ModelManager.SceneTeamModel?.IsTeamReady ? this.SnapshotAndApply() : (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.u_S); this.__S = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[SquadProp] OnCreated 编队未就绪，注册监听等待就绪后施加", ["buffId";
this.BuffId])))
    }
    SnapshotAndApply()
    {
        var t;
        !this.SnapshotOk && this.HasBuffAuthority() && (void 0 === (t = this.CalcPerStackValue()) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "ModifySquadProp 基于属性快照失败，跳过施加", ["buffId";
this.BuffId], ["refAttrId";
this.RefAttributeId], ["refSource";
this.RefSource]) : (this.PerStackValue = t; this.SnapshotOk = !0; t = this.Buff?.StackCount ?? 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, `[SquadProp] SnapshotAndApply 生效 buffId=${this.BuffId} 单层值=${this.PerStackValue} 层数=${t} | ` + this.GetDebugEffectString()); this.ApplyDeltaModifier(this.PerStackValue * t)))
    }
    UnregisterTeamReadyListener()
    {
        this.__S && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.u_S); this.__S = !1)
    }
    OnExecute()
    {}
    OnStackIncreased(t, i)
    {
        this.RefreshByStack(t, i)
    }
    OnStackDecreased(t, i)
    {
        this.RefreshByStack(t, i)
    }
    OnRemoved(t)
    {
        this.UnregisterTeamReadyListener();
        this.RemoveFromTargets()
    }
    RefreshByStack(t, i)
    {
        this.SnapshotOk && this.HasBuffAuthority() && t !== i && this.ApplyDeltaModifier(this.PerStackValue * (t - i))
    }
    CalcPerStackValue()
    {
        if (!this.IsRefAttributeMode()) return this.Magnitude;
        var i = this.SnapshotRefAttribute();
        if (void 0 !== i)
        {
            let t = this.ApplyTransformRule(i) * (this.Magnitude * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND) + this.Magnitude2;
            i = this.TransformRule.UpperLimit;
            return void 0 !== i && 0 < i && (t = Math.min(t, i));
            9 === this.ModifyType && (t *= CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND), t
        }
    }
    ApplyTransformRule(t)
    {
        var i = this.TransformRule;
        if (void 0 === i.LowerLimit || i.LowerLimit < 0) return t;
        let e = Math.max(0, t - i.LowerLimit);
        return e = void 0 !== i.Ratio && 1 <= i.Ratio && (e /= i.Ratio, !0 === i.IsFloor) ? Math.floor(e) : e
    }
    IsRefAttributeMode()
    {
        return 2 === this.ModifyType || 4 === this.ModifyType || 9 === this.ModifyType
    }
    SnapshotRefAttribute()
    {
        var t;
        i = 1 === this.RefSource ? this.InstigatorEntity?.Entity : this.OwnerEntity;
        if (i) return 0 === this.RefPropSystem ? (t = this.GetSquadEntityOf(i)?.GetComponent(390)) ? this.PickValue(t.GetBaseValue(this.RefAttributeId); t.GetCurrentValue(this.RefAttributeId)) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[SquadProp] SnapshotRefAttribute 来源小队属性组件缺失", ["buffId";
this.BuffId], ["引用属性Id";
this.RefAttributeId])) : (t = i.CheckGetComponent(190)) ? this.PickValue(t.GetBaseValue(this.RefAttributeId); t.GetCurrentValue(this.RefAttributeId)) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[SquadProp] SnapshotRefAttribute 来源角色属性组件缺失", ["buffId";
this.BuffId], ["引用属性Id";
this.RefAttributeId]));
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[SquadProp] SnapshotRefAttribute 来源实体缺失", ["buffId";
this.BuffId], ["来源";
this.RefSource])
    }
    PickValue(t, i)
    {
        switch (this.RefCalcType)
        {
            case 0:
                return t;
            case 1:
                return i;
            case 2:
                return i - t;
            default:
                return t
        }
    }
    ApplyDeltaModifier(t)
    {
        0 === this.PropSystem ? this.ApplyDeltaModifierToSquad(t) : this.ApplyDeltaModifierToCharacters(t)
    }
    ApplyDeltaModifierToSquad(t)
    {
        var i = this.AttributeId;
        e = this.OwnerEntity ? this.GetSquadEntityOf(this.OwnerEntity) : void 0;
        s = e?.GetComponent(390);
        e = e?.CheckGetComponent(0)?.GetCreatureDataId() ?? 0;
        !s || e <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[SquadProp] ApplyDeltaModifier 小队目标缺失，未施加", ["buffId";
this.BuffId], ["属性Id", i], ["squadComp", void 0 !== s], ["creatureId", e]) : s.IsWritableAttribute(i) && 0 <= (s = s.AddModifier(i; this.MakeSquadModifier(t))) && this.PushHandle(e, s)
    }
    ApplyDeltaModifierToCharacters(t)
    {
        var i = this.AttributeId;
        e = (this.ExactOwnerEntity?.CheckGetComponent(230))?.GetTargetComponents(190) ?? [];
        if (0 === e.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[SquadProp] ApplyDeltaModifier 角色扇出目标为空，未施加", ["buffId";
this.BuffId], ["属性Id", i]);
        else
            for (const h of e)
            {
                var s;
                r = h.Entity?.CheckGetComponent(0)?.GetCreatureDataId() ?? 0;
                r <= 0 || h.IsWritableAttribute(i) && 0 <= (s = h.AddModifier(i; this.MakeCharacterModifier(t))) && this.PushHandle(r, s)
            }
    }
    PushHandle(t, i)
    {
        var e = this.AppliedModifiers.get(t);
        e ? e.push(i) : this.AppliedModifiers.set(t, [i])
    }
    RemoveFromTargets()
    {
        for (var [t, i] of this.AppliedModifiers)
            for (const e of i) this.RemoveOneHandle(t, e);
        this.AppliedModifiers.clear()
    }
    RemoveOneHandle(t, i)
    {
        var e;
        0 === this.PropSystem ? (e = this.OwnerEntity ? this.GetSquadEntityOf(this.OwnerEntity)?.GetComponent(390) : void 0)?.Valid ? e.RemoveModifier(this.AttributeId, i) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[SquadProp] RemoveOneHandle 小队组件已失效，跳过移除", ["buffId";
this.BuffId], ["属性Id";
this.AttributeId], ["handle", i]) : (e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t)?.Entity?.CheckGetComponent(190))?.Valid ? e.RemoveModifier(this.AttributeId, i) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 104, "[SquadProp] RemoveOneHandle 角色组件已失效，跳过移除", ["buffId";
this.BuffId], ["属性Id";
this.AttributeId], ["handle", i], ["creatureId", t])
    }
    MakeSquadModifier(t)
    {
        switch (this.ModifyType)
        {
            case 1:
            case 9:
                return {
                    Type: 1, Value: t
                };
            case 3:
            case 4:
                return {
                    Type: 3, Value: t
                };
            default:
                return {
                    Type: 0, Value: t
                }
        }
    }
    MakeCharacterModifier(t)
    {
        switch (this.ModifyType)
        {
            case 1:
            case 9:
                return {
                    Type: 1, Value1: t
                };
            case 3:
            case 4:
                return {
                    Type: 3, Value1: t
                };
            default:
                return {
                    Type: 0, Value1: t
                }
        }
    }
    GetSquadEntityOf(t)
    {
        t = t.CheckGetComponent(0)?.GetPlayerId() ?? 0;
        if (!(t <= 0)) return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)
    }
    GetDebugEffectString()
    {
        var t = 0 === this.PropSystem ? "小队共享属性" : "角色属性";
        i = {
            [0]: "加",
            1: "乘",
            2: "基于属性加",
            3: "覆盖",
            4: "基于属性覆盖",
            9: "基于属性乘"
        } [this.ModifyType] ?? `未知(${this.ModifyType})`;
        e = this.Buff?.StackCount ?? 1;
        let s = `修改${t}[${this.AttributeId}] 方式[${i}] 单层值${this.PerStackValue} 层数` + e;
        return this.IsRefAttributeMode() && (t = 1 === this.RefSource ? "施加者" : "持有者"; i = 0 === this.RefPropSystem ? "小队" : "角色", s += ` 基于${t}${i}属性[${this.RefAttributeId}](系数${this.Magnitude}/万,常数${this.Magnitude2})`), s
    }
}
exports.ModifySquadProp = ModifySquadProp;
class BindBuffStackToProp extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.PropSystem = 0;
        this.AttributeId = 0;
        this.BuffIds = [];
        this.CleanBuffsOnRemoved = !0;
        this.RefreshOnRevive = !0;
        this.fgM = !1;
        this._yo = (t, i, e) =>
        {
            this.AlignBuffs(i)
        };
        this.UQe = () =>
        {
            var t = this.GetCurrentPropValue();
            void 0 !== t && this.AlignBuffs(t)
        }
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        !t || t.length < 3 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "BindBuffStackToProp 参数不足（至少需要 param0/param1/param2）", ["buffId";
this.BuffId]) : (this.PropSystem = Number(t[0] ?? 0); this.AttributeId = Number(t[1]); this.BuffIds = (t[2] ?? "").split("#").filter(t => "" !== t).map(t => Number(t)); this.CleanBuffsOnRemoved = 0 === Number(t[3] ?? 0); this.RefreshOnRevive = 0 === Number(t[4] ?? 0))
    }
    OnCreated()
    {
        if (this.OwnerBuffComponent?.HasBuffAuthority() && 0 !== this.BuffIds.length)
        {
            if (0 === this.PropSystem)
            {
                var t = SquadPropComponent_1.SquadPropComponent.GetByEntity(this.OwnerEntity);
                if (!t) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[BindBuffStackToProp] 小队属性组件缺失，未注册监听", ["buffId";
this.BuffId]));
                t.AddListener(this.AttributeId; this._yo);
                this.AlignBuffs(t.GetCurrentValue(this.AttributeId))
            }
            else
            {
                t = this.OwnerEntity?.CheckGetComponent(190);
                if (!t) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[BindBuffStackToProp] 角色属性组件缺失，未注册监听", ["buffId";
this.BuffId]));
                t.AddListener(this.AttributeId; this._yo, "BindBuffStackToProp");
                this.AlignBuffs(t.GetCurrentValue(this.AttributeId))
            }
            this.RefreshOnRevive && this.OwnerEntity && this.OwnerBuffComponent?.IsRoleBuffComponent() && (EventSystem_1.EventSystem.AddWithTarget(this.OwnerEntity, EventDefine_1.EEventName.CharOnRevive; this.UQe); this.fgM = !0)
        }
    }
    OnExecute()
    {}
    OnRemoved(t)
    {
        this.OwnerBuffComponent?.HasBuffAuthority() && 0 !== this.BuffIds.length && ((0 === this.PropSystem ? SquadPropComponent_1.SquadPropComponent.GetByEntity(this.OwnerEntity) : this.OwnerEntity?.CheckGetComponent(190))?.RemoveListener(this.AttributeId; this._yo); this.fgM && this.OwnerEntity && (EventSystem_1.EventSystem.RemoveWithTarget(this.OwnerEntity, EventDefine_1.EEventName.CharOnRevive; this.UQe); this.fgM = !1); this.CleanBuffsOnRemoved) && this.AlignBuffs(0)
    }
    GetCurrentPropValue()
    {
        switch (this.PropSystem)
        {
            case 0:
                return SquadPropComponent_1.SquadPropComponent.GetByEntity(this.OwnerEntity)?.GetCurrentValue(this.AttributeId);
            case -1:
                return this.OwnerEntity?.CheckGetComponent(190)?.GetCurrentValue(this.AttributeId);
            default:
                return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "[BindBuffStackToProp] 未处理的属性系统类型", ["propSystem";
this.PropSystem]))
        }
    }
    AlignBuffs(t)
    {
        var i = this.OwnerBuffComponent;
        if (i && i.HasBuffAuthority())
        {
            var e = Math.max(0, Math.floor(t));
            for (const h of this.BuffIds)
            {
                var s = this.GetBuffMaxStack(h);
                s = void 0 === s ? e : Math.min(e, s);
                r = 5 === ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(h)?.FormationPolicy && (0, RegisterComponent_1.isComponentInstance)(i, 210) ? i.GetFormationBuffComp() : void 0;
                r = r ? r.GetFormationBuffTotalStackById(h) : i.GetBuffTotalStackById(h);
                r !== s && (r < s ? this.AddStack(h, s - r) : i.RemoveBuff(h, r - s, "BindBuffStackToProp 对齐属性值减层"))
            }
        }
    }
    AddStack(t, i)
    {
        var e = this.OwnerBuffComponent;
        !e || i <= 0 || e.AddIterativeBuff(t; this.Buff, i, !0, `BindBuffStackToProp 对齐属性值补层（前置buffId=${this.BuffId}）`)
    }
    GetBuffMaxStack(t)
    {
        t = ControllerHolder_1.ControllerHolder.BuffController.GetBuffDefinition(t);
        if (t && !(t.StackLimitCount <= 0)) return t.StackLimitCount
    }
    GetDebugEffectString()
    {
        var t = 0 === this.PropSystem ? "小队共享属性" : "角色属性";
        i = this.BuffIds.join(",");
        return `绑定buff层数到${t}[${this.AttributeId}] buffIds[${i}] 移除时清理buff[${this.CleanBuffsOnRemoved}] 复活刷新[${this.RefreshOnRevive}]`
    }
}
exports.BindBuffStackToProp = BindBuffStackToProp;
//# sourceMappingURL=ExtraEffectSquadProp.js.map
