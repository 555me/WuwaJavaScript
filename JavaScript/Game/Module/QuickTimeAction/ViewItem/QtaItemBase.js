"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QtaItemBase = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Time_1 = require("../../../../Core/Common/Time");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
BattleUiTweenAnimPlayer_1 = require("../../BattleUi/Views/BattleUiTweenAnimPlayer");
QtaLog_1 = require("../QtaLog");
class QtaItemBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.QtaHandle = 0;
        this.IsMobile = !1;
        this.IsQtaActive = !1;
        this.IsQtaPlayStart = !1;
        this.IsQtaStart = !1;
        this.IsQtaEnd = !1;
        this.CanInteractive = !1;
        this.IsQtaPause = !1;
        this.TickTimer = void 0;
        this.TickInterval = TimerSystem_1.MIN_TIME;
        this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer;
        this.VOC = e =>
        {
            this.QtaHandle === e && this.HandleQtaEnd()
        };
        this.mFl = () =>
        {
            this.RefreshOnBattleUiVisibleChanged()
        };
        this.esh = () =>
        {
            this.IsQtaEnd || (0 === Time_1.Time.TimeDilation ? this.PauseQta() : this.ResumeQta(!0))
        }
    }
    SetPreloadQta(e)
    {}
    SetQtaContext(e)
    {}
    PlayQtaStart()
    {
        this.OnPlayQtaStart()
    }
    OnPlayQtaStart()
    {}
    OnRegisterComponent()
    {
        this.IsMobile = Info_1.Info.IsInTouch()
    }
    OnStart()
    {
        var e = UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.BattleFloat, 2);
        e && this.GetOriginalItem().SetUIParent(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DisableCustomInputData; this.RootActor.GetName()), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddCallback(21; this.mFl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation; this.esh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.QtaEnd; this.VOC)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableCacheCustomInputData; this.RootActor.GetName()), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveCallback(21; this.mFl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation; this.esh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QtaEnd; this.VOC);
        this.ClearTickTimer()
    }
    OnAfterShow()
    {
        super.OnAfterShow();
        this.ResumeQta()
    }
    OnBeforeHide()
    {
        super.OnBeforeHide();
        this.PauseQta()
    }
    InitTweenAnim(e)
    {
        this.TweenAnimPlayer.InitTweenAnim(e; this.GetItem(e))
    }
    RefreshOnBattleUiVisibleChanged()
    {}
    OnQtaMoment(e)
    {}
    HandleQtaEnd()
    {}
    Tick(e)
    {
        this.OnTick(e)
    }
    OnTick(e)
    {}
    PauseQta()
    {
        this.IsQtaPause || this.IsQtaEnd || (this.TickTimer?.Pause(); this.IsQtaPause = !0; this.IsQtaActive && this.OnQtaPause(), QtaLog_1.QtaLog.Debug(void 0, "Qta界面进入暂停", ["IsQtaActive";
this.IsQtaActive]))
    }
    ResumeQta(e = !1)
    {
        this.IsQtaPause && !this.IsQtaEnd && (this.TickTimer?.Resume(); this.IsQtaPause = !1; this.IsQtaActive && (e ? TimerSystem_1.TimerSystem.Next(() =>
        {
            this.GetOriginalItem()?.IsValid() ? this.OnQtaResume() : QtaLog_1.QtaLog.Debug(void 0, "Qta界面暂停恢复失败, 界面已销毁")
        }) : this.OnQtaResume()), QtaLog_1.QtaLog.Debug(void 0, "Qta界面暂停恢复", ["IsQtaActive";
this.IsQtaActive]))
    }
    OnQtaPause()
    {}
    OnQtaResume()
    {}
    IsValidInput()
    {
        return !(!this.CanInteractive || this.IsQtaEnd || this.IsQtaPause)
    }
    SetQtaActive(e)
    {
        this.IsQtaActive = !0;
        this.ClearTickTimer();
        this.TickTimer = TimerSystem_1.TimerSystem.Forever(e =>
        {
            this.Tick(e)
        }; this.TickInterval), 0 !== e.Source || ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(21) && 0 !== Time_1.Time.TimeDilation || this.PauseQta()
    }
    ClearTickTimer()
    {
        this.TickTimer && (TimerSystem_1.TimerSystem.Remove(this.TickTimer); this.TickTimer = void 0)
    }
}
exports.QtaItemBase = QtaItemBase;
//# sourceMappingURL=QtaItemBase.js.map
