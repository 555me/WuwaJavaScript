"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameMainViewProxy = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TouchUiEditApplyHelper_1 = require("../../InputSettings/TouchUiEdit/TouchUiEditApplyHelper"),
    UiManager_1 = require("../../Ui/UiManager"),
    PositionPanel_1 = require("../BattleUi/Views/BattleChildViewPanel/PositionPanel"),
    JoystickPanel_1 = require("./CommonChildPanel/JoystickPanel");
class GameMainViewProxy {
    constructor() {
        this.View = void 0, this.ChildPanelMap = new Map, this.TickPanelList = [], this.JoystickPanel = void 0, this.JoystickPanelOriginalIndex = 0, this.PositionPanel = void 0, this.IsFirstShow = !1, this.PanelResIdMap = new Map, this.TouchUiEditGroup = void 0, this.XBo = () => {
            this.I6u(), this.OnInputControllerChange()
        }, this.FJe = t => {
            Info_1.Info.IsInTouch() && this.JoystickPanel && (t ? (this.JoystickPanelOriginalIndex = this.JoystickPanel.GetOriginalItem().GetHierarchyIndex(), this.JoystickPanel.GetOriginalItem().SetUIParent(this.View.GetRootItem())) : (this.JoystickPanel.GetOriginalItem().SetUIParent(this.View.GetContentPanel()), this.JoystickPanel.GetOriginalItem().SetHierarchyIndex(this.JoystickPanelOriginalIndex), this.JoystickPanelOriginalIndex = 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("CommonGameMainView", 10, "轮盘界面显隐，调整摇杆面板层级", ["visible", t]), this.View.SetMaskItemActive(t), this.OnRouletteViewVisibleChangedInner(t)
        }
    }
    RegisterView(t) {
        this.View = t
    }
    async BeforeStartAsync() {
        await Promise.all([this.T6u(), this.OnBeforeStartAsync()])
    }
    Start() {
        this.LNd(), this.OnStart(), this.LVd()
    }
    BeforeShow() {
        for (const t of this.ChildPanelMap.values()) t.CheckBattleChildViewPanelShowCondition() && t.ShowBattleChildViewPanel();
        this.OnBeforeShow(!this.IsFirstShow), this.IsFirstShow = !0
    }
    AfterShow() {
        this.RCd(), this.OnAfterShow(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActiveBattleView), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotStart)
    }
    BeforeHide() {
        this.OnBeforeHide(), this.HideViewOperation(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DisActiveBattleView)
    }
    AfterHide() {
        for (const t of this.ChildPanelMap.values()) t.HideBattleChildViewPanel();
        this.OnAfterHide()
    }
    LVd() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe), this.OnAddEventListenerByStart()
    }
    PVd() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe), this.OnRemoveEventListenerForStart()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo), this.OnAddEventListener()
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo), this.OnRemoveEventListener()
    }
    BeforeDestroy() {
        this.PVd(), this.mrt(), this.PanelResIdMap.clear(), this.OnBeforeDestroy()
    }
    Tick(t) {
        for (const e of this.TickPanelList) e.GetVisible() && e.OnTickBattleChildViewPanel(t);
        this.OnTick(t)
    }
    AfterTick(t) {
        for (const e of this.TickPanelList) e.GetVisible() && e.OnAfterTickBattleChildViewPanel(t);
        this.OnAfterTick(t)
    }
    async T6u() {
        await Promise.all([this.I6u(), this.$Pd()])
    }
    LNd() {
        this.JoystickPanel && this.JoystickPanel.GetOriginalItem().SetAsFirstHierarchy()
    }
    async I6u() {
        !Info_1.Info.IsInTouch() || this.JoystickPanel || await this.A6u()
    }
    async A6u() {
        this.JoystickPanel = await this.CreateChildPanel("PnlJoystick", this.View.GetContentPanel(), JoystickPanel_1.JoystickPanel, !0, !0, 27)
    }
    async $Pd() {
        this.PositionPanel = await this.CreateChildPanel("PnlPosition", this.View.GetContentPanel(), PositionPanel_1.PositionPanel, !0, !0, 43)
    }
    mrt() {
        for (const t of this.ChildPanelMap.values()) void 0 !== t && t.Reset();
        this.ChildPanelMap.clear(), this.TickPanelList.length = 0
    }
    RCd() {
        if (void 0 !== this.TouchUiEditGroup && Info_1.Info.IsInTouch())
            for (var [t, e] of this.PanelResIdMap.entries()) TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(this.TouchUiEditGroup, e, t)
    }
    async CreateChildPanel(t, e, i, s = !0, n = !1, o = 0) {
        var r = new i;
        return r.OpenParam = o, s ? await r.CreateThenShowByResourceIdAsync(t, e) : await r.CreateByResourceIdAsync(t, e), this.ChildPanelMap.set(i, r), n && this.TickPanelList.push(r), this.PanelResIdMap.set(t, r), r
    }
    async OnBeforeStartAsync() {}
    OnStart() {}
    OnBeforeShow(t) {}
    OnAfterShow() {}
    OnBeforeHide() {}
    OnAfterHide() {}
    OnAddEventListenerByStart() {}
    OnRemoveEventListenerForStart() {}
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeDestroy() {}
    OnTick(t) {}
    OnAfterTick(t) {}
    OnInputControllerChange() {}
    OnRouletteViewVisibleChangedInner(t) {}
    HideViewOperation() {
        UiManager_1.UiManager.IsViewOpen("PhantomExploreView") && UiManager_1.UiManager.CloseView("PhantomExploreView")
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e, i;
        if (!(t.length < 2)) return i = t[0], e = t[1], i = this.PanelResIdMap.get(i), "-1" === e ? i?.GetGuideUiItemAndUiItemForShowEx(t) : (t = i?.GetGuideUiItem(e)) ? [t, t] : void 0
    }
}
exports.GameMainViewProxy = GameMainViewProxy;
//# sourceMappingURL=GameMainViewProxy.js.map