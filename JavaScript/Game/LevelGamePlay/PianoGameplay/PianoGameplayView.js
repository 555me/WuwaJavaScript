"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoGameplayCaptionPanel = exports.PianoGameplayView = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
InputController_1 = require("../../Input/InputController");
InputEnums_1 = require("../../Input/InputEnums");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
Joystick_1 = require("../../Module/BattleUi/Views/Joystick");
ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine");
PlotTextAudioComponent_1 = require("../../Module/Plot/PlotView/PlotComponent/PlotTextAudioComponent");
PlotTextWriterComponent_1 = require("../../Module/Plot/PlotView/PlotComponent/PlotTextWriterComponent");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiProhibitFightInputCenter_1 = require("../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter");
UiManager_1 = require("../../Ui/UiManager");
PianoGameplayDefine_1 = require("./PianoGameplayDefine");
PianoSubtitleAnimPlayer_1 = require("./PianoSubtitleAnimPlayer");
AnimatedScreenTextController_1 = require("../../Module/Plot/AnimatedScreenTextController");
class PianoGameplayView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.ESm = new Set;
        this.Kda = void 0;
        this.yGe = void 0;
        this.e$S = void 0;
        this.t$S = void 0;
        this.KC0 = void 0;
        this.uYS = 0;
        this.cYS = void 0;
        this.dYS = void 0;
        this.pZ1 = void 0;
        this.kRC = void 0;
        this.xC0 = void 0;
        this.y5r = void 0;
        this.mYS = 0;
        this.gYS = !1;
        this.h1E = !1;
        this.fYS = !1;
        this.CYS = void 0;
        this.NRe = !1;
        this.swv = void 0;
        this.yK0 = 0;
        this.k$M = !1;
        this.l1E = new PianoSubtitleAnimPlayer_1.PianoSubtitleAnimPlayer;
        this._1E = 0;
        this.u1E = 0;
        this.c1E = !1;
        this.$Rf = (t, i) =>
        {
            this.NRe || (t === InputMappingsDefine_1.axisMappings.NavigationTopDown ? InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward, i) : t === InputMappingsDefine_1.axisMappings.NavigationLeftRight && InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, i))
        };
        this.bOi = (t, i) =>
        {
            this.NRe || (0 === i ? this.ESm.add(t) : this.ESm.delete(t))
        };
        this.EfS = (t, i) =>
        {
            ControllerHolder_1.ControllerHolder.PianoGameplayController.ExecutePianoSequenceEvent(t);
            0 === i && ControllerHolder_1.ControllerHolder.PianoGameplayController.OnPianoQteInput(t)
        };
        this.ebS = () =>
        {
            var t = !ControllerHolder_1.ControllerHolder.PianoGameplayController.IsPianoAutoPlayEnabled();
            ControllerHolder_1.ControllerHolder.PianoGameplayController.SetPianoAutoPlay(t)
        };
        this.awv = (t, i) =>
        {
            1 === i ? this.ZK0() : this.tQ0()
        };
        this.lqt = () =>
        {
            let t = 0;
            if (Info_1.Info.IsInTouch() ? t = 2 : Info_1.Info.IsInGamepad() ? t = 3 : Info_1.Info.IsInKeyBoard() && (t = 1), t !== this.yK0) switch (this.YK0(); this.yK0 = t)
            {
                case 1:
                    this.hwv();
                    break;
                case 2:
                    this.ZK0();
                    break;
                case 3:
                    this.HHc()
            }
        };
        this.pYS = t =>
        {
            var i = AnimatedScreenTextController_1.AnimatedScreenTextController.ParseFlow(t.Flow);
            i && (this.d1E(); this.dYS = i.PlotMode; this.t$S?.SetUIActive(!0); this.vYS(); this.cYS = i.ShowTalk; this.uYS = -1; this.yYS(); this.o8M(!t.DisableMove))
        };
        this.yYS = () =>
        {
            this.d1E();
            this.uYS++;
            this.uYS >= this.cYS.TalkItems.length ? (this.t$S?.SetUIActive(!1); this.o8M(!0); this.k$M = !1) : (this.KC0 = this.cYS.TalkItems[this.uYS]; this.e$S.SetText(""); this.y5r || (this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
            {
                OnAudioStartDelegate: this.Rlg,
                OnAudioEndDelegate: this.wvo,
                OnAudioLoadTimeoutDelegate: this.wvo
            })); this.h1E = !0; this.gYS = !0; this.y5r.TryPlayTalkAudioByTalkItem(this.KC0) || this.wvo())
        };
        this.m1E = () =>
        {
            this.fYS && (this.fYS = !1; this.g1E())
        };
        this.f1E = () =>
        {
            this.C1E();
            this.c1E || (this.c1E = !0; this.l1E.PlayOut(this.u1E; this.p1E))
        };
        this.p1E = () =>
        {
            this.c1E && (this.c1E = !1; this.yYS())
        };
        this.Rlg = () =>
        {
            this.h1E && this.v1E()
        };
        this.wvo = () =>
        {
            this.gYS && (this.gYS = !1; this.h1E ? this.v1E() : this.g1E())
        };
        this.SYS = () =>
        {
            this.l1E.HasFadeIn(this._1E) || this.m1E()
        };
        this.MYS = () =>
        {
            var t, i, e;
            this.e$S && this.dYS?.UiStyle?.UiStyle && this.t$S?.bIsUIActive && (t = this.dYS.UiStyle.UiStyle; i = this.RootItem.GetWidth(); e = this.RootItem.GetHeight(), void 0 !== t.Position.X && this.e$S.SetAnchorOffsetX(i * t.Position.X), void 0 !== t.Position.Y && this.e$S.SetAnchorOffsetY(e * t.Position.Y), t.TextBoxSize.X && 0 < t.TextBoxSize.X && this.e$S.SetWidth(i * t.TextBoxSize.X), t.TextBoxSize.Y) && 0 < t.TextBoxSize.Y && this.e$S.SetHeight(e * t.TextBoxSize.Y)
        };
        this.i$S = t =>
        {
            this.o8M(1 === t)
        };
        this.G$M = (t, i) =>
        {
            var e = !0 === this.CYS?.Valid();
            this.C1E(), t ? this.mYS = i : this.dYS?.UiStyle?.UiStyle && (t = this.dYS.UiStyle.UiStyle; this.mYS = 1e3 * t.Duration), (e || this.k$M) && this.g1E()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.ebS], [0, () =>
        {
            this.EfS(InputMappingsDefine_1.actionMappings.钢琴琴键J, 0)
        }], [1, () =>
        {
            this.EfS(InputMappingsDefine_1.actionMappings.钢琴琴键K, 0)
        }], [2, () =>
        {
            this.EfS(InputMappingsDefine_1.actionMappings.钢琴琴键L, 0)
        }]]
    }
    Fk1()
    {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Vk1()
    {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
    async OnBeforeStartAsync()
    {
        this.Kda = new PianoGameplayCaptionPanel;
        this.yGe = this.GetItem(5);
        this.yGe.SetAnchorAlign(4, 4);
        this.yGe.SetStretchLeft(0);
        this.yGe.SetStretchRight(0);
        this.yGe.SetStretchTop(0);
        this.yGe.SetStretchBottom(0);
        this.e$S = this.GetText(6);
        this.e$S.SetAnchorHAlign(1);
        this.e$S.SetAnchorVAlign(3);
        this.e$S.SetOverflowType(3);
        this.e$S.bBestFit = !0;
        this.t$S = this.e$S.GetOwner().GetComponentByClass(UE.UIItem.StaticClass());
        this.t$S.SetUIActive(!1);
        this.l1E.Init(this.e$S; this.GetItem(8); this.GetItem(9); this.GetItem(10); this.GetItem(11));
        var t = this.e$S?.GetOwner();
        i = t?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass());
        t = t?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        i = (i && t?.GetPlayTween() ? (this.pZ1 = i; this.kRC = t; this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: this.e$S,
            TextAnimComp: this.pZ1,
            TweenComp: this.kRC,
            OnAnimCompleteDelegate: this.SYS
        })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 94, "[PianoGameplayView] 文本打字机组件或Tween缺失", ["TalkId";
this.KC0?.Id]); this.fYS = !1), []);
        i.push(...ModelManager_1.ModelManager.PianoGameplayModel.EnterGameplay());
        this.n8M(), ControllerHolder_1.ControllerHolder.PianoGameplayController.StartPianoQte(), i.push(this.Kda.CreateByActorAsync(this.GetItem(3).GetOwner()));
        this.Fk1();
        this.GetItem(7)?.SetUIActive(!1);
        this.yK0 = 0;
        this.lqt();
        this.i$S(ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage);
        this.NRe = !0, await Promise.all(i)
    }
    n8M()
    {
        var t = this.GetButton(0)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass());
        t = (t && ModelManager_1.ModelManager.PianoGameplayModel.AddPianoQteBtnItem(new PianoGameplayDefine_1.PianoQteBtnItem(InputMappingsDefine_1.actionMappings.钢琴琴键J, t, !1)); this.GetButton(1)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()));
        t = (t && ModelManager_1.ModelManager.PianoGameplayModel.AddPianoQteBtnItem(new PianoGameplayDefine_1.PianoQteBtnItem(InputMappingsDefine_1.actionMappings.钢琴琴键K, t, !1)); this.GetButton(2)?.GetOwner()?.GetComponentByClass(UE.UIItem.StaticClass()));
        t && ModelManager_1.ModelManager.PianoGameplayModel.AddPianoQteBtnItem(new PianoGameplayDefine_1.PianoQteBtnItem(InputMappingsDefine_1.actionMappings.钢琴琴键L, t, !1))
    }
    OnTick(t)
    {
        for (const i of this.ESm) i === InputMappingsDefine_1.actionMappings.Ui方向上 ? InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward, 1) : i === InputMappingsDefine_1.actionMappings.Ui方向下 ? InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward, -1) : i === InputMappingsDefine_1.actionMappings.Ui方向左 ? InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, -1) : i === InputMappingsDefine_1.actionMappings.Ui方向右 && InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, 1);
        this.swv?.Tick(t), Info_1.Info.IsBuildShipping || this.O$M()
    }
    OnBeforeHide()
    {
        this.d1E()
    }
    OnBeforeDestroy()
    {
        this.h1E = !1, ControllerHolder_1.ControllerHolder.PianoGameplayController.ExitPianoGameplay(), ModelManager_1.ModelManager.PianoGameplayModel.ExitGameplay();
        this.ESm.clear(), ControllerHolder_1.ControllerHolder.PianoGameplayController.StopPianoQte(), ModelManager_1.ModelManager.PianoGameplayModel.ClearPianoQteBtnItemList();
        this.l1E.Clear();
        this.c1E = !1;
        this.C1E();
        this.xC0 && this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r && this.y5r?.StopAudio();
        this.y5r = void 0;
        this.Vk1();
        this.k$M = !1
    }
    CheckCondition()
    {
        return 2 === this.yK0 && void 0 !== this.swv && !this.NRe
    }
    GetDistributeTags()
    {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag]
    }
    OnAddEventListener()
    {
        this.AddInputEvent(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPianoGameplayUpdateSubtitle; this.pYS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.MYS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange; this.awv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.i$S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.G$M)
    }
    OnRemoveEventListener()
    {
        this.RemoveInputEvent(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPianoGameplayUpdateSubtitle; this.pYS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.MYS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange; this.awv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.i$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.G$M)
    }
    AddInputEvent()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.钢琴琴键J; this.EfS), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.钢琴琴键K; this.EfS), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.钢琴琴键L; this.EfS)
    }
    RemoveInputEvent()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.钢琴琴键J; this.EfS), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.钢琴琴键K; this.EfS), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.钢琴琴键L; this.EfS)
    }
    o8M(t)
    {
        this.NRe !== !t && (this.NRe = !t; this.NRe && this.ESm.clear(); this.swv && (this.swv.SetEnable(t), t ? this.swv.ShowBattleVisibleChildView() : this.swv.HideBattleVisibleChildView()), InputDistributeController_1.InputDistributeController.RefreshInputTag())
    }
    async EEu()
    {
        this.swv = new Joystick_1.Joystick;
        var t = this.GetItem(7);
        await this.swv.CreateByActorAsync(t.GetOwner(); this.RootItem);
        this.swv.Initialize(this.OpenParam);
        this.swv.ShowBattleVisibleChildView();
        this.swv?.SetEnable(!0)
    }
    YK0()
    {
        switch (this.yK0)
        {
            case 1:
                this.lwv();
                break;
            case 2:
                this.tQ0();
                break;
            case 3:
                this.$Hc()
        }
    }
    hwv()
    {
        InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    lwv()
    {
        InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右; this.bOi)
    }
    ZK0()
    {
        this.swv ? this.swv.ShowBattleVisibleChildView() : this.EEu()
    }
    tQ0()
    {
        this.swv ? this.swv.HideBattleVisibleChildView() : this.GetItem(7)?.SetUIActive(!1)
    }
    HHc()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    $Hc()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationTopDown; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.NavigationLeftRight; this.$Rf)
    }
    GetSceneCaptureViewAttachActor()
    {
        var t = this.GetItem(5)?.GetOwner();
        if (t && t.IsA(UE.UIContainerActor.StaticClass())) return t
    }
    vYS()
    {
        var t;
        this.dYS && this.dYS.UiStyle && this.dYS.UiStyle.UiStyle && this.e$S && (t = this.dYS.UiStyle.UiStyle; this._1E = t.FadeInEffect ?? 0; this.u1E = t.FadeOutEffect ?? 0; this.e$S.SetFontSize(t.FontSize); this.MYS(), ModelManager_1.ModelManager.PianoGameplayModel?.UiTextDebugEnable ? this.mYS = ModelManager_1.ModelManager.PianoGameplayModel?.UiTextDebugFixedDuration ?? 0 : this.mYS = 1e3 * t.Duration)
    }
    v1E()
    {
        this.h1E = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.e$S; this.KC0.TidTalk ?? "");
        this.fYS = !0;
        this.l1E.HasFadeIn(this._1E) ? this.l1E.PlayIn(this._1E; this.m1E) : this.xC0 ? this.xC0.Play() : (this.l1E.ShowImmediately(); this.m1E())
    }
    C1E()
    {
        this.CYS && this.CYS.Valid() && TimerSystem_1.TimerSystem.Remove(this.CYS);
        this.CYS = void 0
    }
    d1E()
    {
        this.h1E = !1;
        this.k$M = !1;
        this.gYS = !1;
        this.fYS = !1;
        this.c1E = !1;
        this.C1E();
        this.xC0?.Stop();
        this.y5r?.StopAudio();
        this.l1E.Stop()
    }
    g1E()
    {
        this.fYS || this.gYS || this.c1E || this.CYS || (this.mYS < 0 ? this.k$M = !0 : (this.k$M = !1; this.CYS = this.mYS < TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Next(this.f1E) : TimerSystem_1.TimerSystem.Delay(this.f1E; this.mYS)))
    }
    O$M()
    {
        var t, i, e, s, n;
        ModelManager_1.ModelManager.PianoGameplayModel?.UiTextDebugShowWidthHeightRatio && this.t$S?.bIsUIActive && (t = GlobalData_1.GlobalData.World.GetWorld()) && (s = this.RootItem.GetWidth(); n = this.RootItem.GetHeight(); i = this.t$S.GetWidth() / s; e = this.t$S.GetHeight() / n; s = this.t$S.GetAnchorOffsetX() / s; n = this.t$S.GetAnchorOffsetY() / n, UE.KismetSystemLibrary.PrintString(t, `当前UI字幕宽高比: [${i}:${e}]
 当前UI字幕位置比例: [${s}:${n}]`, !0, !0, new UE.LinearColor(0, 1, 0, 1), 5))
    }
}
exports.PianoGameplayView = PianoGameplayView;
class PianoGameplayCaptionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.xpt = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(529);
            t.FunctionMap.set(2, () =>
            {
                UiManager_1.UiManager.CloseView("PianoGameplayView")
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIHorizontalLayout], [6, UE.UIHorizontalLayout], [7, UE.UIHorizontalLayout]];
        this.BtnBindInfo = [[3;
this.xpt]]
    }
    OnBeforeCreate()
    {
        this.RootItem?.SetUIActive(!0)
    }
}
exports.PianoGameplayCaptionPanel = PianoGameplayCaptionPanel;
//# sourceMappingURL=PianoGameplayView.js.map
