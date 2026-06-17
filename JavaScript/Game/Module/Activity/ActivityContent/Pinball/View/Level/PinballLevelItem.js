"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLevelItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
class PinballLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTogLevelClick = void 0, this.Pe = void 0, this.$be = void 0, this.vke =
        () => new PinballLevelStarItem, this.pfm = () => {
                var e, t;
                this.Pe && (t = this.rmp(this.Pe.LevelId), e = this.omp(this.Pe.LevelId), t = {
                    LevelId: this.Pe.LevelId,
                    RealLevelId: this.Pe.LevelId,
                    LevelStarConditionIds: this.Pe.LevelStarConditionIds,
                    LevelLock: t,
                    LevelLockTexts: e,
                    ShowStar: !0,
                    ShowReward: !0,
                    RewardReceived: 0 < this.Pe.LevelStarConditionIds.length
                }, this.OnTogLevelClick?.(this.Pe, t, this.GetExtendToggle(0)))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pfm]
        ]
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.vke)
    }
    rmp(e) {
        return 1 !== ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelLockStatus(e)
    }
    omp(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelPreConditionLockTexts(e)
    }
    Refresh(t) {
        this.Pe = t;
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(t.LevelId),
            r = i.StarCond.length,
            s = [];
        for (let e = 0; e < r; e++) {
            var a = i.StarCond[e],
                n = t.LevelStarConditionIds.includes(a);
            s.push({
                ConditionId: a,
                Passed: n
            })
        }
        this.$be.RefreshByData(s);
        var e = this.rmp(t.LevelId);
        this.GetItem(3)
            .SetUIActive(e), this.GetItem(4)
            .SetUIActive(!e)
    }
    SelectLevel() {
        this.pfm()
    }
}
exports.PinballLevelItem = PinballLevelItem;
class PinballLevelStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(e, t, i) {
        this.GetSprite(0)
            .SetUIActive(e.Passed)
    }
}
//# sourceMappingURL=PinballLevelItem.js.map
