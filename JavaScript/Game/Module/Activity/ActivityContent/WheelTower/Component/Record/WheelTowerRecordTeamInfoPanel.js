"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordTeamInfoPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerBuffGridItem_1 = require("./WheelTowerBuffGridItem"),
    WheelTowerRecordRoleGridItem_1 = require("./WheelTowerRecordRoleGridItem");
class WheelTowerRecordTeamInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tFe = void 0, this.OVc = void 0, this.uyi = () => {
            return new WheelTowerRecordRoleGridItem_1.WheelTowerRecordRoleGridItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [2, UE.UIHorizontalLayout]
        ]
    }
    OnStart() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.uyi), this.OVc =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () => new WheelTowerBuffGridItem_1
                .WheelTowerBuffGridItem)
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            r = e.GetCurrentLevelRecord()
            .Qif[e.SelectedRound]?.Jif.map(e => new RoleDefine_1.RoleDataWithBranch(e.Q6n, e.ajC)),
            r = (this.tFe?.RefreshByData(r ?? []), e.GetRoundSelectBuffList(e.SelectedRound));
        this.OVc?.RefreshByData(r)
    }
}
exports.WheelTowerRecordTeamInfoPanel = WheelTowerRecordTeamInfoPanel;
//# sourceMappingURL=WheelTowerRecordTeamInfoPanel.js.map
