"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleItem = exports.WheelTowerTeamItem = void 0;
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
    constructor() {
        super(...arguments), this.IsOnlyShowIcon = !1, this.CanClick = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    Refresh(t, e, i) {
        var r = 0 < t;
        if (this.GetTexture(1)?.SetUIActive(r), this.GetItem(2)?.SetUIActive(r && !this.IsOnlyShowIcon), this.GetText(3)?.SetUIActive(r), this.GetItem(4)?.SetUIActive(r && !this.IsOnlyShowIcon), this.GetItem(5)?.SetUIActive(r), this.GetItem(6)?.SetUIActive(!r && this.CanClick), this.GetItem(7)?.SetUIActive(r && !this.IsOnlyShowIcon), this.GetItem(8)?.SetUIActive(!r && !this.CanClick), r) {
            var r = ModelManager_1.ModelManager.WheelTowerModel,
                s = r.TryGetRealRoleId(t);
            let e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t).SkinId;
            var a, o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t),
                o = (o && (e = o.GetRoleSkinId()), ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e).Card);
            this.SetTextureShowUntilLoaded(o, this.GetTexture(1)), this.IsOnlyShowIcon || (o = r.SelectedEnergyInfo.GetRoleEnergy(s), (a = this.GetText(3))?.SetText(o.toString()), a?.SetChangeColor(o <= 0, TowerData_1.redColor), a = r.IsEnhanceRole(s), this.GetItem(4)?.SetUIActive(a), o = void 0 !== r.CheckConflict(t), this.GetItem(7)?.SetUIActive(o))
        }
    }
}
exports.RoleItem = RoleItem;
//# sourceMappingURL=WheelTowerTeamItem.js.map