"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressStartupView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SplashScreenController_1 = require("../../../../SplashScreen/SplashScreenController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivityController_1 = require("../../../ActivityController"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    RegressTransitionStateMachine_1 = require("./RegressTransitionStateMachine");
class ActivityRegressStartupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.FJf = !1, this.Lle = void 0, this.H3e = void 0, this.W2e = () => {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => ModelManager_1.ModelManager.ActivityRegressModel
                .DisposableReward, e
        }, this.RefreshReward = () => {
            for (const e of this.H3e.GetLayoutItemList()) e.SetReceivedVisible(ModelManager_1.ModelManager
                .ActivityRegressModel.DisposableReward)
        }, this.xMo = () => {
            this.Lle.PlayNextState()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.xMo]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.RefreshReward)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.RefreshReward)
    }
    OnStart() {
        this.FJf = this.OpenParam ?? !1, this.Lle = new RegressTransitionStateMachine_1
            .RegressTransitionStateMachine, this.H3e = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(0), this.W2e);
        var e = ModelManager_1.ModelManager.ActivityRegressModel.Grade;
        this.H3e.RefreshByData(this.GetRewardList(e), () => {
                for (const e of this.H3e.GetLayoutItemList()) e.SetReceivedVisible(ModelManager_1
                    .ModelManager.ActivityRegressModel.DisposableReward)
            }), this.GetItem(2)
            .SetUIActive(1 === e), this.GetItem(3)
            .SetUIActive(2 === e)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.ActivityRegressModel.AlreadyStartView = !0, ModelManager_1.ModelManager
            .ActivityRegressModel.RecordActivityRecallSplashFirstShow(), SplashScreenController_1
            .SplashScreenController.FinishCurTask(4), this.Lle.Start()
    }
    OnBeforeDestroy() {
        this.Lle.ShutDown()
    }
    GetRewardList(e) {
        var t, r, i = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressDisposableReward(
                ModelManager_1.ModelManager.ActivityRegressModel.ActivityId),
            n = [];
        for ([t, r] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(2 === e ? i.HighDropId : i
                .DropId)
            .DropPreview) n.push([{
            ItemId: t,
            IncId: 0
        }, r]);
        return n
    }
    GotoActivityViewAndCloseSelf() {
        ModelManager_1.ModelManager.ActivityRegressModel.SetFirstShowChecked(), this.CloseMe();
        const e = ModelManager_1.ModelManager.ActivityRegressModel.DisposableReward;
        var t = ModelManager_1.ModelManager.ActivityRegressModel.ActivityId;
        0 === t || this.FJf ? e || ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
            .RegressDisposableRewardRequest() : ActivityController_1.ActivityController.OpenActivityById(t, 4,
                void 0, () => {
                    e || ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
                        .RegressDisposableRewardRequest()
                })
    }
}
exports.ActivityRegressStartupView = ActivityRegressStartupView;
//# sourceMappingURL=ActivityRegressStartupView.js.map
