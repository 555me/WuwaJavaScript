"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponReplaceMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class WeaponReplaceMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.Source = 0, this.RoleId = 0
    }
    OnSelected(e) {
        e && this.SetSelected(!0, !0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, t, o) {
        var r = e.IncId,
            r = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(r),
            i = r.GetWeaponConfig(),
            a = this.xvC(e),
            i = {
                Type: 4,
                Data: e,
                ItemConfigId: e.ItemId,
                IsLockVisible: e.GetIsLock(),
                StarLevel: i.QualityId,
                Level: r.GetResonanceLevel(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [r.GetLevel()],
                RoleHeadInfo: {
                    RoleConfigId: e.RoleId
                },
                WarningPanelInfo: a
            };
        this.Apply(i), this.SetSelected(t, !0)
    }
    xvC(e) {
        if (1 === this.Source) {
            var e = e.IncId,
                t = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo;
            if (!t.GetWeaponCanUse(e, this.RoleId)) return t = t.GetWeaponOccupyRoleId(e, this.RoleId), e =
                ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t), {
                    TipText: ConfigManager_1.ConfigManager.TextConfig.GetMultiText("WheelTower_Occupy_Tip"),
                    IconPath: e.Card
                }
        }
    }
}
exports.WeaponReplaceMediumItemGrid = WeaponReplaceMediumItemGrid;
//# sourceMappingURL=WeaponReplaceMediumItemGrid.js.map
