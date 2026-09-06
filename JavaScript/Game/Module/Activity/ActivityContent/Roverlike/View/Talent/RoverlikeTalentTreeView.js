"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeTalentTreeDetailPanel_1 = require("./RoverlikeTalentTreeDetailPanel");
RoverlikeTalentTreeNodeRowItem_1 = require("./RoverlikeTalentTreeNodeRowItem");
class RoverlikeTalentTreeView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.oWv = void 0;
        this.lqe = void 0;
        this.cs1 = void 0;
        this.xqe = void 0;
        this._Wv = () => new RoverlikeTalentTreeNodeRowItem_1.RoverlikeTalentTreeNodeRowItem;
        this.Djd = (e, i) =>
        {
            e && this.oWv && (void 0 !== this.oWv.CurSelectNode && this.oWv.CurSelectNode.SetNodeToggleState?.(!1, !1); this.oWv.SelectNode(i); i.SetNodeToggleState?.(!0, !1); this.cs1?.Refresh(i))
        };
        this.uWv = e =>
        {
            this.oWv && this.xqe?.RefreshByDataAsync(this.oWv.RowDataList)
        };
        this.cWv = () =>
        {
            this.oWv && (this.xqe?.RefreshByDataAsync(this.oWv.RowDataList); this.oWv.CurSelectNode) && this.cs1?.Refresh(this.oWv.CurSelectNode)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIButtonComponent]]
    }
    async OnBeforeStartAsync()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        e ? (this.oWv = e.TalentTreeData; this.oWv.Reset(); this.oWv.OnClickNode = this.Djd; e = []; this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)); this.lqe.SetCloseCallBack(() =>
        {
            this.CloseMe()
        }), e.push(this.lqe.SetCurrencyItemList([this.oWv.TalentPointItemId])); this.cs1 = new RoverlikeTalentTreeDetailPanel_1.RoverlikeTalentTreeDetailPanel; this.cs1.OnUnlockSuccess = this.uWv, e.push(this.cs1.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())); this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this._Wv, void 0, !0), e.push(this.xqe.RefreshByDataAsync(this.oWv.RowDataList)), await Promise.all(e); this.GetButton(4).RootUIComp.SetUIActive(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 101, "打开Roverlike天赋树失败：活动数据不存在"); this.CloseMe())
    }
    OnStart()
    {
        var e;
        this.oWv && (e = this.oWv.GetDefaultSelectNode()) && (this.Djd(!0, e); this.u$c(e, !0))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate; this.cWv)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate; this.cWv)
    }
    OnBeforeDestroy()
    {
        this.oWv?.Reset();
        this.oWv = void 0
    }
    async u$c(e; i = !1)
    {
        var t, s;
        await TimerSystem_1.TimerSystem.Wait(TimerSystem_1.MIN_TIME);
        this.xqe?.ContentItem && (t = (0, puerts_1.$ref)(new UE.Vector2D(this.xqe.ContentItem.RelativeLocation)); e = this.xqe.GetItemByKey(Math.max(e.Row - 1, 1)), (s = this.GetScrollViewWithScrollbar(2)).ScrollToDuration = .6; s.ScrollToEaseType = 11, s.ScrollToTop(t, e, i))
    }
}
exports.RoverlikeTalentTreeView = RoverlikeTalentTreeView;
//# sourceMappingURL=RoverlikeTalentTreeView.js.map
