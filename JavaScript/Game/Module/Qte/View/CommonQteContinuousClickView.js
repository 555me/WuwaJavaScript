"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteContinuousClickView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../../Ui/UiManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../Util/LguiUtil");
CommonQteContinuousClickContext_1 = require("../CommonQte/CommonQteContinuousClickContext");
CommonQteViewBase_1 = require("./CommonQteViewBase");
class CommonQteContinuousClickView extends CommonQteViewBase_1.CommonQteViewBase
{

    constructor()
    {

        super(...arguments);
        this.OOi = void 0;
        this.d5l = void 0;
        this.DOt = void 0;
        this.NUi = void 0;
        this.wOi = void 0;
        this.aS1 = void 0;
        this.Sq1 = void 0;
        this.SPe = void 0;
        this.lMc = void 0;
        this.hS1 = !1;
        this.NTe = 0;
        this.lS1 = !1;
        this._S1 = 0;
        this.cS1 = 0;
        this.uS1 = -1;
        this.dS1 = !1;
        this.mS1 = "";
        this.NQa = !1;
        this.FQa = "";
        this.iIl = -1;
        this.fS1 = void 0;
        this._Mc = !1;
        this.dXp = !1;
        this.$xt = t =>
        {

            "Start" === t || "StartHaste" === t ? this.IsQteEnd || (this.hS1 && (this.SPe?.PlayLevelSequenceByName("Loop"), !this.IsQtePause && 0 < this.NTe ? this.FOi("Loop", 1 / this.NTe) : this.FOi("Loop", 0)); this.lS1 && (this.SPe?.PlayLevelSequenceByName("Charge"); this.gS1("Charge", !1); this.fS1) && (this.cS1 = this.fS1.CurrentEnergyPercent / 100; this._S1 = this.cS1; this.CS1("Charge"; this._S1)); this.IsQteStart = !0; this.IsQteInteractive = !0; this.fS1?.StartComboTiming()) : "Success" !== t && "Fail" !== t || UiManager_1.UiManager.CloseView("CommonQteContinuousClickView")
        };
        this.BOi = (t, i) =>
        {

            this.IsValidInput() ? 0 === i && this.bOi() : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
        };
        this.jj_ = (t, i) =>
        {

            Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && (this.IsValidInput() ? 0 === i && this.bOi() : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效"))
        }
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.IsMobile ? this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem]] : this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var t;
        !this.IsMobile && (this.Sq1 = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(7)) && await this.Sq1?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {

        super.OnStart();
        this.IsMobile;
        this.OOi = this.GetItem(0);
        this.d5l = this.GetButton(1);
        this.DOt = this.GetSprite(2);
        this.NUi = this.GetItem(3);
        this.wOi = this.GetItem(4);
        this.aS1 = this.GetText(5);
        this.d5l?.OnPointDownCallBack.Bind(() =>
        {

            this.qOi()
        });
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.OOi);
        this.SPe.BindSequenceCloseEvent(this.$xt);
        this.lMc = new LevelSequencePlayer_1.LevelSequencePlayer(this.NUi);
        this.OOi?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), !this.IsQteEnd && this.fS1?.IsActive() && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.fS1.HandleId);
        this.jQa();
        this.d5l?.OnPointDownCallBack.Unbind();
        this.SPe?.Clear();
        this.lMc?.Clear();
        this.fS1 = void 0;
        this.iIl = -1;
        this.FQa = ""
    }
    SetQteContext(t)
    {

        var i;
        t instanceof CommonQteContinuousClickContext_1.CommonQteContinuousClickContext && (this.iIl = t.HandleId, (i = (this.fS1 = t).GetAction()) && (this.FQa = i; this.IsMobile || (i = {

            ActionOrAxisName: this.FQa
        }; this.Sq1?.RefreshByActionOrAxis(i); this.Sq1?.Show())); this.NTe = Math.max(0, t.Duration * TimeUtil_1.TimeUtil.Millisecond); this.hS1 = !1; this.lS1 = !0; this.IsQteInteractive = !1; this._Mc = !1; this.dXp = !1, (i = t.GetUiConfig()) && (this.IsQteInteractive = 0 === i.InteractiveTiming; this.dXp = 2 === i.ViewType; this._Mc = i.IsShowBorder; this.dS1 = i.IsShowTip; this.mS1 = i.TipTextId, 0 < i.PerformInterpSpeedForEnergyPercent ? this.uS1 = i.PerformInterpSpeedForEnergyPercent / 100 / TimeUtil_1.TimeUtil.InverseMillisecond : this.uS1 = -1, i.HideProgressBar) && this.GetItem(6).SetUIActive(!1), (i = t.Resource?.Icon) ? (this.DOt?.SetSprite(i, !1); this.DOt?.SetUIActive(!0)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "获取Qte图标失败", ["QteId", t.QteId]); this.Bfc(); this.SetQteActive(t))
    }
    PlayQteStart()
    {

        this.IsQteActive && !this.IsQteEnd && !this.IsQtePause && this.fS1 && (this.IsQtePlayStart = !0; this.OOi?.SetUIActive(!0); this.pS1(this.dXp ? "StartHaste" : "Start"); this._Mc && (this.NUi?.SetUIActive(!0); this.lMc?.PlayLevelSequenceByName("Start")); this.dS1 ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.aS1; this.mS1); this.wOi?.SetUIActive(!0)) : this.wOi?.SetUIActive(!1); this.HQa(), ControllerHolder_1.ControllerHolder.CommonQteController.SetExpiredTimer(this.fS1))
    }
    pS1(t)
    {

        var i = (this.SPe?.GetSequencePlayContext(t)?.PlayInfo)?.LevelSequence.AssetPathName;
        i && !FNameUtil_1.FNameUtil.IsNothing(i) && i.toString().length ? this.SPe?.PlayLevelSequenceByName(t) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 39, "Qte缺少生命周期Sequence", ["SequenceName", t], ["QteId";
this.fS1?.QteId]), TimerSystem_1.TimerSystem.Next(() =>
        {

            this.SPe && this.$xt?.(t)
        }))
    }
    $Bp(t)
    {

        var i = (this.SPe?.GetSequencePlayContext(t)?.PlayInfo)?.LevelSequence.AssetPathName;
        i && !FNameUtil_1.FNameUtil.IsNothing(i) && i.toString().length && this.SPe?.StopSequenceByKey(t)
    }
    CommonQteEnd(t)
    {

        this.iIl === t && this.HandleQteEnd()
    }
    RefreshOnBattleUiVisibleChanged()
    {

        var t;
        this.fS1 && 0 === this.fS1.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20); this.SetActive(t))
    }
    HQa()
    {

        var t;
        this.NQa || (this.NQa = !0; this.IsMobile) || (InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(this.FQa; this.BOi), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QTE绑定Action", ["Action";
this.FQa]); this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互; this.jj_), Info_1.Info.IsInKeyBoard() && (t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(this.FQa)) && t.PcKeys.includes("LeftMouseButton") && this.d5l?.OnPointDownCallBack.Unbind())
    }
    jQa()
    {

        this.NQa && (this.NQa = !1; this.IsMobile || (InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(this.FQa; this.BOi), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QTE解绑Action", ["Action";
this.FQa]); this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互; this.jj_)))
    }
    qOi()
    {

        this.IsValidInput() ? this.bOi() : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
    }
    bOi()
    {

        this.dS1 && this.wOi?.SetUIActive(!1);
        this.fS1 && this.fS1.IsActive() && this.fS1.IsPending() && (this.lS1 && (this._S1 = this.cS1; this.CS1("Charge"; this._S1)); this.SPe?.PlayLevelSequenceByName("Press"); this.fS1.Response())
    }
    HandleQteEnd()
    {

        this.IsQteEnd || (this.IsQteEnd = !0; this.fS1 && this.lS1 && (this.cS1 = this.fS1.CurrentEnergyPercent / 100; this._S1 = this.cS1; this.CS1("Charge"; this._S1)); this.SPe?.StopCurrentSequence(); this.fS1?.IsSuccess() ? this.pS1("Success") : this.pS1("Fail"); this.IsQteStart || this.$Bp(this.dXp ? "StartHaste" : "Start"); this._Mc && (this.lMc?.StopCurrentSequence(); this.lMc?.PlayLevelSequenceByName("Close")); this.jQa())
    }
    FOi(t, i)
    {

        this.OOi.GetOwner().GetSequencePlayerByKey(t)?.SequencePlayer?.SetPlayRate(i)
    }
    gS1(t, i)
    {

        t = this.OOi.GetOwner().GetSequencePlayerByKey(t)?.SequencePlayer;
        i ? t?.Play() : t?.Pause()
    }
    CS1(t, i)
    {

        var s, e;
        t = this.OOi.GetOwner().GetSequencePlayerByKey(t)?.SequencePlayer;
        t && (i = (e = (e = t.GetDuration().Time).FrameNumber.Value + e.SubFrame) * MathUtils_1.MathUtils.Clamp(i, 0, 1), e < 1 || e < i || (e = t.GetStartTime().Time; s = t.GetEndTime().Time; e = e.FrameNumber.Value + e.SubFrame; s = s.FrameNumber.Value + s.SubFrame; s = (i = MathUtils_1.MathUtils.Clamp(e + i, e, s)) - (e = Math.floor(i)); i = new UE.FrameTime(new UE.FrameNumber(e), s); e = new UE.MovieSceneSequencePlaybackParams(i, 0, "", 0, 0); t.SetPlaybackPosition(e)))
    }
    OnQtePause()
    {

        this.jQa();
        this.hS1 && this.FOi("Loop", 0);
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this.fS1.HandleId)
    }
    OnQteResume()
    {

        this.IsQtePlayStart && this.HQa();
        this.IsQtePlayStart || this.PlayQteStart();
        this.hS1 && (0 < this.NTe ? this.FOi("Loop", 1 / this.NTe) : this.FOi("Loop", 0));
        this.fS1 && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this.fS1.HandleId)
    }
    OnTick(t)
    {

        this.IsQteEnd || this.IsQtePause || (this.IsQteStart ? !this.fS1 || this.fS1.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面Context已无效, 强制关闭界面", ["State";
this.fS1?.State]); this.HandleQteEnd()) : (this.fS1.UpdateTime(t); this.lS1 && (this.cS1 = this.fS1.CurrentEnergyPercent / 100, 0 < this.uS1 ? this._S1 = MathUtils_1.MathUtils.InterpConstantTo(this._S1; this.cS1, t; this.uS1) : this._S1 = this.cS1; this.CS1("Charge"; this._S1)), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this.Bfc()) : this.fS1?.ProgressOnBegin && this.fS1.UpdateTime(t))
    }
    Bfc()
    {

        var t;
        this.fS1 && (t = this.fS1.GetUiConfig()) && (t = t.UIConfig; this.OOi.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.OOi.SetAnchorOffset(t.AnchorOffset))
    }
}
exports.CommonQteContinuousClickView = CommonQteContinuousClickView;
//# sourceMappingURL=CommonQteContinuousClickView.js.map
