"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerNewSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityCircleButtonItem_1 = require("../../UniversalComponents/Functional/ActivityCircleButtonItem");
class WheelTowerNewSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.P4c = void 0, this.lXg = void 0, this.uuf =
            void 0, this.ERf = e => {
                e === this.ActivityBaseData?.Id && this.OnRefreshView()
            }, this.OBg = !1, this.VWu = () => {
                ModelManager_1.ModelManager.WheelTowerModel.ActivityData.IsTowerUnlocked() ? UiManager_1
                    .UiManager.OpenView("WheelTowerMainView") : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("WheelTower_TowerLocked")
            }, this.q_C = () => {
                UiManager_1.UiManager.OpenView("WheelTowerSeasonRewardView", void 0, (e, i) => {
                    e && UiManager_1.UiManager.GetViewByName("CommonActivityView")
                        ?.AddChildViewById(i)
                })
            }, this.hoc = () => {
                UiManager_1.UiManager.OpenView("WheelTowerLimitRewardView", void 0, (e, i) => {
                    e && UiManager_1.UiManager.GetViewByName("CommonActivityView")
                        ?.AddChildViewById(i)
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [4, UE.UIItem],
            [3, UE.UIText],
            [2, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            i = this.GetItem(0),
            i = (this.P4c = new WheelTowerSubViewGeneralInfo, this.P4c.SetData(this.ActivityBaseData), e.push(
                this.P4c.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(4));
        this.uuf = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, e.push(this.uuf
                .CreateThenShowByActorAsync(i.GetOwner())), this.lXg = new ActivityCircleButtonItem_1
            .ActivityCircleButtonItem, e.push(this.lXg.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), e.push(this.GBg()), e.push(ActivityControllerHolder_1.ActivityControllerHolder
                .WheelTowerController.RequestMedalInfo()), await Promise.all(e)
    }
    OnStart() {
        this.P4c?.SetClickFunc(this.VWu), this.P4c?.SetBtnText("PrefabTextItem_3920397242_Text"), this.uuf
            ?.SetOnClick(this.hoc), this.lXg?.SetOnClick(this.q_C), this.GetText(3)
            .SetUIActive(!1), this.GetText(9)
            .SetUIActive(!1), this.OnRefreshView()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRefreshView() {
        var e = this.ActivityBaseData?.IsUnLock(),
            i = this.ActivityBaseData?.IsInCycle();
        e && i ? (this.Kwn(), this.WGd(), this.SXg(), this.P4c?.RefreshView()) : this.FBg()
    }
    OnTimer(e) {
        this.RefreshUnlockTimeText(), this.NBg()
    }
    VBg() {
        var e, i, t;
        return !(this.OBg || (e = this.ActivityBaseData.CycleBeginTime, i = this.ActivityBaseData.CycleEndTime,
            -1 === e && -1 === i) || !(i < TimeUtil_1.TimeUtil.GetServerTime()) && (e = this
            .ActivityBaseData?.IsUnLock(), i = this.ActivityBaseData?.IsInCycleTime() ?? !1, t = this
            .ActivityBaseData?.IsInCycle(), !e || !i || t))
    }
    NBg() {
        this.VBg() && (this.OBg = !0, ControllerHolder_1.ControllerHolder.ActivityController
            .RequestActivityData()
            .then(() => {
                this.OBg = !1
            }))
    }
    async GBg() {
        this.VBg() && await ControllerHolder_1.ControllerHolder.ActivityController.RequestActivityData()
    }
    FBg() {
        this.lXg?.SetUiActive(!1), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(7);
        var e = this.P4c?.GetFunctional();
        e?.FunctionButton?.SetUiActive(!1), e?.PanelLock?.SetUiActive(!0), this.RefreshUnlockTimeText()
    }
    RefreshUnlockTimeText() {
        var e;
        this.ActivityBaseData?.IsInCycleTime() ?? !1 ? this.P4c?.RefreshFunction() : (this.P4c?.GetFunctional()
            ?.SetLockConditionButtonVisible(!1), void 0 === (e = ModelManager_1.ModelManager.WheelTowerModel
                .GetNextCycleRemainTime()) ? this.P4c?.GetFunctional()
            ?.SetLockTextByTextId("WheelTower_NonCycle") : this.P4c?.GetFunctional()
            ?.SetLockTextByTextId("WheelTower_TimeLimit", e))
    }
    Kwn() {
        var e, i, t = this.ActivityBaseData?.IsUnLock() ?? !1;
        this.uuf?.SetUiActive(t), t && (e = (t = ModelManager_1.ModelManager.WheelTowerModel)
            .ActivityData.GetReceivedSeasonRewardIds()
            .length, i = t.ActivityData.GetSeasonTaskList()
            .length, this.lXg?.SetSubText(e + "/" + i), this.lXg?.SetRedDotVisible(t.ActivityData
                .ShouldShowSeasonRewardRedDot()), e = t.ActivityData.GetCurrentRewardProgress(), i = t
            .ActivityData.GetTotalRewardProgress(), this.uuf?.SetSubText(e + "/" + i), this.uuf
            ?.SetRedDotVisible(this.ActivityBaseData.ShouldShowRewardRedDot()))
    }
    WGd() {
        var e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId(),
            e = this.ActivityBaseData.CheckFirstOpenPage() || ModelManager_1.ModelManager.WheelTowerModel
            .HasUnreadSeasonMedalRedDot(e);
        this.P4c?.SetFunctionRedDotVisible(e)
    }
    SXg() {
        var e = this.ActivityBaseData.IsLevelUnlocked(!0),
            e = (this.GetItem(5)
                ?.SetUIActive(!e), this.GetItem(7)
                ?.SetUIActive(e), this.ActivityBaseData.GetTotalScore(e));
        this.GetText(6)
            ?.SetText(e.toString()), this.GetText(8)
            ?.SetText(e.toString())
    }
}
exports.WheelTowerNewSubView = WheelTowerNewSubView;
class WheelTowerSubViewGeneralInfo extends ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo {
    GetTimeVisibleAndRemainTime() {
        return ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.ActivityBaseData,
            MultiTextLang_1.configMultiTextLang.GetLocalTextNew("WheelTower_ActivityLimitTimeText"))
    }
}
//# sourceMappingURL=WheelTowerNewSubView.js.map
