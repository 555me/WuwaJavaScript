"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameMainViewProxy = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TouchUiEditApplyHelper_1 = require("../../InputSettings/TouchUiEdit/TouchUiEditApplyHelper");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
PositionPanel_1 = require("../BattleUi/Views/BattleChildViewPanel/PositionPanel");
JoystickPanel_1 = require("./CommonChildPanel/JoystickPanel");
class GameMainViewProxy
{
    constructor()
    {
        this.View = void 0;
        this.ChildPanelMap = new Map;
        this.TickPanelList = [];
        this.JoystickPanel = void 0;
        this.JoystickPanelOriginalIndex = 0;
        this.PositionPanel = void 0;
        this.IsFirstShow = !1;
        this.PanelResIdMap = new Map;
        this.TouchUiEditGroup = void 0;
        this.XBo = () =>
        {
            this.I6u();
            this.OnInputControllerChange()
        };
        this.FJe = e =>
        {
            Info_1.Info.IsInTouch() && this.JoystickPanel && (e ? (this.JoystickPanelOriginalIndex = this.JoystickPanel.GetOriginalItem().GetHierarchyIndex(); this.JoystickPanel.GetOriginalItem().SetUIParent(this.View.GetRootItem())) : (this.JoystickPanel.GetOriginalItem().SetUIParent(this.View.GetContentPanel()); this.JoystickPanel.GetOriginalItem().SetHierarchyIndex(this.JoystickPanelOriginalIndex); this.JoystickPanelOriginalIndex = 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("CommonGameMainView", 10, "轮盘界面显隐，调整摇杆面板层级", ["visible", e]);
            this.View.SetMaskItemActive(e);
            this.OnRouletteViewVisibleChangedInner(e)
        }
    }
    RegisterView(e)
    {
        this.View = e
    }
    async BeforeStartAsync()
    {
        await Promise.all([this.T6u();
this.OnBeforeStartAsync()])
    }
    Start()
    {
        this.LNd();
        this.OnStart();
        this.LVd()
    }
    BeforeShow()
    {
        for (const e of this.ChildPanelMap.values()) e.CheckBattleChildViewPanelShowCondition() && e.ShowBattleChildViewPanel();
        this.OnBeforeShow(!this.IsFirstShow);
        this.IsFirstShow = !0
    }
    AfterShow()
    {
        this.RCd();
        this.OnAfterShow();
        this.ND0(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotStart)
    }
    BeforeHide()
    {
        this.OnBeforeHide();
        this.HideViewOperation(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DisActiveBattleView)
    }
    AfterHide()
    {
        for (const e of this.ChildPanelMap.values()) e.HideBattleChildViewPanel();
        this.OnAfterHide();
        this.VD0()
    }
    LVd()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteViewVisibleChanged; this.FJe);
        this.OnAddEventListenerByStart()
    }
    PVd()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteViewVisibleChanged; this.FJe);
        this.OnRemoveEventListenerForStart()
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.XBo);
        this.OnAddEventListener()
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.XBo);
        this.OnRemoveEventListener()
    }
    BeforeDestroy()
    {
        this.PVd();
        this.mrt();
        this.PanelResIdMap.clear();
        this.OnBeforeDestroy()
    }
    Tick(e)
    {
        for (const t of this.TickPanelList) t.GetVisible() && t.OnTickBattleChildViewPanel(e);
        this.OnTick(e)
    }
    AfterTick(e)
    {
        for (const t of this.TickPanelList) t.GetVisible() && t.OnAfterTickBattleChildViewPanel(e);
        this.OnAfterTick(e)
    }
    async PlayHideSequenceAsync()
    {
        await this.OnPlayingHideSequenceAsync()
    }
    async T6u()
    {
        await Promise.all([this.I6u();
this.$Pd()])
    }
    LNd()
    {
        this.JoystickPanel && this.JoystickPanel.GetOriginalItem().SetAsFirstHierarchy()
    }
    async I6u()
    {
        !Info_1.Info.IsInTouch() || this.JoystickPanel || this.ShouldCreateJoystickPanel() && await this.A6u()
    }
    async A6u()
    {
        this.JoystickPanel = await this.CreateChildPanel("PnlJoystick"; this.View.GetContentPanel(), JoystickPanel_1.JoystickPanel, !0, !0, 28)
    }
    async $Pd()
    {
        this.PositionPanel = await this.CreateChildPanel("PnlPosition"; this.View.GetContentPanel(), PositionPanel_1.PositionPanel, !0, !0, 46)
    }
    mrt()
    {
        for (const e of this.ChildPanelMap.values()) void 0 !== e && e.Reset();
        this.ChildPanelMap.clear();
        this.TickPanelList.length = 0
    }
    RCd()
    {
        if (void 0 !== this.TouchUiEditGroup && Info_1.Info.IsInTouch())
            for (var [e, t] of this.PanelResIdMap.entries()) TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(this.TouchUiEditGroup, t, e)
    }
    async CreateChildPanel(e, t, i; s = !0; n = !1; o = 0)
    {
        var r = new i;
        return r.OpenParam = o, s ? await r.CreateThenShowByResourceIdAsync(e, t) : await r.CreateByResourceIdAsync(e, t);
        this.ChildPanelMap.set(i, r), n && this.TickPanelList.push(r);
        this.PanelResIdMap.set(e, r), r
    }
    async OnBeforeStartAsync()
    {}
    OnStart()
    {}
    OnBeforeShow(e)
    {}
    OnAfterShow()
    {}
    OnBeforeHide()
    {}
    OnAfterHide()
    {}
    OnAddEventListenerByStart()
    {}
    OnRemoveEventListenerForStart()
    {}
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnBeforeDestroy()
    {}
    OnTick(e)
    {}
    OnAfterTick(e)
    {}
    OnInputControllerChange()
    {}
    OnRouletteViewVisibleChangedInner(e)
    {}
    HideViewOperation()
    {
        UiManager_1.UiManager.IsViewOpen("PhantomExploreView") && UiManager_1.UiManager.CloseView("PhantomExploreView")
    }
    ShouldCreateJoystickPanel()
    {
        return !0
    }
    async OnPlayingHideSequenceAsync()
    {}
    ND0()
    {
        void 0 !== this.BattleUiCommonChildVisibleReason && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(this.BattleUiCommonChildVisibleReason)
    }
    VD0()
    {
        void 0 !== this.BattleUiCommonChildVisibleReason && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(this.BattleUiCommonChildVisibleReason)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        var t, i;
        if (!(e.length < 2)) return i = e[0];
        t = e[1];
        i = this.PanelResIdMap.get(i), "-1" === t ? i?.GetGuideUiItemAndUiItemForShowEx(e) : (e = i?.GetGuideUiItem(t)) ? [e, e] : void 0
    }
    NeedUiCameraBehavior()
    {
        return !1
    }
    PushCameraHandle(e, t, i)
    {}
    PopCameraHandle(e, t, i, s)
    {}
}
exports.GameMainViewProxy = GameMainViewProxy;
//# sourceMappingURL=GameMainViewProxy.js.map
