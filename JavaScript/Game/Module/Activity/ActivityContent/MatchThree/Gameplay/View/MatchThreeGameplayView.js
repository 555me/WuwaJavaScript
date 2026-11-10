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
        this.WlS = void 0;
        this.Qyi = void 0;
        this.SnM = void 0;
        this.SaM = 0;
        this.MaM = 0;
        this.EaM = [];
        this.IaM = new Map;
        this.TaM = new Stack_1.Stack;
        this.RaM = new Stack_1.Stack;
        this.waM = new Stack_1.Stack;
        this.LaM = new Stack_1.Stack;
        this.DUM = new Stack_1.Stack;
        this.PaM = new Stack_1.Stack;
        this.byM = new Stack_1.Stack;
        this.DyM = new Stack_1.Stack;
        this.baM = void 0;
        this.AaM = [];
        this.UaM = [];
        this.BaM = void 0;
        this.xaM = void 0;
        this.kaM = void 0;
        this.GaM = void 0;
        this.OaM = void 0;
        this.qaM = void 0;
        this.FaM = 0;
        this.NaM = 1;
        this.VaM = 1;
        this.I5t = () =>
        {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(567);
            i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () =>
            {
                ControllerHolder_1.ControllerHolder.MatchThreeController.Restart()
            }), i.FunctionMap.set(2, () => this.WlS?.HandleExitConfirmed()), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        };
        this.fFo = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MatchThreeDefine_1.MATCH_THREE_GAMEPLAY_HELP_ID)
        };
        this.HaM = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenRoleInfo(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0)
        };
        this.jaM = () =>
        {
            var i = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
            void 0 !== i && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(i.LevelId, i.RoleId)
        };
        this.$aM = ["idle", "start"];
        this.WaM = new GameRandom_1.GameRandom(Date.now());
        this.KaM = void 0;
        this.QaM = !1;
        this.XaM = i =>
        {
            void 0 !== i && (i = this.KaM; this.KaM = void 0, i?.SetResult(); this.YaM())
        };
        this.QqM = !1;
        this.zaM = 0;
        this.JaM = 0;
        this.ZaM = 0;
        this.ehM = void 0;
        this.thM = void 0;
        this.ihM = void 0;
        this.AyM = void 0;
        this.rhM = i =>
        {
            this.ehM = void 0;
            this.JaM = 0;
            this.ohM()
        };
        this.nhM = void 0;
        this.shM = void 0;
        this.ahM = void 0;
        this.hhM = void 0;
        this.lhM = void 0;
        this._hM = void 0;
        this.uhM = void 0;
        this.chM = !1;
        this.xbM = i =>
        {
            this.kbM(i)
        };
        this.dBM = void 0;
        this.mBM = void 0;
        this.gBM = () =>
        {
            var i = this.dBM;
            e = this.mBM;
            this.fBM(), void 0 === i || void 0 === e || void 0 === this.WlS || this.WlS.IsGameOver || void 0 === this.SnM || (e = this.WlS.LastSwapAccepted ? e : i, (i = this.JhM(e)?.GetRootItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0))
        };
        this.lqt = (i, e) =>
        {
            Info_1.Info.IsInGamepad() && !0 === this.WlS?.CanFocusBoard() && this.FocusBoardDefaultListener()
        };
        this.dhM = void 0;
        this.mhM = 0;
        this.ghM = 0;
        this.fhM = i =>
        {
            this.dhM = i;
            this.mhM = Time_1.Time.Now
        };
        this.ChM = i =>
        {
            var e;
            void 0 !== this.dhM && (e = this.dhM, i.Row !== e.Row || i.Col !== e.Col) && (this.dhM = void 0, Math.abs(i.Row - e.Row) + Math.abs(i.Col - e.Col) === 1 && this.phM(e) && this.phM(i)) && this.vhM(e, i)
        };
        this.yhM = () =>
        {
            var i;
            void 0 !== this.dhM && (i = this.dhM; this.dhM = void 0, Time_1.Time.Now - this.mhM <= this.ghM) && this.ShM(i)
        };
        this.MhM = [];
        this.EhM = [];
        this.IhM = [];
        this.ThM = [];
        this.RhM = [];
        this.UyM = [];
        this.whM = 0;
        this.LhM = 0;
        this.PhM = 0;
        this.bhM = void 0;
        this.DhM = void 0;
        this.AhM = void 0;
        this.UhM = void 0;
        this.BhM = void 0;
        this.xhM = 0;
        this.khM = !1;
        this.GhM = 0;
        this.OhM = (i, e) =>
        {
            this.qhM(1, i, e)
        };
        this.FhM = (i, e) =>
        {
            this.qhM(2, i, e)
        };
        this.HIM = 0;
        this.jIM = void 0;
        this.NhM = MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * 2;
        this.kUM = void 0
    }
    async VhM()
    {
        var i = await Promise.all([MatchThreeGameplayView.FJC("Cure_CharacterX"), MatchThreeGameplayView.FJC("Cure_CharacterY"), MatchThreeGameplayView.FJC("Cure_CharacterX_2"), MatchThreeGameplayView.FJC("Cure_CharacterY_2"), MatchThreeGameplayView.FJC("Cure_energyX"), MatchThreeGameplayView.FJC("Cure_energyY"), MatchThreeGameplayView.FJC("Cure_ItemX"), MatchThreeGameplayView.FJC("Cure_ItemY"), MatchThreeGameplayView.FJC("Cure_Xian")]);
        this.AaM[0] = i[0];
        this.UaM[0] = i[1];
        this.AaM[1] = i[2];
        this.UaM[1] = i[3];
        this.BaM = i[4];
        this.xaM = i[5];
        this.kaM = i[6];
        this.GaM = i[7];
        this.OaM = i[8];
        this.qaM = await MatchThreeGameplayView.FJC("Cure_Array");
        this.HhM()
    }
    HhM()
    {
        this.FaM = 0;
        this.NaM = 1;
        this.VaM = 1;
        var e = this.qaM?.FloatCurve.Keys;
        t = e?.Num() ?? 0;
        if (void 0 !== e && 0 !== t)
        {
            var i = e.Get(t - 1).Time;
            s = e.Get(0).Time;
            if (!(i <= 0 || i <= s))
            {
                this.FaM = s < 0 ? 0 : s;
                this.VaM = i;
                this.NaM = i;
                for (let i = 0; i < t; i++)
                {
                    var h = e.Get(i);
                    if (1 <= h.Value)
                    {
                        this.NaM = h.Time;
                        break
                    }
                }
                this.NaM <= this.FaM && (this.NaM = i)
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
this.HaM], [24;
this.jaM]]
    }
    OnBeforeCreate()
    {
        this.WlS = this.OpenParam;
        this.WlS?.BindView(this)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.xbM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.gBM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.xbM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.gBM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    async OnBeforeStartAsync()
    {
        this.GbM();
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetHelpBtnActive(!0);
        this.Qyi.SetHelpCallBack(this.fFo);
        this.jhM();
        this.SetRayMaskActive(!1);
        this.GetItem(21)?.SetUIActive(!1);
        this.GetItem(26)?.SetUIActive(!1);
        var i = this.C3v();
        e = this.VhM();
        t = (this.$hM(); this.RefreshGoalProgress(); this.RefreshTurn(); this.nhM = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(17)); this.shM = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(18)); this.RefreshSkillEnergy(); this.WlS?.Board);
        if (void 0 === t) await Promise.all([i, e]);
        else
        {
            var s = this.GetItem(3);
            s = (void 0 !== s && (s.SetUIActive(!1); this.SaM = s.GetWidth() + MatchThreeGameplayDefine_1.CELL_GAP_X; this.MaM = s.GetHeight() + MatchThreeGameplayDefine_1.CELL_GAP_Y), ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0);
            s = (this.ghM = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.PointerDownTimeThreshold ?? 500; this.zaM = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.ValidMoveTimeThreshold ?? 7e3; this.ResetHintCountdown(); this.GetLayoutBase(4));
            h = (void 0 !== s && (this.baM = new GenericLayout_1.GenericLayout(s, () => new MatchThreeMechanicItemView_1.MatchThreeMechanicItemView; this.GetItem(5)?.GetOwner()); this.RefreshMechanics()); this.SnM = Array.from(new Array(MatchThreeGameplayDefine_1.ROWS), () => new Array(MatchThreeGameplayDefine_1.COLS)), await e, [i]);
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var a = t.GetPiece(e, i);
                    void 0 !== a && h.push(this.WhM(new MatchThreeGameplayDefine_1.GridPosition(e, i), a))
                }
            this.KhM(h), await Promise.all(h);
            this.XqM();
            this.QhM()
        }
    }
    GbM()
    {
        var i = this.GetUiNiagara(25);
        i?.SetUIActive(!1), i?.DeactivateSystem()
    }
    OnAfterPlayStartSequence()
    {
        this.ShowTargetPop() || this.WlS?.TryPlayInitialGuideThenMechanicTipsAsync()
    }
    ShowTargetPop()
    {
        var i;
        return void 0 !== this.WlS && (i = new MatchThreeTargetPopView_1.MatchThreeTargetPopParam(this.WlS.Goals, () =>
        {
            this.WlS?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), UiManager_1.UiManager.OpenView("MatchThreeTargetPopView", i; i =>
        {
            i || this.WlS?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), !0)
    }
    async C3v()
    {
        var i, e, t;
        s = MatchThreeConfig_1.MatchThreeConfig.GetRoleConfig(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0);
        void 0 !== s && ((i = s.Name) && this.GetText(13)?.ShowTextNew(i); i = this.GetSpine(12); e = s.SpineAtlasPath; s = s.SpineSkeletonDataPath, void 0 !== i) && e && s && (await this.SetSpineAssetByPath(e, s, i), void 0 !== (t = this.GetSpine(23)) && await this.SetSpineAssetByPath(e, s, t), i.AnimationComplete.Add(this.XaM); this.QaM = !0; this.YaM())
    }
    $hM()
    {
        var i = this.WlS?.Goals;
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
    YaM()
    {
        this.XZa(this.$aM[this.WaM.Next(this.$aM.length)])
    }
    XZa(i)
    {
        this.GetSpine(12)?.SetAnimation(0, i, !1);
        this.GetSpine(23)?.SetAnimation(0, i, !1)
    }
    async PlayRoleSkillAnimAsync(i)
    {
        var e = this.GetSpine(12);
        return this.QaM && void 0 !== e ? (e = this.KaM; this.KaM = void 0, e?.SetResult(); this.XZa(i ? "skill2" : "skill1"); this.KaM = new CustomPromise_1.CustomPromise; this.KaM.Promise) : Promise.resolve()
    }
    XhM()
    {
        this.QaM && (this.GetSpine(12)?.AnimationComplete.Remove(this.XaM); this.QaM = !1);
        var i = this.KaM;
        this.KaM = void 0, i?.SetResult()
    }
    SetRayMaskActive(i)
    {
        this.GetItem(22)?.SetUIActive(i), i ? this.YhM() : this.QhM()
    }
    SetBoardNavigationInputBlocked(i)
    {
        this.QqM !== i && ((this.QqM = i) ? (UiNavigationGlobalData_1.UiNavigationGlobalData.AddBlockListenerFocusTag(MatchThreeGameplayView.YqM), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0)) : UiNavigationGlobalData_1.UiNavigationGlobalData.DeleteBlockListenerFocusTag(MatchThreeGameplayView.YqM))
    }
    ResetHintCountdown()
    {
        this.JaM = this.zaM;
        this.AyM = void 0
    }
    YhM()
    {
        void 0 !== this.ehM && (this.JaM = this.ZaM - Time_1.Time.Now; this.ehM.Remove(); this.ehM = void 0);
        this.zhM()
    }
    QhM()
    {
        this.zaM <= 0 || void 0 !== this.ehM || !1 !== this.WlS?.IsGameOver || (this.JaM < TimerSystem_1.MIN_TIME ? this.ohM() : (this.ZaM = Time_1.Time.Now + this.JaM; this.ehM = TimerSystem_1.TimerSystem.Delay(this.rhM; this.JaM)))
    }
    ohM()
    {
        var i = this.WlS?.LastValidMoves;
        void 0 !== i && 0 !== i.length && (this.AyM ??= i[Math.floor(Math.random() * i.length)]; i = this.AyM; this.thM = this.JhM(i.A); this.ihM = this.JhM(i.B); this.thM?.StartHint(); this.ihM?.StartHint())
    }
    zhM()
    {
        this.thM?.StopHint();
        this.ihM?.StopHint();
        this.thM = void 0;
        this.ihM = void 0
    }
    async WhM(i, e)
    {
        var t = await this.ZhM(i, e.Type);
        void 0 !== t && (t.RefreshPieceState(e); this.SnM[i.Row][i.Col] = t)
    }
    async ZhM(i, e; t = !1)
    {
        var s = this.GetItem(1);
        h = this.GetItem(3);
        a = new MatchThreePieceView_1.MatchThreePieceView;
        a.BindData(i, e, t), a.BindCellStep(this.SaM; this.MaM);
        a.SetFallCurve(this.qaM; this.FaM; this.NaM; this.VaM), a.BindInput(this.fhM; this.ChM; this.yhM);
        i = LguiUtil_1.LguiUtil.CopyItem(h, s).GetOwner();
        return await a.CreateThenShowByActorAsync(i), a
    }
    RefreshMechanics()
    {
        void 0 !== this.baM && void 0 !== this.WlS && this.baM.RefreshByData([...this.WlS.CollectMechanicDisplays()])
    }
    RefreshGoalProgress()
    {
        var i;
        void 0 !== this.WlS && (void 0 === (i = void 0 !== (i = this.WlS.Goals) && 0 < i.length ? i[0] : void 0) ? (this.GetSprite(9)?.SetFillAmount(1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Endless"; this.WlS.Score)) : (this.GetSprite(9)?.SetFillAmount(0 < i.Target ? i.Current / i.Target : 1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Normal", i.Current, i.Target)))
    }
    RefreshSkillEnergy()
    {
        var i, e, t;
        void 0 !== this.WlS && (this.GetText(29)?.SetText(this.WlS.Energy.toString()); e = 0 < (i = this.WlS.FullEnergy) ? this.WlS.Energy / i : 0; this.GetSprite(15)?.SetFillAmount(1 < e ? 1 : e); e = this.GetItem(16)?.GetWidth() ?? 0; t = this.WlS.CollectSkillPoints(), MatchThreeGameplayView.elM(this.nhM, t, 0, i, e), MatchThreeGameplayView.elM(this.shM, t, 1, i, e))
    }
    static elM(i, e, t, s, h)
    {
        void 0 !== i && (t >= e.length ? i.SetUiActive(!1) : (i.SetUiActive(!0); e = e[t], i.Refresh(e), 0 < s && i.SetOffsetX(e.EnergyNode / s * h)))
    }
    RefreshTurn(i = this.WlS?.RemainingTurns ?? 0)
    {
        void 0 !== this.WlS && LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), i <= 5 ? "MatchThreeRemainingTurnsWarning" : "RemainingTurns", i; this.WlS.MaxTurns)
    }
    PlayTurnDelta(i)
    {
        this.PlayTurnDeltaAsync(i)
    }
    async PlayTurnDeltaAsync(i)
    {
        this.tlM(i), await Promise.resolve()
    }
    tlM(i)
    {
        var e;
        0 !== i && (void 0 !== (e = this.GetText(8)) && (LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, "MatchThreeTurnDelta", 0 < i ? "+" + i : i.toString()); e.SetChangeColor(i < 0, e.changeColor)), void 0 !== (i = this.GetItem(7))) && (this.ahM ??= new UiSequencePlayer_1.UiSequencePlayer(i); this.ahM.PlaySequence("PopupTurn"))
    }
    async ShowEnvTipsAsync(i, e, t)
    {
        void 0 === this.hhM && (this.hhM = new MatchThreeEnvTipsView_1.MatchThreeEnvTipsView, await this.hhM.CreateByResourceIdAsync("UiItem_GamePlayTipsEnv"; this.GetItem(19)));
        this.hhM.SetContent(i, e, t), await this.hhM.ShowAsync()
    }
    async HideEnvTipsAsync()
    {
        void 0 !== this.hhM && await this.hhM.HideAsync()
    }
    async ShowSkillTipsAsync(i, e)
    {
        void 0 === this.lhM && (this.lhM = new MatchThreeSkillTipsView_1.MatchThreeSkillTipsView, await this.lhM.CreateByResourceIdAsync("UiItem_GamePlayTipsSkill"; this.GetItem(19)));
        this.lhM.SetContent(i, e), await this.lhM.ShowAsync()
    }
    async HideSkillTipsAsync()
    {
        void 0 !== this.lhM && await this.lhM.HideAsync()
    }
    async ShowScorePopAsync(i)
    {
        var [e, t] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(i);
        i = (void 0 === this._hM && (this._hM = new MatchThreeScorePopView_1.MatchThreeScorePopView, await this._hM.CreateByResourceIdAsync("UiItem_GamePlayScore"; this.GetItem(19))); this._hM.SetContent(i, e, t; this.chM));
        this.chM ? i && await this._hM.PlayGradeSequenceAsync(t) : (this.chM = !0, await this._hM.ShowAsync())
    }
    async ShowGradePopAsync(e)
    {
        var [t, s] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(e);
        if (t && (void 0 === this.uhM && (this.uhM = new MatchThreeGradePopView_1.MatchThreeGradePopView, await this.uhM.CreateByResourceIdAsync("UiItem_GamePlayGrade"; this.GetItem(19))), !this.IsDestroyOrDestroying))
        {
            this.uhM.SetContent(t);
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
            void 0 !== i && AudioSystem_1.AudioSystem.PostEvent(i), await this.uhM.ShowAsync()
        }
    }
    async HideScoreAndGradeAsync()
    {
        this.chM = !1;
        var i = this._hM?.HideAsync();
        e = this.uhM?.HideAsync();
        void 0 !== i && await i, void 0 !== e && await e
    }
    vhM(i, e)
    {
        return !0 === this.WlS?.RequestSwap(i, e)
    }
    kbM(i)
    {
        if (this.QqM || !0 !== this.WlS?.CanFocusBoard() || void 0 === this.SnM) return !1;
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetOwner();
        if (void 0 === t) return !1;
        let s = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        h = !1;
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS && !h; e++)
            for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
            {
                var a = this.SnM[e][i];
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
        return !(!this.WlS.Board.InBounds(e, r) || (i = new MatchThreeGameplayDefine_1.GridPosition(e, r), !this.phM(s)) || !this.phM(i) || !this.vhM(s, i) || (this.dBM = s; this.mBM = i, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0), 0))
    }
    fBM()
    {
        this.dBM = void 0;
        this.mBM = void 0
    }
    XqM()
    {
        if (void 0 !== this.SnM)
        {
            var i = this.SnM[0][0]?.GetRootItem();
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
        this.QqM || this.IsDestroyOrDestroying || void 0 === this.WlS || this.WlS.IsGameOver || !Info_1.Info.IsInGamepad() || (e = (i = this.XqM())?.RootUIComp; t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle(), e?.IsValid() && i?.PanelConfig?.ViewHandle === t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !1, !0, !0))
    }
    phM(i)
    {
        return !0 === this.WlS?.Board.GetPiece(i.Row, i.Col)?.Has(4)
    }
    ShM(i)
    {
        var e = this.WlS?.Board.GetPiece(i.Row, i.Col);
        i = this.JhM(i);
        void 0 !== e && void 0 !== i && i.Type === e.Type && i.HasPopupInfo() && void 0 !== (e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context) && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(e.LevelId, e.RoleId, !0; i.GetPopupFocusTileId())
    }
    async PlaySwapAsync(i, e)
    {
        var t = this.JhM(i);
        s = this.JhM(e);
        void 0 !== t && void 0 !== s && (this.ilM(i, s); this.ilM(e, t); t = t.PlaySwapAsync(e); e = s.PlaySwapAsync(i), await t, await e)
    }
    async PlaySwapFailAsync(i, e)
    {
        var t = this.JhM(i);
        s = this.JhM(e);
        t = t?.PlaySwapFailAsync(e) ?? Promise.resolve();
        e = s?.PlaySwapFailAsync(i) ?? Promise.resolve();
        await t, await e
    }
    async ClearPieceAsync(i, e, t, s, h)
    {
        void 0 !== i.TrailFrom ? await this.AUM(i.TrailFrom, i.Pos, i.DirectedTrail, e) : await MatchThreeGameplayView.U2v(e), t?.();
        e = this.olM(i.Pos), void 0 !== e && (e.SetVisible(!0); this.MhM.push(e.PlaySpawnAsync())), s?.(), 0 < i.EnergyTrail && this.RhM.push(this.nlM(i.Pos, i.EnergyTrail)), 0 !== i.RecycleTrail && this.UyM.push(this.ByM(i.Pos, i.RecycleTrail));
        t = this.EhM[MatchThreeGameplayView.zsM(i.Pos)];
        void 0 === t ? (h?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 待消格无单元，跳过", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type])) : (i.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), await t.PlayClearAsync(i.Reason, h); this.slM(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 消除回池", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type]))
    }
    async PlayPieceHitAsync(i, e, t, s; h = 0)
    {
        void 0 !== e.TrailFrom ? await this.AUM(e.TrailFrom, e.Pos, e.DirectedTrail, h) : await MatchThreeGameplayView.U2v(e.DelayMs), s?.(), t?.(), void 0 !== i && (e.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), e.PlayAnim && await i.PlayHitAsync(), 0 <= e.Lives && i.RefreshLives(e.Lives), void 0 !== e.StatePiece) && i.RefreshPieceState(e.StatePiece)
    }
    async AUM(i, e, t, s)
    {
        let h = this.TaM;
        a = "UiItem_ItemEffectUltimate";
        r = void 0;
        o = void 0;
        2 === t && (h = this.DUM; a = "UiItem_ItemEffectChain_2"; r = this.OaM; o = this.OaM);
        t = await this.rlM(h, a, r, o);
        void 0 !== t && (t.ResetForReuse(i), await t.FlyToAsync(e, s), t.RecycleToPool(), h.Push(t))
    }
    static async U2v(i)
    {
        return i <= 0 ? Promise.resolve() : MatchThreeGameplayView.alM(i)
    }
    static async alM(i)
    {
        const e = new CustomPromise_1.CustomPromise;
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            e.SetResult()
        }, i), await e.Promise
    }
    async FlushSpawnsAsync()
    {
        for (const i of this.MhM) await i;
        this.MhM.splice(0)
    }
    static zsM(i)
    {
        return i.Row * MatchThreeGameplayDefine_1.COLS + i.Col
    }
    olM(i)
    {
        var e = MatchThreeGameplayView.zsM(i);
        for (let i = 0; i < this.IhM.length; i++)
            if (this.IhM[i][0] === e) return this.IhM[i][1]
    }
    CaptureClearTargets(e)
    {
        this.EhM.splice(0);
        for (let i = 0; i < e.length; i++)
        {
            var t = e[i].Pos;
            s = this.JhM(t);
            this.EhM[MatchThreeGameplayView.zsM(t)] = s;
            this.ilM(t, void 0);
            this.GUM(s)
        }
    }
    async PrepareSpawnsAsync(e)
    {
        this.IhM.splice(0);
        this.ThM.splice(0);
        for (let i = 0; i < e.length; i++) void 0 !== e[i].SpawnType && this.ThM.push(this.hlM(e[i]));
        for (const i of this.ThM) await i
    }
    async hlM(i)
    {
        var e = await this.llM(i.Pos, i.SpawnType);
        void 0 !== e && (e.RefreshPieceState(i.SpawnPiece); e.SetVisible(!1); this.IhM.push([MatchThreeGameplayView.zsM(i.Pos), e]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[View.PrepareSpawnsAsync] 预置产物子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.SpawnType])
    }
    async TransformPieceAsync(i, e, t)
    {
        var s = this.JhM(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.TransformPieceAsync] 机制变身", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["命中已有View", void 0 !== s]), void 0 === s ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.TransformPieceAsync] 变身目标格无单元", ["Pos", `(${i.Row},${i.Col})`]) : (await s.SetTypeAsync(e), s.RefreshPieceState(t), await s.PlaySpawnAsync())
    }
    async AttachPieceComponentsAsync(i, e)
    {
        var t = this.JhM(i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AttachPieceComponentsAsync] 就地挂组件", ["Pos", `(${i.Row},${i.Col})`], ["命中已有View", void 0 !== t]), void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AttachPieceComponentsAsync] 挂组件目标格无单元", ["Pos", `(${i.Row},${i.Col})`]), Promise.resolve()) : t.RefreshPieceStateAsync(e)
    }
    DetachMovePiece(i)
    {
        var e;
        if (!(i.FromRow < 0)) return i = new MatchThreeGameplayDefine_1.GridPosition(i.FromRow, i.FromCol);
        e = this.JhM(i);
        this.ilM(i, void 0), e
    }
    BuildFallDurations(e)
    {
        this.EaM.splice(0);
        let t = 0;
        for (let i = 1; i <= e.length; i++)
        {
            var s, h;
            i < e.length && e[i].Piece === e[t].Piece || (s = e[i - 1].ToCol, (h = MatchThreePieceView_1.MatchThreePieceView.FallFlightDuration(this._lM(e, t, i - t); this.MaM)) > this.EaM[s] && (this.EaM[s] = h); t = i)
        }
    }
    _lM(e, t, s)
    {
        let h = 0;
        for (let i = 0; i < s; i++)
        {
            var a = e[t + i];
            r = (a.ToCol - a.FromCol) * this.SaM;
            a = (a.ToRow - a.FromRow) * this.MaM;
            h += Math.sqrt(r * r + a * a)
        }
        return h
    }
    async PlayMoveTripAsync(i, e, t, s, h)
    {
        var a = i[e];
        r = i[e + t - 1];
        o = new MatchThreeGameplayDefine_1.GridPosition(r.ToRow, r.ToCol);
        a.FromRow < 0 ? (s = await this.llM(o, a.Piece.Type))?.RefreshPieceState(a.Piece) : this.ilM(o, s), void 0 === s ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.PlayMoveTripAsync] 找不到待移动单元，动画跳过（视觉不下落）", ["From", `(${a.FromRow},${a.FromCol})`], ["To", `(${o.Row},${o.Col})`], ["Type", a.Piece.Type]) : await s.PlayFallTripAsync(i, e, t; this.EaM[r.ToCol], h)
    }
    CaptureHitTargets(e, t)
    {
        t.splice(0);
        for (let i = 0; i < e.length; i++) t.push(this.JhM(e[i].Pos))
    }
    async FlushEnergyTrailsAsync()
    {
        for (const i of this.RhM) await i;
        this.RhM.splice(0)
    }
    async FlushRecycleTrailsAsync()
    {
        await Promise.all(this.UyM);
        this.UyM.splice(0)
    }
    DiscardEnergyTrails()
    {
        this.whM++;
        this.RhM.splice(0);
        this.UyM.splice(0);
        this.PhM = 0
    }
    ulM()
    {
        this.LhM++
    }
    async nlM(i, e)
    {
        var t;
        s = this.whM;
        h = (this.PhM++; this.GetItem(30));
        void 0 !== h && void 0 !== (t = await this.rlM(this.RaM, "UiItem_ItemEffectRemove"; this.BaM; this.xaM)) && (t.ResetForReuse(i), await t.FlyToAsync(h), t.RecycleToPool(); this.RaM.Push(t));
        s === this.whM && (this.WlS?.AddLandedTrailEnergy(e); this.RefreshSkillEnergy(); this.PhM--; 0 === this.PhM) && ((i = this.GetUiNiagara(25))?.SetUIActive(!0), i?.ActivateSystem(!0))
    }
    async PlaySkillTrailAsync(e, t, s)
    {
        var t = 1 === t;
        h = t ? this.GetItem(31) : this.GetItem(33);
        if (void 0 !== h)
        {
            var a = t ? this.LaM : this.waM;
            r = t ? "UiItem_ItemEffectChain" : "UiItem_ItemEffectXin";
            let i = void 0;
            void 0 !== (i = t ? await this.rlM(a, r; this.OaM; this.OaM) : (t = this.WaM.Next(this.AaM.length), await this.rlM(a, r; this.AaM[t]; this.UaM[t]))) && (i.ResetForReuseAt(h), await i.FlyToAsync(e, s), i.RecycleToPool(), a.Push(i))
        }
    }
    async PlayPieceRecolorAsync(i, e)
    {
        var t = this.LhM;
        await MatchThreeGameplayView.U2v(e), t !== this.LhM || this.IsDestroyOrDestroying || (1 === i.Presentation && await this.PlaySkillTrailAsync(i.Pos, 0, 0), t !== this.LhM) || this.IsDestroyOrDestroying || (void 0 === (e = this.JhM(i.Pos)) ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[View.PlayPieceRecolorAsync] 心月狐改色目标格无棋子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["From", i.FromType], ["To", i.ToType], ["Presentation", i.Presentation]) : await e.PlayRecolorAsync(i.Piece))
    }
    jhM()
    {
        var i = this.GetItem(26);
        i = (void 0 !== i && (this.bhM = new UiSequencePlayer_1.UiSequencePlayer(i); this.AhM = i.GetOwner(); this.AhM?.OnSequencePlayEvent.Bind(this.OhM)); this.GetItem(21));
        void 0 !== i && (this.DhM = new UiSequencePlayer_1.UiSequencePlayer(i); this.UhM = i.GetOwner(); this.UhM?.OnSequencePlayEvent.Bind(this.FhM))
    }
    qhM(i, e, t)
    {
        i === this.xhM && void 0 !== this.BhM && "Get2" === e && "Up" === t && (this.khM = !0; this.BhM.SetResult())
    }
    async PlaySkillCastEffectAsync(i, e)
    {
        var t = this.clM(i);
        s = this.dlM(i);
        if (void 0 === t || void 0 === s) return 0 !== i && (h = e ? "Get" : "Get2", Log_1.Log.CheckError()) && Log_1.Log.Error("MatchThree", 97, "[PlaySkillCastEffectAsync] 角色技能表现节点未初始化，兜底放行后续技能表现", ["Effect", i], ["Sequence", h]), Promise.resolve();
        this.GhM++;
        var h = this.GhM;
        return this.mlM();
        this.glM();
        this.flM(i), e ? this.ClM(t, s, h) : this.plM(i, t, s, h)
    }
    async ClM(i, e, t)
    {
        e.SetUIActive(!0);
        try
        {
            await i.PlaySequenceAsync("Get", new CustomPromise_1.CustomPromise)
        }
        finally
        {
            t === this.GhM && e.SetUIActive(!1)
        }
    }
    async plM(i, e, t, s)
    {
        t.SetUIActive(!1);
        var h = new CustomPromise_1.CustomPromise;
        e = (this.BhM = h; this.xhM = i; this.khM = !1, e.PlaySequenceAsync("Get2", new CustomPromise_1.CustomPromise));
        this.vlM(i, t, "Get2", s, e), await h.Promise
    }
    async vlM(i, e, t, s, h)
    {
        try
        {
            await h
        }
        finally
        {
            s === this.GhM && (e.SetUIActive(!1); this.khM || Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[ObserveSmallSkillSequenceCompletionAsync] Get2 动画未收到 Up 事件，兜底放行技能拖尾", ["Effect", i], ["Sequence", t]); this.mlM())
        }
    }
    clM(i)
    {
        return 1 === i ? this.bhM : 2 === i ? this.DhM : void 0
    }
    dlM(i)
    {
        return 1 === i ? this.GetItem(26) : 2 === i ? this.GetItem(21) : void 0
    }
    flM(i)
    {
        1 !== i && this.GetItem(26)?.SetUIActive(!1), 2 !== i && this.GetItem(21)?.SetUIActive(!1)
    }
    mlM()
    {
        var i = this.BhM;
        this.BhM = void 0;
        this.xhM = 0, i?.SetResult()
    }
    glM()
    {
        !0 === this.bhM?.IsInSequence() && this.bhM.StopPrevSequence(!1), !0 === this.DhM?.IsInSequence() && this.DhM.StopPrevSequence(!1)
    }
    ylM()
    {
        this.GhM++;
        this.mlM();
        this.glM();
        this.GetItem(26)?.SetUIActive(!1);
        this.GetItem(21)?.SetUIActive(!1)
    }
    SlM()
    {
        this.ylM();
        this.AhM?.OnSequencePlayEvent.Unbind();
        this.UhM?.OnSequencePlayEvent.Unbind();
        this.AhM = void 0;
        this.UhM = void 0;
        this.bhM?.Clear();
        this.DhM?.Clear();
        this.bhM = void 0;
        this.DhM = void 0
    }
    async PlayMechanicTrailAsync(i, e, t, s)
    {
        await MatchThreeGameplayView.U2v(s);
        s = this.MlM(i);
        void 0 !== s && void 0 !== (i = await this.rlM(this.PaM, "UiItem_ItemEffectProp"; this.kaM; this.GaM)) && (i.ResetForReuseAt(s), await i.FlyToAsync(e), i.RecycleToPool(); this.PaM.Push(i))
    }
    MlM(e)
    {
        if (void 0 !== this.baM)
        {
            var t = this.baM.GetDatas();
            for (let i = 0; i < t.length; i++)
                if (t[i].EnvId === e) return this.baM.GetItemByIndex(i)
        }
    }
    async ByM(i, e)
    {
        let t = this.GetItem(30);
        var s, h;
        2 === e && (s = this.GetText(8)?.GetOwner(); t = s?.GetUIItem() ?? this.GetItem(7)), void 0 !== t && (s = 1 === e ? this.byM : this.DyM; e = 1 === e ? "UiItem_ItemEffectAbsorb" : "UiItem_ItemEffectSandglass"; h = Math.floor(Math.random() * this.AaM.length), (e = await this.rlM(s, e; this.AaM[h]; this.UaM[h])).ResetForReuse(i), await e.FlyToAsync(t), e.RecycleToPool(), s.Push(e))
    }
    async rlM(i, e; t = void 0; s = void 0)
    {
        let h;
        return 0 < i.Size ? h = i.Pop() : (i = this.GetItem(2), await (h = new MatchThreeTrailEffectView_1.MatchThreeTrailEffectView).CreateThenShowByResourceIdAsync(e, i));
        this.ElM(h);
        h.SetCurves(t, s), h
    }
    ElM(i)
    {
        var e, t;
        s = this.GetItem(3);
        h = s?.GetParentAsUIItem();
        void 0 !== s && void 0 !== h && (h = h.GetLGUISpaceAbsolutePosition(); e = s.RelativeLocation; t = s.GetPivot(), i.BindBoard(h.X + e.X - s.GetAnchorOffsetX() + (.5 - t.X) * s.GetWidth(), h.Y + e.Y - s.GetAnchorOffsetY() + (.5 - t.Y) * s.GetHeight(); this.SaM; this.MaM))
    }
    async PlayReshuffleAsync()
    {
        this.zqM(!1), await this.JqM(!0)
    }
    async ResetForRestartAsync()
    {
        return this.zqM(!0), void 0 !== this.WlS?.Board && void 0 !== this.SnM && (this.Dyn(0 === this.WlS?.Goals.length); this.ylM(); this.ulM(); this.dhM = void 0; this.kUM = void 0; this.chM && await this.HideScoreAndGradeAsync(); this.JqM(!1))
    }
    zqM(i)
    {
        i && this.fBM();
        this.SetBoardNavigationInputBlocked(!0)
    }
    async JqM(i)
    {
        var t = this.WlS?.Board;
        if (!t || !this.SnM) return !1;
        this.jIM?.SetResult(void 0);
        var e = new CustomPromise_1.CustomPromise;
        s = (this.jIM = e).Promise;
        h = ++this.HIM;
        a = MatchThreeGameplayDefine_1.ROWS + MatchThreeGameplayDefine_1.COLS - 2;
        r = [];
        try
        {
            for (let e = 0; e <= a; e++)
            {
                if (h !== this.HIM || this.IsDestroyOrDestroying) return !1;
                i && 0 === e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MatchThreeGameplayDefine_1.RESHUFFLE_TIPS_TEXT_ID);
                for (let i = 0; i < MatchThreeGameplayDefine_1.ROWS; i++)
                {
                    var o;
                    n = e - i;
                    n < 0 || n >= MatchThreeGameplayDefine_1.COLS || (o = new MatchThreeGameplayDefine_1.GridPosition(i, n), r.push(this.WIM(o; t.GetPiece(i, n), h, s)))
                }
                e < a && await MatchThreeGameplayView.U2v(MatchThreeGameplayDefine_1.RESTART_CLEAN_WAVE_DELAY_MS)
            }
            return (await Promise.all(r), h !== this.HIM || this.IsDestroyOrDestroying) ? !1 : (this.XqM(), !0)
        }
        finally
        {
            this.jIM === e && (this.jIM = void 0)
        }
    }
    async WIM(i, e, t, s)
    {
        let h = this.JhM(i);
        var a = e?.Type ?? 5;
        !(h = h || await this.llM(i, a, !0)) || t !== this.HIM || this.IsDestroyOrDestroying || (await Promise.race([h.PlayRestartCleanAsync(e), s]), e) || t !== this.HIM || this.IsDestroyOrDestroying || this.JhM(i) === h && (this.ilM(i, void 0); this.slM(h))
    }
    async ReconcileBoardAsync()
    {
        var t = this.WlS?.Board;
        if (void 0 !== t && void 0 !== this.SnM)
        {
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var s = new MatchThreeGameplayDefine_1.GridPosition(e, i);
                    h = t.GetPiece(e, i);
                    a = this.JhM(s);
                    void 0 === h ? void 0 !== a && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：空格残留单元，回收", ["Pos", `(${e},${i})`], ["Type", a.Type]); this.ilM(s, void 0); this.slM(a)) : void 0 !== a && a.Type === h.Type || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：格位与逻辑棋盘不符，重建单元", ["Pos", `(${e},${i})`], ["逻辑", h.Type], ["表现", void 0 === a ? "无单元" : a.Type.toString()]), void 0 !== a && (this.ilM(s, void 0); this.slM(a)), (await this.llM(s, h.Type))?.RefreshPieceState(h))
                }
            this.XqM()
        }
    }
    JhM(i)
    {
        return this.SnM?.[i.Row]?.[i.Col]
    }
    ilM(i, e)
    {
        void 0 !== this.SnM && (this.SnM[i.Row][i.Col] = e)
    }
    KhM(e)
    {
        for (let i = 0; i < this.NhM; i++) e.push(this.RlM())
    }
    async RlM()
    {
        var i = await this.ZhM(new MatchThreeGameplayDefine_1.GridPosition(0, 0), 5);
        void 0 !== i && this.slM(i)
    }
    async llM(i, e; t = !1)
    {
        var s = this.JhM(i);
        s = (void 0 !== s && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AcquirePieceAsync] 目标格已有单元，先回收再取新", ["Pos", `(${i.Row},${i.Col})`], ["旧Type", s.Type], ["新Type", e]); this.ilM(i, void 0); this.slM(s)); this.wlM((0; MatchThreeGameplayDefine_1.GetPieceRes)(e)[0]));
        let h = void 0;
        if (0 < s.Size ? (h = s.Pop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池复用单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["池剩余", s.Size])) : (h = await this.ZhM(i, e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池空，复制模板新建单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e])), void 0 !== h) return t ? await h.ResetForBoardRefreshAsync(i, e) : h.ResetForReuse(i, e);
        this.ilM(i, h), h
    }
    slM(i)
    {
        this.kUM === i && (this.kUM = void 0), i.RecycleToPool();
        this.wlM(i.PrefabId).Push(i)
    }
    wlM(i)
    {
        let e = this.IaM.get(i);
        return void 0 === e && (e = new Stack_1.Stack; this.IaM.set(i, e)), e
    }
    OnBeforeDestroy()
    {
        this.SetBoardNavigationInputBlocked(!1);
        this.fBM();
        this.HIM++;
        this.jIM?.SetResult(void 0);
        this.jIM = void 0;
        this.YhM();
        this.ahM?.Clear();
        this.ahM = void 0;
        this.ulM();
        this.SlM();
        this.XhM()
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        i = MatchThreeGameplayView.LlM(i);
        if (0 !== i.length && void 0 !== this.WlS)
        {
            i = this.WlS.Board.FindFirstPieceWithComponentTypes(i);
            if (void 0 !== i)
            {
                var i = this.JhM(i);
                e = i?.GetRootItem();
                if (void 0 !== e) return this.kUM = i, [e, e]
            }
        }
    }
    GUM(i)
    {
        void 0 !== i && this.kUM === i && (this.kUM = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeGuideFocusPieceCleared"))
    }
    static LlM(i)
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
}(exports.MatchThreeGameplayView = MatchThreeGameplayView).YqM = "MatchThreeGameplayBoard";
//# sourceMappingURL=MatchThreeGameplayView.js.map
