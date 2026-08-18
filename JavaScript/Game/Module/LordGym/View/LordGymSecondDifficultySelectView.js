"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymSecondDifficultySelectView = void 0;
const LordGymEntranceSetById_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceSetById");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LordGymController_1 = require("../LordGymController");
LordGymDifficultySelectView_1 = require("./LordGymDifficultySelectView");
class LordGymSecondDifficultySelectView extends LordGymDifficultySelectView_1.LordGymDifficultySelectView
{
    OnStart()
    {
        this.JCv()
    }
    JCv()
    {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {
            ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        })
    }
    OnStartChallenge()
    {
        var e;
        ModelManager_1.ModelManager.LordGymModel.LastChallengeEntryFromGuide ? LordGymController_1.LordGymController.IsInEntranceEntity() ? (e = this.LordDifficultyScrollView.GetSelectedGridIndex(); e = this.LordList[e]; ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = e, (e = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(this.LordEntranceSetId)) && (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = e.DungeonId, ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartEntranceFlow(), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.ContinueEntranceFlow())) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("LordGymOpen_ErrorTipText") : super.OnStartChallenge()
    }
    OnCloseBtnClick()
    {
        var e;
        UiManager_1.UiManager.IsViewOpen("LordGymSecondBossSelectView") || UiManager_1.UiManager.IsViewHide("LordGymSecondBossSelectView") ? this.CloseMe() : (e = {
            EntranceSetId: this.LordEntranceSetId,
            IsPlaySpecialSequence: !1,
            NeedBlackScreenAnim: !1
        }, UiManager_1.UiManager.OpenView("LordGymSecondBossSelectView", e, () =>
        {
            UiManager_1.UiManager.CloseView("LordGymSecondDifficultySelectView")
        }))
    }
}
exports.LordGymSecondDifficultySelectView = LordGymSecondDifficultySelectView;
//# sourceMappingURL=LordGymSecondDifficultySelectView.js.map
