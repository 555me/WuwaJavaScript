"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillMorphBase = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes");
BaseSkillComponent_1 = require("../BaseSkillComponent");
SpecialSkillBase_1 = require("./SpecialSkillBase");
class SpecialSkillMorphBase extends SpecialSkillBase_1.SpecialSkillBase
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.AnimComp = void 0;
        this.MorphComp = void 0;
        this.SkillComp = void 0;
        this.MontageComp = void 0;
        this.BuffComp = void 0;
        this.CueComp = void 0;
        this.TagComp = void 0;
        this.RoleQteComp = void 0;
        this.GlideStateListener = void 0;
        this.IsEnableOptimize = !0;
        this.OnBeforeChangeRole = (e, t) =>
        {
            this.RoleQteComp?.IsInQte || void 0 !== (e = this.ShouldResetMorphOnChangeRole(e, t)) && (this.LogResetMorph(3, ["TagId", e]); this.ResetMorph())
        };
        this.OnCharBeforeSkill = (e, t) =>
        {
            this.ShouldResetMorphBeforeSkill(e) && (this.LogResetMorph(0, ["SkillId", e]); this.ResetMorph())
        };
        this.OnBeforeCharAction = e =>
        {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(1, ["ActionType", e]); this.ResetMorph())
        };
        this.OnCharOnUnifiedMoveStateChanged = (e, t) =>
        {
            this.MorphComp?.IsMorphing() && t === CharacterUnifiedStateTypes_1.ECharMoveState.NormalSki && (this.LogResetMorph(7, ["OldMoveState", e], ["NewMoveState", t]); this.ResetMorph())
        };
        this.OnRoleDeadEnd = () =>
        {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(4); this.ResetMorph(!1))
        };
        this.OnRoleRevive = () =>
        {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(5); this.ResetMorph(!1))
        };
        this.OnExecuteAfterSetPlotMode = () =>
        {
            this.ShouldResetMorphOnPlotMode() && (this.LogResetMorph(2); this.ResetMorph())
        };
        this.OnCharacterMorphTypeChanged = (e, t, i) =>
        {
            this.RefreshNoUpdateMeshes(t)
        };
        this.OnBeforeSkillSimulateMontage = (e, t, i, s) =>
        {
            this.ActorComp?.IsRoleAndCtrlByMe || this.SyncRemoteSkillMontage(t)
        };
        this.OnGlideStateChanged = (e, t) =>
        {
            t && this.MorphComp?.IsMorphing() && this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id && (this.LogResetMorph(6); this.ResetMorph())
        }
    }
    get LogPrefix()
    {
        return this.constructor.name
    }
    OnStart()
    {
        var e = this.SpecialSkillComponent.Entity;
        this.ActorComp = e.GetComponent(3);
        this.AnimComp = e.GetComponent(50);
        this.MorphComp = e.GetComponent(323);
        this.SkillComp = e.GetComponent(45);
        this.MontageComp = e.GetComponent(27);
        this.BuffComp = e.GetComponent(232);
        this.CueComp = e.GetComponent(248);
        this.TagComp = e.GetComponent(227);
        this.RoleQteComp = e.GetComponent(111);
        this.RegisterMorphEvents()
    }
    OnEnd()
    {
        this.UnregisterMorphEvents();
        this.GlideStateListener?.EndTask();
        this.GlideStateListener = void 0
    }
    OnActivate()
    {
        var e = this.MorphComp?.GetMorphType();
        void 0 !== e && this.RefreshNoUpdateMeshes(e)
    }
    RegisterMorphEvents()
    {
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole; this.OnBeforeChangeRole), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnCharBeforeSkill), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget; this.OnBeforeCharAction), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnCharOnUnifiedMoveStateChanged), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd; this.OnRoleDeadEnd), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRevive; this.OnRoleRevive), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage; this.OnBeforeSkillSimulateMontage);
        this.GlideStateListener = this.TagComp?.ListenForTagAddOrRemove(262865373; this.OnGlideStateChanged)
    }
    UnregisterMorphEvents()
    {
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole; this.OnBeforeChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnCharBeforeSkill), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget; this.OnBeforeCharAction), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnCharOnUnifiedMoveStateChanged), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd; this.OnRoleDeadEnd), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRevive; this.OnRoleRevive), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage; this.OnBeforeSkillSimulateMontage)
    }
    ResetMorph(e = !0)
    {
        if (this.MorphComp?.IsMorphing())
        {
            this.OnBeforeResetMorph();
            for (const t of SpecialSkillMorphBase.ofg(this.MorphBuffsConfigKey)) this.BuffComp?.HasBuff(t) && this.BuffComp.RemoveBuff(t, -1; this.LogPrefix + ".ResetMorph");
            if (e)
                for (const i of SpecialSkillMorphBase.nfg(this.MorphCueIdConfigKey)) 0 < i && this.CueComp?.AddCue(i,
                {
                    Instant: !0
                })
        }
    }
    OnBeforeResetMorph()
    {}
    RefreshNoUpdateMeshes(e)
    {
        if (this.IsEnableOptimize)
        {
            var t = this.ActorComp?.Actor;
            if (t && this.AnimComp)
            {
                SpecialSkillMorphBase.eNu.clear();
                var i = [];
                s = this.MorphComp?.GetMorphDataMap();
                if (s)
                    for (const o of s.keys())
                        if (o !== e)
                        {
                            var h = this.GetSubMeshConfigKey(o);
                            for (const l of SpecialSkillMorphBase.nng(h)) i.includes(l) || i.push(l)
                        } if (0 < i.length)
                {
                    var r = t.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                    for (let e = 0; e < r.Num(); e++)
                    {
                        var a = r.Get(e);
                        n = a.GetName();
                        i.includes(n) && SpecialSkillMorphBase.eNu.add(a)
                    }
                }
                this.AnimComp.SetNoUpdateMeshes(SpecialSkillMorphBase.eNu), SpecialSkillMorphBase.eNu.clear()
            }
        }
    }
    LogResetMorph(e, ...t)
    {
        CombatLog_1.CombatLog.Info("Skill"; this.SpecialSkillComponent.Entity, "还原形态", ["Reason", e], ...t)
    }
    ShouldResetMorphBeforeSkill(e)
    {
        if (!this.SkillComp) return !1;
        var t = this.SkillComp.GetSkillInfo(e);
        if (!t) return !1;
        let i = !1;
        SpecialSkillMorphBase.Jog(e; this.ResetMorphSkillsConfigKey, SpecialSkillMorphBase.Zog) ? i = !0 : SpecialSkillMorphBase.Jog(e; this.NotResetMorphSkillsConfigKey, SpecialSkillMorphBase.tng) || t.GroupId !== BaseSkillComponent_1.SKILL_GROUP_MAIN ? i = !1 : this.SkillComp.HasSkillGenre(e, 10) && (i = !0);
        var s = Boolean(this.MorphComp?.IsMorphing()) && !i;
        h = this.SkillComp.GetSkill(e);
        this.SkillComp.Entity;
        if (h && 0 < t.MontagePaths.Num())
        {
            var r = t.MontagePaths;
            for (let e = 0; e < r.Num();
                ++e)
            {
                var a = r.Get(e);
                n = h.GetMontageByIndex(e);
                o = s ? this.MorphComp?.GetMontageByName(a) : this.MontageComp?.GetMontageByName(a, !1);
                n && o && n !== o || !n && o ? h.SetMontageByIndex(e, o) : n && !o && s && (i = !0; n = this.MontageComp?.GetMontageByName(a, !1)) && h.SetMontageByIndex(e, n)
            }
        }
        return i
    }
    ShouldResetMorphOnChangeRole(e, t)
    {
        if (e.Entity?.Id === this.SpecialSkillComponent.Entity.Id && this.MorphComp?.IsMorphing())
        {
            e = t?.Entity?.GetComponent(194)?.PositionState;
            if (e !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground)
            {
                e = SpecialSkillMorphBase.sfg(SpecialSkillMorphBase.ong; this.ChangeRoleResetMorphTagsConfigKey);
                if (0 < e.length)
                {
                    var i = t?.Entity?.GetComponent(227);
                    for (const s of e)
                        if (i?.HasTag(s)) return s
                }
            }
        }
    }
    ShouldResetMorphOnPlotMode()
    {
        var e;
        t = ModelManager_1.ModelManager.PlotModel?.PlotConfig;
        return !(!t || (e = t.PlotLevel; t = t.ShouldSwitchMainRole, !e) || "LevelC" !== e || t || (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.Id !== this.SpecialSkillComponent.Entity.Id || !this.MorphComp?.IsMorphing())
    }
    SyncRemoteSkillMontage(e)
    {
        var t = this.SkillComp?.GetSkill(e);
        e = t?.SkillInfo;
        if (t && e)
        {
            var i = this.MorphComp?.IsMorphing() ?? !1;
            if (0 < e.MontagePaths.Num())
            {
                var s = e.MontagePaths;
                for (let e = 0; e < s.Num();
                    ++e)
                {
                    var h = s.Get(e);
                    r = t.GetMontageByIndex(e);
                    h = i ? this.MorphComp?.GetMontageByName(h) : this.MontageComp?.GetMontageByName(h, !1);
                    (r && h && r !== h || !r && h) && (t.SetMontageByIndex(e, h); this.SkillComp?.Entity)
                }
            }
        }
    }
    static ing(e, t)
    {
        return t ? (e.has(t) || e.set(t, [...CommonParamById_1.configCommonParamById.GetIntArrayConfig(t) ?? []]), e.get(t)) : []
    }
    static Jog(e, t, i)
    {
        return !!t && this.ing(i, t).includes(e)
    }
    static sfg(e, t)
    {
        if (!t) return [];
        if (!e.has(t))
        {
            var i = CommonParamById_1.configCommonParamById.GetStringArrayConfig(t);
            s = [];
            if (i)
                for (const h of i) s.push(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(h));
            e.set(t, s)
        }
        return e.get(t)
    }
    static nng(e)
    {
        var t;
        return e ? (this.sng.has(e) || (t = CommonParamById_1.configCommonParamById.GetStringArrayConfig(e); this.sng.set(e, t ? [...t] : [])); this.sng.get(e)) : []
    }
    static ofg(e)
    {
        return e ? (this.afg.has(e) || this.afg.set(e, [...CommonParamById_1.configCommonParamById.GetLong54ArrayConfig(e) ?? []]); this.afg.get(e)) : []
    }
    static nfg(e)
    {
        return e ? (this.hfg.has(e) || this.hfg.set(e, [...CommonParamById_1.configCommonParamById.GetLong54ArrayConfig(e) ?? []]); this.hfg.get(e)) : []
    }
}(exports.SpecialSkillMorphBase = SpecialSkillMorphBase).Zog = new Map;
SpecialSkillMorphBase.tng = new Map;
SpecialSkillMorphBase.ong = new Map;
SpecialSkillMorphBase.sng = new Map;
SpecialSkillMorphBase.afg = new Map;
SpecialSkillMorphBase.hfg = new Map;
SpecialSkillMorphBase.eNu = new Set;
//# sourceMappingURL=SpecialSkillMorphBase.js.map
