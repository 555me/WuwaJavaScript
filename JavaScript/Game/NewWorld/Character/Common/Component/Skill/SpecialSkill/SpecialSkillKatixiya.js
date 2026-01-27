"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillKatixiya = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    DataTableUtil_1 = require("../../../../../../../Core/Utils/DataTableUtil"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes"),
    BaseSkillComponent_1 = require("../BaseSkillComponent"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    katixiyaMorphBuffs = [1409001013, 611250016],
    KATIXIYA_MORPH_CUE_ID = 1409001099,
    UPDATE_MATERIAL_DELAY = 500,
    IS_ENABLE_OPTIMIZE = !0,
    katixiyaMeshNames = ["WeaponCase0", "WeaponCase1", "OtherCase0", "GenericCase0"],
    fuludelisiMeshNames = ["OtherCase1", "OtherCase2", "OtherCase3", "OtherCase4"];
class SpecialSkillKatixiya extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Hte = void 0, this.oRe = void 0, this.Lie = void 0, this.cBe = void 0, this.$zo = void 0, this.C51 = void 0, this.zIu = void 0, this.aeu = void 0, this.UBu = void 0, this.yqu = void 0, this.ZIu = void 0, this.eTu = void 0, this.EAu = void 0, this.wqu = void 0, this.Lpd = void 0, this.eNu = new Set, this.lF1 = (e, t) => {
            if (e.Entity?.Id === this.SpecialSkillComponent.Entity.Id && this.zIu?.IsMorphing() && !this.UBu?.IsInQte && t?.Entity?.GetComponent(184)?.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this.EAu) {
                var i = t?.Entity?.GetComponent(215);
                for (const s of this.EAu)
                    if (i?.HasTag(s)) {
                        CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 3], ["TagId", s]), this.rTu();
                        break
                    }
            }
        }, this.tTu = (e, t) => {
            this.iTu(e) && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 0], ["SkillId", e]), this.rTu())
        }, this.oTu = e => {
            this.zIu?.IsMorphing() && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 1], ["ActionType", e]), this.rTu())
        }, this.dHu = () => {
            this.zIu?.IsMorphing() && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 4]), this.rTu(!1))
        }, this.g7r = () => {
            this.zIu?.IsMorphing() && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 5]), this.rTu(!1))
        }, this.IAu = () => {
            var e = ModelManager_1.ModelManager.PlotModel.PlotConfig,
                t = e.PlotLevel,
                e = e.ShouldSwitchMainRole;
            t && "LevelC" === t && !e && ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.Id === this.SpecialSkillComponent.Entity.Id && this.zIu?.IsMorphing() && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 2]), this.rTu())
        }, this._7_ = (e, t, i) => {
            0 === t && this.Hte?.IsRoleAndCtrlByMe && (this.jm(), this.wqu = TimerSystem_1.TimerSystem.Delay(() => {
                this.yqu?.RefreshStarScarMaterial(), this.wqu = void 0
            }, UPDATE_MATERIAL_DELAY)), this.RefreshNoUpdateMeshes(t)
        }, this.G5u = (e, t, i) => {
            this.Hte?.IsRoleAndCtrlByMe && (this.F5u(), 1 !== this.Hte.Actor.DitherEffectController?.CurrentDitherValue) && this.Hte.Actor.CharRenderingComponent?.SetDitherEffect(1, 1)
        }, this.dZu = (e, t, i, s) => {
            if (!this.Hte?.IsRoleAndCtrlByMe) {
                var a = this.cBe?.GetSkill(t),
                    h = a?.SkillInfo;
                if (a && h) {
                    var o = this.zIu.IsMorphing();
                    if (a && 0 < h.MontagePaths.Num()) {
                        var n = h.MontagePaths;
                        for (let e = 0; e < n.Num(); ++e) {
                            var r = n.Get(e),
                                l = a.GetMontageByIndex(e),
                                _ = o ? this.zIu?.GetMontageByName(r) : this.C51?.GetMontageByName(r, !1);
                            (l && _ && l !== _ || !l && _) && (a.SetMontageByIndex(e, _), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 67, "[SpecialSkillKatixiya]远端角色替换技能动画", ["SkillId", t], ["MontageName", r], ["LoadedMontage", l], ["NeedMontage", _])
                        }
                    }
                }
            }
        }, this.Ppd = (e, t) => {
            t && this.zIu?.IsMorphing() && this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id && (CombatLog_1.CombatLog.Info("Skill", this.SpecialSkillComponent.Entity, "还原形态", ["Reason", 6]), this.rTu())
        }
    }
    OnStart() {
        var e = this.SpecialSkillComponent.Entity,
            t = (this.Hte = e.GetComponent(3), this.oRe = e.GetComponent(45), this.Lie = e.GetComponent(215), this.cBe = e.GetComponent(40), this.$zo = e.GetComponent(220), this.C51 = e.GetComponent(25), this.zIu = e.GetComponent(306), this.aeu = e.GetComponent(238), this.UBu = e.GetComponent(104), this.yqu = e.GetComponent(98), this.EAu = [], CommonParamById_1.configCommonParamById.GetStringArrayConfig("KatixiyaChangeRoleResetMorphTags"));
        if (t)
            for (const i of t) this.EAu.push(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i));
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole, this.lF1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.IAu), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget, this.oTu), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd, this.dHu), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRevive, this.g7r), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this._7_), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeCharacterMorphTypeChanged, this.G5u), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage, this.dZu), this.Lpd = this.Lie?.ListenForTagAddOrRemove(262865373, this.Ppd)
    }
    OnEnd() {
        var e = this.SpecialSkillComponent.Entity;
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole, this.lF1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExecuteAfterSetPlotMode, this.IAu), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeCharActionWithTarget, this.oTu), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadEnd, this.dHu), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRevive, this.g7r), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this._7_), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeCharacterMorphTypeChanged, this.G5u), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnBeforeSkillSimulateMontage, this.dZu), this.Lpd?.EndTask(), this.Lpd = void 0, this.jm(), this.eNu.clear()
    }
    OnActivate() {
        var e = this.zIu?.GetMorphType();
        void 0 !== e && this.RefreshNoUpdateMeshes(e)
    }
    jm() {
        this.wqu && (TimerSystem_1.TimerSystem.Remove(this.wqu), this.wqu = void 0)
    }
    rTu(e = !0) {
        if (this.zIu?.IsMorphing()) {
            for (const t of katixiyaMorphBuffs) this.$zo?.HasBuff(t) && this.$zo.RemoveBuff(t, -1, "SpecialSkillKatixiya.ResetMorph");
            e && this.aeu?.AddCue(KATIXIYA_MORPH_CUE_ID, {
                Instant: !0
            })
        }
    }
    nTu(e) {
        var t;
        return this.ZIu || (t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("KatixiyaResetMorphSkills") ?? [], this.ZIu = [...t]), this.ZIu.includes(e)
    }
    sTu(e) {
        var t;
        return this.eTu || (t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("KatixiyaNotResetMorphSkills") ?? [], this.eTu = [...t]), this.eTu.includes(e)
    }
    iTu(t) {
        var e, i = this.cBe?.GetSkill(t);
        let s = i?.SkillInfo;
        if (s || (e = ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillInfo()) && (s = DataTableUtil_1.DataTableUtil.GetDataTableRow(e, t.toString())), !s) return !1;
        let a = !1;
        this.nTu(t) ? a = !0 : this.sTu(t) || s.GroupId !== BaseSkillComponent_1.SKILL_GROUP_MAIN ? a = !1 : 10 === s.SkillGenre && (a = !0);
        var h = !!this.zIu?.IsMorphing() && !a;
        if (i && 0 < s.MontagePaths.Num()) {
            var o = s.MontagePaths;
            for (let e = 0; e < o.Num(); ++e) {
                var n = o.Get(e),
                    r = i.GetMontageByIndex(e),
                    l = h ? this.zIu?.GetMontageByName(n) : this.C51?.GetMontageByName(n, !1);
                r && l && r !== l || !r && l ? (i.SetMontageByIndex(e, l), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[SpecialSkillKatixiya]替换技能动画", ["SkillId", t], ["MontageName", n], ["LoadedMontage", r], ["NeedMontage", l])) : r && !l && (h ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[SpecialSkillKatixiya]变身状态下不存在技能动画", ["SkillId", t], ["MontageName", n], ["LoadedMontage", r], ["NeedMontage", l]), a = !0) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[SpecialSkillKatixiya]加载的技能动画有异常", ["SkillId", t], ["MontageName", n], ["LoadedMontage", r], ["NeedMontage", l]))
            }
        }
        return a
    }
    RefreshNoUpdateMeshes(t) {
        if (IS_ENABLE_OPTIMIZE) {
            this.eNu.clear();
            var i = this.Hte.Actor.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
            for (let e = 0; e < i.Num(); e++) {
                var s = i.Get(e),
                    a = s.GetName();
                0 === t ? fuludelisiMeshNames.includes(a) && this.eNu.add(s) : 1 === t && katixiyaMeshNames.includes(a) && this.eNu.add(s)
            }
            this.oRe?.SetNoUpdateMeshes(this.eNu), this.eNu.clear()
        }
    }
    F5u() {
        var e = this.cBe?.CurrentSkill;
        if (e) {
            e = e.GetLoadedMontages();
            if (e) {
                var t = this.oRe?.MainAnimInstance;
                if (t)
                    for (const i of e)
                        if (t.Montage_IsPlaying(i)) {
                            this.cBe?.StopGroup1Skill("形态变化时存在正在播放的技能动画");
                            break
                        }
            }
        }
    }
}
exports.SpecialSkillKatixiya = SpecialSkillKatixiya;
//# sourceMappingURL=SpecialSkillKatixiya.js.map