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
        this.ForceResetTagListener = void 0;
        this.IsEnableOptimize = !0;
        this.OnBeforeChangeRole = (t, e) =>
        {
            this.RoleQteComp?.IsInQte || void 0 !== (t = this.ShouldResetMorphOnChangeRole(t, e)) && (this.LogResetMorph(3, ["TagId", t]); this.ResetMorph())
        };
        this.OnCharBeforeSkill = (t, e) =>
        {
            this.ShouldResetMorphBeforeSkill(t) && (this.LogResetMorph(0, ["SkillId", t]); this.ResetMorph())
        };
        this.OnBeforeCharAction = t =>
        {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(1, ["ActionType", t]); this.ResetMorph())
        };
        this.OnCharOnUnifiedMoveStateChanged = (t, e) =>
        {
            this.MorphComp?.IsMorphing() && e === CharacterUnifiedStateTypes_1.ECharMoveState.NormalSki && (this.LogResetMorph(7, ["OldMoveState", t], ["NewMoveState", e]); this.ResetMorph())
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
        this.OnCharacterMorphTypeChanged = (t, e, i) =>
        {
            this.RefreshNoUpdateMeshes(e)
        };
        this.OnBeforeSkillSimulateMontage = (t, e, i, s) =>
        {
            this.ActorComp?.IsRoleAndCtrlByMe || this.SyncRemoteSkillMontage(e)
        };
        this.OnGlideStateChanged = (t, e) =>
        {
            e && this.MorphComp?.IsMorphing() && this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id && (this.LogResetMorph(6); this.ResetMorph())
        };
        this.OnForceResetTagChanged = (t, e) =>
        {
            e && (this.LogResetMorph(8); this.ResetMorph())
        }
    }
    get LogPrefix()
    {
        return this.constructor.name
    }
    OnStart()
    {
        var t = this.SpecialSkillComponent.Entity;
        this.ActorComp = t.GetComponent(3);
        this.AnimComp = t.GetComponent(49);
        this.MorphComp = t.GetComponent(321);
        this.SkillComp = t.GetComponent(44);
        this.MontageComp = t.GetComponent(27);
        this.BuffComp = t.GetComponent(230);
        this.CueComp = t.GetComponent(246);
        this.TagComp = t.GetComponent(225);
        this.RoleQteComp = t.GetComponent(110);
        this.RegisterMorphEvents()
    }
    OnEnd()
    {
        this.UnregisterMorphEvents();
        this.GlideStateListener?.EndTask();
        this.GlideStateListener = void 0;
        this.ForceResetTagListener?.EndTask();
        this.ForceResetTagListener = void 0
    }
    OnActivate()
    {
        var t = this.MorphComp?.GetMorphType();
        void 0 !== t && this.RefreshNoUpdateMeshes(t)
    }
    RegisterMorphEvents()
    {
        var t = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole; this.OnBeforeChangeRole), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnCharBeforeSkill), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnBeforeCharActionWithTarget; this.OnBeforeCharAction), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnCharOnUnifiedMoveStateChanged), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadEnd; this.OnRoleDeadEnd), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRevive; this.OnRoleRevive), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage; this.OnBeforeSkillSimulateMontage);
        this.GlideStateListener = this.TagComp?.ListenForTagAddOrRemove(262865373; this.OnGlideStateChanged);
        this.ForceResetTagListener = this.TagComp?.ListenForTagAddOrRemove(1037857257; this.OnForceResetTagChanged)
    }
    UnregisterMorphEvents()
    {
        var t = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole; this.OnBeforeChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode; this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnCharBeforeSkill), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnBeforeCharActionWithTarget; this.OnBeforeCharAction), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.OnCharOnUnifiedMoveStateChanged), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadEnd; this.OnRoleDeadEnd), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnRevive; this.OnRoleRevive), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage; this.OnBeforeSkillSimulateMontage)
    }
    ResetMorph(t = !0)
    {
        if (this.MorphComp?.IsMorphing())
        {
            this.OnBeforeResetMorph();
            for (const e of SpecialSkillMorphBase.ofg(this.MorphBuffsConfigKey)) this.BuffComp?.HasBuff(e) && this.BuffComp.RemoveBuff(e, -1; this.LogPrefix + ".ResetMorph");
            if (t)
                for (const i of SpecialSkillMorphBase.nfg(this.MorphCueIdConfigKey)) 0 < i && this.CueComp?.AddCue(i,
                {
                    Instant: !0
                })
        }
    }
    OnBeforeResetMorph()
    {}
    RefreshNoUpdateMeshes(t)
    {
        if (this.IsEnableOptimize)
        {
            var e = this.ActorComp?.Actor;
            if (e && this.AnimComp)
            {
                SpecialSkillMorphBase.eNu.clear();
                var i = [];
                s = this.MorphComp?.GetMorphDataMap();
                if (s)
                    for (const n of s.keys())
                        if (n !== t)
                        {
                            var h = this.GetSubMeshConfigKey(n);
                            for (const l of SpecialSkillMorphBase.nng(h)) i.includes(l) || i.push(l)
                        } if (0 < i.length)
                {
                    var r = e.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                    for (let t = 0; t < r.Num(); t++)
                    {
                        var a = r.Get(t);
                        o = a.GetName();
                        i.includes(o) && SpecialSkillMorphBase.eNu.add(a)
                    }
                }
                this.AnimComp.SetNoUpdateMeshes(SpecialSkillMorphBase.eNu), SpecialSkillMorphBase.eNu.clear()
            }
        }
    }
    LogResetMorph(t, ...e)
    {
        CombatLog_1.CombatLog.Info("Skill"; this.SpecialSkillComponent.Entity, "还原形态", ["Reason", t], ...e)
    }
    ShouldResetMorphBeforeSkill(t)
    {
        if (!this.SkillComp) return !1;
        var e = this.SkillComp.GetSkillInfo(t);
        if (!e) return !1;
        let i = !1;
        SpecialSkillMorphBase.Jog(t; this.ResetMorphSkillsConfigKey, SpecialSkillMorphBase.Zog) ? i = !0 : SpecialSkillMorphBase.Jog(t; this.NotResetMorphSkillsConfigKey, SpecialSkillMorphBase.tng) || e.GroupId !== BaseSkillComponent_1.SKILL_GROUP_MAIN ? i = !1 : this.SkillComp.HasSkillGenre(t, 10) && (i = !0);
        var s = Boolean(this.MorphComp?.IsMorphing()) && !i;
        h = this.SkillComp.GetSkill(t);
        this.SkillComp.Entity;
        if (h && 0 < e.MontagePaths.Num())
        {
            var r = e.MontagePaths;
            for (let t = 0; t < r.Num();
                ++t)
            {
                var a = r.Get(t);
                o = h.GetMontageByIndex(t);
                n = s ? this.MorphComp?.GetMontageByName(a) : this.MontageComp?.GetMontageByName(a, !1);
                o && n && o !== n || !o && n ? h.SetMontageByIndex(t, n) : o && !n && s && (i = !0; o = this.MontageComp?.GetMontageByName(a, !1)) && h.SetMontageByIndex(t, o)
            }
        }
        return i
    }
    ShouldResetMorphOnChangeRole(t, e)
    {
        if (t.Entity?.Id === this.SpecialSkillComponent.Entity.Id && this.MorphComp?.IsMorphing())
        {
            t = e?.Entity?.GetComponent(193)?.PositionState;
            if (t !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground)
            {
                t = SpecialSkillMorphBase.sfg(SpecialSkillMorphBase.ong; this.ChangeRoleResetMorphTagsConfigKey);
                if (0 < t.length)
                {
                    var i = e?.Entity?.GetComponent(225);
                    for (const s of t)
                        if (i?.HasTag(s)) return s
                }
            }
        }
    }
    ShouldResetMorphOnPlotMode()
    {
        var t;
        e = ModelManager_1.ModelManager.PlotModel?.PlotConfig;
        return !(!e || (t = e.PlotLevel; e = e.ShouldSwitchMainRole, !t) || "LevelC" !== t || e || (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.Id !== this.SpecialSkillComponent.Entity.Id || !this.MorphComp?.IsMorphing())
    }
    SyncRemoteSkillMontage(t)
    {
        var e = this.SkillComp?.GetSkill(t);
        t = e?.SkillInfo;
        if (e && t)
        {
            var i = this.MorphComp?.IsMorphing() ?? !1;
            if (0 < t.MontagePaths.Num())
            {
                var s = t.MontagePaths;
                for (let t = 0; t < s.Num();
                    ++t)
                {
                    var h = s.Get(t);
                    r = e.GetMontageByIndex(t);
                    h = i ? this.MorphComp?.GetMontageByName(h) : this.MontageComp?.GetMontageByName(h, !1);
                    (r && h && r !== h || !r && h) && (e.SetMontageByIndex(t, h); this.SkillComp?.Entity)
                }
            }
        }
    }
    static ing(t, e)
    {
        return e ? (t.has(e) || t.set(e, [...CommonParamById_1.configCommonParamById.GetIntArrayConfig(e) ?? []]), t.get(e)) : []
    }
    static Jog(t, e, i)
    {
        return !!e && this.ing(i, e).includes(t)
    }
    static sfg(t, e)
    {
        if (!e) return [];
        if (!t.has(e))
        {
            var i = CommonParamById_1.configCommonParamById.GetStringArrayConfig(e);
            s = [];
            if (i)
                for (const h of i) s.push(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(h));
            t.set(e, s)
        }
        return t.get(e)
    }
    static nng(t)
    {
        var e;
        return t ? (this.sng.has(t) || (e = CommonParamById_1.configCommonParamById.GetStringArrayConfig(t); this.sng.set(t, e ? [...e] : [])); this.sng.get(t)) : []
    }
    static ofg(t)
    {
        return t ? (this.afg.has(t) || this.afg.set(t, [...CommonParamById_1.configCommonParamById.GetLong54ArrayConfig(t) ?? []]); this.afg.get(t)) : []
    }
    static nfg(t)
    {
        return t ? (this.hfg.has(t) || this.hfg.set(t, [...CommonParamById_1.configCommonParamById.GetLong54ArrayConfig(t) ?? []]); this.hfg.get(t)) : []
    }
}(exports.SpecialSkillMorphBase = SpecialSkillMorphBase).Zog = new Map;
SpecialSkillMorphBase.tng = new Map;
SpecialSkillMorphBase.ong = new Map;
SpecialSkillMorphBase.sng = new Map;
SpecialSkillMorphBase.afg = new Map;
SpecialSkillMorphBase.hfg = new Map;
SpecialSkillMorphBase.eNu = new Set;
//# sourceMappingURL=SpecialSkillMorphBase.js.map
