"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffReportDetailItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
LguiUtil_1 = require("../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
SheriffReportDetailItemProgress_1 = require("./SheriffReportDetailItemProgress");
class SheriffReportDetailItem extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.ZOi = void 0;
        this.WT0 = void 0;
        this.ConfirmBtn = void 0;
        this.AnomalyInfo = void 0;
        this.CriminalInfo = void 0;
        this.CloseViewCallback = void 0;
        this.KT0 = () =>
        {
            var e = {
                AnomalyId: this.AnomalyInfo.AnomalyId
            };
            UiManager_1.UiManager.OpenView("SheriffShowClueViewPop", e)
        };
        this.V7f = e =>
        {
            var i;
            ModelManager_1.ModelManager.SheriffModel.CheckGameplayActivated(this.AnomalyInfo.AnomalyId) && ModelManager_1.ModelManager.SheriffModel.CheckInBehaviorTreeRange(this.AnomalyInfo.AnomalyId) ? ModelManager_1.ModelManager.SheriffModel.CheckInReasoningNode(this.AnomalyInfo.AnomalyId) ? (i = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(this.AnomalyInfo.AnomalyId), ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OpenAnalysisClueView(i.QuestionId)) : UiManager_1.UiManager.ResetToBattleView(e =>
            {
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_23")
            }) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGotoAnomaly; this.AnomalyInfo.AnomalyId);
            this.CloseViewCallback?.()
        };
        this.V2e = () =>
        {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = this.XFp, e
        };
        this.XFp = e => 0 !== this.AnomalyInfo.EndingTime;
        this.QT0 = () =>
        {
            return new SheriffReportDetailItemProgress_1.SheriffReportDetailItemProgress
        };
        this.fD0 = () =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                this.OnLateUpdate()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIItem], [5, UE.UILoopScrollViewComponent], [6, UE.UIItem], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIButtonComponent], [14, UE.UIItem], [15, UE.UIItem]];
        this.BtnBindInfo = [[13;
this.KT0]]
    }
    OnBeforeShow()
    {
        this.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
    OnStart()
    {
        var e = this.ExtraParams;
        i = e.CriminalId;
        this.CloseViewCallback = e.CloseCallback;
        this.CriminalInfo = ModelManager_1.ModelManager.SheriffModel.GetCriminalInfo(i);
        this.AnomalyInfo = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(this.CriminalInfo.AnomalyId);
        this.ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(14));
        this.ConfirmBtn.SetFunction(this.V7f);
        this.XT0();
        this.ZOi = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5); this.GetItem(6).GetOwner(); this.V2e);
        this.WT0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.QT0);
        this.KGt();
        this.YT0()
    }
    XT0()
    {
        var e = this.CriminalInfo.State;
        i = 0 === e;
        t = ConfigManager_1.ConfigManager.SheriffConfig.GetIdentityConfigById(this.CriminalInfo.Identity);
        e = 2 === e;
        this.GetItem(0)?.SetUIActive(i);
        this.GetItem(1)?.SetUIActive(!i);
        this.GetItem(4)?.SetUIActive(e), i || (this.GetText(3)?.ShowTextNew(t.Name); this.SetTextureByPath(t.IconReport; this.GetTexture(2)))
    }
    KGt()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(this.AnomalyInfo.AnomalyId);
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.DropId);
        this.ZOi?.RefreshByData(e)
    }
    YT0()
    {
        var e = this.AnomalyInfo.AnomalyId;
        i = [];
        for (const o of this.L20())
        {
            var t = ConfigManager_1.ConfigManager.SheriffConfig.GetProgressConfigById(o);
            i.push(
            {
                Progress: t,
                NeedAnim: !1
            })
        }
        0 < i.length && (i[i.length - 1].NeedAnim = !0);
        this.WT0?.RefreshByData(i; this.fD0, !0);
        var r;
        s = 0 !== this.AnomalyInfo.EndingTime;
        this.GetItem(15)?.SetUIActive(s);
        this.GetItem(9)?.SetUIActive(!s);
        this.GetItem(11)?.SetUIActive(!s), s || (s = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigById(e).Type; this.GetText(12)?.SetUIActive(0 < s); e = ModelManager_1.ModelManager.SheriffModel.GetClueListByAnomalyId(e); s = 0 < (r = this.AnomalyInfo.ClueIds.length) && 0 < s; this.GetButton(13)?.RootUIComp.SetUIActive(s), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "Sheriff_EventProgress_9", Math.min(r, e.length), e.length); s = this.GetText(12).changeColor; this.GetText(12)?.SetChangeColor(r !== e.length, s); this.RefreshTargetPanel())
    }
    L20()
    {
        var e = this.AnomalyInfo.AnomalyId;
        i = [];
        for (const t of ConfigManager_1.ConfigManager.SheriffConfig.GetProgressConfigListByAnomalyId(e)) 1 === t.ProgressType && i.push(t.Id);
        return i.concat(this.AnomalyInfo.ProgressIds)
    }
    RefreshTargetPanel()
    {
        var e;
        ModelManager_1.ModelManager.SheriffModel.CheckGameplayActivated(this.AnomalyInfo.AnomalyId) ? ModelManager_1.ModelManager.SheriffModel.CheckInBehaviorTreeRange(this.AnomalyInfo.AnomalyId) ? ModelManager_1.ModelManager.SheriffModel.CheckInReasoningNode(this.AnomalyInfo.AnomalyId) ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Sheriff_EventProgress_8"); this.ConfirmBtn?.SetShowText("Sheriff_EventProgress_11")) : (e = ModelManager_1.ModelManager.SheriffModel.GetCurrentBehaviorTreeNodeText(this.AnomalyInfo.AnomalyId), StringUtils_1.StringUtils.IsBlank(e) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Sheriff_EventProgress_7") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e); this.ConfirmBtn?.SetShowText("Sheriff_EventProgress_10")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Sheriff_EventProgress_7"); this.ConfirmBtn?.SetShowText("Sheriff_EventProgress_10")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Sheriff_EventProgress_6"); this.ConfirmBtn?.SetShowText("Sheriff_EventProgress_10"))
    }
    OnLateUpdate()
    {
        this.GetScrollViewWithScrollbar(7).OnLateUpdate.Bind(() =>
        {
            this.GetScrollViewWithScrollbar(7).ScrollToEnd();
            this.GetScrollViewWithScrollbar(7).OnLateUpdate.Unbind()
        })
    }
}
exports.SheriffReportDetailItem = SheriffReportDetailItem;
//# sourceMappingURL=SheriffReportDetailItem.js.map
