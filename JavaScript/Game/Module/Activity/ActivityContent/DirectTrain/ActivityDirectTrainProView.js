"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityDirectTrainProView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    DirectTrainSubActivityItem_1 = require("./MainActivity/DirectTrainSubActivityItem");
class ActivityDirectTrainProView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.s4e = void 0, this.lu0 = () =>
            new DirectTrainSubActivityItem_1.DirectTrainSubActivityItem, this.fFo = () => {
                var e = ModelManager_1.ModelManager.DirectTrainModel?.GetProMainActivityHelpId() ?? 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                        "[DirectTrainPro] ProView 点击Help", ["helpId", e]), e <= 0 || ControllerHolder_1
                    .ControllerHolder.HelpController.OpenHelpById(e)
            }, this.$Ge = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .$Ge), this.lqe.SetHelpCallBack(this.fFo), this.lqe.SetTitleLocalText("Activity_Title");
        var e = this.GetHorizontalLayout(1);
        return e && (this.s4e = new GenericLayout_1.GenericLayout(e, this.lu0)), Promise.resolve()
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainPro] ProView OnStart"), this.d4e()
    }
    OnBeforeShow() {
        this.d4e();
        var e, i = ModelManager_1.ModelManager.DirectTrainModel;
        i && (e = i.GetAllProSubActivityCaches(), i.MarkSubActivityListAsRead(e.keys()))
    }
    d4e() {
        var e, i;
        this.s4e && (e = ModelManager_1.ModelManager.DirectTrainModel?.GetAllProSubActivityCaches(), i =
            ModelManager_1.ModelManager.DirectTrainModel?.GetProMainActivityId(), i = ModelManager_1
            .ModelManager.DirectTrainModel?.BuildSubActivityViewModels(i, e) ?? [], Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainPro] 列表刷新", ["子活动VM数量", i
                .length
            ]), this.s4e.RefreshByData(i))
    }
}
exports.ActivityDirectTrainProView = ActivityDirectTrainProView;
//# sourceMappingURL=ActivityDirectTrainProView.js.map
