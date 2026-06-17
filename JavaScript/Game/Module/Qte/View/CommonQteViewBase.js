"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteViewBase = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager");
class CommonQteViewBase extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.IsMobile = !1, this.IsQteActive = !1, this.IsQtePlayStart = !1, this
            .IsQteStart = !1, this.IsQteEnd = !1, this.IsQteInteractive = !1, this.IsQtePause = !1, this
            .HasBindAction = !1, this.QteAction = "", this.QteHandle = -1, this.CommonQteContext = void 0, this
            .LoopDuration = 0, this.IsShowBorder = !1, this.IsBindEvents = !1, this.OnInputCallback = (t,
            i) => {
                this.IsValidInput() ? 0 === i ? this.OnInputPress() : 1 === i && this.OnInputRelease() : Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
            }, this.jj_ = (t, i) => {
                Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData
                    ?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager
                    .SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.QteAction ===
                    InputMappingsDefine_1.actionMappings.幻象1 && this.OnInputCallback(this.QteAction, i)
            }, this.oIl = t => {
                this.QteHandle === t && this.HandleQteEnd()
            }, this.mFl = () => {
                var t;
                this.CommonQteContext && 0 === this.CommonQteContext.Source && (t = ModelManager_1.ModelManager
                    .BattleUiModel.ChildViewData.GetChildVisible(20), this.GetActive() !== t) && (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面跟随战斗界面显隐变化", ["visible", t]),
                    this.SetActive(t))
            }, this.esh = () => {
                this.IsQteEnd || (0 === Time_1.Time.TimeDilation ? this.PauseQte() : this.ResumeQte(!0))
            }
    }
    OnRegisterComponent() {
        this.IsMobile = Info_1.Info.IsInTouch()
    }
    OnStart() {
        var t = UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.BattleFloat, 2);
        t && this.SetParentUiItem(t)
    }
    OnBeforeDestroy() {
        this.Nmt(), this.UnbindAction(), !this.IsQteEnd && this.CommonQteContext?.IsActive() &&
            ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.CommonQteContext.HandleId),
            this.CommonQteContext = void 0, this.QteHandle = -1, this.QteAction = ""
    }
    BindAction() {
        this.HasBindAction || (this.HasBindAction = !0, !this.IsMobile && this.IsUseBaseAction() && (this
            .QteAction ? (InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(
                    this.QteAction, this.OnInputCallback), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "通用QTE绑定Action", ["Action", this.QteAction]), this.QteAction ===
                InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
                .InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                    .通用交互, this.jj_)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                "BindAction失败, QteAction为空")), this.OnBindAction())
    }
    UnbindAction() {
        this.HasBindAction && (this.HasBindAction = !1, !this.IsMobile && this.IsUseBaseAction() && (this
            .QteAction ? (InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(
                    this.QteAction, this.OnInputCallback), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "通用QTE解绑Action", ["Action", this.QteAction]), this.QteAction ===
                InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
                .InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                    .通用交互, this.jj_)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                "UnbindAction失败, QteAction为空")), this.OnUnbindAction())
    }
    OnBindAction() {}
    OnUnbindAction() {}
    IsUseBaseAction() {
        return !0
    }
    OnInputPress() {}
    OnInputRelease() {}
    OnInputTest() {
        this.OnInputPress()
    }
    OnAfterShow() {
        super.OnAfterShow(), this.ResumeQte()
    }
    OnBeforeHide() {
        super.OnBeforeHide(), this.PauseQte()
    }
    yWe() {
        this.IsBindEvents || (this.IsBindEvents = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .DisableCustomInputData, this.Info.Name), ModelManager_1.ModelManager.BattleUiModel
            .ChildViewData.AddCallback(20, this.mFl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .TriggerUiTimeDilation, this.esh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CommonQteEnd, this.oIl))
    }
    Nmt() {
        this.IsBindEvents && (this.IsBindEvents = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .EnableCacheCustomInputData, this.Info.Name), ModelManager_1.ModelManager.BattleUiModel
            .ChildViewData.RemoveCallback(20, this.mFl), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.TriggerUiTimeDilation, this.esh), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CommonQteEnd, this.oIl))
    }
    PauseQte() {
        this.IsQtePause || this.IsQteEnd || (this.IsQtePause = !0, this.IsQteActive && this.OnQtePause(), Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面进入暂停", ["IsQteActive", this
                .IsQteActive
            ]))
    }
    ResumeQte(t = !1) {
        this.IsQtePause && !this.IsQteEnd && (this.IsQtePause = !1, this.IsQteActive && (t ? TimerSystem_1
            .TimerSystem.Next(() => {
                this.RootItem?.IsValid() ? this.OnQteResume() : Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("CommonQte", 67, "Qte界面暂停恢复失败, 界面已销毁")
            }) : this.OnQteResume()), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("CommonQte", 67,
            "Qte界面暂停恢复", ["IsQteActive", this.IsQteActive])
    }
    OnQtePause() {
        this.CommonQteContext && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this
            .CommonQteContext.HandleId), this.UnbindAction()
    }
    OnQteResume() {
        this.CommonQteContext && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this
                .CommonQteContext.HandleId), this.IsQteActive && this.BindAction(), this.IsQtePlayStart || this
            .PlayQteStart()
    }
    HandleQteEnd() {
        this.IsQteEnd || (this.IsQteEnd = !0, this.OnHandleQteEnd(), this.UnbindAction())
    }
    OnHandleQteEnd() {}
    IsValidInput() {
        return !(!this.IsQteInteractive || this.IsQteEnd || this.IsQtePause)
    }
    SetQteContext(t) {
        var i, e;
        this.IsContextMatched(t) && (this.QteHandle = t.HandleId, (i = (this.CommonQteContext = t)
                .GetAction()) && (this.QteAction = i, this.OnRefreshActionUi(i)), this.LoopDuration = Math
            .max(0, t.Duration * TimeUtil_1.TimeUtil.Millisecond), this.IsQteInteractive = !1, this
            .IsShowBorder = !1, (i = t.GetUiConfig()) ? (this.IsQteInteractive = 0 === (e = i)
                .InteractiveTiming, this.IsShowBorder = e.IsShowBorder ?? !1) : Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("CommonQte", 67, "获取Qte UI配置失败", ["QteId", t.QteId]), this.TryApplyQteUiConfig(
                i), this.TryApplyQteIcon(t), this.RefreshUiOffset(), this.SetQteActive(t), this
            .PlayQteStart())
    }
    IsContextMatched(t) {
        return !0
    }
    OnRefreshActionUi(t) {}
    TryApplyQteUiConfig(t) {}
    TryApplyQteIcon(t) {
        var i = t.Resource?.Icon;
        i ? this.OnRefreshIcon(i) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "获取Qte图标失败", [
            "QteId", t.QteId
        ])
    }
    OnRefreshIcon(t) {}
    SetQteActive(t) {
        var i;
        this.IsQteActive = !0, 3 === t.Source ? (i = UiManager_1.UiManager.GetViewByName("VideoView")) && (i = i
                .GetRootItem()) && this.GetRootItem()
            .SetUIParent(i) : 0 === t.Source ? (i = ModelManager_1.ModelManager.BattleUiModel.ChildViewData
                .GetChildVisible(20), this.GetActive() !== i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "Qte界面跟随战斗界面显隐变化", ["visible", i]), this.SetActive(i)), i && 0 !== Time_1
                .Time.TimeDilation || this.PauseQte()) : 1 === t.Source && 0 === Time_1.Time.TimeDilation &&
            this.PauseQte(), this.yWe(), this.IsQtePause || this.BindAction()
    }
    PlayQteStart() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "[CommonQteViewBase] PlayQteStart"), this
            .IsQtePlayStart || !this.IsQteActive || this.IsQteEnd || this.IsQtePause || !this.CommonQteContext ?
            Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "[CommonQteViewBase] PlayQteStart Failed",
                ["IsQtePlayStart", this.IsQtePlayStart], ["IsQteActive", this.IsQteActive], ["IsQteEnd", this
                    .IsQteEnd
                ], ["IsQtePause", this.IsQtePause], ["CommonQteContext", this.CommonQteContext?.HandleId]) : (
                this.IsQtePlayStart = !0, this.OnPlayQteStart(), ControllerHolder_1.ControllerHolder
                .CommonQteController.SetExpiredTimer(this.CommonQteContext))
    }
    OnPlayQteStart() {}
    OnTick(t) {
        !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.CommonQteContext || this.CommonQteContext
            .IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                    "Qte界面Context已无效, 强制关闭界面", ["State", this.CommonQteContext?.State]), this
            .HandleQteEnd()) : (this.CommonQteContext.UpdateTime(t), this.CommonQteContext && this
                .OnTickQteView(t), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this
                .RefreshUiOffset()))
    }
    OnTickQteView(t) {}
    RefreshUiOffset() {}
}
exports.CommonQteViewBase = CommonQteViewBase;
//# sourceMappingURL=CommonQteViewBase.js.map
