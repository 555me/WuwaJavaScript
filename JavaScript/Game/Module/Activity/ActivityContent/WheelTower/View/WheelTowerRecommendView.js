"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecommendView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerRecommendTeam_1 = require("../Component/Recommend/WheelTowerRecommendTeam");
class WheelTowerRecommendView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Ea_ = void 0, this.Grf = () => {
            var e = new WheelTowerRecommendTeam_1.WheelTowerRecommendTeam;
            return e.OnApplyBtnClick = this.AlC, e
        }, this.AlC = e => {
            var r = e.C5n.map(e => {
                var r = ModelManager_1.ModelManager.RoleModel.GetCorrectMainRoleConfig(e);
                return r ? r.Id : e
            });
            ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList = r, ModelManager_1.ModelManager.WheelTowerModel.SelectedBuff = e.$As[0], this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ea_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.Grf), await ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestRecommendInfo();
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord().gG_,
            r = ModelManager_1.ModelManager.WheelTowerModel.SelectedBossId,
            r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(r).RecommendId,
            e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetLevelRecommendTeam(e, r);
        this.GetText(1)?.SetUIActive(0 === e.length), await this.Ea_.RefreshByDataAsync(e)
    }
}
exports.WheelTowerRecommendView = WheelTowerRecommendView;
//# sourceMappingURL=WheelTowerRecommendView.js.map