"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerEntrancePanel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RewardItemBar_1 = require("../RewardItemBar"),
    TipsListView_1 = require("../TipsListView"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper"),
    TIME_KEY = "time",
    NORMAL_KEY = "normal",
    ENDLESS_KEY = "endless";
class WheelTowerEntrancePanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.U2o = void 0, this.RewardsView = void 0, this.IRe = void 0, this.q2o = () => {
            this.G2o(), this.u3e()
        }
    }
    GetResourceId() {
        return "UiView_Map_Tower_Tip_Prefab"
    }
    OnStart() {
        this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!0), this.U2o = new TipsListView_1.TipsListView, this.U2o.Initialize(this
                .GetVerticalLayout(5)), this.RewardsView = new RewardItemBar_1.RewardItemBar, this.RewardsView
            .SetRootActor(this.GetItem(8)
                .GetOwner(), !0), super.OnStart()
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetItem(25)
            .SetUIActive(!1), this.GetItem(32)
            .SetUIActive(!1)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.u3e(), this.G2o(), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateDesc(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this
                .LayoutContext);
        e = this.UpdateQuickGoto();
        this.LayoutContext?.SetConfirmBtnActive(!e), this.jm(), this.IRe = TimerSystem_1.GameplayTimerSystem
            .Forever(() => {
                this.q2o()
            }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    G2o() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            i = this.U2o.AddItemByKey(NORMAL_KEY),
            r = (i.SetHelpButtonVisible(!1), i.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "WheelBattleMode_NormalProgress") ?? ""), i.SetStarVisible(!1), e.ActivityData
                .GetCurrentRewardProgress(1)),
            t = e.ActivityData.GetTotalRewardProgress(1),
            i = (i.SetRightText(r + "/" + t), this.U2o.AddItemByKey(ENDLESS_KEY)),
            r = (i.SetHelpButtonVisible(!1), i.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "WheelBattleMode_EndlessProgress") ?? ""), i.SetStarVisible(!1), e.ActivityData
                .GetCurrentRewardProgress(2)),
            t = e.ActivityData.GetTotalRewardProgress(2);
        i.SetRightText(r + "/" + t)
    }
    u3e() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonCountDownData(),
            i = this.U2o.AddItemByKey(TIME_KEY),
            r = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "Text_ActiveRemainTime_Text") ?? "", "");
        i.SetLeftText(r), i.SetRightText(e.CountDownText ?? ""), i.SetHelpButtonVisible(!1)
    }
    OnCloseWorldMapSecondaryUi() {
        this.U2o.Clear(), this.jm()
    }
    jm() {
        this.IRe && TimerSystem_1.GameplayTimerSystem.Has(this.IRe) && (TimerSystem_1.GameplayTimerSystem
            .Remove(this.IRe), this.IRe = void 0)
    }
    OnBeforeDestroy() {
        this.jm(), this.RewardsView.Destroy(), this.U2o.Clear(), super.OnBeforeDestroy()
    }
}
exports.WheelTowerEntrancePanel = WheelTowerEntrancePanel;
//# sourceMappingURL=WheelTowerEntrancePanel.js.map
