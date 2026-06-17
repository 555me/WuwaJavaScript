"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamInfoPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerSmallBuffItem_1 = require("./WheelTowerSmallBuffItem"),
    WheelTowerTeamItem_1 = require("./WheelTowerTeamItem");
class WheelTowerTeamInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.fDo = void 0, this.Mrf = void 0, this.ClickCallback = void 0, this.eTt =
    () => {
            this.ClickCallback?.()
        }, this.mxl = () => {
            UiManager_1.UiManager.OpenView("WheelTowerRecommendView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.mxl],
            [2, this.eTt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode;
        this.GetTexture(8)
            ?.SetChangeColor(e, this.GetTexture(8)
                ?.changeColor), this.GetTexture(9)
            ?.SetChangeColor(e, this.GetTexture(9)
                ?.changeColor), this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () =>
                new WheelTowerTeamItem_1.RoleItem), this.fDo = new WheelTowerSmallBuffItem_1
            .WheelTowerSmallBuffItem, await this.fDo.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())
    }
    RefreshRoleList(e) {
        this.Mrf?.RefreshByData(e);
        e = ModelManager_1.ModelManager.WheelTowerModel.CheckCurrentSelectConflict();
        let t = !1;
        e.forEach(e => {
                0 < ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e
                    .RoleId) && (t = !0)
            }), this.GetItem(7)
            ?.SetUIActive(t)
    }
    RefreshBuff(e) {
        this.fDo?.Refresh(e)
    }
    OnBeforeShow() {
        this.GetItem(1)
            ?.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.WheelTowerModel.SelectedRound + 1,
            e = 0 < Math.floor(e / 10) ? "" + e : "0" + e;
        this.GetText(3)
            ?.SetText(e)
    }
}
exports.WheelTowerTeamInfoPanel = WheelTowerTeamInfoPanel;
//# sourceMappingURL=WheelTowerTeamInfoPanel.js.map
