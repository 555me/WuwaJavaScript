"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerMedalDetailView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine"),
    WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem"),
    WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerMedalDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.AMo = () => {
            this.CloseMe()
        }, this.ISC = () => {}, this.Mxl = () => {
            var e = this.OpenParam,
                e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
            e && (0 === e.CycleId ? UiManager_1.UiManager.OpenView("WheelTowerSeasonRewardView") :
                UiManager_1.UiManager.OpenView("WheelTowerPrepareView"))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.AMo],
            [12, this.ISC],
            [13, this.Mxl]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = ModelManager_1.ModelManager.WheelTowerModel?.GetMedalGroupData(e.GroupId);
        e && (this.mGe(e), this.Wjt(e), this.cGu(e), await this.Wnv(e))
    }
    mGe(e) {
        e = 0 !== e.CurrentMedalId ? e.CurrentMedalId : e.NextMedalId, e = ConfigManager_1.ConfigManager
            .WheelTowerConfig?.GetMedalConfigById(e);
        e && (this.GetText(2)
            ?.ShowTextNew(e.Name), this.GetText(3)
            ?.ShowTextNew(e.Desc))
    }
    Wjt(e) {
        var i, a = 0 === e.CycleId;
        this.GetText(7)
            ?.SetText(TimeUtil_1.TimeUtil.DateFormat2(new Date(e.CompleteTime))), this.GetItem(6)
            ?.SetUIActive(!0), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(8)
            ?.SetUIActive(!0), this.GetItem(10)
            ?.SetUIActive(!1), a ? (a = e.Progress, a = (i = e.CurrentTarget) <= a ? a.toString() : a + "/" + i,
                this.GetText(11)
                ?.SetText(a)) : this.GetText(9)
            ?.SetText(e.Progress.toString())
    }
    cGu(e) {
        var i = this.Knv(e);
        this.GetButton(12)
            ?.RootUIComp.SetUIActive(i), this.GetButton(13)
            ?.RootUIComp.SetUIActive(i && !e.IsMaxLevel)
    }
    async Wnv(e) {
        var i = this.GetItem(1),
            a = {
                GroupId: e.GroupId,
                DisableInteract: !0,
                HideDetails: !0
            };
        (0 === e.CycleId ? (await (e = new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem)
            .CreateThenShowByResourceIdAsync(WheelTowerDefine_1.MEDAL_ITEM_RESOURCE_ID, i), e) : (await (e =
                new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem)
            .CreateThenShowByResourceIdAsync(WheelTowerDefine_1.SCORE_ITEM_RESOURCE_ID, i), e))
        .Refresh(a, !1, 0)
    }
    Knv(e) {
        var i = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId();
        return e.SeasonId === i
    }
}
exports.WheelTowerMedalDetailView = WheelTowerMedalDetailView;
//# sourceMappingURL=WheelTowerMedalDetailView.js.map
