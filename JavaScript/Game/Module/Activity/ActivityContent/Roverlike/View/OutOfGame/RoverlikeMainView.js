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
        this.sIv = void 0;
        this.aIv = void 0;
        this.hIv = void 0;
        this.lIv = void 0;
        this._Iv = void 0;
        this.uIv = void 0;
        this.viy = () =>
        {
            this.uIv?.Refresh()
        };
        this.LCy = () =>
        {
            this.uIv?.Refresh()
        };
        this.wNe = e =>
        {
            e === this.CNe?.Id && (this.iny(); this.UU0(); this.kny(); this.uIv?.Refresh())
        };
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.fFo = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(642)
        };
        this.cIv = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeTalentTreeView")
        };
        this.dIv = () =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeHandBookView", "RoverlikeOutsideBlessTabView")
        };
        this.M2C = () =>
        {
            const e = this.CNe?.HistoryInsInfo?.T_v ?? 0;
            var t;
            this.fIv() && 0 < e ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(556)).FunctionMap.set(2, () =>
            {
                this.Kiy(e)
            }), t.FunctionMap.set(1, () =>
            {
                this.Qiy(e)
            }); t.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.Xiy()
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.viy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.LCy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    async OnBeforeStartAsync()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.hIv = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.lIv = new ButtonItem_1.ButtonItem(this.GetItem(4));
        this._Iv = new RoverlikeEntranceButton_1.RoverlikeEntranceButton(this.GetItem(6));
        this.sIv = new RoverlikeRewardButton_1.RoverlikeShopRewardButton;
        this.aIv = new RoverlikeRewardButton_1.RoverlikeQuestRewardButton;
        this.uIv = new RoverlikeEquipmentPanel_1.RoverlikeEquipmentPanel, await Promise.all([this.sIv.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.aIv.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.uIv.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())])
    }
    OnStart()
    {
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetHelpCallBack(this.fFo);
        this.hIv.SetFunction(this.cIv);
        this.lIv.SetFunction(this.dIv);
        this._Iv.SetFunction(this.M2C)
    }
    OnBeforeShow()
    {
        this.tEC();
        this.mIv();
        this.hOv();
        this.ZDo();
        this.iny();
        this.UU0();
        this.kny();
        this.aIv?.BindRedDot();
        this.sIv?.BindRedDot(), ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask();
        this.uIv?.Refresh()
    }
    OnAfterShow()
    {
        ControllerHolder_1.ControllerHolder.RoverlikeController.PlayMainViewUnlockFlow()
    }
    OnBeforeHide()
    {
        this.aIv?.UnBindRedDot();
        this.sIv?.UnBindRedDot()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.viy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.LCy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    iny()
    {
        var e = !0 === this.CNe?.TalentTreeData.IsTalentTreeHasRedDot();
        this.hIv?.SetRedDotVisible(e)
    }
    kny()
    {
        var e = !0 === this.CNe?.HasNewBlessUnlockRedDot();
        this.lIv?.SetRedDotVisible(e)
    }
    UU0()
    {
        this._Iv?.RefreshNewLevelUnlockRedDot(this.CNe)
    }
    tEC()
    {
        var e;
        t = this.GetText(9);
        t && ((e = this.CNe) ? ([, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(e); t.SetText(e)) : t.SetText(""))
    }
    mIv()
    {
        this._Iv.RefreshSaveInfo(this.CNe)
    }
    fIv()
    {
        return !0 === this.CNe?.HasSaveProgress()
    }
    hOv()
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
        this.Yiy();
        this.ziy()
    }
    Yiy()
    {
        var e;
        t = this.CNe;
        t && (
        {
            Finished: t,
            Total: e
        } = t.GetQuestProgress(); this.aIv?.SetProgressNumText(t, e))
    }
    ziy()
    {
        var e;
        t = this.CNe;
        t && (
        {
            Spent: t,
            Total: e
        } = t.GetShopProgress(); this.sIv?.SetProgressNumText(t, e))
    }
    Kiy(t)
    {
        ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueReChallengeRequest(t; e =>
        {
            e || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 100, "RoverlikeMainView 续档进入失败", ["InstId", t])
        })
    }
    Qiy(e)
    {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityId();
        t ? ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueResultRequest(t, e; e =>
        {
            e && this.mIv()
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 100, "RoverlikeMainView 存档结算失败:无活动Id", ["InstId", e])
    }
    Xiy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController ? ControllerHolder_1.ControllerHolder.RoverlikeController.RequestInsList(() =>
        {
            UiManager_1.UiManager.OpenView("RoverlikeLevelSelectView")
        }) : UiManager_1.UiManager.OpenView("RoverlikeLevelSelectView")
    }
}
exports.RoverlikeMainView = RoverlikeMainView;
//# sourceMappingURL=RoverlikeMainView.js.map
