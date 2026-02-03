"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    TowerData_1 = require("../../../../../TowerDetailUi/TowerData"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
class WheelTowerTeamItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Mrf = void 0, this.ClickCallback = void 0, this.eTt = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => new RoleItem)
    }
    Refresh(e) {
        this.Mrf?.RefreshByData(e);
        e = ModelManager_1.ModelManager.WheelTowerModel.CheckCurrentSelectConflict();
        let t = !1;
        e.forEach(e => {
            0 < ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e.RoleId) && (t = !0)
        }), this.GetItem(3)?.SetUIActive(t)
    }
}
exports.WheelTowerTeamItem = WheelTowerTeamItem;
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        var i, a, s = 0 < e;
        this.GetTexture(1)?.SetUIActive(s), this.GetItem(2)?.SetUIActive(s), this.GetText(3)?.SetUIActive(s), this.GetItem(4)?.SetUIActive(s), s && (e = (s = ModelManager_1.ModelManager.WheelTowerModel).TryGetRealRoleId(e), i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e).Card, this.SetTextureShowUntilLoaded(i, this.GetTexture(1)), i = s.SelectedEnergyInfo.GetRoleEnergy(e), (a = this.GetText(3))?.SetText(i.toString()), a?.SetChangeColor(i <= 0, TowerData_1.redColor), a = s.IsEnhanceRole(e), this.GetItem(4)?.SetUIActive(a))
    }
}
//# sourceMappingURL=WheelTowerTeamItem.js.map