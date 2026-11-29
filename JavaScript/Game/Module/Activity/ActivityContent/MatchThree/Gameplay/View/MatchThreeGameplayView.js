"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeGameplayView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
Stack_1 = require("../../../../../../../Core/Container/Stack");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
TsUiNavigationBehaviorListener_1 = require("../../../../../UiNavigation/New/TsUiNavigationBehaviorListener");
UiNavigationGlobalData_1 = require("../../../../../UiNavigation/New/UiNavigationGlobalData");
UiNavigationViewManager_1 = require("../../../../../UiNavigation/New/UiNavigationViewManager");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
MatchThreeDefine_1 = require("../../MatchThreeDefine");
LevelGoal_1 = require("../Goals/LevelGoal");
GameRandom_1 = require("../Logic/GameRandom");
MatchThreeConfig_1 = require("../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
MatchThreeEnvTipsView_1 = require("./MatchThreeEnvTipsView");
MatchThreeGradePopView_1 = require("./MatchThreeGradePopView");
MatchThreeMechanicItemView_1 = require("./MatchThreeMechanicItemView");
MatchThreePieceView_1 = require("./MatchThreePieceView");
MatchThreeScorePopView_1 = require("./MatchThreeScorePopView");
MatchThreeSkillPointView_1 = require("./MatchThreeSkillPointView");
MatchThreeSkillTipsView_1 = require("./MatchThreeSkillTipsView");
MatchThreeTargetPopView_1 = require("./MatchThreeTargetPopView");
MatchThreeTrailEffectView_1 = require("./MatchThreeTrailEffectView");
class MatchThreeGameplayView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.acS = void 0;
        this.Qyi = void 0;
        this.IpM = void 0;
        this.IyM = 0;
        this.TyM = 0;
        this.RyM = [];
        this.wyM = new Map;
        this.LyM = new Stack_1.Stack;
        this.PyM = new Stack_1.Stack;
        this.byM = new Stack_1.Stack;
        this.DyM = new Stack_1.Stack;
        this.OHM = new Stack_1.Stack;
        this.AyM = new Stack_1.Stack;
        this.BxM = new Stack_1.Stack;
        this.xxM = new Stack_1.Stack;
        this.UyM = void 0;
        this.xyM = [];
        this.kyM = [];
        this.GyM = void 0;
        this.OyM = void 0;
        this.qyM = void 0;
        this.FyM = void 0;
        this.NyM = void 0;
        this.VyM = void 0;
        this.HyM = 0;
        this.jyM = 1;
        this.$yM = 1;
        this.I5t = () =>
        {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(567);
            i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () =>
            {
                ControllerHolder_1.ControllerHolder.MatchThreeController.Restart()
            }), i.FunctionMap.set(2, () => this.acS?.HandleExitConfirmed()), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        };
        this.fFo = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MatchThreeDefine_1.MATCH_THREE_GAMEPLAY_HELP_ID)
        };
        this.WyM = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenRoleInfo(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0)
        };
        this.KyM = () =>
        {
            var i = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
            void 0 !== i && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(i.LevelId, i.RoleId)
        };
        this.QyM = ["idle", "start"];
        this.XyM = new GameRandom_1.GameRandom(Date.now());
        this.YyM = void 0;
        this.zyM = !1;
        this.JyM = i =>
        {
            void 0 !== i && (i = this.YyM; this.YyM = void 0, i?.SetResult(); this.ZyM())
        };
        this.XJM = !1;
        this.eSM = 0;
        this.tSM = 0;
        this.iSM = 0;
        this.rSM = void 0;
        this.oSM = void 0;
        this.nSM = void 0;
        this.kxM = void 0;
        this.sSM = i =>
        {
            this.rSM = void 0;
            this.tSM = 0;
            this.aSM()
        };
        this.hSM = void 0;
        this.lSM = void 0;
        this._SM = void 0;
        this.uSM = void 0;
        this.cSM = void 0;
        this.dSM = void 0;
        this.mSM = void 0;
        this.gSM = !1;
        this.r6M = i =>
        {
            this.o6M(i)
        };
        this.yjM = void 0;
        this.SjM = void 0;
        this.MjM = () =>
        {
            var i = this.yjM;
            e = this.SjM;
            this.EjM(), void 0 === i || void 0 === e || void 0 === this.acS || this.acS.IsGameOver || void 0 === this.IpM || (e = this.acS.LastSwapAccepted ? e : i, (i = this.tMM(e)?.GetRootItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0))
        };
        this.lqt = (i, e) =>
        {
            Info_1.Info.IsInGamepad() && !0 === this.acS?.CanFocusBoard() && this.FocusBoardDefaultListener()
        };
        this.fSM = void 0;
        this.CSM = 0;
        this.pSM = 0;
        this.vSM = i =>
        {
            this.fSM = i;
            this.CSM = Time_1.Time.Now
        };
        this.ySM = i =>
        {
            var e;
            void 0 !== this.fSM && (e = this.fSM, i.Row !== e.Row || i.Col !== e.Col) && (this.fSM = void 0, Math.abs(i.Row - e.Row) + Math.abs(i.Col - e.Col) === 1 && this.SSM(e) && this.SSM(i)) && this.MSM(e, i)
        };
        this.ESM = () =>
        {
            var i;
            void 0 !== this.fSM && (i = this.fSM; this.fSM = void 0, Time_1.Time.Now - this.CSM <= this.pSM) && this.ISM(i)
        };
        this.TSM = [];
        this.RSM = [];
        this.wSM = [];
        this.LSM = [];
        this.PSM = [];
        this.GxM = [];
        this.bSM = 0;
        this.DSM = 0;
        this.ASM = 0;
        this.USM = void 0;
        this.BSM = void 0;
        this.xSM = void 0;
        this.kSM = void 0;
        this.GSM = void 0;
        this.OSM = 0;
        this.qSM = !1;
        this.FSM = 0;
        this.NSM = (i, e) =>
        {
            this.VSM(1, i, e)
        };
        this.HSM = (i, e) =>
        {
            this.VSM(2, i, e)
        };
        this.QOM = 0;
        this.XOM = void 0;
        this.jSM = MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * 2;
        this.jHM = void 0
    }
    async $SM()
    {
        var i = await Promise.all([MatchThreeGameplayView.FJC("Cure_CharacterX"), MatchThreeGameplayView.FJC("Cure_CharacterY"), MatchThreeGameplayView.FJC("Cure_CharacterX_2"), MatchThreeGameplayView.FJC("Cure_CharacterY_2"), MatchThreeGameplayView.FJC("Cure_energyX"), MatchThreeGameplayView.FJC("Cure_energyY"), MatchThreeGameplayView.FJC("Cure_ItemX"), MatchThreeGameplayView.FJC("Cure_ItemY"), MatchThreeGameplayView.FJC("Cure_Xian")]);
        this.xyM[0] = i[0];
        this.kyM[0] = i[1];
        this.xyM[1] = i[2];
        this.kyM[1] = i[3];
        this.GyM = i[4];
        this.OyM = i[5];
        this.qyM = i[6];
        this.FyM = i[7];
        this.NyM = i[8];
        this.VyM = await MatchThreeGameplayView.FJC("Cure_Array");
        this.WSM()
    }
    WSM()
    {
        this.HyM = 0;
        this.jyM = 1;
        this.$yM = 1;
        var e = this.VyM?.FloatCurve.Keys;
        t = e?.Num() ?? 0;
        if (void 0 !== e && 0 !== t)
        {
            var i = e.Get(t - 1).Time;
            s = e.Get(0).Time;
            if (!(i <= 0 || i <= s))
            {
                this.HyM = s < 0 ? 0 : s;
                this.$yM = i;
                this.jyM = i;
                for (let i = 0; i < t; i++)
                {
                    var h = e.Get(i);
                    if (1 <= h.Value)
                    {
                        this.jyM = h.Time;
                        break
                    }
                }
                this.jyM <= this.HyM && (this.jyM = i)
            }
        }
    }
    static async FJC(i)
    {
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        if (i)
        {
            const e = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat; i =>
            {
                e.SetResult(i)
            }), e.Promise
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UILayoutBase], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIText], [9, UE.UISprite], [10, UE.UIText], [11, UE.UISprite], [12, UE.SpineSkeletonAnimationComponent], [13, UE.UIText], [14, UE.UIButtonComponent], [15, UE.UISprite], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UISprite], [21, UE.UIItem], [22, UE.UIItem], [23, UE.SpineSkeletonAnimationComponent], [24, UE.UIButtonComponent], [25, UE.UINiagara], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIItem], [29, UE.UIText], [30, UE.UIItem], [31, UE.UIItem], [32, UE.UIText], [33, UE.UIItem]];
        this.BtnBindInfo = [[14;
this.WyM], [24;
this.KyM]]
    }
    OnBeforeCreate()
    {
        this.acS = this.OpenParam;
        this.acS?.BindView(this)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.r6M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.MjM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.r6M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.MjM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    async OnBeforeStartAsync()
    {
        this.n6M();
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetHelpBtnActive(!0);
        this.Qyi.SetHelpCallBack(this.fFo);
        this.KSM();
        this.SetRayMaskActive(!1);
        this.GetItem(21)?.SetUIActive(!1);
        this.GetItem(26)?.SetUIActive(!1);
        var i = this.C3v();
        e = this.$SM();
        t = (this.QSM(); this.RefreshGoalProgress(); this.RefreshTurn(); this.hSM = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(17)); this.lSM = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(18)); this.RefreshSkillEnergy(); this.acS?.Board);
        if (void 0 === t) await Promise.all([i, e]);
        else
        {
            var s = this.GetItem(3);
            s = (void 0 !== s && (s.SetUIActive(!1); this.IyM = s.GetWidth() + MatchThreeGameplayDefine_1.CELL_GAP_X; this.TyM = s.GetHeight() + MatchThreeGameplayDefine_1.CELL_GAP_Y), ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0);
            s = (this.pSM = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.PointerDownTimeThreshold ?? 500; this.eSM = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.ValidMoveTimeThreshold ?? 7e3; this.ResetHintCountdown(); this.GetLayoutBase(4));
            h = (void 0 !== s && (this.UyM = new GenericLayout_1.GenericLayout(s, () => new MatchThreeMechanicItemView_1.MatchThreeMechanicItemView; this.GetItem(5)?.GetOwner()); this.RefreshMechanics()); this.IpM = Array.from(new Array(MatchThreeGameplayDefine_1.ROWS), () => new Array(MatchThreeGameplayDefine_1.COLS)), await e, [i]);
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var a = t.GetPiece(e, i);
                    void 0 !== a && h.push(this.XSM(new MatchThreeGameplayDefine_1.GridPosition(e, i), a))
                }
            this.YSM(h), await Promise.all(h);
            this.YJM();
            this.zSM()
        }
    }
    n6M()
    {
        var i = this.GetUiNiagara(25);
        i?.SetUIActive(!1), i?.DeactivateSystem()
    }
    OnAfterPlayStartSequence()
    {
        this.ShowTargetPop() || this.acS?.TryPlayInitialGuideThenMechanicTipsAsync()
    }
    ShowTargetPop()
    {
        var i;
        return void 0 !== this.acS && (i = new MatchThreeTargetPopView_1.MatchThreeTargetPopParam(this.acS.Goals, () =>
        {
            this.acS?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), UiManager_1.UiManager.OpenView("MatchThreeTargetPopView", i; i =>
        {
            i || this.acS?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), !0)
    }
    async C3v()
    {
        var i, e, t;
        s = MatchThreeConfig_1.MatchThreeConfig.GetRoleConfig(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0);
        void 0 !== s && ((i = s.Name) && this.GetText(13)?.ShowTextNew(i); i = this.GetSpine(12); e = s.SpineAtlasPath; s = s.SpineSkeletonDataPath, void 0 !== i) && e && s && (await this.SetSpineAssetByPath(e, s, i), void 0 !== (t = this.GetSpine(23)) && await this.SetSpineAssetByPath(e, s, t), i.AnimationComplete.Add(this.JyM); this.zyM = !0; this.ZyM())
    }
    QSM()
    {
        var i = this.acS?.Goals;
        i = void 0 !== i && 0 < i.length ? i[0] : void 0;
        e = void 0 === i;
        i = i instanceof LevelGoal_1.ClearTypeCountGoal ? (0; MatchThreeGameplayDefine_1.GetPieceRes)(i.TargetType)[1] : "SP_PointsIcon";
        i = (this.TrySetSpriteByPath(void 0 === i ? void 0 : ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i); this.GetSprite(11), !1); this.GetSprite(20));
        void 0 !== i && this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e ? "SP_ProgressBarBgSP" : "SP_ProgressBarBgNor"), i, !1);
        this.GetItem(27)?.SetUIActive(!e);
        this.GetItem(28)?.SetUIActive(e);
        this.Dyn(e)
    }
    Dyn(i)
    {
        var e;
        t = this.GetText(32);
        t?.SetUIActive(i), i && void 0 !== t && (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData(); e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0, 0 < (i = i?.GetEndlessBestScore(e) ?? 0) ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.ENDLESS_SCORE_TEXT_ID, i.toString()) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(t, MatchThreeDefine_1.ENDLESS_NO_SCORE_TEXT_ID))
    }
    ZyM()
    {
        this.XZa(this.QyM[this.XyM.Next(this.QyM.length)])
    }
    XZa(i)
    {
        this.GetSpine(12)?.SetAnimation(0, i, !1);
        this.GetSpine(23)?.SetAnimation(0, i, !1)
    }
    async PlayRoleSkillAnimAsync(i)
    {
        var e = this.GetSpine(12);
        return this.zyM && void 0 !== e ? (e = this.YyM; this.YyM = void 0, e?.SetResult(); this.XZa(i ? "skill2" : "skill1"); this.YyM = new CustomPromise_1.CustomPromise; this.YyM.Promise) : Promise.resolve()
    }
    JSM()
    {
        this.zyM && (this.GetSpine(12)?.AnimationComplete.Remove(this.JyM); this.zyM = !1);
        var i = this.YyM;
        this.YyM = void 0, i?.SetResult()
    }
    SetRayMaskActive(i)
    {
        this.GetItem(22)?.SetUIActive(i), i ? this.ZSM() : this.zSM()
    }
    SetBoardNavigationInputBlocked(i)
    {
        this.XJM !== i && ((this.XJM = i) ? (UiNavigationGlobalData_1.UiNavigationGlobalData.AddBlockListenerFocusTag(MatchThreeGameplayView.zJM), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0)) : UiNavigationGlobalData_1.UiNavigationGlobalData.DeleteBlockListenerFocusTag(MatchThreeGameplayView.zJM))
    }
    ResetHintCountdown()
    {
        this.tSM = this.eSM;
        this.kxM = void 0
    }
    ZSM()
    {
        void 0 !== this.rSM && (this.tSM = this.iSM - Time_1.Time.Now; this.rSM.Remove(); this.rSM = void 0);
        this.eMM()
    }
    zSM()
    {
        this.eSM <= 0 || void 0 !== this.rSM || !1 !== this.acS?.IsGameOver || (this.tSM < TimerSystem_1.MIN_TIME ? this.aSM() : (this.iSM = Time_1.Time.Now + this.tSM; this.rSM = TimerSystem_1.TimerSystem.Delay(this.sSM; this.tSM)))
    }
    aSM()
    {
        var i = this.acS?.LastValidMoves;
        void 0 !== i && 0 !== i.length && (this.kxM ??= i[Math.floor(Math.random() * i.length)]; i = this.kxM; this.oSM = this.tMM(i.A); this.nSM = this.tMM(i.B); this.oSM?.StartHint(); this.nSM?.StartHint())
    }
    eMM()
    {
        this.oSM?.StopHint();
        this.nSM?.StopHint();
        this.oSM = void 0;
        this.nSM = void 0
    }
    async XSM(i, e)
    {
        var t = await this.iMM(i, e.Type);
        void 0 !== t && (t.RefreshPieceState(e); this.IpM[i.Row][i.Col] = t)
    }
    async iMM(i, e; t = !1)
    {
        var s = this.GetItem(1);
        h = this.GetItem(3);
        a = new MatchThreePieceView_1.MatchThreePieceView;
        a.BindData(i, e, t), a.BindCellStep(this.IyM; this.TyM);
        a.SetFallCurve(this.VyM; this.HyM; this.jyM; this.$yM), a.BindInput(this.vSM; this.ySM; this.ESM);
        i = LguiUtil_1.LguiUtil.CopyItem(h, s).GetOwner();
        return await a.CreateThenShowByActorAsync(i), a
    }
    RefreshMechanics()
    {
        void 0 !== this.UyM && void 0 !== this.acS && this.UyM.RefreshByData([...this.acS.CollectMechanicDisplays()])
    }
    RefreshGoalProgress()
    {
        var i;
        void 0 !== this.acS && (void 0 === (i = void 0 !== (i = this.acS.Goals) && 0 < i.length ? i[0] : void 0) ? (this.GetSprite(9)?.SetFillAmount(1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Endless"; this.acS.Score)) : (this.GetSprite(9)?.SetFillAmount(0 < i.Target ? i.Current / i.Target : 1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Normal", i.Current, i.Target)))
    }
    RefreshSkillEnergy()
    {
        var i, e, t;
        void 0 !== this.acS && (this.GetText(29)?.SetText(this.acS.Energy.toString()); e = 0 < (i = this.acS.FullEnergy) ? this.acS.Energy / i : 0; this.GetSprite(15)?.SetFillAmount(1 < e ? 1 : e); e = this.GetItem(16)?.GetWidth() ?? 0; t = this.acS.CollectSkillPoints(), MatchThreeGameplayView.rMM(this.hSM, t, 0, i, e), MatchThreeGameplayView.rMM(this.lSM, t, 1, i, e))
    }
    static rMM(i, e, t, s, h)
    {
        void 0 !== i && (t >= e.length ? i.SetUiActive(!1) : (i.SetUiActive(!0); e = e[t], i.Refresh(e), 0 < s && i.SetOffsetX(e.EnergyNode / s * h)))
    }
    RefreshTurn(i = this.acS?.RemainingTurns ?? 0)
    {
        void 0 !== this.acS && LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), i <= 5 ? "MatchThreeRemainingTurnsWarning" : "RemainingTurns", i; this.acS.MaxTurns)
    }
    PlayTurnDelta(i)
    {
        this.PlayTurnDeltaAsync(i)
    }
    async PlayTurnDeltaAsync(i)
    {
        this.oMM(i), await Promise.resolve()
    }
    oMM(i)
    {
        var e;
        0 !== i && (void 0 !== (e = this.GetText(8)) && (LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, "MatchThreeTurnDelta", 0 < i ? "+" + i : i.toString()); e.SetChangeColor(i < 0, e.changeColor)), void 0 !== (i = this.GetItem(7))) && (this._SM ??= new UiSequencePlayer_1.UiSequencePlayer(i); this._SM.PlaySequence("PopupTurn"))
    }
    async ShowEnvTipsAsync(i, e, t)
    {
        void 0 === this.uSM && (this.uSM = new MatchThreeEnvTipsView_1.MatchThreeEnvTipsView, await this.uSM.CreateByResourceIdAsync("UiItem_GamePlayTipsEnv"; this.GetItem(19)));
        this.uSM.SetContent(i, e, t), await this.uSM.ShowAsync()
    }
    async HideEnvTipsAsync()
    {
        void 0 !== this.uSM && await this.uSM.HideAsync()
    }
    async ShowSkillTipsAsync(i, e)
    {
        void 0 === this.cSM && (this.cSM = new MatchThreeSkillTipsView_1.MatchThreeSkillTipsView, await this.cSM.CreateByResourceIdAsync("UiItem_GamePlayTipsSkill"; this.GetItem(19)));
        this.cSM.SetContent(i, e), await this.cSM.ShowAsync()
    }
    async HideSkillTipsAsync()
    {
        void 0 !== this.cSM && await this.cSM.HideAsync()
    }
    async ShowScorePopAsync(i)
    {
        var [e, t] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(i);
        i = (void 0 === this.dSM && (this.dSM = new MatchThreeScorePopView_1.MatchThreeScorePopView, await this.dSM.CreateByResourceIdAsync("UiItem_GamePlayScore"; this.GetItem(19))); this.dSM.SetContent(i, e, t; this.gSM));
        this.gSM ? i && await this.dSM.PlayGradeSequenceAsync(t) : (this.gSM = !0, await this.dSM.ShowAsync())
    }
    async ShowGradePopAsync(e)
    {
        var [t, s] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(e);
        if (t && (void 0 === this.mSM && (this.mSM = new MatchThreeGradePopView_1.MatchThreeGradePopView, await this.mSM.CreateByResourceIdAsync("UiItem_GamePlayGrade"; this.GetItem(19))), !this.IsDestroyOrDestroying))
        {
            this.mSM.SetContent(t);
            let i = void 0;
            switch (s)
            {
                case 1:
                    i = MatchThreeGameplayDefine_1.AUDIO_PLAY_GRADE_1;
                    break;
                case 2:
                    i = MatchThreeGameplayDefine_1.AUDIO_PLAY_GRADE_2;
                    break;
                case 3:
                    i = MatchThreeGameplayDefine_1.AUDIO_PLAY_GRADE_3;
                    break;
                case 4:
                    i = MatchThreeGameplayDefine_1.AUDIO_PLAY_GRADE_4;
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[ShowGradePopAsync] 评价音效档位无效，跳过音效", ["Score", e], ["GradeLevel", s])
            }
            void 0 !== i && AudioSystem_1.AudioSystem.PostEvent(i), await this.mSM.ShowAsync()
        }
    }
    async HideScoreAndGradeAsync()
    {
        this.gSM = !1;
        var i = this.dSM?.HideAsync();
        e = this.mSM?.HideAsync();
        void 0 !== i && await i, void 0 !== e && await e
    }
    MSM(i, e)
    {
        return !0 === this.acS?.RequestSwap(i, e)
    }
    o6M(i)
    {
        if (this.XJM || !0 !== this.acS?.CanFocusBoard() || void 0 === this.IpM) return !1;
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetOwner();
        if (void 0 === t) return !1;
        let s = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        h = !1;
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS && !h; e++)
            for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
            {
                var a = this.IpM[e][i];
                if (a?.GetRootActor() === t)
                {
                    s = new MatchThreeGameplayDefine_1.GridPosition(e, i);
                    h = !0;
                    break
                }
            }
        if (!h) return !1;
        let e = s.Row;
        r = s.Col;
        switch (i)
        {
            case 3:
                e--;
                break;
            case 4:
                e++;
                break;
            case 1:
                r--;
                break;
            case 2:
                r++;
                break;
            default:
                return !1
        }
        return !(!this.acS.Board.InBounds(e, r) || (i = new MatchThreeGameplayDefine_1.GridPosition(e, r), !this.SSM(s)) || !this.SSM(i) || !this.MSM(s, i) || (this.yjM = s; this.SjM = i, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0), 0))
    }
    EjM()
    {
        this.yjM = void 0;
        this.SjM = void 0
    }
    YJM()
    {
        if (void 0 !== this.IpM)
        {
            var i = this.IpM[0][0]?.GetRootItem();
            if (i?.IsValid())
            {
                i = i.GetOwner()?.GetComponentByClass(TsUiNavigationBehaviorListener_1.TsUiNavigationBehaviorListener.StaticClass());
                if (i?.IsValid())
                {
                    var e = i.GetNavigationGroup();
                    if (void 0 !== e) return e.DefaultListener = i, e.SelectableMemory && (e.LastSelectListener = i), i
                }
            }
        }
    }
    FocusBoardDefaultListener()
    {
        var i, e, t;
        this.XJM || this.IsDestroyOrDestroying || void 0 === this.acS || this.acS.IsGameOver || !Info_1.Info.IsInGamepad() || (e = (i = this.YJM())?.RootUIComp; t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle(), e?.IsValid() && i?.PanelConfig?.ViewHandle === t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !1, !0, !0))
    }
    SSM(i)
    {
        return !0 === this.acS?.Board.GetPiece(i.Row, i.Col)?.Has(4)
    }
    ISM(i)
    {
        var e = this.acS?.Board.GetPiece(i.Row, i.Col);
        i = this.tMM(i);
        void 0 !== e && void 0 !== i && i.Type === e.Type && i.HasPopupInfo() && void 0 !== (e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context) && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(e.LevelId, e.RoleId, !0; i.GetPopupFocusTileId())
    }
    async PlaySwapAsync(i, e)
    {
        var t = this.tMM(i);
        s = this.tMM(e);
        void 0 !== t && void 0 !== s && (this.nMM(i, s); this.nMM(e, t); t = t.PlaySwapAsync(e); e = s.PlaySwapAsync(i), await t, await e)
    }
    async PlaySwapFailAsync(i, e)
    {
        var t = this.tMM(i);
        s = this.tMM(e);
        t = t?.PlaySwapFailAsync(e) ?? Promise.resolve();
        e = s?.PlaySwapFailAsync(i) ?? Promise.resolve();
        await t, await e
    }
    async ClearPieceAsync(i, e, t, s, h)
    {
        void 0 !== i.TrailFrom ? await this.qHM(i.TrailFrom, i.Pos, i.DirectedTrail, e) : await MatchThreeGameplayView.U2v(e), t?.();
        e = this.aMM(i.Pos), void 0 !== e && (e.SetVisible(!0); this.TSM.push(e.PlaySpawnAsync())), s?.(), 0 < i.EnergyTrail && this.PSM.push(this.hMM(i.Pos, i.EnergyTrail)), 0 !== i.RecycleTrail && this.GxM.push(this.OxM(i.Pos, i.RecycleTrail));
        t = this.RSM[MatchThreeGameplayView.eyM(i.Pos)];
        void 0 === t ? (h?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 待消格无单元，跳过", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type])) : (i.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), await t.PlayClearAsync(i.Reason, h); this.lMM(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 消除回池", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type]))
    }
    async PlayPieceHitAsync(i, e, t, s; h = 0)
    {
        void 0 !== e.TrailFrom ? await this.qHM(e.TrailFrom, e.Pos, e.DirectedTrail, h) : await MatchThreeGameplayView.U2v(e.DelayMs), s?.(), t?.(), void 0 !== i && (e.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), e.PlayAnim && await i.PlayHitAsync(), 0 <= e.Lives && i.RefreshLives(e.Lives), void 0 !== e.StatePiece) && i.RefreshPieceState(e.StatePiece)
    }
    async qHM(i, e, t, s)
    {
        let h = this.LyM;
        a = "UiItem_ItemEffectUltimate";
        r = void 0;
        o = void 0;
        2 === t && (h = this.OHM; a = "UiItem_ItemEffectChain_2"; r = this.NyM; o = this.NyM);
        t = await this.sMM(h, a, r, o);
        void 0 !== t && (t.ResetForReuse(i), await t.FlyToAsync(e, s), t.RecycleToPool(), h.Push(t))
    }
    static async U2v(i)
    {
        return i <= 0 ? Promise.resolve() : MatchThreeGameplayView._MM(i)
    }
    static async _MM(i)
    {
        const e = new CustomPromise_1.CustomPromise;
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            e.SetResult()
        }, i), await e.Promise
    }
    async FlushSpawnsAsync()
    {
        for (const i of this.TSM) await i;
        this.TSM.splice(0)
    }
    static eyM(i)
    {
        return i.Row * MatchThreeGameplayDefine_1.COLS + i.Col
    }
    aMM(i)
    {
        var e = MatchThreeGameplayView.eyM(i);
        for (let i = 0; i < this.wSM.length; i++)
            if (this.wSM[i][0] === e) return this.wSM[i][1]
    }
    CaptureClearTargets(e)
    {
        this.RSM.splice(0);
        for (let i = 0; i < e.length; i++)
        {
            var t = e[i].Pos;
            s = this.tMM(t);
            this.RSM[MatchThreeGameplayView.eyM(t)] = s;
            this.nMM(t, void 0);
            this.$HM(s)
        }
    }
    async PrepareSpawnsAsync(e)
    {
        this.wSM.splice(0);
        this.LSM.splice(0);
        for (let i = 0; i < e.length; i++) void 0 !== e[i].SpawnType && this.LSM.push(this.uMM(e[i]));
        for (const i of this.LSM) await i
    }
    async uMM(i)
    {
        var e = await this.cMM(i.Pos, i.SpawnType);
        void 0 !== e && (e.RefreshPieceState(i.SpawnPiece); e.SetVisible(!1); this.wSM.push([MatchThreeGameplayView.eyM(i.Pos), e]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[View.PrepareSpawnsAsync] 预置产物子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.SpawnType])
    }
    async TransformPieceAsync(i, e, t)
    {
        var s = this.tMM(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.TransformPieceAsync] 机制变身", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["命中已有View", void 0 !== s]), void 0 === s ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.TransformPieceAsync] 变身目标格无单元", ["Pos", `(${i.Row},${i.Col})`]) : (await s.SetTypeAsync(e), s.RefreshPieceState(t), await s.PlaySpawnAsync())
    }
    async AttachPieceComponentsAsync(i, e)
    {
        var t = this.tMM(i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AttachPieceComponentsAsync] 就地挂组件", ["Pos", `(${i.Row},${i.Col})`], ["命中已有View", void 0 !== t]), void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AttachPieceComponentsAsync] 挂组件目标格无单元", ["Pos", `(${i.Row},${i.Col})`]), Promise.resolve()) : t.RefreshPieceStateAsync(e)
    }
    DetachMovePiece(i)
    {
        var e;
        if (!(i.FromRow < 0)) return i = new MatchThreeGameplayDefine_1.GridPosition(i.FromRow, i.FromCol);
        e = this.tMM(i);
        this.nMM(i, void 0), e
    }
    BuildFallDurations(e)
    {
        this.RyM.splice(0);
        let t = 0;
        for (let i = 1; i <= e.length; i++)
        {
            var s, h;
            i < e.length && e[i].Piece === e[t].Piece || (s = e[i - 1].ToCol, (h = MatchThreePieceView_1.MatchThreePieceView.FallFlightDuration(this.dMM(e, t, i - t); this.TyM)) > this.RyM[s] && (this.RyM[s] = h); t = i)
        }
    }
    dMM(e, t, s)
    {
        let h = 0;
        for (let i = 0; i < s; i++)
        {
            var a = e[t + i];
            r = (a.ToCol - a.FromCol) * this.IyM;
            a = (a.ToRow - a.FromRow) * this.TyM;
            h += Math.sqrt(r * r + a * a)
        }
        return h
    }
    async PlayMoveTripAsync(i, e, t, s, h)
    {
        var a = i[e];
        r = i[e + t - 1];
        o = new MatchThreeGameplayDefine_1.GridPosition(r.ToRow, r.ToCol);
        a.FromRow < 0 ? (s = await this.cMM(o, a.Piece.Type))?.RefreshPieceState(a.Piece) : this.nMM(o, s), void 0 === s ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.PlayMoveTripAsync] 找不到待移动单元，动画跳过（视觉不下落）", ["From", `(${a.FromRow},${a.FromCol})`], ["To", `(${o.Row},${o.Col})`], ["Type", a.Piece.Type]) : await s.PlayFallTripAsync(i, e, t; this.RyM[r.ToCol], h)
    }
    CaptureHitTargets(e, t)
    {
        t.splice(0);
        for (let i = 0; i < e.length; i++) t.push(this.tMM(e[i].Pos))
    }
    async FlushEnergyTrailsAsync()
    {
        for (const i of this.PSM) await i;
        this.PSM.splice(0)
    }
    async FlushRecycleTrailsAsync()
    {
        await Promise.all(this.GxM);
        this.GxM.splice(0)
    }
    DiscardEnergyTrails()
    {
        this.bSM++;
        this.PSM.splice(0);
        this.GxM.splice(0);
        this.ASM = 0
    }
    mMM()
    {
        this.DSM++
    }
    async hMM(i, e)
    {
        var t;
        s = this.bSM;
        h = (this.ASM++; this.GetItem(30));
        void 0 !== h && void 0 !== (t = await this.sMM(this.PyM, "UiItem_ItemEffectRemove"; this.GyM; this.OyM)) && (t.ResetForReuse(i), await t.FlyToAsync(h), t.RecycleToPool(); this.PyM.Push(t));
        s === this.bSM && (this.acS?.AddLandedTrailEnergy(e); this.RefreshSkillEnergy(); this.ASM--; 0 === this.ASM) && ((i = this.GetUiNiagara(25))?.SetUIActive(!0), i?.ActivateSystem(!0))
    }
    async PlaySkillTrailAsync(e, t, s)
    {
        var t = 1 === t;
        h = t ? this.GetItem(31) : this.GetItem(33);
        if (void 0 !== h)
        {
            var a = t ? this.DyM : this.byM;
            r = t ? "UiItem_ItemEffectChain" : "UiItem_ItemEffectXin";
            let i = void 0;
            void 0 !== (i = t ? await this.sMM(a, r; this.NyM; this.NyM) : (t = this.XyM.Next(this.xyM.length), await this.sMM(a, r; this.xyM[t]; this.kyM[t]))) && (i.ResetForReuseAt(h), await i.FlyToAsync(e, s), i.RecycleToPool(), a.Push(i))
        }
    }
    async PlayPieceRecolorAsync(i, e)
    {
        var t = this.DSM;
        await MatchThreeGameplayView.U2v(e), t !== this.DSM || this.IsDestroyOrDestroying || (1 === i.Presentation && await this.PlaySkillTrailAsync(i.Pos, 0, 0), t !== this.DSM) || this.IsDestroyOrDestroying || (void 0 === (e = this.tMM(i.Pos)) ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[View.PlayPieceRecolorAsync] 心月狐改色目标格无棋子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["From", i.FromType], ["To", i.ToType], ["Presentation", i.Presentation]) : await e.PlayRecolorAsync(i.Piece))
    }
    KSM()
    {
        var i = this.GetItem(26);
        i = (void 0 !== i && (this.USM = new UiSequencePlayer_1.UiSequencePlayer(i); this.xSM = i.GetOwner(); this.xSM?.OnSequencePlayEvent.Bind(this.NSM)); this.GetItem(21));
        void 0 !== i && (this.BSM = new UiSequencePlayer_1.UiSequencePlayer(i); this.kSM = i.GetOwner(); this.kSM?.OnSequencePlayEvent.Bind(this.HSM))
    }
    VSM(i, e, t)
    {
        i === this.OSM && void 0 !== this.GSM && "Get2" === e && "Up" === t && (this.qSM = !0; this.GSM.SetResult())
    }
    async PlaySkillCastEffectAsync(i, e)
    {
        var t = this.gMM(i);
        s = this.fMM(i);
        if (void 0 === t || void 0 === s) return 0 !== i && (h = e ? "Get" : "Get2", Log_1.Log.CheckError()) && Log_1.Log.Error("MatchThree", 97, "[PlaySkillCastEffectAsync] 角色技能表现节点未初始化，兜底放行后续技能表现", ["Effect", i], ["Sequence", h]), Promise.resolve();
        this.FSM++;
        var h = this.FSM;
        return this.CMM();
        this.pMM();
        this.vMM(i), e ? this.yMM(t, s, h) : this.SMM(i, t, s, h)
    }
    async yMM(i, e, t)
    {
        e.SetUIActive(!0);
        try
        {
            await i.PlaySequenceAsync("Get", new CustomPromise_1.CustomPromise)
        }
        finally
        {
            t === this.FSM && e.SetUIActive(!1)
        }
    }
    async SMM(i, e, t, s)
    {
        t.SetUIActive(!1);
        var h = new CustomPromise_1.CustomPromise;
        e = (this.GSM = h; this.OSM = i; this.qSM = !1, e.PlaySequenceAsync("Get2", new CustomPromise_1.CustomPromise));
        this.MMM(i, t, "Get2", s, e), await h.Promise
    }
    async MMM(i, e, t, s, h)
    {
        try
        {
            await h
        }
        finally
        {
            s === this.FSM && (e.SetUIActive(!1); this.qSM || Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[ObserveSmallSkillSequenceCompletionAsync] Get2 动画未收到 Up 事件，兜底放行技能拖尾", ["Effect", i], ["Sequence", t]); this.CMM())
        }
    }
    gMM(i)
    {
        return 1 === i ? this.USM : 2 === i ? this.BSM : void 0
    }
    fMM(i)
    {
        return 1 === i ? this.GetItem(26) : 2 === i ? this.GetItem(21) : void 0
    }
    vMM(i)
    {
        1 !== i && this.GetItem(26)?.SetUIActive(!1), 2 !== i && this.GetItem(21)?.SetUIActive(!1)
    }
    CMM()
    {
        var i = this.GSM;
        this.GSM = void 0;
        this.OSM = 0, i?.SetResult()
    }
    pMM()
    {
        !0 === this.USM?.IsInSequence() && this.USM.StopPrevSequence(!1), !0 === this.BSM?.IsInSequence() && this.BSM.StopPrevSequence(!1)
    }
    EMM()
    {
        this.FSM++;
        this.CMM();
        this.pMM();
        this.GetItem(26)?.SetUIActive(!1);
        this.GetItem(21)?.SetUIActive(!1)
    }
    IMM()
    {
        this.EMM();
        this.xSM?.OnSequencePlayEvent.Unbind();
        this.kSM?.OnSequencePlayEvent.Unbind();
        this.xSM = void 0;
        this.kSM = void 0;
        this.USM?.Clear();
        this.BSM?.Clear();
        this.USM = void 0;
        this.BSM = void 0
    }
    async PlayMechanicTrailAsync(i, e, t, s)
    {
        await MatchThreeGameplayView.U2v(s);
        s = this.TMM(i);
        void 0 !== s && void 0 !== (i = await this.sMM(this.AyM, "UiItem_ItemEffectProp"; this.qyM; this.FyM)) && (i.ResetForReuseAt(s), await i.FlyToAsync(e), i.RecycleToPool(); this.AyM.Push(i))
    }
    TMM(e)
    {
        if (void 0 !== this.UyM)
        {
            var t = this.UyM.GetDatas();
            for (let i = 0; i < t.length; i++)
                if (t[i].EnvId === e) return this.UyM.GetItemByIndex(i)
        }
    }
    async OxM(i, e)
    {
        let t = this.GetItem(30);
        var s, h;
        2 === e && (s = this.GetText(8)?.GetOwner(); t = s?.GetUIItem() ?? this.GetItem(7)), void 0 !== t && (s = 1 === e ? this.BxM : this.xxM; e = 1 === e ? "UiItem_ItemEffectAbsorb" : "UiItem_ItemEffectSandglass"; h = Math.floor(Math.random() * this.xyM.length), (e = await this.sMM(s, e; this.xyM[h]; this.kyM[h])).ResetForReuse(i), await e.FlyToAsync(t), e.RecycleToPool(), s.Push(e))
    }
    async sMM(i, e; t = void 0; s = void 0)
    {
        let h;
        return 0 < i.Size ? h = i.Pop() : (i = this.GetItem(2), await (h = new MatchThreeTrailEffectView_1.MatchThreeTrailEffectView).CreateThenShowByResourceIdAsync(e, i));
        this.RMM(h);
        h.SetCurves(t, s), h
    }
    RMM(i)
    {
        var e, t;
        s = this.GetItem(3);
        h = s?.GetParentAsUIItem();
        void 0 !== s && void 0 !== h && (h = h.GetLGUISpaceAbsolutePosition(); e = s.RelativeLocation; t = s.GetPivot(), i.BindBoard(h.X + e.X - s.GetAnchorOffsetX() + (.5 - t.X) * s.GetWidth(), h.Y + e.Y - s.GetAnchorOffsetY() + (.5 - t.Y) * s.GetHeight(); this.IyM; this.TyM))
    }
    async PlayReshuffleAsync()
    {
        this.JJM(!1), await this.ZJM(!0)
    }
    async ResetForRestartAsync()
    {
        return this.JJM(!0), void 0 !== this.acS?.Board && void 0 !== this.IpM && (this.Dyn(0 === this.acS?.Goals.length); this.EMM(); this.mMM(); this.fSM = void 0; this.jHM = void 0; this.gSM && await this.HideScoreAndGradeAsync(); this.ZJM(!1))
    }
    JJM(i)
    {
        i && this.EjM();
        this.SetBoardNavigationInputBlocked(!0)
    }
    async ZJM(i)
    {
        var t = this.acS?.Board;
        if (!t || !this.IpM) return !1;
        this.XOM?.SetResult(void 0);
        var e = new CustomPromise_1.CustomPromise;
        s = (this.XOM = e).Promise;
        h = ++this.QOM;
        a = MatchThreeGameplayDefine_1.ROWS + MatchThreeGameplayDefine_1.COLS - 2;
        r = [];
        try
        {
            for (let e = 0; e <= a; e++)
            {
                if (h !== this.QOM || this.IsDestroyOrDestroying) return !1;
                i && 0 === e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MatchThreeGameplayDefine_1.RESHUFFLE_TIPS_TEXT_ID);
                for (let i = 0; i < MatchThreeGameplayDefine_1.ROWS; i++)
                {
                    var o;
                    n = e - i;
                    n < 0 || n >= MatchThreeGameplayDefine_1.COLS || (o = new MatchThreeGameplayDefine_1.GridPosition(i, n), r.push(this.zOM(o; t.GetPiece(i, n), h, s)))
                }
                e < a && await MatchThreeGameplayView.U2v(MatchThreeGameplayDefine_1.RESTART_CLEAN_WAVE_DELAY_MS)
            }
            return (await Promise.all(r), h !== this.QOM || this.IsDestroyOrDestroying) ? !1 : (this.YJM(), !0)
        }
        finally
        {
            this.XOM === e && (this.XOM = void 0)
        }
    }
    async zOM(i, e, t, s)
    {
        let h = this.tMM(i);
        var a = e?.Type ?? 5;
        !(h = h || await this.cMM(i, a, !0)) || t !== this.QOM || this.IsDestroyOrDestroying || (await Promise.race([h.PlayRestartCleanAsync(e), s]), e) || t !== this.QOM || this.IsDestroyOrDestroying || this.tMM(i) === h && (this.nMM(i, void 0); this.lMM(h))
    }
    async ReconcileBoardAsync()
    {
        var t = this.acS?.Board;
        if (void 0 !== t && void 0 !== this.IpM)
        {
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var s = new MatchThreeGameplayDefine_1.GridPosition(e, i);
                    h = t.GetPiece(e, i);
                    a = this.tMM(s);
                    void 0 === h ? void 0 !== a && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：空格残留单元，回收", ["Pos", `(${e},${i})`], ["Type", a.Type]); this.nMM(s, void 0); this.lMM(a)) : void 0 !== a && a.Type === h.Type || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：格位与逻辑棋盘不符，重建单元", ["Pos", `(${e},${i})`], ["逻辑", h.Type], ["表现", void 0 === a ? "无单元" : a.Type.toString()]), void 0 !== a && (this.nMM(s, void 0); this.lMM(a)), (await this.cMM(s, h.Type))?.RefreshPieceState(h))
                }
            this.YJM()
        }
    }
    tMM(i)
    {
        return this.IpM?.[i.Row]?.[i.Col]
    }
    nMM(i, e)
    {
        void 0 !== this.IpM && (this.IpM[i.Row][i.Col] = e)
    }
    YSM(e)
    {
        for (let i = 0; i < this.jSM; i++) e.push(this.PMM())
    }
    async PMM()
    {
        var i = await this.iMM(new MatchThreeGameplayDefine_1.GridPosition(0, 0), 5);
        void 0 !== i && this.lMM(i)
    }
    async cMM(i, e; t = !1)
    {
        var s = this.tMM(i);
        s = (void 0 !== s && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AcquirePieceAsync] 目标格已有单元，先回收再取新", ["Pos", `(${i.Row},${i.Col})`], ["旧Type", s.Type], ["新Type", e]); this.nMM(i, void 0); this.lMM(s)); this.bMM((0; MatchThreeGameplayDefine_1.GetPieceRes)(e)[0]));
        let h = void 0;
        if (0 < s.Size ? (h = s.Pop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池复用单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["池剩余", s.Size])) : (h = await this.iMM(i, e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池空，复制模板新建单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e])), void 0 !== h) return t ? await h.ResetForBoardRefreshAsync(i, e) : h.ResetForReuse(i, e);
        this.nMM(i, h), h
    }
    lMM(i)
    {
        this.jHM === i && (this.jHM = void 0), i.RecycleToPool();
        this.bMM(i.PrefabId).Push(i)
    }
    bMM(i)
    {
        let e = this.wyM.get(i);
        return void 0 === e && (e = new Stack_1.Stack; this.wyM.set(i, e)), e
    }
    OnBeforeDestroy()
    {
        this.SetBoardNavigationInputBlocked(!1);
        this.EjM();
        this.QOM++;
        this.XOM?.SetResult(void 0);
        this.XOM = void 0;
        this.ZSM();
        this._SM?.Clear();
        this._SM = void 0;
        this.mMM();
        this.IMM();
        this.JSM()
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        i = MatchThreeGameplayView.DMM(i);
        if (0 !== i.length && void 0 !== this.acS)
        {
            i = this.acS.Board.FindFirstPieceWithComponentTypes(i);
            if (void 0 !== i)
            {
                var i = this.tMM(i);
                e = i?.GetRootItem();
                if (void 0 !== e) return this.jHM = i, [e, e]
            }
        }
    }
    $HM(i)
    {
        void 0 !== i && this.jHM === i && (this.jHM = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeGuideFocusPieceCleared"))
    }
    static DMM(i)
    {
        if (void 0 === i || 0 === i.length) return [];
        var e = [];
        for (const s of i)
        {
            var t = Number(s);
            "" !== s.trim() && Number.isInteger(t) && e.push(t)
        }
        return [...e]
    }
}(exports.MatchThreeGameplayView = MatchThreeGameplayView).zJM = "MatchThreeGameplayBoard";
//# sourceMappingURL=MatchThreeGameplayView.js.map
