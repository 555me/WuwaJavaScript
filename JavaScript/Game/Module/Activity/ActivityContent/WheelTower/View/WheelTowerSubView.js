"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerProgressBar = exports.WheelTowerSubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityCircleButtonItem_1 = require("../../UniversalComponents/Functional/ActivityCircleButtonItem");
class WheelTowerSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.P4c = void 0, this.uuf = void 0, this.cuf =
            void 0, this.duf = void 0, this.ERf = e => {
                e === this.ActivityBaseData?.Id && this.OnRefreshView()
            }, this.OBg = !1, this.VWu = () => {
                ModelManager_1.ModelManager.WheelTowerModel.ActivityData.IsTowerUnlocked() ? UiManager_1
                    .UiManager.OpenView("WheelTowerModeSelectView") : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("WheelTower_TowerLocked")
            }, this.hoc = () => {
                UiManager_1.UiManager.OpenView("WheelTowerRewardView", void 0, (e, t) => {
                    e && UiManager_1.UiManager.GetViewByName("CommonActivityView")
                        ?.AddChildViewById(t)
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = this.GetItem(0),
            t = (this.P4c = new WheelTowerSubViewGeneralInfo, this.P4c.SetData(this.ActivityBaseData), e.push(
                this.P4c.CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(1)),
            t = (this.uuf = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, e.push(this.uuf
                .CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(2)),
            t = (this.cuf = new WheelTowerProgressBar, e.push(this.cuf.CreateThenShowByActorAsync(t
            .GetOwner())), this.GetItem(3));
        this.duf = new WheelTowerProgressBar, e.push(this.duf.CreateThenShowByActorAsync(t.GetOwner())), e.push(
            this.GBg()), await Promise.all(e)
    }
    OnStart() {
        this.P4c?.SetClickFunc(this.VWu), this.P4c?.SetBtnText("PrefabTextItem_3920397242_Text"), this.uuf
            ?.SetOnClick(this.hoc), this.ActivityBaseData?.ReadRedDot(), this.OnRefreshView()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRefreshView() {
        var e = this.ActivityBaseData?.IsUnLock(),
            t = this.ActivityBaseData?.IsInCycle();
        e && t ? (this.Kwn(), this.WGd(), this.P4c?.RefreshView()) : this.FBg()
    }
    OnTimer(e) {
        this.RefreshUnlockTimeText(), this.NBg()
    }
    VBg() {
        var e, t, i;
        return !(this.OBg || (e = this.ActivityBaseData.CycleBeginTime, t = this.ActivityBaseData.CycleEndTime,
            -1 === e && -1 === t) || !(t < TimeUtil_1.TimeUtil.GetServerTime()) && (e = this
            .ActivityBaseData?.IsUnLock(), t = this.ActivityBaseData?.IsInCycleTime() ?? !1, i = this
            .ActivityBaseData?.IsInCycle(), !e || !t || i))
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
        this.uuf?.SetUiActive(!1);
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
        var e, t = this.ActivityBaseData?.IsUnLock() ?? !1;
        this.uuf?.SetUiActive(t), t && (e = (t = ModelManager_1.ModelManager.WheelTowerModel)
            .ActivityData.GetCurrentRewardProgress(), t = t.ActivityData.GetTotalRewardProgress(), this.uuf
            ?.SetSubText(e + "/" + t), this.uuf?.SetRedDotVisible(this.ActivityBaseData
                .ShouldShowRewardRedDot()))
    }
    WGd() {
        this.P4c?.SetFunctionRedDotVisible(this.ActivityBaseData.HasAnyLevelRedDot())
    }
}
exports.WheelTowerSubView = WheelTowerSubView;
class WheelTowerProgressBar extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        this.GetText(1)
            ?.SetText(e.toString())
    }
}
exports.WheelTowerProgressBar = WheelTowerProgressBar;
class WheelTowerSubViewGeneralInfo extends ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo {
    GetTimeVisibleAndRemainTime() {
        return ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.ActivityBaseData,
            MultiTextLang_1.configMultiTextLang.GetLocalTextNew("WheelTower_ActivityLimitTimeText"))
    }
}
//# sourceMappingURL=WheelTowerSubView.js.map
