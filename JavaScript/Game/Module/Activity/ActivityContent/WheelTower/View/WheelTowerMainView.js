"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityCircleButtonItem_1 = require("../../UniversalComponents/Functional/ActivityCircleButtonItem"),
    WheelTowerEndlessModeBtn_1 = require("../Component/WheelTowerEndlessModeBtn"),
    WheelTowerNormalModeBtn_1 = require("../Component/WheelTowerNormalModeBtn");
class WheelTowerMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.IQg = void 0, this.uuf = void 0, this.TQg = void 0, this.RQg = void 0, this.LQg = void 0, this.bQg = void 0, this.wQg = () => {
            UiManager_1.UiManager.OpenView("WheelTowerSeasonRewardView", void 0, (e, i) => {
                e && this.AddChildViewById(i)
            })
        }, this.g6e = () => {
            UiManager_1.UiManager.OpenView("WheelTowerLimitRewardView", void 0, (e, i) => {
                e && this.AddChildViewById(i)
            })
        }, this.AMo = () => {
            ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1.ControllerHolder.InstanceDungeonController.OnClickInstanceDungeonExitButton() : this.CloseMe()
        }, this.PQg = () => {
            UiManager_1.UiManager.OpenView("WheelTowerBossHandBookView"), ModelManager_1.ModelManager.WheelTowerModel.ActivityData.RecordOpenBossHandBook()
        }, this.LPd = () => {
            UiManager_1.UiManager.OpenView("WheelTowerEnhanceRoleView")
        }, this.ERf = e => {
            e === ModelManager_1.ModelManager.WheelTowerModel.ActivityData.Id && this.pIC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [11, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = await ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestLastCycleReviewInfo(),
            e = (e && UiManager_1.UiManager.OpenView("WheelTowerReviewView", e), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo), []),
            i = (this.IQg = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, this.IQg.SetOnClick(this.wQg), e.push(this.IQg.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.uuf = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, this.uuf.SetOnClick(this.g6e), e.push(this.uuf.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), this.TQg = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, this.TQg.SetOnClick(this.PQg), e.push(this.TQg.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())), this.RQg = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, this.RQg.SetOnClick(this.LPd), e.push(this.RQg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), this.LQg = new WheelTowerNormalModeBtn_1.WheelTowerNormalModeBtn, e.push(this.LQg.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())), this.bQg = new WheelTowerEndlessModeBtn_1.WheelTowerEndlessModeBtn, e.push(this.bQg.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            t = i.IsLevelUnlocked(!1),
            r = i.IsLevelUnlocked(!0);
        (t || r) && e.push(ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.RequestRoleEnergyUpdate()), await Promise.all(e), this._rm(), i.ReadRedDot()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            i = (this.pIC(), e.GetTowerConfig()),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.CycleName), e.ActivityData.GetCurrentSeasonId());
        0 !== i && (i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetSeasonConfig(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "WheelTower_SeasonReward_EndVersion", i.EndVersionId), this.SetTextureByPath(i.VersionIconMain, this.GetTexture(1))), this.TQg?.SetRedDotVisible(e.ActivityData.HasBossHandBookRedDot()), this.RQg?.SetRedDotVisible(!1), this.LQg?.Refresh(), this.bQg?.Refresh()
    }
    OnTick(e) {
        var i = ModelManager_1.ModelManager.WheelTowerModel.ActivityData,
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("WheelTower_CycleReward_RemainTime"),
            i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i.EndShowTime, t);
        this.GetText(3)?.SetText(i)
    }
    pIC() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            i = e.ActivityData.GetReceivedSeasonRewardIds().length,
            t = e.ActivityData.GetSeasonTaskList().length,
            i = (this.IQg?.SetSubText(i + "/" + t), this.IQg?.SetRedDotVisible(e.ActivityData.ShouldShowSeasonRewardRedDot()), e.ActivityData.GetCurrentRewardProgress()),
            t = e.ActivityData.GetTotalRewardProgress();
        this.uuf?.SetSubText(i + "/" + t), this.uuf?.SetRedDotVisible(e.ActivityData.ShouldShowRewardRedDot())
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() && await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
        })
    }
}
exports.WheelTowerMainView = WheelTowerMainView;
//# sourceMappingURL=WheelTowerMainView.js.map