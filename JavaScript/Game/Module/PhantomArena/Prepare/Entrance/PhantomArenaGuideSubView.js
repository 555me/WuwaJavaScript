"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomArenaGuideSubView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityController_1 = require("../../../Activity/ActivityController");
ActivitySubViewBase_1 = require("../../../Activity/View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../Activity/View/SubView/ActivitySubViewGeneralInfo");
PhantomArenaGuideController_1 = require("../../PhantomArenaGuideController");
class PhantomArenaGuideSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.Q6a = void 0;
        this.wYm = e =>
        {
            this.ActivityBaseData.Id === e && this.A3d()
        };
        this.p5t = e =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                var e = this.ActivityBaseData.GetQuestId();
                ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e) ? ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.OpenPhantomArenaMapEntrance() : UiManager_1.UiManager.OpenView("QuestView", e)
            })
        };
        this.YDo = () =>
        {
            PhantomArenaGuideController_1.PhantomArenaGuideController.RequestReward(this.ActivityBaseData.Id)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.SpineSkeletonAnimationComponent], [2, UE.UIHorizontalLayout], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIButtonComponent]];
        this.BtnBindInfo = [[5;
this.YDo]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wYm)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wYm)
    }
    async OnBeforeStartAsync()
    {
        this.Q6a = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.Q6a.SetData(this.ActivityBaseData);
        this.Q6a.SetClickFunc(this.p5t), await Promise.all([this.Q6a.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())])
    }
    OnBeforeShow()
    {
        var e = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? "IdleF" : "IdleM";
        e = (this.GetSpine(1).SetAnimation(0, e, !0); this.ActivityBaseData.GetExDataRedPointShowState());
        this.Q6a?.SetFunctionRedDotVisible(e)
    }
    OnRefreshView()
    {
        var e = this.ActivityBaseData.GetQuestId();
        e = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e);
        this.Q6a.SetBtnText(e ? "Activity_107200001_Challenge" : "Activity_107200001_Mission");
        this.Q6a.RefreshFunction();
        this.A3d()
    }
    A3d()
    {
        var e = this.ActivityBaseData.IsUnLock();
        i = this.ActivityBaseData.GetTargetNum();
        t = ModelManager_1.ModelManager.PhantomArenaModel.GetFinishedChallengeCount(this.ActivityBaseData.GetPhantomArenaActivityId());
        r = i <= t && !this.ActivityBaseData.GetIsReceiveReward();
        this.GetSprite(3)?.SetUIActive(!e);
        this.GetText(4)?.SetUIActive(e && !r);
        this.GetButton(5)?.RootUIComp?.SetUIActive(e && r);
        this.GetText(4).SetText(t + "/" + i)
    }
}
exports.PhantomArenaGuideSubView = PhantomArenaGuideSubView;
//# sourceMappingURL=PhantomArenaGuideSubView.js.map
