"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillMorphBase = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes"),
    BaseSkillComponent_1 = require("../BaseSkillComponent"),
    SpecialSkillBase_1 = require("./SpecialSkillBase");
class SpecialSkillMorphBase extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.AnimComp = void 0, this.MorphComp = void 0, this.SkillComp = void 0, this.MontageComp = void 0, this.BuffComp = void 0, this.CueComp = void 0, this.TagComp = void 0, this.RoleQteComp = void 0, this.GlideStateListener = void 0, this.IsEnableOptimize = !0, this.OnBeforeChangeRole = (e, i) => {
            this.RoleQteComp?.IsInQte || void 0 !== (e = this.ShouldResetMorphOnChangeRole(e, i)) && (this.LogResetMorph(3, ["TagId", e]), this.ResetMorph())
        }, this.OnCharBeforeSkill = (e, i) => {
            this.ShouldResetMorphBeforeSkill(e) && (this.LogResetMorph(0, ["SkillId", e]), this.ResetMorph())
        }, this.OnBeforeCharAction = e => {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(1, ["ActionType", e]), this.ResetMorph())
        }, this.OnRoleDeadEnd = () => {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(4), this.ResetMorph(!1))
        }, this.OnRoleRevive = () => {
            this.MorphComp?.IsMorphing() && (this.LogResetMorph(5), this.ResetMorph(!1))
        }, this.OnExecuteAfterSetPlotMode = () => {
            this.ShouldResetMorphOnPlotMode() && (this.LogResetMorph(2), this.ResetMorph())
        }, this.OnCharacterMorphTypeChanged = (e, i, t) => {
            this.RefreshNoUpdateMeshes(i)
        }, this.OnBeforeSkillSimulateMontage = (e, i, t, s) => {
            this.ActorComp?.IsRoleAndCtrlByMe || this.SyncRemoteSkillMontage(i)
        }, this.OnGlideStateChanged = (e, i) => {
            i && this.MorphComp?.IsMorphing() && this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id && (this.LogResetMorph(6), this.ResetMorph())
        }
    }
    get LogPrefix() {
        return this.constructor.name
    }
    OnStart() {
        var e = this.SpecialSkillComponent.Entity;
        this.ActorComp = e.GetComponent(3), this.AnimComp = e.GetComponent(47), this.MorphComp = e.GetComponent(308), this.SkillComp = e.GetComponent(42), this.MontageComp = e.GetComponent(25), this.BuffComp = e.GetComponent(222), this.CueComp = e.GetComponent(238), this.TagComp = e.GetComponent(217), this.RoleQteComp = e.GetComponent(106), this.RegisterMorphEvents()
    }
    OnEnd() {
        this.UnregisterMorphEvents(), this.GlideStateListener?.EndTask(), this.GlideStateListener = void 0
    }
    OnActivate() {
        var e = this.MorphComp?.GetMorphType();
        void 0 !== e && this.RefreshNoUpdateMeshes(e)
    }
    RegisterMorphEvents() {
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole, this.OnBeforeChangeRole), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnCharBeforeSkill), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget, this.OnBeforeCharAction), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd, this.OnRoleDeadEnd), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRevive, this.OnRoleRevive), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage, this.OnBeforeSkillSimulateMontage), this.GlideStateListener = this.TagComp?.ListenForTagAddOrRemove(262865373, this.OnGlideStateChanged)
    }
    UnregisterMorphEvents() {
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole, this.OnBeforeChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.OnExecuteAfterSetPlotMode), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnCharBeforeSkill), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget, this.OnBeforeCharAction), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd, this.OnRoleDeadEnd), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRevive, this.OnRoleRevive), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this.OnCharacterMorphTypeChanged), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage, this.OnBeforeSkillSimulateMontage)
    }
    ResetMorph(e = !0) {
        if (this.MorphComp?.IsMorphing()) {
            for (const i of SpecialSkillMorphBase.pfg(this.MorphBuffsConfigKey)) this.BuffComp?.HasBuff(i) && this.BuffComp.RemoveBuff(i, -1, this.LogPrefix + ".ResetMorph");
            if (e)
                for (const t of SpecialSkillMorphBase.vfg(this.MorphCueIdConfigKey)) 0 < t && this.CueComp?.AddCue(t, {
                    Instant: !0
                })
        }
    }
    RefreshNoUpdateMeshes(e) {
        if (this.IsEnableOptimize) {
            var i = this.ActorComp?.Actor;
            if (i && this.AnimComp) {
                SpecialSkillMorphBase.eNu.clear();
                var t = 0 === e ? SpecialSkillMorphBase.ong(this.Morph1SubMeshConfigKey) : SpecialSkillMorphBase.ong(this.Morph0SubMeshConfigKey);
                if (0 < t.length) {
                    var s = i.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
                    for (let e = 0; e < s.Num(); e++) {
                        var h = s.Get(e),
                            a = h.GetName();
                        t.includes(a) && SpecialSkillMorphBase.eNu.add(h)
                    }
                }
                this.AnimComp.SetNoUpdateMeshes(SpecialSkillMorphBase.eNu), SpecialSkillMorphBase.eNu.clear()
            }
        }
    }
    LogResetMorph(e, ...i) {
        CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", e], ...i)
    }
    ShouldResetMorphBeforeSkill(e) {
        if (!this.SkillComp) return !1;
        var i = this.SkillComp.GetSkillInfo(e);
        if (!i) return !1;
        let t = !1;
        SpecialSkillMorphBase.zog(e, this.ResetMorphSkillsConfigKey, SpecialSkillMorphBase.Jog) ? t = !0 : SpecialSkillMorphBase.zog(e, this.NotResetMorphSkillsConfigKey, SpecialSkillMorphBase.Zog) || i.GroupId !== BaseSkillComponent_1.SKILL_GROUP_MAIN ? t = !1 : 10 === i.SkillGenre && (t = !0);
        var s = Boolean(this.MorphComp?.IsMorphing()) && !t,
            h = this.SkillComp.GetSkill(e);
        this.SkillComp.Entity;
        if (h && 0 < i.MontagePaths.Num()) {
            var a = i.MontagePaths;
            for (let e = 0; e < a.Num(); ++e) {
                var r = a.Get(e),
                    o = h.GetMontageByIndex(e),
                    r = s ? this.MorphComp?.GetMontageByName(r) : this.MontageComp?.GetMontageByName(r, !1);
                o && r && o !== r || !o && r ? h.SetMontageByIndex(e, r) : o && !r && s && (t = !0)
            }
        }
        return t
    }
    ShouldResetMorphOnChangeRole(e, i) {
        if (e.Entity?.Id === this.SpecialSkillComponent.Entity.Id && this.MorphComp?.IsMorphing()) {
            e = i?.Entity?.GetComponent(186)?.PositionState;
            if (e !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground) {
                e = SpecialSkillMorphBase.yfg(SpecialSkillMorphBase.rng, this.ChangeRoleResetMorphTagsConfigKey);
                if (0 < e.length) {
                    var t = i?.Entity?.GetComponent(217);
                    for (const s of e)
                        if (t?.HasTag(s)) return s
                }
            }
        }
    }
    ShouldResetMorphOnPlotMode() {
        var e, i = ModelManager_1.ModelManager.PlotModel?.PlotConfig;
        return !(!i || (e = i.PlotLevel, i = i.ShouldSwitchMainRole, !e) || "LevelC" !== e || i || (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.Id !== this.SpecialSkillComponent.Entity.Id || !this.MorphComp?.IsMorphing())
    }
    SyncRemoteSkillMontage(e) {
        var i = this.SkillComp?.GetSkill(e),
            e = i?.SkillInfo;
        if (i && e) {
            var t = this.MorphComp?.IsMorphing() ?? !1;
            if (0 < e.MontagePaths.Num()) {
                var s = e.MontagePaths;
                for (let e = 0; e < s.Num(); ++e) {
                    var h = s.Get(e),
                        a = i.GetMontageByIndex(e),
                        h = t ? this.MorphComp?.GetMontageByName(h) : this.MontageComp?.GetMontageByName(h, !1);
                    (a && h && a !== h || !a && h) && (i.SetMontageByIndex(e, h), this.SkillComp?.Entity)
                }
            }
        }
    }
    static tng(e, i) {
        return i ? (e.has(i) || e.set(i, [...CommonParamById_1.configCommonParamById.GetIntArrayConfig(i) ?? []]), e.get(i)) : []
    }
    static zog(e, i, t) {
        return !!i && this.tng(t, i).includes(e)
    }
    static yfg(e, i) {
        if (!i) return [];
        if (!e.has(i)) {
            var t = CommonParamById_1.configCommonParamById.GetStringArrayConfig(i),
                s = [];
            if (t)
                for (const h of t) s.push(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(h));
            e.set(i, s)
        }
        return e.get(i)
    }
    static ong(e) {
        var i;
        return e ? (this.nng.has(e) || (i = CommonParamById_1.configCommonParamById.GetStringArrayConfig(e), this.nng.set(e, i ? [...i] : [])), this.nng.get(e)) : []
    }
    static pfg(e) {
        return e ? (this.Sfg.has(e) || this.Sfg.set(e, [...CommonParamById_1.configCommonParamById.GetIntArrayConfig(e) ?? []]), this.Sfg.get(e)) : []
    }
    static vfg(e) {
        return e ? (this.Mfg.has(e) || this.Mfg.set(e, [...CommonParamById_1.configCommonParamById.GetIntArrayConfig(e) ?? []]), this.Mfg.get(e)) : []
    }
}(exports.SpecialSkillMorphBase = SpecialSkillMorphBase).Jog = new Map, SpecialSkillMorphBase.Zog = new Map, SpecialSkillMorphBase.rng = new Map, SpecialSkillMorphBase.nng = new Map, SpecialSkillMorphBase.Sfg = new Map, SpecialSkillMorphBase.Mfg = new Map, SpecialSkillMorphBase.eNu = new Set;
//# sourceMappingURL=SpecialSkillMorphBase.js.map