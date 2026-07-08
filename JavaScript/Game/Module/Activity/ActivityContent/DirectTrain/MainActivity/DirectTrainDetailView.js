"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainDetailView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController");
SplashScreenController_1 = require("../../../../SplashScreen/SplashScreenController");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA");
ActivityDirectTrainHelper_1 = require("../ActivityDirectTrainHelper");
DirectTrainHighlightTabItem_1 = require("./DirectTrainHighlightTabItem");
class DirectTrainDetailBgPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        var i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(0)?.SetUIActive(1 === i);
        this.GetItem(1)?.SetUIActive(0 === i)
    }
}
class DirectTrainDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.B7t = void 0;
        this._u0 = void 0;
        this.uu0 = void 0;
        this.cu0 = void 0;
        this.kyg = void 0;
        this.du0 = "";
        this.SPe = void 0;
        this.mu0 = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] Highlight页签切换", ["id", t.Id]);
            for (let i = 0; i < this._u0.HighlightList.length; i++)
            {
                var e = this._u0.HighlightList[i];
                this.B7t.GetLayoutItemByIndex(i)?.RefreshToggleState(e.Id === t.Id)
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.FeatureDesc);
            this.SPe?.StopCurrentSequence(!1, !0);
            this.SPe?.PlayLevelSequenceByName("Switch")
        };
        this.gu0 = () =>
        {
            var i = new DirectTrainHighlightTabItem_1.DirectTrainHighlightTabItem;
            return i.SetOnSelectCallback(this.mu0), i
        };
        this.Qho = () =>
        {
            if (this._u0)
            {
                const e = this._u0;
                r = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] DetailView 前往按钮点击", ["subActivityId", e.SubActivityId]), e.ReportGotoQuest(), e.MarkGotoRedDotDisplayed(); e.GetSkipQuestId());
                var i;
                t = e.GetSkipQuestState();
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] OnBtnConfirmClick", ["skipQuestId", r], ["skipQuestState", t]), 0 !== t ? UiManager_1.UiManager.OpenView("QuestView", r) : ([t, i] = e.CheckDoubleConfirm(), t ? (t = {
                    SkipCallBack: () =>
                    {
                        e.RequestThroughTrain(() =>
                        {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] RequestThroughTrain 完成", ["subActivityId", e.SubActivityId], ["openQuestViewOnConfirm", e.OpenQuestViewOnConfirm], ["skipQuestId", r]), e.OpenQuestViewOnConfirm ? UiManager_1.UiManager.OpenView("QuestView", r) : UiManager_1.UiManager.ResetToBattleView()
                        })
                    },
                    ActivityId: e.SubActivityId
                }, UiManager_1.UiManager.OpenView("SkipMainQuestWindowView", t)) : i && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i))
            }
        };
        this.$Ge = () =>
        {
            UiManager_1.UiManager.CloseView("DirectTrainDetailView")
        };
        this.fFo = () =>
        {
            var i = this._u0?.HelpId ?? 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] DetailView 点击Help", ["subActivityId";
this._u0?.SubActivityId], ["helpId", i]), i <= 0 || ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIItem], [12, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this._u0 = this.OpenParam;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        var i = this.GetItem(12);
        t = [this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        i = (i && (this.cu0 = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, t.push(this.cu0.CreateThenShowByActorAsync(i.GetOwner()))), t.push(this.syv()), await Promise.all(t); this.lqe.SetCloseCallBack(this.$Ge); this.lqe.SetHelpCallBack(this.fFo); this.cu0?.SetUiActive(!1); this.kyg = new ButtonItem_1.ButtonItem(this.GetButton(10).RootUIComp); this.kyg.SetFunction(this.Qho); this.GetHorizontalLayout(8));
        i && (this.B7t = new GenericLayout_1.GenericLayout(i; this.gu0));
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.SPe?.Clear();
        this.SPe = void 0
    }
    OnBeforeShow()
    {
        this._u0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] DetailView OnBeforeShow", ["subActivityId";
this._u0.SubActivityId]), ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.RequestThroughTrainFinishViewAsync(this._u0.SubActivityId); ModelManager_1.ModelManager.ActivityDirectTrainModel.AlreadyStartView = !0, SplashScreenController_1.SplashScreenController.FinishCurTask(3), ModelManager_1.ModelManager.DirectTrainModel?.MarkSubActivityAsRead(this._u0.SubActivityId); this.lqe?.SetTitle(this._u0.Name); this.GetText(2).SetText(this._u0.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4); this._u0.VersionTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5); this._u0.SubTitle); this._u0.ButtonText && this.kyg?.SetLocalTextNew(this._u0.ButtonText); this.Svt(); this.Cu0())
    }
    async syv()
    {
        var i, t;
        this._u0?.BgPrefabResourceId && (i = this.GetItem(1)) && (t = this._u0.BgPrefabResourceId; this.uu0 && this.du0 === t || await this.We0(t, i))
    }
    async We0(i, t)
    {
        this.uu0 && (await this.uu0.CloseMeAsync(); this.uu0 = void 0);
        var e = new DirectTrainDetailBgPanel;
        this.uu0 = e;
        this.du0 = i, await e.CreateThenShowByResourceIdAsync(i, t)
    }
    Svt()
    {
        if (this._u0)
        {
            const r = this._u0;
            var i;
            t = this.GetItem(11);
            e = this.GetButton(10);
            r.IsUnLock ? r.IsFinish ? (this.cu0?.SetUiActive(!1), t?.SetUIActive(!0), e?.RootUIComp.SetUIActive(!1)) : r.HasSubPackage() ? (this.cu0?.SetUiActive(!1), t?.SetUIActive(!1), e?.RootUIComp.SetUIActive(!0)) : (this.cu0?.SetTextByTextId("SubPackageDownLoad_ActivityLock_Des"); this.cu0?.SetButtonVisible(!0); this.cu0 && (this.cu0.ButtonCallBack = () =>
            {
                r.OpenSubPackageDownLoadConfirm()
            }); this.cu0?.SetUiActive(!0), t?.SetUIActive(!1), e?.RootUIComp.SetUIActive(!1)) : ((i = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(r.ConditionGroupId)) && this.cu0?.SetTextByTextId(i); this.cu0?.SetButtonVisible(!0); this.cu0 && (this.cu0.ButtonCallBack = () =>
            {
                r.OpenConditionView()
            }); this.cu0?.SetUiActive(!0), t?.SetUIActive(!1), e?.RootUIComp.SetUIActive(!1))
        }
    }
    Cu0()
    {
        this._u0 && this.B7t && this.B7t.RefreshByData(this._u0.HighlightList, () =>
        {
            0 < this._u0.HighlightList.length && this.B7t.SelectGridProxy(0, !0)
        })
    }
}
exports.DirectTrainDetailView = DirectTrainDetailView;
//# sourceMappingURL=DirectTrainDetailView.js.map
