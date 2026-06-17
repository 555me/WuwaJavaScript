"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerResultTeamItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerResultRoleItem_1 = require("./WheelTowerResultRoleItem");
class WheelTowerResultTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.tFe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText]
        ]
    }
    OnStart() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () =>
            new WheelTowerResultRoleItem_1.WheelTowerResultRoleItem)
    }
    async RefreshAsync(e, t, r) {
        var r = r + 1,
            r = (this.GetText(0)
                ?.SetText((1 <= r / 10 ? "" : "0") + r), await this.tFe?.RefreshByDataAsync(e.fUs), e.tE_[0]);
        this.GetItem(3)
            ?.SetUIActive(r <= 0), this.GetItem(4)
            ?.SetUIActive(0 < r), 0 < r && (r = ConfigManager_1.ConfigManager.WheelTowerConfig
                .GetBuffConfigById(r), this.SetTextureByPath(r.Icon, this.GetTexture(5))), this.GetText(6)
            ?.SetText("" + e.SMs)
    }
}
exports.WheelTowerResultTeamItem = WheelTowerResultTeamItem;
//# sourceMappingURL=WheelTowerResultTeamItem.js.map
