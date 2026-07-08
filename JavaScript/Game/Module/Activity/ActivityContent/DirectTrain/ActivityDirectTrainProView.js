"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDirectTrainProView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
DirectTrainSubActivityItem_1 = require("./MainActivity/DirectTrainSubActivityItem");
class ActivityDirectTrainProView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.s4e = void 0;
        this.zqo = void 0;
        this.lu0 = () => new DirectTrainSubActivityItem_1.DirectTrainSubActivityItem;
        this.fFo = () =>
        {
            var i = ModelManager_1.ModelManager.DirectTrainModel?.GetProMainActivityHelpId() ?? 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainPro] ProView 点击Help", ["helpId", i]), i <= 0 || ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
        };
        this.$Ge = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.$Ge);
        this.lqe.SetHelpCallBack(this.fFo);
        this.lqe.SetTitleLocalText("Activity_Title");
        var i = this.GetHorizontalLayout(1);
        return i && (this.s4e = new GenericLayout_1.GenericLayout(i; this.lu0); this.zqo = i.GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass())), Promise.resolve()
    }
    OnStart()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainPro] ProView OnStart");
        this.d4e();
        this.zqo?.Play("Start")
    }
    OnBeforeShow()
    {
        this.d4e()
    }
    d4e()
    {
        var i, e;
        this.s4e && (i = ModelManager_1.ModelManager.DirectTrainModel) && (e = i.GetAllProSubActivityCaches(); e = i.BuildSubActivityViewModels(i.GetProSubActivityIds(), e; i.GetProMainActivityId()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainPro] 列表刷新", ["子活动VM数量", e.length]); this.s4e.RefreshByData(e))
    }
}
exports.ActivityDirectTrainProView = ActivityDirectTrainProView;
//# sourceMappingURL=ActivityDirectTrainProView.js.map
