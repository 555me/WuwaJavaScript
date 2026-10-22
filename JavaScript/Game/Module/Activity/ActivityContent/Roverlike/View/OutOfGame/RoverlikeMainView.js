"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeMainView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeRewardButton_1 = require("../Activity/Components/RoverlikeRewardButton");
RoverlikeEntranceButton_1 = require("./RoverlikeEntranceButton");
RoverlikeEquipmentPanel_1 = require("./RoverlikeEquipmentPanel");
class RoverlikeMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.qPv = void 0;
        this.OPv = void 0;
        this.FPv = void 0;
        this.NPv = void 0;
        this.VPv = void 0;
        this.HPv = void 0;
        this.dDy = () =>
        {
            this.HPv?.Refresh()
        };
        this.KtS = () =>
        {
            this.HPv?.Refresh()
        };
        this.wNe = e =>
        {
            e === this.CNe?.Id && (this.Sky(); this.UU0(); this.z2y(); this.HPv?.Refresh())
        };
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.fFo = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(642)
        };
        this.jPv = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeTalentTreeView")
        };
        this.$Pv = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeHandBookView", "RoverlikeOutsideBlessTabView")
        };
        this.M2C = () =>
        {
            const e = this.CNe?.HistoryInsInfo?.Zmv ?? 0;
            var t;
            this.QPv() && 0 < e ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(556)).FunctionMap.set(2, () =>
            {
                this.uAy(e)
            }), t.FunctionMap.set(1, () =>
            {
                this.cAy(e)
            }); t.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.dAy()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [2, UE.UIItem], [1, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.dDy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.KtS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    async OnBeforeStartAsync()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.FPv = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.NPv = new ButtonItem_1.ButtonItem(this.GetItem(4));
        this.VPv = new RoverlikeEntranceButton_1.RoverlikeEntranceButton(this.GetItem(6));
        this.qPv = new RoverlikeRewardButton_1.RoverlikeShopRewardButton;
        this.OPv = new RoverlikeRewardButton_1.RoverlikeQuestRewardButton;
        this.HPv = new RoverlikeEquipmentPanel_1.RoverlikeEquipmentPanel, await Promise.all([this.qPv.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.OPv.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.HPv.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())])
    }
    OnStart()
    {
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetHelpCallBack(this.fFo);
        this.FPv.SetFunction(this.jPv);
        this.NPv.SetFunction(this.$Pv);
        this.VPv.SetFunction(this.M2C)
    }
    OnBeforeShow()
    {
        this.tEC();
        this.WPv();
        this.J$v();
        this.ZDo();
        this.Sky();
        this.UU0();
        this.z2y();
        this.OPv?.BindRedDot();
        this.qPv?.BindRedDot(), ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask();
        this.HPv?.Refresh()
    }
    OnAfterShow()
    {
        ControllerHolder_1.ControllerHolder.RoverlikeController.PlayMainViewUnlockFlow()
    }
    OnBeforeHide()
    {
        this.OPv?.UnBindRedDot();
        this.qPv?.UnBindRedDot()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.dDy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.KtS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    Sky()
    {
        var e = !0 === this.CNe?.TalentTreeData.IsTalentTreeHasRedDot();
        this.FPv?.SetRedDotVisible(e)
    }
    z2y()
    {
        var e = !0 === this.CNe?.HasNewBlessUnlockRedDot();
        this.NPv?.SetRedDotVisible(e)
    }
    UU0()
    {
        this.VPv?.RefreshNewLevelUnlockRedDot(this.CNe)
    }
    tEC()
    {
        var e;
        t = this.GetText(9);
        t && ((e = this.CNe) ? ([, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(e); t.SetText(e)) : t.SetText(""))
    }
    WPv()
    {
        this.VPv.RefreshSaveInfo(this.CNe)
    }
    QPv()
    {
        return !0 === this.CNe?.HasSaveProgress()
    }
    J$v()
    {
        var e = 2 === (ModelManager_1.ModelManager.RoverlikeModel?.GetLastPassRoleTypeId() ?? 0);
        t = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(7)?.SetUIActive(!e);
        this.GetItem(8)?.SetUIActive(e);
        this.GetItem(10)?.SetUIActive(!e && t);
        this.GetItem(11)?.SetUIActive(!e && !t);
        this.GetItem(12)?.SetUIActive(e && t);
        this.GetItem(13)?.SetUIActive(e && !t)
    }
    ZDo()
    {
        this.mAy();
        this.gAy()
    }
    mAy()
    {
        var e;
        t = this.CNe;
        t && (
        {
            Finished: t,
            Total: e
        } = t.GetQuestProgress(); this.OPv?.SetProgressNumText(t, e))
    }
    gAy()
    {
        var e;
        t = this.CNe;
        t && (
        {
            Spent: t,
            Total: e
        } = t.GetShopProgress(); this.qPv?.SetProgressNumText(t, e))
    }
    uAy(t)
    {
        ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueReChallengeRequest(t; e =>
        {
            e || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 101, "RoverlikeMainView 续档进入失败", ["InstId", t])
        })
    }
    cAy(e)
    {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityId();
        t ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueResultRequest(t, e; e =>
        {
            e && this.WPv()
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 101, "RoverlikeMainView 存档结算失败:无活动Id", ["InstId", e])
    }
    dAy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController ? ControllerHolder_1.ControllerHolder.RoverlikeController.RequestInsList(() =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeLevelSelectView")
        }) : UiManager_1.UiManager.OpenView("RoverlikeLevelSelectView")
    }
}
exports.RoverlikeMainView = RoverlikeMainView;
//# sourceMappingURL=RoverlikeMainView.js.map
