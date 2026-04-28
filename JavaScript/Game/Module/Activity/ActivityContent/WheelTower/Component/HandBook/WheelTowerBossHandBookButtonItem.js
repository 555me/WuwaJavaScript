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
        super(...arguments), this.rcC = 0, this.XHC = 0, this.ocC = !1, this.fXg = () => {
            var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(this.rcC),
                s = e.MonsterId,
                e = e.Round,
                s = (this.ocC || (this.XHC = 0), {
                    IsEndless: this.ocC,
                    BossId: s,
                    BossRound: e,
                    TeamRound: this.XHC
                });
            UiManager_1.UiManager.OpenView("WheelTowerBossHandBookView", s), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.RecordOpenBossHandBook(), this.RefreshRedDot()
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
        this.GetSprite(1)?.SetUIActive(e)
    }
    SetJumpInfo(e, s, a) {
        this.rcC = e, this.XHC = s, this.ocC = a
    }
}
exports.WheelTowerBossHandBookButtonItem = WheelTowerBossHandBookButtonItem;
//# sourceMappingURL=WheelTowerBossHandBookButtonItem.js.map