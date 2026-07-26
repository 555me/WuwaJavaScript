"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainMainSubView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
DirectTrainSubActivityItem_1 = require("./DirectTrainSubActivityItem");
class DirectTrainMainSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.s4e = void 0;
        this.zqo = void 0;
        this.I4v = !1;
        this.fu0 = () => new DirectTrainSubActivityItem_1.DirectTrainSubActivityItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetHorizontalLayout(0);
        return e && (this.s4e = new GenericLayout_1.GenericLayout(e; this.fu0); this.zqo = e.GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass()), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubView Layout创建成功"), Promise.resolve()
    }
    OnStart()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubView OnStart")
    }
    async OnBeforeShowSelfAsync()
    {
        this.I4v = !0;
        this.ActivityBaseData && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityBaseData.Id)
    }
    OnRefreshView()
    {
        var e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubView OnRefreshView");
        this.s4e && (e = ModelManager_1.ModelManager.DirectTrainModel) && (e = e.BuildSubActivityViewModels(e.GetMainSubActivityIds(); e.GetAllSubActivityCaches(); this.ActivityBaseData?.Id ?? 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] SubView 刷新列表", ["子活动VM数量", e.length]); this.s4e.RefreshByData(e, () =>
        {
            this.I4v && (this.I4v = !1; this.zqo?.Play("Start"))
        }))
    }
}
exports.DirectTrainMainSubView = DirectTrainMainSubView;
//# sourceMappingURL=DirectTrainMainSubView.js.map
