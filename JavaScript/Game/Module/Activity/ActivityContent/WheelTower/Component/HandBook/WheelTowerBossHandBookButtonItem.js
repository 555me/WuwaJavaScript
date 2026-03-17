"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookButtonItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager");
class WheelTowerBossHandBookButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.N_C = 0, this.gTC = 0, this.V_C = !1, this.PQg = () => {
            var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(this.N_C),
                s = e.MonsterId,
                e = e.Round,
                s = (this.V_C || (this.gTC = 0), {
                    IsEndless: this.V_C,
                    BossId: s,
                    BossRound: e,
                    TeamRound: this.gTC
                });
            UiManager_1.UiManager.OpenView("WheelTowerBossHandBookView", s), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.RecordOpenBossHandBook(), this.RefreshRedDot()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.PQg]
        ]
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.HasBossHandBookRedDot();
        this.GetSprite(1)?.SetUIActive(e)
    }
    SetJumpInfo(e, s, a) {
        this.N_C = e, this.gTC = s, this.V_C = a
    }
}
exports.WheelTowerBossHandBookButtonItem = WheelTowerBossHandBookButtonItem;
//# sourceMappingURL=WheelTowerBossHandBookButtonItem.js.map