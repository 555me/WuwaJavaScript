"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrLimitTaskMainView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrLimitTaskItem_1 = require("./InfrLimitTaskItem");
class InfrLimitTaskMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.OOe = void 0, this.VOe =
        () => {
            var e = new InfrLimitTaskItem_1.InfrLimitTaskItem;
            return e.SetOnClickRewardCb(this.qim), e
        }, this.x5m = () => {
            var e = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData();
            e && this.OOe.RefreshByData(e.GetActivityTaskDataList())
        }, this.qim = () => {
            var e, r = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData();
            r && 0 !== (e = r.GetActivityTaskDataListByStatus(Protocol_1.Aki.Protocol.I$s
                    .Proto_ActivityTaskFinish))
                .length && InfrastructureController_1.InfrastructureController
                .RequestInfrLimitTaskRewardRequest(r.Id, e.map(e => e.ConfigId))
        }, this.pcr = () => {
            var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdActivity();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        }, this.Jvt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UILoopScrollViewComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureActivityTaskDataUpdate, this.x5m)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureActivityTaskDataUpdate, this
            .x5m)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.pHm()])
    }
    async pHm() {
        this.OOe = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3), this.GetItem(4)
            .GetOwner(), this.VOe);
        var e = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData()
            ?.GetActivityTaskDataList() ?? [];
        await this.OOe.RefreshByDataAsync(e, !1, !0)
    }
    OnStart() {
        this.lqe.SetHelpCallBack(this.pcr), this.lqe.SetCloseCallBack(this.Jvt), this.u3e()
    }
    u3e() {
        var e, r = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData();
        r && (e = r.GetActivityCountDownData(), this.GetText(5)
                .SetText(e.CountDownText ?? ""), r.EndOpenTime <= 0) && this.GetItem(6)
            .SetUIActive(!1)
    }
}
exports.InfrLimitTaskMainView = InfrLimitTaskMainView;
//# sourceMappingURL=InfrLimitTaskMainView.js.map
