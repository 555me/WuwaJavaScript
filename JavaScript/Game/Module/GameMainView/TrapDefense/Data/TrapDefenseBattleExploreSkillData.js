"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBattleExploreSkillData = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    TrapDefenseBattleSkillData_1 = require("./TrapDefenseBattleSkillData"),
    SKILL_NONE_PATH = "T_IconSkillNone";
class TrapDefenseBattleExploreSkillData extends TrapDefenseBattleSkillData_1.TrapDefenseBattleSkillData {
    constructor() {
        super(...arguments), this.ExploreSkillId = void 0
    }
    get cWc() {
        return ModelManager_1.ModelManager.RouletteModel.IsEquipItemSelectOn
    }
    RefreshSkillTexturePath() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(SKILL_NONE_PATH),
            t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseItemByExploreToolId(this
                .ExploreSkillId);
        !t || !(t = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(t.Id)) || t
            .InventoryCount <= 0 ? this.SkillTexturePath = e : (this.SkillTexturePath = ModelManager_1
                .ModelManager.RouletteModel.CurrentExploreSkillIcon, this.SkillTexturePath || (this.Config ?
                    this.SkillTexturePath = this.Config.SkillIcon : this.SkillTexturePath = e))
    }
    IsEnableLongPress() {
        return !0
    }
    IsEnableInput() {
        return this.IsEnableInternal
    }
    IsEquippedItemBanReqUse() {
        return !!this.cWc && ModelManager_1.ModelManager.RouletteModel.IsEquippedItemBanReqUse()
    }
    IsSkillInItemUseCd() {
        return this.IsSkillInItemUseBuffCd() || this.IsSkillInItemUseSkillCd()
    }
    IsSkillInItemUseBuffCd() {
        return !(!this.cWc || this.IsExploreAsFight) && ModelManager_1.ModelManager.RouletteModel
            .IsEquipItemInBuffCd()
    }
    IsSkillInItemUseSkillCd() {
        if (this.cWc && this.CharacterSkillCdComponent && !this.IsExploreAsFight) {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(ModelManager_1.ModelManager
                    .RouletteModel.CurrentEquipItemId)
                ?.Parameters.get(ItemDefines_1.EItemFunctionType.UseExploreSkill);
            if (e) return 0 < this.CharacterSkillCdComponent.GetGroupSkillCdInfo(e)
                ?.CurRemainingCd - TimeUtil_1.TimeUtil.TimeDeviation
        }
        return !1
    }
    GetEquippedItemUsingBuffCd() {
        var e, t;
        return this.cWc ? (e = ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId, [(t =
                ModelManager_1.ModelManager.BuffItemModel)
            .GetBuffItemRemainCdTime(e), t.GetBuffItemTotalCdTime(e)
        ]) : [0, 0]
    }
    GetEquippedItemUsingSkillCd() {
        if (this.cWc && this.CharacterSkillCdComponent) {
            var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(ModelManager_1.ModelManager
                    .RouletteModel.CurrentEquipItemId)
                ?.Parameters.get(ItemDefines_1.EItemFunctionType.UseExploreSkill);
            if (e) return [(e = this.CharacterSkillCdComponent.GetGroupSkillCdInfo(e))
                .CurRemainingCd, e.CurMaxCd
            ]
        }
        return [0, 0]
    }
    GetSkillId() {
        return this.ExploreSkillId
    }
    SetExploreSkillId(e) {
        var t = this.ExploreSkillId !== e;
        this.ExploreSkillId = e, this.SetExploreSkillChange(t), this.RefreshSkillTexturePath()
    }
    RefreshSkillCd() {
        this.cWc && !this.IsExploreAsFight && (this.IsEquippedItemBanReqUse() || this.IsSkillInItemUseCd()) ?
            this.IsEnableInternal = !1 : super.RefreshSkillCd()
    }
}
exports.TrapDefenseBattleExploreSkillData = TrapDefenseBattleExploreSkillData;
//# sourceMappingURL=TrapDefenseBattleExploreSkillData.js.map
