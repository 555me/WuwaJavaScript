"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealmBetweenTravelTaskView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager");
UiNavigationNewController_1 = require("../../../../UiNavigation/New/UiNavigationNewController");
SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView");
ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid");
ActivityRealmBetweenController_1 = require("../ActivityRealmBetweenController");
class RealmBetweenTravelTaskView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.b4c = void 0;
        this.Otl = void 0;
        this.MVl = void 0;
        this._H0 = !1;
        this.uH0 = -1;
        this.cH0 = [];
        this.dH0 = void 0;
        this.mH0 = [];
        this.$pt = void 0;
        this.OnRealmBetweenTaskNavigationNext = () =>
        {
            var t = this.gH0();
            t = this.fH0(t; this.uH0);
            t = this.dH0.GetProxyByGridIndex(t + 1)?.GetFirstUiItem();
            t && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t)
        };
        this.OnRealmBetweenTaskRefresh = () =>
        {
            this.CH0()
        };
        this.TVl = () =>
        {
            var t;
            this._H0 || 0 === this.cH0.length || 0 === this.mH0.length || (t = this.dH0.ScrollView.ContentUIItem.GetAnchorOffsetY(), (t = this.pH0(t)) !== this.uH0 && (this.vH0(this.uH0, !1, !1); this.vH0(t, !0, !1); this.cH0[t]?.MarkNewUnlockSeen(); this.yH0(t)))
        };
        this.pVl = (t, e) =>
        {
            e !== this.uH0 && this.vH0(this.uH0, !1, !1);
            var i = this.gH0();
            i = this.fH0(i, e);
            this.uH0 = e;
            this.dH0.ScrollView.StopMovement();
            this.dH0.ScrollView.ScrollToGridIndex(i, !0)
        };
        this.IVl = (t, e) => this.uH0 === e;
        this.pcr = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.b4c.LocalConfig.HelpId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIScrollViewComponent], [3, UE.UIItem], [4, UE.UIMultiTemplateScrollViewComponent]];
        this.BtnBindInfo = []
    }
    async OnBeforeStartAsync()
    {
        this.b4c = this.OpenParam;
        var t = [];
        this.Otl = new PopupCaptionItem_1.PopupCaptionItem;
        this.Otl.SetHelpCallBack(this.pcr), t.push(this.Otl.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()));
        this.Otl.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.MVl = new RewardPanel(this.b4c), t.push(this.MVl.CreateByActorAsync(this.GetItem(1).GetOwner()));
        this.AddChild(this.MVl);
        this.dH0 = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4));
        this.dH0.ScrollView.OnScrollValueChange.Bind(this.TVl);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), await Promise.all(t);
        this.bl()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RealmBetweenTaskRefresh; this.OnRealmBetweenTaskRefresh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RealmBetweenTaskNavigationNext; this.OnRealmBetweenTaskNavigationNext)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RealmBetweenTaskRefresh; this.OnRealmBetweenTaskRefresh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RealmBetweenTaskNavigationNext; this.OnRealmBetweenTaskNavigationNext)
    }
    async SH0(e)
    {
        var i = this.GetItem(3);
        s = this.GetScrollView(2).ContentUIItem;
        r = (0 === this.cH0.length && i.SetUIActive(!1), []);
        for (let t = this.cH0.length; t < e.length; t++)
        {
            var h = LguiUtil_1.LguiUtil.CopyItem(i, s);
            a = new RealmBetweenTabItem(this.b4c);
            a.BindSelectedCallBack(this.pVl), a.BindIsSelectedOn(this.IVl);
            this.cH0.push(a), r.push(a.Init(h))
        }
        await Promise.all(r);
        for (let t = 0; t < this.cH0.length; t++)
        {
            var n = t < e.length;
            this.cH0[t].GetRootItem().SetUIActive(n)
        }
    }
    async CH0()
    {
        this._H0 = !0;
        this.MVl?.Refresh();
        var e = this.gH0();
        await this.SH0(e);
        for (let t = 0; t < e.length; t++) this.cH0[t].Update(e[t], t);
        var t = this.MH0(e);
        i = this.EH0();
        s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(t);
        void 0 !== i && (s.ScrollToGridIndex = this.fH0(e, i));
        this.dH0.RefreshByData(s);
        this.IH0(t);
        this.TH0(t), void 0 !== i && (i !== this.uH0 && this.vH0(this.uH0, !1, !1); this.vH0(i, !0, !1); this.yH0(i), (this.dH0?.GetProxyByGridIndex(s.ScrollToGridIndex))?.PlayUnlockAnim());
        this._H0 = !1
    }
    async bl()
    {
        this._H0 = !0;
        var e = this.gH0();
        t = this.EH0();
        i = t ?? 0;
        s = this.MH0(e);
        await this.SH0(e);
        for (let t = 0; t < e.length; t++) this.cH0[t].Update(e[t], t);
        var r = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(s);
        void 0 !== t && (r.ScrollToGridIndex = this.fH0(e, t));
        this.dH0.RefreshByData(r);
        this.IH0(s);
        this.TH0(s);
        this.vH0(i, !0, !0);
        this.yH0(i), void 0 !== t && (s = r.ScrollToGridIndex, (this.dH0?.GetProxyByGridIndex(s))?.PlayUnlockAnim());
        this._H0 = !1
    }
    MH0(t)
    {
        var e = [];
        for (const i of t)
            if (e.push(new AreaTitleGridData(i; this.b4c)), i.IsUnlock)
                for (const s of this.b4c.GetAreaTaskDataList(i.AreaId)) e.push(new AreaTaskGridData(s, i; this.b4c));
            else e.push(new AreaLockGuideGridData(i; this.b4c));
        return e
    }
    fH0(t, e)
    {
        let i = e;
        var s = this.MH0(t);
        for (let t = 0; t < s.length; t++)
            if (0 === s[t].GetTemplateIndex() && --i < 0) return t;
        return 0
    }
    IH0(e)
    {
        this.mH0.length = 0;
        var i = this.dH0.ScrollView;
        let s = 0;
        for (let t = 0; t < e.length; t++) 0 === e[t].GetTemplateIndex() && this.mH0.push(s), s += i.GetLineHeightWhenVertical(t)
    }
    TH0(e)
    {
        var t;
        i = this.dH0.ScrollView;
        s = i.RootUIComp.GetHeight();
        let r = 0;
        for (let t = 0; t < e.length; t++)
        {
            var h = i.GetLineHeightWhenVertical(t);
            r = 0 < t && 0 === e[t].GetTemplateIndex() ? h : r + h
        }
        r < s && ((t = i.GetContentPadding()).Bottom = s - r; i.SetContentPadding(t))
    }
    gH0()
    {
        var t = this.b4c.GetAllAreaData().filter(t => 0 < t.TravelTaskIdSet.size);
        return t.sort((t, e) => t.AreaId - e.AreaId), t
    }
    vH0(t, e, i)
    {
        this.uH0 = t;
        this.cH0[t]?.SetSelected(e, i)
    }
    EH0()
    {
        var e = this.gH0();
        let i = void 0;
        for (let t = 0; t < e.length; t++)
        {
            var s = e[t].AreaId;
            s = this.b4c.GetAreaNewUnlockState(s);
            void 0 === i && s && (i = t)
        }
        return i
    }
    pH0(t)
    {
        let e = 0;
        i = this.mH0.length - 1;
        for (; e < i;)
        {
            var s = e + i + 1 >>> 1;
            this.mH0[s] <= t ? e = s : i = s - 1
        }
        return e
    }
    yH0(t)
    {
        var e, i, s, r;
        h = this.GetScrollView(2);
        t = this.cH0[t]?.GetRootItem();
        t && (e = h.RootUIComp.Height; i = h.ContentUIItem.GetHeight(), (i = Math.max(0, i - e)) <= 0 || (t = (s = -t.GetAnchorOffsetY()) + t.GetHeight(), (r = h.ContentUIItem.GetAnchorOffsetY()) <= s && t <= r + e) || h.SetScrollProgress(Math.max(0, Math.min(1, (s < r ? s : t - e) / i))))
    }
    async PlayStartSequence()
    {
        this.bl(), await this.$pt.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise, !0)
    }
    async PlayCloseSequence()
    {
        await this.$pt.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise, !0)
    }
}
exports.RealmBetweenTravelTaskView = RealmBetweenTravelTaskView;
class RewardPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.ActivityBaseData = t;
        this.gOe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIText]];
        this.BtnBindInfo = [[1, () =>
        {
            ActivityRealmBetweenController_1.ActivityRealmBetweenController.RequestTakeTaskFinalReward()
        }]]
    }
    async OnBeforeStartAsync()
    {
        var t = new ActivitySmallItemGrid_1.ActivitySmallItemGrid;
        await t.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.gOe = t
    }
    OnBeforeShow()
    {
        this.Refresh()
    }
    Refresh()
    {
        var t = this.ActivityBaseData.GetActivityConfig();
        e = this.ActivityBaseData.TaskFinalRewardData;
        t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.FinalRewardId)[0];
        i = e.Current === e.Target;
        s = e.IsReceived;
        e = (this.GetSprite(3).SetFillAmount(e.Current / e.Target), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "MapTravelAllTaskProgress_Text", e.Current, e.Target); this.GetButton(1).RootUIComp.SetUIActive(i && !s); this.GetItem(4).SetUIActive(!i); this.GetItem(2).SetUIActive(s),
        {
            Item: t,
            HasClaimed: s
        });
        this.gOe.Refresh(e)
    }
}
class RealmBetweenTabItem extends UiPanelBase_1.UiPanelBase
{
    constructor(t)
    {
        super();
        this.ActivityBaseData = t;
        this.Data = void 0;
        this.Index = 0;
        this.RH0 = void 0;
        this.IVl = void 0;
        this.AVl = () =>
        {
            this.Data && (this.ActivityBaseData.SaveFirstCheckRedDotState(5; this.Data.AreaId); this.c4e(this.Data; this.Index); this.RH0?.(this.Data; this.Index));
            this.GetItem(5).SetUIActive(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.AVl]]
    }
    async Init(t)
    {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    OnStart()
    {}
    BindSelectedCallBack(t)
    {
        this.RH0 = t
    }
    BindIsSelectedOn(t)
    {
        this.IVl = t
    }
    Update(t, e)
    {
        this.c4e(t, e);
        t = this.IVl?.(t, e) ?? !1;
        this.SetSelected(t, !1)
    }
    SetSelected(t, e)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleStateForce(t, e)
    }
    MarkNewUnlockSeen()
    {
        this.Data && this.ActivityBaseData.SaveFirstCheckRedDotState(5; this.Data.AreaId);
        this.GetItem(5).SetUIActive(!1)
    }
    c4e(t, e)
    {
        this.Data = t;
        this.Index = e;
        var e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId);
        e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Title), t.IsUnlock && this.ActivityBaseData.IsAreaTaskFinish(t.AreaId));
        i = t.IsUnlock && this.ActivityBaseData.GetAreaRewardState(t.AreaId);
        s = this.ActivityBaseData.GetAreaNewUnlockState(t.AreaId);
        this.GetItem(2).SetUIActive(e);
        this.GetItem(3).SetUIActive(!t.IsUnlock);
        this.GetItem(4).SetUIActive(i && !s);
        this.GetItem(5).SetUIActive(s)
    }
}
class AreaTitleGridData
{
    constructor(t, e)
    {
        this.Data = t;
        this.wkt = e
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new AreaTitleItem(this.wkt)
    }
}
class AreaTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor(t)
    {
        super();
        this.ActivityBaseData = t;
        this.LH0 = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.LH0 = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t)
    {
        var e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Title);
        let i = !0;
        for (const r of t.TravelTaskIdSet)
        {
            var s = this.ActivityBaseData.AreaTaskMap.get(r);
            if (!s || 2 !== s.Status)
            {
                i = !1;
                break
            }
        }
        e = this.GetText(1);
        e.SetChangeColor(!t.IsUnlock, e.changeColor);
        e = this.GetTexture(0);
        e.SetChangeColor(!t.IsUnlock, e.changeColor);
        this.GetItem(2).SetUIActive(!t.IsUnlock);
        this.GetItem(3).SetUIActive(i)
    }
    PlayUnlockAnim()
    {
        this.LH0?.PlayLevelSequenceByName("Unlock", !0)
    }
    OnBeforeDestroy()
    {
        this.LH0 && (this.LH0.Clear(); this.LH0 = void 0)
    }
}
class AreaTaskGridData
{
    constructor(t, e, i)
    {
        this.wkt = i;
        this.Data = void 0;
        this.Data = {
            TaskData: t,
            AreaData: e
        }
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new AreaTaskItem(this.wkt)
    }
}
class AreaLockGuideGridData
{
    constructor(t, e)
    {
        this.wkt = e;
        var e = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetAreaConfig(t.AreaId);
        i = e?.UnLockCondition ?? 0;
        this.Data = {
            AreaData: t,
            TaskData: void 0,
            UnlockJumpId: e?.UnlockAccessId ?? 0,
            UnlockHintText: LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i) ?? ""
        }
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new AreaTaskItem(this.wkt)
    }
}
class AreaTaskItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor(t)
    {
        super();
        this.ActivityBaseData = t;
        this.wH0 = 0;
        this.sOn = void 0;
        this.bOe = void 0;
        this.EX0 = void 0;
        this.IX0 = void 0;
        this.jWt = () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid;
        this.dxl = () =>
        {
            var t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(this.sOn.Id);
            t.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.JumpId)
        };
        this.g6e = () =>
        {
            var t;
            this.wH0 <= 0 || 0 < (t = this.ActivityBaseData.GetAreaTaskDataList(this.wH0).filter(t => 0 === t.Status).map(t => t.Id)).length && ActivityRealmBetweenController_1.ActivityRealmBetweenController.RequestMultiRealmBetweenTaskReward(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIItem]]
    }
    OnStart()
    {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.jWt);
        this.TX0();
        this.RX0()
    }
    Refresh(t)
    {
        var e, i, s;
        this.wH0 = t.AreaData.AreaId, void 0 !== t.UnlockJumpId ? this.f7v(t.UnlockJumpId, t.UnlockHintText ?? "") : (this.sOn = t.TaskData; t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(this.sOn.Id); e = 2 === this.sOn.Status; i = 0 < t.JumpId && 1 === this.sOn.Status; s = 0 === this.sOn.Status; this.GetText(0).SetUIActive(!0); this.GetText(1).SetUIActive(!0); this.GetScrollViewWithScrollbar(2).RootUIComp.SetUIActive(!0); this.GetItem(7).SetUIActive(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name); this.GetText(1).SetText(Math.min(this.sOn.Current; this.sOn.Target) + "/" + this.sOn.Target); this.SVl(t.TaskReward); this.EX0?.SetClickFunction(this.dxl); this.EX0?.SetTextById("RealmBetweenEnterName_Text"); this.SetButtonUiActive(6, i); this.SetButtonUiActive(5, s); this.GetItem(4).SetUIActive(0 === t.JumpId && !e && !s))
    }
    f7v(t, e)
    {
        this.GetText(0).SetUIActive(!0);
        this.GetText(1).SetUIActive(!1);
        this.GetScrollViewWithScrollbar(2).RootUIComp.SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(7).SetUIActive(!1);
        this.SetButtonUiActive(5, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e);
        this.EX0?.SetClickFunction(() =>
        {
            0 < t && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t)
        });
        this.EX0?.SetTextById("RealmBetweenEnterName_Text");
        this.SetButtonUiActive(6, 0 < t)
    }
    GetFirstUiItem()
    {
        return this.RootItem
    }
    TX0()
    {
        var t = this.GetButton(6).GetOwner();
        this.EX0 || (this.EX0 = new AreaTaskBtnProxy; this.EX0.CreateThenShowByActor(t));
        this.EX0.SetClickFunction(this.dxl);
        this.EX0.SetTextById("RealmBetweenEnterName_Text")
    }
    RX0()
    {
        var t = this.GetButton(5).GetOwner();
        this.IX0 || (this.IX0 = new AreaTaskBtnProxy; this.IX0.CreateThenShowByActor(t));
        this.IX0.SetClickFunction(this.g6e);
        this.IX0.SetTextById("RealmBetweenGetReward_Text")
    }
    SVl(t)
    {
        var e = [];
        for (const i of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t)) e.push(
        {
            Item: i,
            HasClaimed: 2 === this.sOn.Status
        });
        this.bOe.RefreshByData(e)
    }
    OnBeforeDestroy()
    {
        this.bOe = void 0
    }
}
class AreaTaskBtnProxy extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LX0 = void 0;
        this.eTt = () =>
        {
            this.LX0?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    SetClickFunction(t)
    {
        this.LX0 = t
    }
    SetText(t)
    {
        this.GetText(1)?.SetText(t)
    }
    SetTextById(t, ...e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t, ...e)
    }
    SetBtnUiActive(t)
    {
        this.SetUiActive(t)
    }
}
//# sourceMappingURL=RealmBetweenTravelTaskView.js.map
