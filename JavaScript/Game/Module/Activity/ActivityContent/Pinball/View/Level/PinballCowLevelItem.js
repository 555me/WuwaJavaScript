"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballCowLevelItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballCowLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTogLevelClick = void 0, this.Pe = void 0, this.pfm = () => {
            var e;
            this.Pe && (e = {
                LevelId: this.Pe.LevelId,
                RealLevelId: this.Pe.LevelId,
                LevelLock: this.rmp(this.Pe.LevelId),
                LevelLockTexts: this.omp(this.Pe.LevelId),
                LevelScore: this.Pe.LevelScore,
                ShowScore: !0,
                ShowDesc: !0
            }, this.OnTogLevelClick?.(this.Pe, e, this.GetExtendToggle(0)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pfm]
        ]
    }
    rmp(e) {
        return 1 !== ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelLockStatus(e)
    }
    omp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelPreConditionLockTexts(e)
    }
    Refresh(e) {
        this.Pe = e;
        var s = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e.LevelId),
            t = this.rmp(e.LevelId),
            e = 0 === e.PassStatus;
        this.GetItem(1)
            .SetUIActive(t), this.GetItem(3)
            .SetUIActive(e), this.SetTextureByPath(s.Icon, this.GetTexture(2))
    }
    SelectLevel() {
        this.pfm()
    }
}
exports.PinballCowLevelItem = PinballCowLevelItem;
//# sourceMappingURL=PinballCowLevelItem.js.map
