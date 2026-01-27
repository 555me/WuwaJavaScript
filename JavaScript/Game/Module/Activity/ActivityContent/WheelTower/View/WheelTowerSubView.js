"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerProgressBar = exports.WheelTowerSubView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityCircleButtonItem_1 = require("../../UniversalComponents/Functional/ActivityCircleButtonItem");
class WheelTowerSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.P4c = void 0, this.Dlf = void 0, this.Ulf = void 0, this.xlf = void 0, this.DIf = e => {
            e === this.ActivityBaseData?.Id && this.OnRefreshView()
        }, this.VWu = () => {
            ModelManager_1.ModelManager.WheelTowerModel.ActivityData.IsTowerUnlocked() ? UiManager_1.UiManager.OpenView("WheelTowerModeSelectView") : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("WheelTower_TowerLocked")
        }, this.hoc = () => {
            UiManager_1.UiManager.OpenView("WheelTowerRewardView", void 0, (e, i) => {
                e && UiManager_1.UiManager.GetViewByName("CommonActivityView")?.AddChildViewById(i)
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
            i = this.GetItem(0),
            i = (this.P4c = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.P4c.SetData(this.ActivityBaseData), e.push(this.P4c.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(1)),
            i = (this.Dlf = new ActivityCircleButtonItem_1.ActivityCircleButtonItem, e.push(this.Dlf.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(2)),
            i = (this.Ulf = new WheelTowerProgressBar, e.push(this.Ulf.CreateThenShowByActorAsync(i.GetOwner())), this.GetItem(3));
        this.xlf = new WheelTowerProgressBar, e.push(this.xlf.CreateThenShowByActorAsync(i.GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.P4c?.SetClickFunc(this.VWu), this.P4c?.SetBtnText("PrefabTextItem_3920397242_Text"), this.Dlf?.SetOnClick(this.hoc), this.ActivityBaseData?.ReadRedDot(), this.OnRefreshView()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.DIf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.DIf)
    }
    OnRefreshView() {
        this.ZDo(), this.Dlf?.SetRedDotVisible(this.ActivityBaseData.HasAnyRewardCanReceive())
    }
    ZDo() {
        var e, i = this.ActivityBaseData?.IsUnLock() ?? !1;
        this.Dlf?.SetUiActive(i), i && (e = (i = ModelManager_1.ModelManager.WheelTowerModel).ActivityData.GetCurrentRewardProgress(), i = i.ActivityData.GetTotalRewardProgress(), this.Dlf?.SetSubText(e + "/" + i))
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
        this.GetText(1)?.SetText(e.toString())
    }
}
exports.WheelTowerProgressBar = WheelTowerProgressBar;
//# sourceMappingURL=WheelTowerSubView.js.map