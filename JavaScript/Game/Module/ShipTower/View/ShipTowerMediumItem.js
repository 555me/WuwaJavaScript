"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerMediumItem = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    ShipTowerDefine_1 = require("../ShipTowerDefine");
class ShipTowerMediumItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.RefreshCallBack = void 0, this.GetStageIdCallback = void 0
    }
    OnStart() {
        this.SetToggleInteractive(!1)
    }
    OnRefresh(e, o, i) {
        this.RefreshCallBack?.(e)
    }
    Z8_(e) {
        return !e.IsBuff
    }
    RefreshRecommend(e) {
        this.Z8_(e) ? this.RefreshRecommendRole(e) : this.RefreshRecommendBuff(e)
    }
    RefreshRecommendRole(e) {
        var o = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.Id),
            i = o?.GetRoleConfig() ?? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.Id),
            o = void 0 !== o,
            r = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(e.Id, e.SkillBranchId),
            e = {
                Type: 2,
                ItemConfigId: e.Id,
                SkinId: i.SkinId,
                BottomTextId: i.Name,
                IsDisable: !o,
                ElementId: i.ElementId,
                SkillBranchIndex: -1 < r ? r : void 0
            };
        this.Apply(e)
    }
    RefreshRecommendBuff(e) {
        var o = ModelManager_1.ModelManager.ShipTowerModel?.GetBuffDataByBuffId(e.Id),
            i = ConfigManager_1.ConfigManager.ShipTowerConfig?.GetBuffCfgById(e.Id),
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(i?.ItemId ?? 1),
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: i.Id,
                BottomTextId: i.Name,
                IsDisable: !o?.IsCanUse(this.GetStageIdCallback?.())
            };
        this.Apply(e)
    }
    RefreshRecord(e) {
        this.Z8_(e) ? this.RefreshRecordRole(e) : this.RefreshRecordBuff(e)
    }
    RefreshRecordRole(e) {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.Id),
            i = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(e.Id, e.SkillBranchId),
            e = {
                Type: 2,
                ItemConfigId: e.Id,
                SkinId: o.SkinId,
                BottomTextId: ShipTowerDefine_1.shipTowerTextKey.LevelShow,
                BottomTextParameter: [e.Count],
                ElementId: o.ElementId,
                SkillBranchIndex: -1 < i ? i : void 0
            };
        this.Apply(e)
    }
    RefreshRecordBuff(e) {
        var o = ConfigManager_1.ConfigManager.ShipTowerConfig?.GetBuffCfgById(e.Id),
            o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(o?.ItemId ?? 1),
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: o.Id,
                BottomTextId: o.Name
            };
        this.Apply(e)
    }
    OnForceSelected() {
        this.SetSelected(!0, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
}
exports.ShipTowerMediumItem = ShipTowerMediumItem;
//# sourceMappingURL=ShipTowerMediumItem.js.map
