"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    TowerData_1 = require("../../../../../TowerDetailUi/TowerData"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0, this.gtf = void 0
    }
    OnStart() {
        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(o, e, t) {
        if (0 === o) {
            const M = {
                Type: 6,
                IsClickable: !1
            };
            this.Apply(M), void this.SetSelected(!1, !0)
        } else {
            this.dFe = o;
            var r = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(o),
                a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r),
                i = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(o),
                l = ModelManager_1.ModelManager.WheelTowerModel.GetRoleSlot(o),
                l = -1 === l ? void 0 : l + 1,
                s = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(o),
                n = i <= 0,
                d = !s && !n && void 0 !== ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(o);
            let e = 0;
            e = s ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(o)?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : a.GetLevelData().GetLevel();
            const M = {
                Type: 2,
                Data: a,
                ItemConfigId: r,
                SkinId: a.GetRoleConfig().SkinId,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e],
                ElementId: a.GetRoleConfig().ElementId,
                ShowCostData: {
                    Cost: i,
                    Color: 0 < i ? TowerData_1.highColor : TowerData_1.redColor
                },
                Index: l,
                IsDisable: n
            };
            this.SetUseFixedAsync(!0), this.Apply(M), this.SetWarningTips(d), this.SetTemplateIcon(s);
            a = ModelManager_1.ModelManager.WheelTowerModel.IsEnhanceRole(r), i = (this.SetUpgradeArrow(a), ModelManager_1.ModelManager.WheelTowerModel.IsSelectRole(o));
            this.GetItemGridExtendToggle().SetToggleStateForce(i ? 1 : 0, !1)
        }
    }
    SetToggleClickCallback(e) {
        this.gtf = e
    }
    OnExtendToggleClicked() {
        this.gtf?.(this.dFe)
    }
}
exports.WheelTowerRoleGridItem = WheelTowerRoleGridItem;
//# sourceMappingURL=WheelTowerRoleGridItem.js.map