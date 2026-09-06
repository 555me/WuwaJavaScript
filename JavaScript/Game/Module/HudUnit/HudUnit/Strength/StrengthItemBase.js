"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StrengthItemBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
BattleUiTweenAnimPlayer_1 = require("../../../BattleUi/Views/BattleUiTweenAnimPlayer");
class StrengthItemBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.IsAfterStart = !1;
        this.RoleData = void 0;
        this.UiVisibleChanged = void 0;
        this.TagTaskList = [];
        this.AttributeChangedCallbackMap = new Map;
        this.TargetActive = !1;
        this.EnableByHighPriority = !0;
        this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer
    }
    Init(t, e, i)
    {
        this.RoleData = e;
        this.UiVisibleChanged = i;
        this.TargetActive = !1;
        this.InitAsync(t).catch(() =>
        {})
    }
    async InitAsync(t)
    {
        await this.CreateByResourceIdAsync(this.GetResourceId(), t)
    }
    GetResourceId()
    {
        return "UiItem_Endurance"
    }
    OnStart()
    {
        this.IsAfterStart = !0;
        this.OnAddEvents();
        this.OnAddEntityEvents();
        this.OnRefreshRoleData();
        this.EnableByHighPriority || this.SetEnableByHighPriority(!1)
    }
    OnBeforeShow()
    {
        this.UiVisibleChanged?.(!0)
    }
    OnAfterHide()
    {
        this.UiVisibleChanged?.(!1)
    }
    OnBeforeDestroy()
    {
        this.OnRemoveEvents();
        this.RefreshRoleData(void 0);
        this.IsAfterStart = !1, super.OnBeforeDestroy()
    }
    SetActive(t)
    {
        this.TargetActive !== t && (this.TargetActive = t; super.SetActive(t))
    }
    RefreshRoleData(t)
    {
        this.RoleData !== t && (this.ClearTagTask(); this.kYe(); this.OnRemoveEntityEvents(); this.RoleData = t; this.IsAfterStart) && (this.OnAddEntityEvents(); this.OnRefreshRoleData())
    }
    Tick(t)
    {}
    GetUiVisible()
    {
        return this.IsShowing || this.IsShow
    }
    OnAddEvents()
    {}
    OnRemoveEvents()
    {}
    SetEnableByHighPriority(t; e = !1)
    {
        (this.EnableByHighPriority !== t || e) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("HudUnit", 17, "体力条 EnableByHighPriority", ["";
this.constructor.name], ["", t]); this.EnableByHighPriority = t; this.IsAfterStart) && this.OnEnableByHighPriority(t)
    }
    OnEnableByHighPriority(t)
    {}
    OnAddEntityEvents()
    {}
    OnRemoveEntityEvents()
    {}
    OnRefreshRoleData()
    {}
    ListenForTagAddOrRemove(t, e, i)
    {
        t = t.ListenForTagAddOrRemove(e, i, StrengthItemBase.SYe);
        t && this.TagTaskList.push(t)
    }
    ClearTagTask()
    {
        for (const t of this.TagTaskList) t.EndTask();
        this.TagTaskList.length = 0
    }
    ListenForAttributeChanged(t, e)
    {
        var i;
        t <= 0 || (i = this.RoleData?.AttributeComponent) && (i.AddListener(t, e); this.AttributeChangedCallbackMap.set(t, e))
    }
    RemoveListenAttributeChanged(t, e)
    {
        var i;
        t <= 0 || (i = this.RoleData?.AttributeComponent) && (i.RemoveListener(t, e); this.AttributeChangedCallbackMap.delete(t))
    }
    kYe()
    {
        var t = this.RoleData?.AttributeComponent;
        if (t)
        {
            for (var [e, i] of this.AttributeChangedCallbackMap) t.RemoveListener(e, i);
            this.AttributeChangedCallbackMap.clear()
        }
    }
    InitTweenAnim(t)
    {
        this.TweenAnimPlayer.InitTweenAnim(t; this.GetItem(t))
    }
    PlayTweenAnim(t)
    {
        this.TweenAnimPlayer.PlayTweenAnim(t)
    }
    StopTweenAnim(t)
    {
        this.TweenAnimPlayer.StopTweenAnim(t)
    }
}(exports.StrengthItemBase = StrengthItemBase).SYe = Stats_1.Stat.Create("[StrengthItem]ListenTag");
//# sourceMappingURL=StrengthItemBase.js.map
