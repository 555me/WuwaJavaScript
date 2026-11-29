"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityFunPlayRewardView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class ActivityFunPlayRewardView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.bOe = void 0;
        this._wS = () =>
        {
            this.Refresh()
        };
        this.JGe = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () =>
            {
                var e = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
                return !!e && e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded)
            }, e
        };
        this.s3e = () =>
        {
            var e = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData()?.GetChallengeId();
            e ? ActivityControllerHolder_1.ActivityControllerHolder.ActivityFunPlayController?.ChallengeAwardRequest(e) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 88, "当前趣味玩法关卡数据为空")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.s3e]]
    }
    OnStart()
    {
        var e = this.GetScrollViewWithScrollbar(1);
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(e, () => this.JGe());
        this.AddEventListener()
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh; this._wS)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh; this._wS)
    }
    Refresh()
    {
        this.jqe();
        this.n3e()
    }
    jqe()
    {
        var e = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData()?.GetPreviewReward();
        e && this.bOe.RefreshByData(e)
    }
    n3e()
    {
        var e = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        e ? (this.GetText(2).SetUIActive(e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanNoReward)); this.GetItem(5).SetUIActive(e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanReward)); this.GetButton(4).RootUIComp.SetUIActive(e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanReward)); this.GetSprite(3).SetUIActive(e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded))) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 88, "趣味玩法关卡数据空")
    }
    OnBeforeDestroy()
    {
        this.RemoveEventListener()
    }
}
exports.ActivityFunPlayRewardView = ActivityFunPlayRewardView;
//# sourceMappingURL=ActivityFunPlayRewardView.js.map
