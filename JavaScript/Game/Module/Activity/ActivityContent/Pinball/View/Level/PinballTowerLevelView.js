"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballTowerLevelView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballMainChildViewBase_1 = require("../Main/PinballMainChildViewBase"),
    PinballLevelInfoPanel_1 = require("./PinballLevelInfoPanel");
class PinballTowerLevelView extends PinballMainChildViewBase_1.PinballMainChildViewBase {
    constructor() {
        super(...arguments), this.ekC = void 0, this.dQa = [], this.Hea = void 0, this.mkC = 0, this.gkC = () => {
            var e = ModelManager_1.ModelManager.PinballModel.ActivityData;
            e && UiManager_1.UiManager.OpenView("PinballRankView", e)
        }, this.J$1 = () => {
            this.mkC = Math.max(this.mkC - 1, 0), this.Hea.StopSequenceByKey("Switch"), this.Hea.PlayLevelSequenceByName("Switch"), this.iHd()
        }, this.eW1 = () => {
            this.mkC = Math.min(this.mkC + 1, this.dQa.length - 1), this.Hea.StopSequenceByKey("Switch"), this.Hea.PlayLevelSequenceByName("Switch"), this.iHd()
        }, this.plo = () => {
            var e;
            this.ViewModel.ClearSelectLevelData(), 1 < this.RootView.GetChildViewStackNum() ? this.BackToLastView() : (e = new UiAsyncTask_1.UiAsyncTask("PinballLevelViewToMainView", async () => {
                await this.CloseMeAsync(), this.OpenChildView("PinballMainView")
            }), this.RunAsyncTask(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [1, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.gkC],
            [6, this.J$1],
            [7, this.eW1]
        ]
    }
    async OnBeforeStartAsync() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.ekC = new PinballLevelInfoPanel_1.PinballLevelInfoPanel, await this.ekC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        var e = this.ViewModel.GetSelectLevelData();
        this.dQa = this.ViewModel.GetLevelDataList(), this.mkC = e ? this.dQa.indexOf(e) : this.PKC(), this.iHd()
    }
    async OnPlayingStartSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskShow")
    }
    OnBeforeShow() {
        this.zNC()
    }
    async OnPlayingCloseSequenceAsync() {
        await this.PlayRootSequenceAsync("PlanetMaskHide")
    }
    zNC() {
        var e;
        this.ViewModel && (e = this.ViewModel.GetChapterData(), e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(e.ChapterId), this.ViewModel.SetViewTitle?.(e.Name), this.ViewModel.SetViewHelpId?.(PinballDefine_1.PINBALL_TOWER_LEVEL_HELP), this.ViewModel.SetOverrideCloseFunc(this.plo))
    }
    PKC() {
        let i = this.dQa.length - 1;
        for (let e = 0; e < this.dQa.length; e++)
            if (2 === this.dQa[e].PassStatus) {
                i = e;
                break
            } return i
    }
    fop(e) {
        return 1 !== ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelLockStatus(e)
    }
    Cop(e) {
        return ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelPreConditionLockTexts(e)
    }
    iHd() {
        var e = this.dQa[this.mkC],
            i = this.fop(e.LevelId),
            t = this.Cop(e.LevelId),
            i = {
                LevelId: e.LevelId,
                RealLevelId: e.LevelId,
                LevelStarConditionIds: e.LevelStarConditionIds,
                LevelLock: i,
                LevelLockTexts: t,
                ShowStar: !0,
                ShowReward: !0,
                RewardReceived: 0 < e.LevelStarConditionIds.length
            },
            t = (this.ekC.Refresh(i), ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(e.LevelId)),
            i = t.IsTowerBoss,
            t = t.TowerNum.toString(),
            s = 0 === e.PassStatus,
            e = TimeUtil_1.TimeUtil.GetTimeDataFormatWithHour(e.LevelPassedTime);
        this.GetItem(2).SetUIActive(!i), this.GetItem(4).SetUIActive(i), this.GetItem(8).SetUIActive(s), this.GetButton(6).RootUIComp.SetUIActive(0 < this.mkC), this.GetButton(7).RootUIComp.SetUIActive(this.mkC < this.dQa.length - 1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Pinball_Level_TowerTime", e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Pinball_Level_EndlessFloor", t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Pinball_Level_EndlessFloor", t)
    }
}
exports.PinballTowerLevelView = PinballTowerLevelView;
//# sourceMappingURL=PinballTowerLevelView.js.map