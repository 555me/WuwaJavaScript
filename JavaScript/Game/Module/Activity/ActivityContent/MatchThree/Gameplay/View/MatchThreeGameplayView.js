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
        this.pZy = void 0;
        this.Qyi = void 0;
        this.X8S = void 0;
        this.X9S = 0;
        this.Y9S = 0;
        this.z9S = [];
        this.J9S = new Map;
        this.Z9S = new Stack_1.Stack;
        this.eHS = new Stack_1.Stack;
        this.tHS = new Stack_1.Stack;
        this.iHS = new Stack_1.Stack;
        this.OmM = new Stack_1.Stack;
        this.rHS = new Stack_1.Stack;
        this.hoM = new Stack_1.Stack;
        this.loM = new Stack_1.Stack;
        this.oHS = void 0;
        this.sHS = [];
        this.aHS = [];
        this.hHS = void 0;
        this.lHS = void 0;
        this._HS = void 0;
        this.uHS = void 0;
        this.cHS = void 0;
        this.dHS = void 0;
        this.mHS = 0;
        this.gHS = 1;
        this.fHS = 1;
        this.I5t = () =>
        {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(567);
            i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () =>
            {
                ControllerHolder_1.ControllerHolder.MatchThreeController.Restart()
            }), i.FunctionMap.set(2, () => this.pZy?.HandleExitConfirmed()), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        };
        this.fFo = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MatchThreeDefine_1.MATCH_THREE_GAMEPLAY_HELP_ID)
        };
        this.pHS = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenRoleInfo(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0)
        };
        this.vHS = () =>
        {
            var i = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
            void 0 !== i && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(i.LevelId, i.RoleId)
        };
        this.yHS = ["idle", "start"];
        this.SHS = new GameRandom_1.GameRandom(Date.now());
        this.MHS = void 0;
        this.EHS = !1;
        this.IHS = i =>
        {
            void 0 !== i && (i = this.MHS; this.MHS = void 0, i?.SetResult(); this.THS())
        };
        this.gyM = !1;
        this.RHS = 0;
        this.wHS = 0;
        this.LHS = 0;
        this.PHS = void 0;
        this.bHS = void 0;
        this.DHS = void 0;
        this._oM = void 0;
        this.AHS = i =>
        {
            this.PHS = void 0;
            this.wHS = 0;
            this.UHS()
        };
        this.BHS = void 0;
        this.xHS = void 0;
        this.kHS = void 0;
        this.GHS = void 0;
        this.OHS = void 0;
        this.qHS = void 0;
        this.FHS = void 0;
        this.NHS = !1;
        this.acM = i =>
        {
            this.hcM(i)
        };
        this.lgM = void 0;
        this._gM = void 0;
        this.ugM = () =>
        {
            var i = this.lgM;
            e = this._gM;
            this.cgM(), void 0 === i || void 0 === e || void 0 === this.pZy || this.pZy.IsGameOver || void 0 === this.X8S || (e = this.pZy.LastSwapAccepted ? e : i, (i = this.wjS(e)?.GetRootItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i, !0, !0, !0))
        };
        this.lqt = (i, e) =>
        {
            Info_1.Info.IsInGamepad() && !0 === this.pZy?.CanFocusBoard() && this.FocusBoardDefaultListener()
        };
        this.VHS = void 0;
        this.HHS = 0;
        this.jHS = 0;
        this.$HS = i =>
        {
            this.VHS = i;
            this.HHS = Time_1.Time.Now
        };
        this.WHS = i =>
        {
            var e;
            void 0 !== this.VHS && (e = this.VHS, i.Row !== e.Row || i.Col !== e.Col) && (this.VHS = void 0, Math.abs(i.Row - e.Row) + Math.abs(i.Col - e.Col) === 1 && this.KHS(e) && this.KHS(i)) && this.QHS(e, i)
        };
        this.XHS = () =>
        {
            var i;
            void 0 !== this.VHS && (i = this.VHS; this.VHS = void 0, Time_1.Time.Now - this.HHS <= this.jHS) && this.YHS(i)
        };
        this.zHS = [];
        this.JHS = [];
        this.ZHS = [];
        this.ejS = [];
        this.tjS = [];
        this.uoM = [];
        this.ijS = 0;
        this.rjS = 0;
        this.ojS = 0;
        this.njS = void 0;
        this.sjS = void 0;
        this.ajS = void 0;
        this.hjS = void 0;
        this.ljS = void 0;
        this._jS = 0;
        this.ujS = !1;
        this.cjS = 0;
        this.djS = (i, e) =>
        {
            this.mjS(1, i, e)
        };
        this.gjS = (i, e) =>
        {
            this.mjS(2, i, e)
        };
        this.MhM = 0;
        this.EhM = void 0;
        this.fjS = MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * 2;
        this.HmM = void 0
    }
    async CjS()
    {
        var i = await Promise.all([MatchThreeGameplayView.FJC("Cure_CharacterX"), MatchThreeGameplayView.FJC("Cure_CharacterY"), MatchThreeGameplayView.FJC("Cure_CharacterX_2"), MatchThreeGameplayView.FJC("Cure_CharacterY_2"), MatchThreeGameplayView.FJC("Cure_energyX"), MatchThreeGameplayView.FJC("Cure_energyY"), MatchThreeGameplayView.FJC("Cure_ItemX"), MatchThreeGameplayView.FJC("Cure_ItemY"), MatchThreeGameplayView.FJC("Cure_Xian")]);
        this.sHS[0] = i[0];
        this.aHS[0] = i[1];
        this.sHS[1] = i[2];
        this.aHS[1] = i[3];
        this.hHS = i[4];
        this.lHS = i[5];
        this._HS = i[6];
        this.uHS = i[7];
        this.cHS = i[8];
        this.dHS = await MatchThreeGameplayView.FJC("Cure_Array");
        this.pjS()
    }
    pjS()
    {
        this.mHS = 0;
        this.gHS = 1;
        this.fHS = 1;
        var e = this.dHS?.FloatCurve.Keys;
        t = e?.Num() ?? 0;
        if (void 0 !== e && 0 !== t)
        {
            var i = e.Get(t - 1).Time;
            s = e.Get(0).Time;
            if (!(i <= 0 || i <= s))
            {
                this.mHS = s < 0 ? 0 : s;
                this.fHS = i;
                this.gHS = i;
                for (let i = 0; i < t; i++)
                {
                    var h = e.Get(i);
                    if (1 <= h.Value)
                    {
                        this.gHS = h.Time;
                        break
                    }
                }
                this.gHS <= this.mHS && (this.gHS = i)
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
this.pHS], [24;
this.vHS]]
    }
    OnBeforeCreate()
    {
        this.pZy = this.OpenParam;
        this.pZy?.BindView(this)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.acM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.ugM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MatchThreeSwapPieceInput; this.acM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeBoardSettled; this.ugM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    async OnBeforeStartAsync()
    {
        this.lcM();
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetHelpBtnActive(!0);
        this.Qyi.SetHelpCallBack(this.fFo);
        this.vjS();
        this.SetRayMaskActive(!1);
        this.GetItem(21)?.SetUIActive(!1);
        this.GetItem(26)?.SetUIActive(!1);
        var i = this.C3v();
        e = this.CjS();
        t = (this.yjS(); this.RefreshGoalProgress(); this.RefreshTurn(); this.BHS = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(17)); this.xHS = new MatchThreeSkillPointView_1.MatchThreeSkillPointView(this.GetItem(18)); this.RefreshSkillEnergy(); this.pZy?.Board);
        if (void 0 === t) await Promise.all([i, e]);
        else
        {
            var s = this.GetItem(3);
            s = (void 0 !== s && (s.SetUIActive(!1); this.X9S = s.GetWidth() + MatchThreeGameplayDefine_1.CELL_GAP_X; this.Y9S = s.GetHeight() + MatchThreeGameplayDefine_1.CELL_GAP_Y), ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0);
            s = (this.jHS = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.PointerDownTimeThreshold ?? 500; this.RHS = MatchThreeConfig_1.MatchThreeConfig.GetGameplayConfig(s)?.ValidMoveTimeThreshold ?? 7e3; this.ResetHintCountdown(); this.GetLayoutBase(4));
            h = (void 0 !== s && (this.oHS = new GenericLayout_1.GenericLayout(s, () => new MatchThreeMechanicItemView_1.MatchThreeMechanicItemView; this.GetItem(5)?.GetOwner()); this.RefreshMechanics()); this.X8S = Array.from(new Array(MatchThreeGameplayDefine_1.ROWS), () => new Array(MatchThreeGameplayDefine_1.COLS)), await e, [i]);
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var a = t.GetPiece(e, i);
                    void 0 !== a && h.push(this.SjS(new MatchThreeGameplayDefine_1.GridPosition(e, i), a))
                }
            this.MjS(h), await Promise.all(h);
            this.fyM();
            this.EjS()
        }
    }
    lcM()
    {
        var i = this.GetUiNiagara(25);
        i?.SetUIActive(!1), i?.DeactivateSystem()
    }
    OnAfterPlayStartSequence()
    {
        this.ShowTargetPop() || this.pZy?.TryPlayInitialGuideThenMechanicTipsAsync()
    }
    ShowTargetPop()
    {
        var i;
        return void 0 !== this.pZy && (i = new MatchThreeTargetPopView_1.MatchThreeTargetPopParam(this.pZy.Goals, () =>
        {
            this.pZy?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), UiManager_1.UiManager.OpenView("MatchThreeTargetPopView", i; i =>
        {
            i || this.pZy?.TryPlayInitialGuideThenMechanicTipsAsync()
        }), !0)
    }
    async C3v()
    {
        var i, e, t;
        s = MatchThreeConfig_1.MatchThreeConfig.GetRoleConfig(ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.RoleId ?? 0);
        void 0 !== s && ((i = s.Name) && this.GetText(13)?.ShowTextNew(i); i = this.GetSpine(12); e = s.SpineAtlasPath; s = s.SpineSkeletonDataPath, void 0 !== i) && e && s && (await this.SetSpineAssetByPath(e, s, i), void 0 !== (t = this.GetSpine(23)) && await this.SetSpineAssetByPath(e, s, t), i.AnimationComplete.Add(this.IHS); this.EHS = !0; this.THS())
    }
    yjS()
    {
        var i = this.pZy?.Goals;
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
    THS()
    {
        this.XZa(this.yHS[this.SHS.Next(this.yHS.length)])
    }
    XZa(i)
    {
        this.GetSpine(12)?.SetAnimation(0, i, !1);
        this.GetSpine(23)?.SetAnimation(0, i, !1)
    }
    async PlayRoleSkillAnimAsync(i)
    {
        var e = this.GetSpine(12);
        return this.EHS && void 0 !== e ? (e = this.MHS; this.MHS = void 0, e?.SetResult(); this.XZa(i ? "skill2" : "skill1"); this.MHS = new CustomPromise_1.CustomPromise; this.MHS.Promise) : Promise.resolve()
    }
    IjS()
    {
        this.EHS && (this.GetSpine(12)?.AnimationComplete.Remove(this.IHS); this.EHS = !1);
        var i = this.MHS;
        this.MHS = void 0, i?.SetResult()
    }
    SetRayMaskActive(i)
    {
        this.GetItem(22)?.SetUIActive(i), i ? this.TjS() : this.EjS()
    }
    SetBoardNavigationInputBlocked(i)
    {
        this.gyM !== i && ((this.gyM = i) ? (UiNavigationGlobalData_1.UiNavigationGlobalData.AddBlockListenerFocusTag(MatchThreeGameplayView.CyM), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0)) : UiNavigationGlobalData_1.UiNavigationGlobalData.DeleteBlockListenerFocusTag(MatchThreeGameplayView.CyM))
    }
    ResetHintCountdown()
    {
        this.wHS = this.RHS;
        this._oM = void 0
    }
    TjS()
    {
        void 0 !== this.PHS && (this.wHS = this.LHS - Time_1.Time.Now; this.PHS.Remove(); this.PHS = void 0);
        this.RjS()
    }
    EjS()
    {
        this.RHS <= 0 || void 0 !== this.PHS || !1 !== this.pZy?.IsGameOver || (this.wHS < TimerSystem_1.MIN_TIME ? this.UHS() : (this.LHS = Time_1.Time.Now + this.wHS; this.PHS = TimerSystem_1.TimerSystem.Delay(this.AHS; this.wHS)))
    }
    UHS()
    {
        var i = this.pZy?.LastValidMoves;
        void 0 !== i && 0 !== i.length && (this._oM ??= i[Math.floor(Math.random() * i.length)]; i = this._oM; this.bHS = this.wjS(i.A); this.DHS = this.wjS(i.B); this.bHS?.StartHint(); this.DHS?.StartHint())
    }
    RjS()
    {
        this.bHS?.StopHint();
        this.DHS?.StopHint();
        this.bHS = void 0;
        this.DHS = void 0
    }
    async SjS(i, e)
    {
        var t = await this.LjS(i, e.Type);
        void 0 !== t && (t.RefreshPieceState(e); this.X8S[i.Row][i.Col] = t)
    }
    async LjS(i, e; t = !1)
    {
        var s = this.GetItem(1);
        h = this.GetItem(3);
        a = new MatchThreePieceView_1.MatchThreePieceView;
        a.BindData(i, e, t), a.BindCellStep(this.X9S; this.Y9S);
        a.SetFallCurve(this.dHS; this.mHS; this.gHS; this.fHS), a.BindInput(this.$HS; this.WHS; this.XHS);
        i = LguiUtil_1.LguiUtil.CopyItem(h, s).GetOwner();
        return await a.CreateThenShowByActorAsync(i), a
    }
    RefreshMechanics()
    {
        void 0 !== this.oHS && void 0 !== this.pZy && this.oHS.RefreshByData([...this.pZy.CollectMechanicDisplays()])
    }
    RefreshGoalProgress()
    {
        var i;
        void 0 !== this.pZy && (void 0 === (i = void 0 !== (i = this.pZy.Goals) && 0 < i.length ? i[0] : void 0) ? (this.GetSprite(9)?.SetFillAmount(1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Endless"; this.pZy.Score)) : (this.GetSprite(9)?.SetFillAmount(0 < i.Target ? i.Current / i.Target : 1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "MS_Score_Normal", i.Current, i.Target)))
    }
    RefreshSkillEnergy()
    {
        var i, e, t;
        void 0 !== this.pZy && (this.GetText(29)?.SetText(this.pZy.Energy.toString()); e = 0 < (i = this.pZy.FullEnergy) ? this.pZy.Energy / i : 0; this.GetSprite(15)?.SetFillAmount(1 < e ? 1 : e); e = this.GetItem(16)?.GetWidth() ?? 0; t = this.pZy.CollectSkillPoints(), MatchThreeGameplayView.PjS(this.BHS, t, 0, i, e), MatchThreeGameplayView.PjS(this.xHS, t, 1, i, e))
    }
    static PjS(i, e, t, s, h)
    {
        void 0 !== i && (t >= e.length ? i.SetUiActive(!1) : (i.SetUiActive(!0); e = e[t], i.Refresh(e), 0 < s && i.SetOffsetX(e.EnergyNode / s * h)))
    }
    RefreshTurn(i = this.pZy?.RemainingTurns ?? 0)
    {
        void 0 !== this.pZy && LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), i <= 5 ? "MatchThreeRemainingTurnsWarning" : "RemainingTurns", i; this.pZy.MaxTurns)
    }
    PlayTurnDelta(i)
    {
        this.PlayTurnDeltaAsync(i)
    }
    async PlayTurnDeltaAsync(i)
    {
        this.bjS(i), await Promise.resolve()
    }
    bjS(i)
    {
        var e;
        0 !== i && (void 0 !== (e = this.GetText(8)) && (LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, "MatchThreeTurnDelta", 0 < i ? "+" + i : i.toString()); e.SetChangeColor(i < 0, e.changeColor)), void 0 !== (i = this.GetItem(7))) && (this.kHS ??= new UiSequencePlayer_1.UiSequencePlayer(i); this.kHS.PlaySequence("PopupTurn"))
    }
    async ShowEnvTipsAsync(i, e, t)
    {
        void 0 === this.GHS && (this.GHS = new MatchThreeEnvTipsView_1.MatchThreeEnvTipsView, await this.GHS.CreateByResourceIdAsync("UiItem_GamePlayTipsEnv"; this.GetItem(19)));
        this.GHS.SetContent(i, e, t), await this.GHS.ShowAsync()
    }
    async HideEnvTipsAsync()
    {
        void 0 !== this.GHS && await this.GHS.HideAsync()
    }
    async ShowSkillTipsAsync(i, e)
    {
        void 0 === this.OHS && (this.OHS = new MatchThreeSkillTipsView_1.MatchThreeSkillTipsView, await this.OHS.CreateByResourceIdAsync("UiItem_GamePlayTipsSkill"; this.GetItem(19)));
        this.OHS.SetContent(i, e), await this.OHS.ShowAsync()
    }
    async HideSkillTipsAsync()
    {
        void 0 !== this.OHS && await this.OHS.HideAsync()
    }
    async ShowScorePopAsync(i)
    {
        var [e, t] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(i);
        i = (void 0 === this.qHS && (this.qHS = new MatchThreeScorePopView_1.MatchThreeScorePopView, await this.qHS.CreateByResourceIdAsync("UiItem_GamePlayScore"; this.GetItem(19))); this.qHS.SetContent(i, e, t; this.NHS));
        this.NHS ? i && await this.qHS.PlayGradeSequenceAsync(t) : (this.NHS = !0, await this.qHS.ShowAsync())
    }
    async ShowGradePopAsync(e)
    {
        var [t, s] = MatchThreeConfig_1.MatchThreeConfig.GetCommentConfigWithGrade(e);
        if (t && (void 0 === this.FHS && (this.FHS = new MatchThreeGradePopView_1.MatchThreeGradePopView, await this.FHS.CreateByResourceIdAsync("UiItem_GamePlayGrade"; this.GetItem(19))), !this.IsDestroyOrDestroying))
        {
            this.FHS.SetContent(t);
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
            void 0 !== i && AudioSystem_1.AudioSystem.PostEvent(i), await this.FHS.ShowAsync()
        }
    }
    async HideScoreAndGradeAsync()
    {
        this.NHS = !1;
        var i = this.qHS?.HideAsync();
        e = this.FHS?.HideAsync();
        void 0 !== i && await i, void 0 !== e && await e
    }
    QHS(i, e)
    {
        return !0 === this.pZy?.RequestSwap(i, e)
    }
    hcM(i)
    {
        if (this.gyM || !0 !== this.pZy?.CanFocusBoard() || void 0 === this.X8S) return !1;
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetOwner();
        if (void 0 === t) return !1;
        let s = new MatchThreeGameplayDefine_1.GridPosition(0, 0);
        h = !1;
        for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS && !h; e++)
            for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
            {
                var a = this.X8S[e][i];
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
        return !(!this.pZy.Board.InBounds(e, r) || (i = new MatchThreeGameplayDefine_1.GridPosition(e, r), !this.KHS(s)) || !this.KHS(i) || !this.QHS(s, i) || (this.lgM = s; this._gM = i, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0), 0))
    }
    cgM()
    {
        this.lgM = void 0;
        this._gM = void 0
    }
    fyM()
    {
        if (void 0 !== this.X8S)
        {
            var i = this.X8S[0][0]?.GetRootItem();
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
        this.gyM || this.IsDestroyOrDestroying || void 0 === this.pZy || this.pZy.IsGameOver || !Info_1.Info.IsInGamepad() || (e = (i = this.fyM())?.RootUIComp; t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle(), e?.IsValid() && i?.PanelConfig?.ViewHandle === t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !1, !0, !0))
    }
    KHS(i)
    {
        return !0 === this.pZy?.Board.GetPiece(i.Row, i.Col)?.Has(4)
    }
    YHS(i)
    {
        var e = this.pZy?.Board.GetPiece(i.Row, i.Col);
        i = this.wjS(i);
        void 0 !== e && void 0 !== i && i.Type === e.Type && i.HasPopupInfo() && void 0 !== (e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context) && ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController.OpenPopupInfoByLevel(e.LevelId, e.RoleId, !0; i.GetPopupFocusTileId())
    }
    async PlaySwapAsync(i, e)
    {
        var t = this.wjS(i);
        s = this.wjS(e);
        void 0 !== t && void 0 !== s && (this.DjS(i, s); this.DjS(e, t); t = t.PlaySwapAsync(e); e = s.PlaySwapAsync(i), await t, await e)
    }
    async PlaySwapFailAsync(i, e)
    {
        var t = this.wjS(i);
        s = this.wjS(e);
        t = t?.PlaySwapFailAsync(e) ?? Promise.resolve();
        e = s?.PlaySwapFailAsync(i) ?? Promise.resolve();
        await t, await e
    }
    async ClearPieceAsync(i, e, t, s, h)
    {
        void 0 !== i.TrailFrom ? await this.qmM(i.TrailFrom, i.Pos, i.DirectedTrail, e) : await MatchThreeGameplayView.U2v(e), t?.();
        e = this.UjS(i.Pos), void 0 !== e && (e.SetVisible(!0); this.zHS.push(e.PlaySpawnAsync())), s?.(), 0 < i.EnergyTrail && this.tjS.push(this.BjS(i.Pos, i.EnergyTrail)), 0 !== i.RecycleTrail && this.uoM.push(this.coM(i.Pos, i.RecycleTrail));
        t = this.JHS[MatchThreeGameplayView.T9S(i.Pos)];
        void 0 === t ? (h?.(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 待消格无单元，跳过", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type])) : (i.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), await t.PlayClearAsync(i.Reason, h); this.xjS(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.ClearPieceAsync] 消除回池", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.Type]))
    }
    async PlayPieceHitAsync(i, e, t, s; h = 0)
    {
        void 0 !== e.TrailFrom ? await this.qmM(e.TrailFrom, e.Pos, e.DirectedTrail, h) : await MatchThreeGameplayView.U2v(e.DelayMs), s?.(), t?.(), void 0 !== i && (e.PlayCrossClearAudio && AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_BOOM_CROSS), e.PlayAnim && await i.PlayHitAsync(), 0 <= e.Lives && i.RefreshLives(e.Lives), void 0 !== e.StatePiece) && i.RefreshPieceState(e.StatePiece)
    }
    async qmM(i, e, t, s)
    {
        let h = this.Z9S;
        a = "UiItem_ItemEffectUltimate";
        r = void 0;
        o = void 0;
        2 === t && (h = this.OmM; a = "UiItem_ItemEffectChain_2"; r = this.cHS; o = this.cHS);
        t = await this.AjS(h, a, r, o);
        void 0 !== t && (t.ResetForReuse(i), await t.FlyToAsync(e, s), t.RecycleToPool(), h.Push(t))
    }
    static async U2v(i)
    {
        return i <= 0 ? Promise.resolve() : MatchThreeGameplayView.kjS(i)
    }
    static async kjS(i)
    {
        const e = new CustomPromise_1.CustomPromise;
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            e.SetResult()
        }, i), await e.Promise
    }
    async FlushSpawnsAsync()
    {
        for (const i of this.zHS) await i;
        this.zHS.splice(0)
    }
    static T9S(i)
    {
        return i.Row * MatchThreeGameplayDefine_1.COLS + i.Col
    }
    UjS(i)
    {
        var e = MatchThreeGameplayView.T9S(i);
        for (let i = 0; i < this.ZHS.length; i++)
            if (this.ZHS[i][0] === e) return this.ZHS[i][1]
    }
    CaptureClearTargets(e)
    {
        this.JHS.splice(0);
        for (let i = 0; i < e.length; i++)
        {
            var t = e[i].Pos;
            s = this.wjS(t);
            this.JHS[MatchThreeGameplayView.T9S(t)] = s;
            this.DjS(t, void 0);
            this.jmM(s)
        }
    }
    async PrepareSpawnsAsync(e)
    {
        this.ZHS.splice(0);
        this.ejS.splice(0);
        for (let i = 0; i < e.length; i++) void 0 !== e[i].SpawnType && this.ejS.push(this.GjS(e[i]));
        for (const i of this.ejS) await i
    }
    async GjS(i)
    {
        var e = await this.OjS(i.Pos, i.SpawnType);
        void 0 !== e && (e.RefreshPieceState(i.SpawnPiece); e.SetVisible(!1); this.ZHS.push([MatchThreeGameplayView.T9S(i.Pos), e]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 88, "[View.PrepareSpawnsAsync] 预置产物子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["Type", i.SpawnType])
    }
    async TransformPieceAsync(i, e, t)
    {
        var s = this.wjS(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.TransformPieceAsync] 机制变身", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["命中已有View", void 0 !== s]), void 0 === s ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.TransformPieceAsync] 变身目标格无单元", ["Pos", `(${i.Row},${i.Col})`]) : (await s.SetTypeAsync(e), s.RefreshPieceState(t), await s.PlaySpawnAsync())
    }
    async AttachPieceComponentsAsync(i, e)
    {
        var t = this.wjS(i);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AttachPieceComponentsAsync] 就地挂组件", ["Pos", `(${i.Row},${i.Col})`], ["命中已有View", void 0 !== t]), void 0 === t ? (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AttachPieceComponentsAsync] 挂组件目标格无单元", ["Pos", `(${i.Row},${i.Col})`]), Promise.resolve()) : t.RefreshPieceStateAsync(e)
    }
    DetachMovePiece(i)
    {
        var e;
        if (!(i.FromRow < 0)) return i = new MatchThreeGameplayDefine_1.GridPosition(i.FromRow, i.FromCol);
        e = this.wjS(i);
        this.DjS(i, void 0), e
    }
    BuildFallDurations(e)
    {
        this.z9S.splice(0);
        let t = 0;
        for (let i = 1; i <= e.length; i++)
        {
            var s, h;
            i < e.length && e[i].Piece === e[t].Piece || (s = e[i - 1].ToCol, (h = MatchThreePieceView_1.MatchThreePieceView.FallFlightDuration(this.qjS(e, t, i - t); this.Y9S)) > this.z9S[s] && (this.z9S[s] = h); t = i)
        }
    }
    qjS(e, t, s)
    {
        let h = 0;
        for (let i = 0; i < s; i++)
        {
            var a = e[t + i];
            r = (a.ToCol - a.FromCol) * this.X9S;
            a = (a.ToRow - a.FromRow) * this.Y9S;
            h += Math.sqrt(r * r + a * a)
        }
        return h
    }
    async PlayMoveTripAsync(i, e, t, s, h)
    {
        var a = i[e];
        r = i[e + t - 1];
        o = new MatchThreeGameplayDefine_1.GridPosition(r.ToRow, r.ToCol);
        a.FromRow < 0 ? (s = await this.OjS(o, a.Piece.Type))?.RefreshPieceState(a.Piece) : this.DjS(o, s), void 0 === s ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.PlayMoveTripAsync] 找不到待移动单元，动画跳过（视觉不下落）", ["From", `(${a.FromRow},${a.FromCol})`], ["To", `(${o.Row},${o.Col})`], ["Type", a.Piece.Type]) : await s.PlayFallTripAsync(i, e, t; this.z9S[r.ToCol], h)
    }
    CaptureHitTargets(e, t)
    {
        t.splice(0);
        for (let i = 0; i < e.length; i++) t.push(this.wjS(e[i].Pos))
    }
    async FlushEnergyTrailsAsync()
    {
        for (const i of this.tjS) await i;
        this.tjS.splice(0)
    }
    async FlushRecycleTrailsAsync()
    {
        await Promise.all(this.uoM);
        this.uoM.splice(0)
    }
    DiscardEnergyTrails()
    {
        this.ijS++;
        this.tjS.splice(0);
        this.uoM.splice(0);
        this.ojS = 0
    }
    FjS()
    {
        this.rjS++
    }
    async BjS(i, e)
    {
        var t;
        s = this.ijS;
        h = (this.ojS++; this.GetItem(30));
        void 0 !== h && void 0 !== (t = await this.AjS(this.eHS, "UiItem_ItemEffectRemove"; this.hHS; this.lHS)) && (t.ResetForReuse(i), await t.FlyToAsync(h), t.RecycleToPool(); this.eHS.Push(t));
        s === this.ijS && (this.pZy?.AddLandedTrailEnergy(e); this.RefreshSkillEnergy(); this.ojS--; 0 === this.ojS) && ((i = this.GetUiNiagara(25))?.SetUIActive(!0), i?.ActivateSystem(!0))
    }
    async PlaySkillTrailAsync(e, t, s)
    {
        var t = 1 === t;
        h = t ? this.GetItem(31) : this.GetItem(33);
        if (void 0 !== h)
        {
            var a = t ? this.iHS : this.tHS;
            r = t ? "UiItem_ItemEffectChain" : "UiItem_ItemEffectXin";
            let i = void 0;
            void 0 !== (i = t ? await this.AjS(a, r; this.cHS; this.cHS) : (t = this.SHS.Next(this.sHS.length), await this.AjS(a, r; this.sHS[t]; this.aHS[t]))) && (i.ResetForReuseAt(h), await i.FlyToAsync(e, s), i.RecycleToPool(), a.Push(i))
        }
    }
    async PlayPieceRecolorAsync(i, e)
    {
        var t = this.rjS;
        await MatchThreeGameplayView.U2v(e), t !== this.rjS || this.IsDestroyOrDestroying || (1 === i.Presentation && await this.PlaySkillTrailAsync(i.Pos, 0, 0), t !== this.rjS) || this.IsDestroyOrDestroying || (void 0 === (e = this.wjS(i.Pos)) ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[View.PlayPieceRecolorAsync] 心月狐改色目标格无棋子", ["Pos", `(${i.Pos.Row},${i.Pos.Col})`], ["From", i.FromType], ["To", i.ToType], ["Presentation", i.Presentation]) : await e.PlayRecolorAsync(i.Piece))
    }
    vjS()
    {
        var i = this.GetItem(26);
        i = (void 0 !== i && (this.njS = new UiSequencePlayer_1.UiSequencePlayer(i); this.ajS = i.GetOwner(); this.ajS?.OnSequencePlayEvent.Bind(this.djS)); this.GetItem(21));
        void 0 !== i && (this.sjS = new UiSequencePlayer_1.UiSequencePlayer(i); this.hjS = i.GetOwner(); this.hjS?.OnSequencePlayEvent.Bind(this.gjS))
    }
    mjS(i, e, t)
    {
        i === this._jS && void 0 !== this.ljS && "Get2" === e && "Up" === t && (this.ujS = !0; this.ljS.SetResult())
    }
    async PlaySkillCastEffectAsync(i, e)
    {
        var t = this.NjS(i);
        s = this.VjS(i);
        if (void 0 === t || void 0 === s) return 0 !== i && (h = e ? "Get" : "Get2", Log_1.Log.CheckError()) && Log_1.Log.Error("MatchThree", 97, "[PlaySkillCastEffectAsync] 角色技能表现节点未初始化，兜底放行后续技能表现", ["Effect", i], ["Sequence", h]), Promise.resolve();
        this.cjS++;
        var h = this.cjS;
        return this.HjS();
        this.jjS();
        this.$jS(i), e ? this.WjS(t, s, h) : this.KjS(i, t, s, h)
    }
    async WjS(i, e, t)
    {
        e.SetUIActive(!0);
        try
        {
            await i.PlaySequenceAsync("Get", new CustomPromise_1.CustomPromise)
        }
        finally
        {
            t === this.cjS && e.SetUIActive(!1)
        }
    }
    async KjS(i, e, t, s)
    {
        t.SetUIActive(!1);
        var h = new CustomPromise_1.CustomPromise;
        e = (this.ljS = h; this._jS = i; this.ujS = !1, e.PlaySequenceAsync("Get2", new CustomPromise_1.CustomPromise));
        this.QjS(i, t, "Get2", s, e), await h.Promise
    }
    async QjS(i, e, t, s, h)
    {
        try
        {
            await h
        }
        finally
        {
            s === this.cjS && (e.SetUIActive(!1); this.ujS || Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[ObserveSmallSkillSequenceCompletionAsync] Get2 动画未收到 Up 事件，兜底放行技能拖尾", ["Effect", i], ["Sequence", t]); this.HjS())
        }
    }
    NjS(i)
    {
        return 1 === i ? this.njS : 2 === i ? this.sjS : void 0
    }
    VjS(i)
    {
        return 1 === i ? this.GetItem(26) : 2 === i ? this.GetItem(21) : void 0
    }
    $jS(i)
    {
        1 !== i && this.GetItem(26)?.SetUIActive(!1), 2 !== i && this.GetItem(21)?.SetUIActive(!1)
    }
    HjS()
    {
        var i = this.ljS;
        this.ljS = void 0;
        this._jS = 0, i?.SetResult()
    }
    jjS()
    {
        !0 === this.njS?.IsInSequence() && this.njS.StopPrevSequence(!1), !0 === this.sjS?.IsInSequence() && this.sjS.StopPrevSequence(!1)
    }
    XjS()
    {
        this.cjS++;
        this.HjS();
        this.jjS();
        this.GetItem(26)?.SetUIActive(!1);
        this.GetItem(21)?.SetUIActive(!1)
    }
    YjS()
    {
        this.XjS();
        this.ajS?.OnSequencePlayEvent.Unbind();
        this.hjS?.OnSequencePlayEvent.Unbind();
        this.ajS = void 0;
        this.hjS = void 0;
        this.njS?.Clear();
        this.sjS?.Clear();
        this.njS = void 0;
        this.sjS = void 0
    }
    async PlayMechanicTrailAsync(i, e, t, s)
    {
        await MatchThreeGameplayView.U2v(s);
        s = this.zjS(i);
        void 0 !== s && void 0 !== (i = await this.AjS(this.rHS, "UiItem_ItemEffectProp"; this._HS; this.uHS)) && (i.ResetForReuseAt(s), await i.FlyToAsync(e), i.RecycleToPool(); this.rHS.Push(i))
    }
    zjS(e)
    {
        if (void 0 !== this.oHS)
        {
            var t = this.oHS.GetDatas();
            for (let i = 0; i < t.length; i++)
                if (t[i].EnvId === e) return this.oHS.GetItemByIndex(i)
        }
    }
    async coM(i, e)
    {
        let t = this.GetItem(30);
        var s, h;
        2 === e && (s = this.GetText(8)?.GetOwner(); t = s?.GetUIItem() ?? this.GetItem(7)), void 0 !== t && (s = 1 === e ? this.hoM : this.loM; e = 1 === e ? "UiItem_ItemEffectAbsorb" : "UiItem_ItemEffectSandglass"; h = Math.floor(Math.random() * this.sHS.length), (e = await this.AjS(s, e; this.sHS[h]; this.aHS[h])).ResetForReuse(i), await e.FlyToAsync(t), e.RecycleToPool(), s.Push(e))
    }
    async AjS(i, e; t = void 0; s = void 0)
    {
        let h;
        return 0 < i.Size ? h = i.Pop() : (i = this.GetItem(2), await (h = new MatchThreeTrailEffectView_1.MatchThreeTrailEffectView).CreateThenShowByResourceIdAsync(e, i));
        this.JjS(h);
        h.SetCurves(t, s), h
    }
    JjS(i)
    {
        var e, t;
        s = this.GetItem(3);
        h = s?.GetParentAsUIItem();
        void 0 !== s && void 0 !== h && (h = h.GetLGUISpaceAbsolutePosition(); e = s.RelativeLocation; t = s.GetPivot(), i.BindBoard(h.X + e.X - s.GetAnchorOffsetX() + (.5 - t.X) * s.GetWidth(), h.Y + e.Y - s.GetAnchorOffsetY() + (.5 - t.Y) * s.GetHeight(); this.X9S; this.Y9S))
    }
    async PlayReshuffleAsync()
    {
        this.pyM(!1), await this.vyM(!0)
    }
    async ResetForRestartAsync()
    {
        return this.pyM(!0), void 0 !== this.pZy?.Board && void 0 !== this.X8S && (this.Dyn(0 === this.pZy?.Goals.length); this.XjS(); this.FjS(); this.VHS = void 0; this.HmM = void 0; this.NHS && await this.HideScoreAndGradeAsync(); this.vyM(!1))
    }
    pyM(i)
    {
        i && this.cgM();
        this.SetBoardNavigationInputBlocked(!0)
    }
    async vyM(i)
    {
        var t = this.pZy?.Board;
        if (!t || !this.X8S) return !1;
        this.EhM?.SetResult(void 0);
        var e = new CustomPromise_1.CustomPromise;
        s = (this.EhM = e).Promise;
        h = ++this.MhM;
        a = MatchThreeGameplayDefine_1.ROWS + MatchThreeGameplayDefine_1.COLS - 2;
        r = [];
        try
        {
            for (let e = 0; e <= a; e++)
            {
                if (h !== this.MhM || this.IsDestroyOrDestroying) return !1;
                i && 0 === e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MatchThreeGameplayDefine_1.RESHUFFLE_TIPS_TEXT_ID);
                for (let i = 0; i < MatchThreeGameplayDefine_1.ROWS; i++)
                {
                    var o;
                    n = e - i;
                    n < 0 || n >= MatchThreeGameplayDefine_1.COLS || (o = new MatchThreeGameplayDefine_1.GridPosition(i, n), r.push(this.ThM(o; t.GetPiece(i, n), h, s)))
                }
                e < a && await MatchThreeGameplayView.U2v(MatchThreeGameplayDefine_1.RESTART_CLEAN_WAVE_DELAY_MS)
            }
            return (await Promise.all(r), h !== this.MhM || this.IsDestroyOrDestroying) ? !1 : (this.fyM(), !0)
        }
        finally
        {
            this.EhM === e && (this.EhM = void 0)
        }
    }
    async ThM(i, e, t, s)
    {
        let h = this.wjS(i);
        var a = e?.Type ?? 5;
        !(h = h || await this.OjS(i, a, !0)) || t !== this.MhM || this.IsDestroyOrDestroying || (await Promise.race([h.PlayRestartCleanAsync(e), s]), e) || t !== this.MhM || this.IsDestroyOrDestroying || this.wjS(i) === h && (this.DjS(i, void 0); this.xjS(h))
    }
    async ReconcileBoardAsync()
    {
        var t = this.pZy?.Board;
        if (void 0 !== t && void 0 !== this.X8S)
        {
            for (let e = 0; e < MatchThreeGameplayDefine_1.ROWS; e++)
                for (let i = 0; i < MatchThreeGameplayDefine_1.COLS; i++)
                {
                    var s = new MatchThreeGameplayDefine_1.GridPosition(e, i);
                    h = t.GetPiece(e, i);
                    a = this.wjS(s);
                    void 0 === h ? void 0 !== a && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：空格残留单元，回收", ["Pos", `(${e},${i})`], ["Type", a.Type]); this.DjS(s, void 0); this.xjS(a)) : void 0 !== a && a.Type === h.Type || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.ReconcileBoardAsync] 对账：格位与逻辑棋盘不符，重建单元", ["Pos", `(${e},${i})`], ["逻辑", h.Type], ["表现", void 0 === a ? "无单元" : a.Type.toString()]), void 0 !== a && (this.DjS(s, void 0); this.xjS(a)), (await this.OjS(s, h.Type))?.RefreshPieceState(h))
                }
            this.fyM()
        }
    }
    wjS(i)
    {
        return this.X8S?.[i.Row]?.[i.Col]
    }
    DjS(i, e)
    {
        void 0 !== this.X8S && (this.X8S[i.Row][i.Col] = e)
    }
    MjS(e)
    {
        for (let i = 0; i < this.fjS; i++) e.push(this.t$S())
    }
    async t$S()
    {
        var i = await this.LjS(new MatchThreeGameplayDefine_1.GridPosition(0, 0), 5);
        void 0 !== i && this.xjS(i)
    }
    async OjS(i, e; t = !1)
    {
        var s = this.wjS(i);
        s = (void 0 !== s && (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[View.AcquirePieceAsync] 目标格已有单元，先回收再取新", ["Pos", `(${i.Row},${i.Col})`], ["旧Type", s.Type], ["新Type", e]); this.DjS(i, void 0); this.xjS(s)); this.i$S((0; MatchThreeGameplayDefine_1.GetPieceRes)(e)[0]));
        let h = void 0;
        if (0 < s.Size ? (h = s.Pop(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池复用单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e], ["池剩余", s.Size])) : (h = await this.LjS(i, e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[View.AcquirePieceAsync] 池空，复制模板新建单元", ["Pos", `(${i.Row},${i.Col})`], ["Type", e])), void 0 !== h) return t ? await h.ResetForBoardRefreshAsync(i, e) : h.ResetForReuse(i, e);
        this.DjS(i, h), h
    }
    xjS(i)
    {
        this.HmM === i && (this.HmM = void 0), i.RecycleToPool();
        this.i$S(i.PrefabId).Push(i)
    }
    i$S(i)
    {
        let e = this.J9S.get(i);
        return void 0 === e && (e = new Stack_1.Stack; this.J9S.set(i, e)), e
    }
    OnBeforeDestroy()
    {
        this.SetBoardNavigationInputBlocked(!1);
        this.cgM();
        this.MhM++;
        this.EhM?.SetResult(void 0);
        this.EhM = void 0;
        this.TjS();
        this.kHS?.Clear();
        this.kHS = void 0;
        this.FjS();
        this.YjS();
        this.IjS()
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        i = MatchThreeGameplayView.r$S(i);
        if (0 !== i.length && void 0 !== this.pZy)
        {
            i = this.pZy.Board.FindFirstPieceWithComponentTypes(i);
            if (void 0 !== i)
            {
                var i = this.wjS(i);
                e = i?.GetRootItem();
                if (void 0 !== e) return this.HmM = i, [e, e]
            }
        }
    }
    jmM(i)
    {
        void 0 !== i && this.HmM === i && (this.HmM = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeGuideFocusPieceCleared"))
    }
    static r$S(i)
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
}(exports.MatchThreeGameplayView = MatchThreeGameplayView).CyM = "MatchThreeGameplayBoard";
//# sourceMappingURL=MatchThreeGameplayView.js.map
