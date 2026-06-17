"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecommendView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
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
            return e.OnApplyBtnClick = this.G_C, e
        }, this.G_C = e => {
            const o = e.C5n.map(e => {
                var r = ModelManager_1.ModelManager.RoleModel.GetCorrectMainRoleConfig(e);
                return r ? r.Id : e
            });
            ModelManager_1.ModelManager.WheelTowerModel.SelectedRoleList = o, ModelManager_1.ModelManager
                .WheelTowerModel.SelectedBuff = e.$As[0], e.sjC.forEach((e, r) => {
                    ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(o[r], e,
                        "WheelTower")
                }), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ea_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
            .Grf), await ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
            .RequestRecommendInfo();
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetCurrentLevelRecord()
            .gG_,
            r = ModelManager_1.ModelManager.WheelTowerModel.SelectedBossId,
            r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(r)
            .RecommendId,
            e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetLevelRecommendTeam(e, r);
        this.GetText(1)
            ?.SetUIActive(0 === e.length), await this.Ea_.RefreshByDataAsync(e), e.forEach(e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] BossRush刷新推荐", ["RoleId", e
                    .C5n[0]
                ], ["SkillBranchId", e.sjC[0]])
            })
    }
}
exports.WheelTowerRecommendView = WheelTowerRecommendView;
//# sourceMappingURL=WheelTowerRecommendView.js.map
