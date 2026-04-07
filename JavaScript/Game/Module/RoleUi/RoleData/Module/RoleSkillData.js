"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillData = exports.ERoleSkillReferenceType = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConfigCommon_1 = require("../../../../../Core/Config/ConfigCommon"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BaseAbilityComponent_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/BaseAbilityComponent"),
    ExtraEffectMisc_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/ExtraEffect/ExtraEffectMisc"),
    RoleModuleDataBase_1 = require("./RoleModuleDataBase");
var ERoleSkillReferenceType;
! function(e) {
    e[e.SkillInfo = 0] = "SkillInfo", e[e.Buff = 1] = "Buff", e[e.Damage = 2] = "Damage"
}(ERoleSkillReferenceType = exports.ERoleSkillReferenceType || (exports.ERoleSkillReferenceType = {}));
class RoleSkillData extends RoleModuleDataBase_1.RoleModuleDataBase {
    constructor() {
        super(...arguments), this.RoleSkillMap = new Map, this.RoleUpgradeSkillMap = new Map, this.RoleSkillReferenceMap = new Map, this.SkillNodeDataMap = new Map, this.z1o = new Map, this.Z1o = []
    }
    GetSkillNodeLevel(e) {
        let t = 0;
        var r = e.NodeType;
        return 2 === r || 1 === r ? (r = e.SkillId, t = this.GetSkillLevel(r)) : this.IsSkillTreeNodeActive(e.Id) && (t = 1), t
    }
    GetSkillLevel(e) {
        return this.RoleSkillMap.get(e) ?? 0
    }
    SetSkillLevel(e, t) {
        this.RoleSkillMap.set(e, t), 0 < t && 0 < (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e).UpgradeSkillId) && this.RoleUpgradeSkillMap.set(t, e)
    }
    GetAllSkillLevel() {
        return Array.from(this.RoleSkillMap.values())
    }
    GetSkillList() {
        var e;
        return 0 < this.Z1o.length ? this.Z1o : (e = this.GetRoleConfig().SkillId, (e = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(e))).sort((e, t) => e.SortIndex - t.SortIndex), this.e_o(e), e)
    }
    e_o(t) {
        var r = t.length;
        for (let e = 0; e < r; e++) {
            var i = t[e];
            this.Z1o.push(i), this.z1o.set(i.Id, i)
        }
    }
    GetSkillConfigFromCache(e) {
        return 0 === this.z1o.size && this.GetSkillList(), this.z1o.get(e)
    }
    IsHasSkill(e) {
        return this.RoleSkillMap.has(e)
    }
    GetReferenceList(e, t) {
        var r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e);
        switch (t) {
            case ERoleSkillReferenceType.SkillInfo:
                return r.SkillInfoList;
            case ERoleSkillReferenceType.Buff:
                return r.BuffList;
            case ERoleSkillReferenceType.Damage:
                return r.DamageList;
            default:
                return []
        }
    }
    GetDefaultSkillLevel(e) {
        switch (e) {
            case ERoleSkillReferenceType.SkillInfo:
                return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL;
            case ERoleSkillReferenceType.Buff:
            case ERoleSkillReferenceType.Damage:
            default:
                return BaseAbilityComponent_1.DEFAULT_SOURCE_SKILL_LEVEL_NOT_FOUND
        }
    }
    SetSkillReferenceMapBySkillId(t) {
        for (const i in ERoleSkillReferenceType)
            if (!isNaN(Number(i))) {
                let e = this.RoleSkillReferenceMap.get(Number(i));
                e || (e = new Map, this.RoleSkillReferenceMap.set(Number(i), e));
                for (const l of this.GetReferenceList(t, Number(i))) {
                    var r = e.get(l);
                    r ? r !== t && Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43, "技能表里的这个ID不能对应多个技能", ["ID", l]) : e.set(l, t)
                }
            }
    }
    GetReferencedSkillLevel(e, t, r) {
        var i, e = this.RoleSkillReferenceMap.get(t)?.get(e);
        return e ? (i = this.GetSkillLevel(e), e = this.GetSkillConfigFromCache(e), r && e ? ExtraEffectMisc_1.AddSkillLevelEffect.ApplyEffects(r, e, i) : i) : this.GetDefaultSkillLevel(t)
    }
    SetSkillNodeStateData(e) {
        this.SkillNodeDataMap = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillTreeRefresh)
    }
    GetSkillNodeStateData() {
        return this.SkillNodeDataMap
    }
    GetSkillTreeNodeState(e, t) {
        var r = e.SkillId;
        return r && 0 < r && 3 !== e.NodeType ? this.GetSkillTreeSkillNodeState(e, t) : this.GetSkillTreeAttributeNodeState(e, t)
    }
    GetSkillTreeSkillNodeState(e, t) {
        var r = e.SkillId,
            i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(r);
        return this.GetSkillLevel(r) === i.MaxSkillLevel ? 3 : !this.GetSkillTreeUnsatisfiedCondition(e) && (r = this.GetRoleSkillTreeNodeUnlockConditionId(e), ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !0, t)) ? 2 : 1
    }
    GetSkillTreeAttributeNodeState(e, t) {
        return this.IsSkillTreeNodeActive(e.Id) ? 3 : this.GetSkillTreeUnsatisfiedCondition(e) || 0 < (e = this.GetRoleSkillTreeNodeUnlockConditionId(e)) && !ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.toString(), void 0, !0, t) ? 1 : 2
    }
    GetUnlockConditionTextId(e) {
        var t = this.GetSkillTreeUnsatisfiedCondition(e);
        return t ? t.Description : (t = this.GetRoleSkillTreeNodeUnlockConditionId(e)) && 0 < t ? LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(t) : void 0
    }
    GetRoleSkillTreeNodeUnlockConditionId(e) {
        var t, r = e.SkillId;
        return r && 0 < r ? (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(r), r = this.GetSkillLevel(r), ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillLevelConfigByGroupIdAndLevel(t.SkillLevelGroupId, r + 1).Condition) : e.UnLockCondition
    }
    IsSkillTreeNodeActive(e) {
        e = this.GetSkillNodeStateData().get(e);
        return !!e && e.IsActive
    }
    GetSkillTreeUnsatisfiedCondition(t) {
        var r = t.Condition,
            i = r.length;
        for (let e = 0; e < i; e++) {
            var l = r[e],
                n = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConditionById(l),
                o = t.NodeGroup;
            if (n)
                if (1 === n.ConditionType)
                    for (var [a, s] of n.ConditionParam) {
                        a = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(o, a);
                        if (this.GetSkillNodeLevel(a) < s) return n
                    } else if (2 === n.ConditionType) {
                        var f = t.ParentNodes.length;
                        for (let e = 0; e < f; e++) {
                            var u = t.ParentNodes[e],
                                u = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(o, u);
                            if (0 === this.GetSkillNodeLevel(u)) return n
                        }
                    }
        }
    }
    IsSkillTreeNodeConsumeSatisfied(e) {
        var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e),
            t = this.GetSkillNodeLevel(t),
            e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(e, t + 1);
        if (e)
            for (var [r, i] of e)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(r) < i) return !1;
        return !0
    }
    GetSkillIdAfterUpgrade(e) {
        return this.RoleUpgradeSkillMap.get(e) ?? 0
    }
    HasAnySkillUpgrade() {
        return 0 < this.RoleUpgradeSkillMap.size
    }
}
exports.RoleSkillData = RoleSkillData;
//# sourceMappingURL=RoleSkillData.js.map