"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballDailyLevelView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballMainChildViewBase_1 = require("../Main/PinballMainChildViewBase"),
    PinballLevelInfoPanel_1 = require("./PinballLevelInfoPanel");
class PinballDailyLevelView extends PinballMainChildViewBase_1.PinballMainChildViewBase {
    constructor() {
        super(...arguments), this.yNC = void 0, this.plo = () => {
            var e;
            1 < this.RootView.GetChildViewStackNum() ? this.BackToLastView() : (e = new UiAsyncTask_1
                .UiAsyncTask("PinballDailyLevelViewToMainView", async () => {
                    await this.CloseMeAsync(), this.OpenChildView("PinballMainView")
                }), this.RunAsyncTask(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.yNC = new PinballLevelInfoPanel_1.PinballLevelInfoPanel, await this.yNC.CreateThenShowByActorAsync(
            this.GetItem(0)
            .GetOwner()), this.iHd()
    }
    async OnPlayingStartSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskShow")
    }
    OnBeforeShow() {
        this.P6C()
    }
    async OnPlayingCloseSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskHide")
    }
    P6C() {
        var e;
        this.ViewModel && (e = ModelManager_1.ModelManager.PinballModel.ActivityData.GetDailyChapterData(), e =
            ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId), this
            .ViewModel.SetViewTitle?.(e.Name), this.ViewModel.SetViewHelpId?.(PinballDefine_1
                .PINBALL_DAILY_LEVEL_HELP), this.ViewModel.SetOverrideCloseFunc(this.plo))
    }
    iHd() {
        var e = ModelManager_1.ModelManager.PinballModel.ActivityData,
            i = e.GetDailyConfigId(),
            a = e.GetDailyRandomLevelId(),
            e = e.GetCurDailyRewardDropId();
        this.yNC.Refresh({
            LevelId: i,
            RealLevelId: a,
            RewardDropId: e,
            RewardClearTitle: "Pinball_Level_DailyClear",
            ShowDesc: !0,
            ShowReward: !0
        })
    }
}
exports.PinballDailyLevelView = PinballDailyLevelView;
//# sourceMappingURL=PinballDailyLevelView.js.map
