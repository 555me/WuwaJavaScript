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
        super(...arguments), this.LfC = 0, this.QXC = 0, this.bfC = !1, this.fXg = () => {
            var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(this.LfC),
                s = e.MonsterId,
                e = e.Round,
                s = (this.bfC || (this.QXC = 0), {
                    IsEndless: this.bfC,
                    BossId: s,
                    BossRound: e,
                    TeamRound: this.QXC
                });
            UiManager_1.UiManager.OpenView("WheelTowerBossHandBookView", s), ModelManager_1.ModelManager
                .WheelTowerModel.ActivityData.RecordOpenBossHandBook(), this.RefreshRedDot()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.fXg]
        ]
    }
    RefreshRedDot() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.HasBossHandBookRedDot();
        this.GetSprite(1)
            ?.SetUIActive(e)
    }
    SetJumpInfo(e, s, a) {
        this.LfC = e, this.QXC = s, this.bfC = a
    }
}
exports.WheelTowerBossHandBookButtonItem = WheelTowerBossHandBookButtonItem;
//# sourceMappingURL=WheelTowerBossHandBookButtonItem.js.map
