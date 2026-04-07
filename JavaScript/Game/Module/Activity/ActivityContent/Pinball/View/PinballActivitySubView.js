"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballActivitySubView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem");
class PinballActivitySubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.CommonInfoPanel = void 0, this.bNC = void 0, this.wNC = void 0, this.PWa = e => {
            e === this.ActivityBaseData?.Id && this.BNe()
        }, this.tWt = () => {
            this.ActivityBaseData?.IsUnLock() && ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMainRootView()
        }, this.PNC = () => {
            UiManager_1.UiManager.OpenView("PinballLimitedRewardView", this.ActivityBaseData)
        }, this.ANC = () => {
            UiManager_1.UiManager.OpenView("PinballPermanentRewardView", this.ActivityBaseData)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    async OnBeforeStartAsync() {
        this.CommonInfoPanel = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.CommonInfoPanel.SetData(this.ActivityBaseData);
        var e = [this.CommonInfoPanel.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        await Promise.all(e), this.bNC = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.bNC.SetFunction(this.PNC), this.wNC = new ButtonItem_1.ButtonItem(this.GetItem(2)), this.wNC.SetFunction(this.ANC)
    }
    OnRefreshView() {
        this.CommonInfoPanel?.OnRefreshView(), this._Fe(), this.UNC()
    }
    _Fe() {
        var e = this.CommonInfoPanel.GetFunctional(),
            t = {
                UnlockBtnTextId: "LongShanStage_Join01",
                UnlockBtnFunction: this.tWt
            };
        e.RefreshGeneralPerformance(t)
    }
    OnTimer(e) {
        this.DNC()
    }
    UNC() {
        this.DNC(), this.xNC(), this.BNe()
    }
    DNC() {
        var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime");
        e && (e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.ActivityBaseData.EndRewardTime, e), this.bNC?.SetText(e ?? ""))
    }
    xNC() {
        var [e, t] = this.ActivityBaseData.GetPermanentTaskProgress();
        this.wNC?.SetText(e + "/" + t)
    }
    BNe() {
        var e = this.ActivityBaseData.GetTimeLimitTaskList().some(e => e.IsUnclaimed),
            t = this.ActivityBaseData.GetPermanentTaskList().some(e => e.IsUnclaimed);
        this.bNC?.SetRedDotVisible(e), this.wNC?.SetRedDotVisible(t)
    }
}
exports.PinballActivitySubView = PinballActivitySubView;
//# sourceMappingURL=PinballActivitySubView.js.map