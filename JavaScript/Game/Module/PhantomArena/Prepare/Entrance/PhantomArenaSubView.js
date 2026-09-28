"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomArenaSubView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityQuestTipsItem_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityQuestTipsItem");
ActivityController_1 = require("../../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class PhantomArenaSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.Q6a = void 0;
        this.Ebu = void 0;
        this.evu = void 0;
        this.Zpu = void 0;
        this.p5t = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData; e =>
            {
                UiManager_1.UiManager.OpenView("PhantomArenaEntranceView"; this.ActivityBaseData.Id);
                e.i_scene = 3
            })
        };
        this.Z6c = () =>
        {
            var e = {
                TabViewName: "PhantomArenaEntranceTaskTabView",
                ActivityId: this.ActivityBaseData.Id
            };
            UiManager_1.UiManager.OpenView("PhantomArenaEntranceShopMainView", e)
        };
        this.Jj1 = () =>
        {
            UiManager_1.UiManager.OpenView("PhantomArenaMasterInfoView"; this.ActivityBaseData.Id)
        };
        this.Ibu = () =>
        {
            var e = this.ActivityBaseData;
            0 < e.RecommendQuestId && !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e.RecommendQuestId) && UiManager_1.UiManager.OpenView("QuestView", e.RecommendQuestId)
        };
        this.Tbu = () =>
        {
            this.nOe()
        };
        this.bbu = (e, t) =>
        {
            t >= Protocol_1.Aki.Protocol.hTs.a3_ && this.nOe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.SpineSkeletonAnimationComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.Q6a = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.Q6a.SetData(this.ActivityBaseData);
        this.Q6a.SetClickFunc(this.p5t), await this.Q6a.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.Q6a.HideRemainTime();
        this.SetButtonUiActive(1, !1);
        this.evu = new ButtonItem_1.ButtonItem;
        this.evu.SetFunction(this.Z6c), await this.evu.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.Zpu = new ButtonItem_1.ButtonItem;
        this.Zpu.SetFunction(this.Jj1), await this.Zpu.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.Ebu = new ActivityQuestTipsItem_1.ActivityQuestTipsItem, await this.Ebu.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.Ebu.SetRewardButtonFunction(this.Ibu)
    }
    OnBeforeShow()
    {
        var e = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? "IdleF" : "IdleM";
        this.GetSpine(6).SetAnimation(0, e, !0);
        this.nOe();
        this.K8e()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Tbu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityCrossDayRefresh; this.Tbu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.bbu)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Tbu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityCrossDayRefresh; this.Tbu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.bbu)
    }
    OnRefreshView()
    {
        this.nOe();
        this.K8e()
    }
    nOe()
    {
        this.Q6a.SetBtnText(PhantomArenaDefine_1.ACTIVITY_SUBVIEW_TEXT_UNLOCK);
        this.Q6a?.RefreshFunction();
        var [e, t] = ModelManager_1.ModelManager.PhantomArenaModel.IsInLimitTime(this.ActivityBaseData.Id);
        this.evu?.SetUiActive(e), e && this.evu?.SetText(t);
        this.Uke();
        this.pmt()
    }
    Uke()
    {
        var e = this.ActivityBaseData;
        this.Ebu.SetContentByTextId(e.RecommendQuestTips);
        this.Ebu.SetUiActive(0 < e.RecommendQuestId && !ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e.RecommendQuestId))
    }
    pmt()
    {
        var e = ModelManager_1.ModelManager.PhantomArenaModel;
        t = e.GetMasterLevel(this.ActivityBaseData.Id);
        e = e.GetMasterLevelMax(this.ActivityBaseData.Id);
        this.Zpu?.SetLocalTextNew(PhantomArenaDefine_1.ENTRANCE_LEVEL_COUNT_ID, t, e)
    }
    OnBeforeHide()
    {
        this.Ovt()
    }
    K8e()
    {
        this.Ovt();
        this.evu.BindRedDot("RedDotPhantomArenaLimitReward"; this.ActivityBaseData.Id);
        this.Zpu.BindRedDot("RedDotPhantomArenaLevelReward"; this.ActivityBaseData.Id);
        this.Q6a?.GetFunctional()?.FunctionButton?.BindRedDot("RedDotPhantomArenaActivity"; this.ActivityBaseData.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityBaseData.Id)
    }
    Ovt()
    {
        this.evu.UnBindRedDot();
        this.Zpu.UnBindRedDot();
        this.Q6a?.GetFunctional()?.FunctionButton?.UnBindRedDot()
    }
    OnTimer()
    {
        var [e, t] = ModelManager_1.ModelManager.PhantomArenaModel.IsInLimitTime(this.ActivityBaseData.Id);
        this.evu?.SetUiActive(e), e && this.evu?.SetText(t)
    }
}
exports.PhantomArenaSubView = PhantomArenaSubView;
//# sourceMappingURL=PhantomArenaSubView.js.map
