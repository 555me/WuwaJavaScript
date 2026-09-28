"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePresenter = void 0;
const AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GameUtils_1 = require("../../../../../GameUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
LogReportDefine_1 = require("../../../../LogReport/LogReportDefine");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityMatchThreeConfig_1 = require("../Activity/ActivityMatchThreeConfig");
MatchThreeDefine_1 = require("../MatchThreeDefine");
LevelGoal_1 = require("./Goals/LevelGoal");
SkillRunner_1 = require("./Logic/SkillRunner");
MatchThreeGameplayDefine_1 = require("./MatchThreeGameplayDefine");
LevelMechanic_1 = require("./Mechanics/LevelMechanic");
MatchThreeSuccessPopView_1 = require("./View/MatchThreeSuccessPopView");
class MatchThreePresenter
{
    constructor(t)
    {
        this.G7S = t;
        this.Yzt = void 0;
        this.O7S = [];
        this.q7S = 0;
        this.F7S = 0;
        this.N7S = !1;
        this.V7S = void 0;
        this.H7S = 0;
        this.j7S = [];
        this.ocM = !1;
        this.ncM = !1;
        this.S0M = !1;
        this.M0M = !1;
        this.E0M = 0;
        this.I0M = 0;
        this.T0M = void 0;
        this.R0M = void 0;
        this.w0M = !1;
        this.noM = 0;
        this.$7S = Array.from(
        {
            length: MatchThreeGameplayDefine_1.COLS
        }, () => []);
        this.W7S = [];
        this.K7S = new Array(MatchThreeGameplayDefine_1.COLS);
        this.Q7S = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.X7S = [];
        this.Y7S = [];
        this.z7S = [];
        this.t1M = !1;
        this.J7S = [];
        this.Z7S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.e9S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.t9S = [];
        this.i9S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.ymM = [];
        this.SmM = [];
        this.o9S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.n9S = [];
        this.MmM = [];
        this.s9S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.EmM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.ImM = void 0;
        this.vhM = !1;
        this.a9S = 0;
        this.h9S = t =>
        {
            var i = this.G7S.Energy;
            this.q7S += i - this.F7S - t;
            this.F7S = i;
            this.G7S.CollectSkillPoints(this.O7S; this.Energy);
            this.Yzt?.RefreshGoalProgress()
        };
        this.L0M = (t, i) =>
        {
            0 === this.E0M || "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || (((t = UiManager_1.UiManager.GetView(i))?.TutorialInfo ?? t?.OpenParam)?.OwnerStep?.OwnerGroup?.Id ?? 0) === this.E0M && (this.I0M = i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewOpened] 开场引导图文界面已打开", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.E0M], ["TutorialViewId", i])
        };
        this.P0M = (t, i) =>
        {
            "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || i !== this.I0M || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewClosed] 开场引导图文界面已完整关闭，放行天气提示", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.E0M], ["TutorialViewId", i]); this.T0M?.SetResult(void 0))
        };
        this.i1M = () =>
        {
            this.t1M || (this.t1M = !0, AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_TILE_ADD))
        };
        this.TmM = () =>
        {
            this.ImM?.SetResult(void 0)
        };
        this.MeC = () =>
        {
            this.yhM() && this.ShM(1, MatchThreeDefine_1.SETTLE_REASON_NORMAL)
        };
        this.IeC = () =>
        {
            this.yhM() && this.NcM(0, MatchThreeDefine_1.SETTLE_REASON_NORMAL), UiManager_1.UiManager.OpenView("MatchThreeFailPopView"; this.u9S)
        };
        this.u9S = () =>
        {
            this.a9S++;
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(566);
            t.FunctionMap.set(1; this.c9S), t.FunctionMap.set(2; this.d9S), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.c9S = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this._9S()), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
        };
        this.d9S = () =>
        {
            var t;
            this.a9S < MatchThreePresenter.m9S || !this.G7S.CanLowerGoalDifficulty ? this.RestartAsync() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(565)).FunctionMap.set(1, () =>
            {
                this.RestartAsync()
            }), t.FunctionMap.set(2; this.g9S), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.g9S = () =>
        {
            this.a9S = 0;
            this.RestartAsync(!0)
        };
        this.hkC = Date.now(), t.BindPresenter(this), t.OnWin.add(this.MeC), t.OnLose.add(this.IeC), t.OnSegmentPlay.add(this.h9S);
        this.f9S()
    }
    BindView(t)
    {
        this.Yzt = t
    }
    get Board()
    {
        return this.G7S.Board
    }
    get Goals()
    {
        return this.G7S.Goals
    }
    get RemainingTurns()
    {
        return this.G7S.RemainingTurns
    }
    get MaxTurns()
    {
        return this.G7S.MaxTurns
    }
    get LastTurnCostDelta()
    {
        return this.G7S.LastTurnCostDelta
    }
    get Score()
    {
        return this.G7S.Score
    }
    get LastValidMoves()
    {
        return this.G7S.LastValidMoves
    }
    get LastSwapAccepted()
    {
        return this.G7S.LastSwapAccepted
    }
    get IsGameOver()
    {
        return 3 === this.G7S.State || 4 === this.G7S.State
    }
    CanFocusBoard()
    {
        return !(this.S0M || this.ncM || this.G7S.InputLocked || 0 !== this.G7S.State || void 0 !== this.V7S || this.N7S || this.IsGameOver || void 0 === this.Yzt)
    }
    get Energy()
    {
        return Math.max(0; this.q7S)
    }
    get FullEnergy()
    {
        return this.G7S.FullEnergy
    }
    CollectSkillPoints()
    {
        return this.O7S
    }
    f9S()
    {
        this.F7S = this.G7S.Energy;
        this.q7S = this.F7S;
        this.G7S.CollectSkillPoints(this.O7S; this.Energy)
    }
    AddLandedTrailEnergy(t)
    {
        this.q7S += t;
        for (let t = 0; t < this.O7S.length; t++)
        {
            var i = this.O7S[t];
            this.O7S[t] = new SkillRunner_1.SkillPointDisplayData(i.EnergyNode, i.Icon; this.Energy >= i.EnergyNode, i.Released)
        }
    }
    RequestSwap(t, i)
    {
        var e;
        return !(this.S0M || this.ncM || this.G7S.InputLocked || void 0 !== this.V7S || this.N7S || this.IsGameOver || void 0 === this.Yzt || (e = new CustomPromise_1.CustomPromise; this.V7S = e; this.C9S(t, i, e), 0))
    }
    async RestartAsync(t = !1)
    {
        if (this.N7S) return !1;
        this.N7S = !0;
        try
        {
            if (this.Yzt?.SetBoardNavigationInputBlocked(!0); this.Yzt?.SetRayMaskActive(!0), await this.p9S(), t && this.G7S.LowerGoalDifficulty(), !this.G7S.Reset()) return !1;
            this.H7S = 0;
            this.Yzt?.DiscardEnergyTrails();
            this.f9S();
            var i = this.Yzt;
            return i ? (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_REFRESH), !!await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), t ? (this.ocM = !1; i.ShowTargetPop()) : i.FocusBoardDefaultListener(); this.vhM = !1; this.hkC = Date.now(), !0)) : !1
        }
        finally
        {
            this.Yzt?.SetBoardNavigationInputBlocked(!1);
            this.N7S = !1
        }
    }
    async RewindAsync(t = 1)
    {
        if (this.N7S || !this.G7S.CanRewind) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RewindAsync] 拒绝回退", ["Restarting";
this.N7S], ["CanRewind";
this.G7S.CanRewind], ["State";
this.G7S.State]);
        else
        {
            this.N7S = !0;
            try
            {
                var i;
                this.Yzt?.SetBoardNavigationInputBlocked(!0);
                this.Yzt?.SetRayMaskActive(!0), await this.p9S(), await this.G7S.RewindAsync(t) && (this.H7S = 0; this.Yzt?.DiscardEnergyTrails(); this.f9S(); i = this.Yzt) && await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), i.FocusBoardDefaultListener())
            }
            finally
            {
                this.Yzt?.SetBoardNavigationInputBlocked(!1);
                this.N7S = !1
            }
        }
    }
    async p9S()
    {
        this.V7S && (this.G7S.AbortResolve(), await this.V7S.Promise)
    }
    async C9S(t, i, e)
    {
        try
        {
            var s, h;
            this.Yzt?.SetBoardNavigationInputBlocked(!0);
            this.Yzt?.SetRayMaskActive(!0);
            this.H7S = 0;
            this.j7S.length = 0;
            this.noM = 0, await this.G7S.OnPlayerSwapInput(t, i);
            this.G7S.IsResolveAborted || (s = this.Yzt) && (await s.ReconcileBoardAsync(), s.RefreshTurn(), 0 != (h = -this.G7S.LastTurnCostDelta - this.noM) && s.PlayTurnDelta(h), await s.FlushEnergyTrailsAsync(); this.f9S(), s.RefreshSkillEnergy(), 0 < this.H7S && (await s.ShowGradePopAsync(this.H7S), await s.HideScoreAndGradeAsync()), s.RefreshMechanics(), await this.v9S(s); this.G7S.LastSwapAccepted && s.ResetHintCountdown(); s.SetRayMaskActive(!1); s.SetBoardNavigationInputBlocked(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeBoardSettled))
        }
        finally
        {
            this.V7S === e && (this.V7S = void 0);
            e.SetResult(void 0)
        }
    }
    CollectMechanicDisplays()
    {
        var t;
        i = [];
        e = [];
        for (const s of this.G7S.Mechanics) s instanceof LevelMechanic_1.GenerateSpecialPieceMechanic ? this.G7S.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, s.RoundsUntilFire(this.G7S.Round), s.GenerateCount, !0), MatchThreePresenter.wmM(i, e, t, s.MountRound)) : s instanceof LevelMechanic_1.RecycleSpecialPieceMechanic && this.G7S.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, 0, 0, !1), MatchThreePresenter.wmM(i, e, t, s.MountRound));
        return i
    }
    static wmM(t, i, e, s)
    {
        let h = 0;
        for (; h < i.length && i[h] <= s;) h++;
        t.splice(h, 0, e), i.splice(h, 0, s)
    }
    async TryPlayInitialGuideThenMechanicTipsAsync()
    {
        if (!this.ocM && !this.S0M)
        {
            var t = this.Yzt;
            if (void 0 !== t)
            {
                this.S0M = !0;
                this.w0M = !1;
                var i = new CustomPromise_1.CustomPromise;
                this.R0M = i;
                t.SetRayMaskActive(!0);
                try
                {
                    var e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
                    s = (0, MatchThreeDefine_1.TryGetInitialGuideGroupId)(e);
                    if (void 0 !== s)
                        if (await this.b0M(e, s, i) || this.w0M || this.Yzt !== t) return;
                    await this.PlayInitialMechanicTipsAsync()
                }
                finally
                {
                    this.R0M === i && (this.D0M(); this.R0M = void 0; this.T0M = void 0; this.E0M = 0; this.I0M = 0; this.S0M = !1);
                    this.w0M || this.Yzt !== t || this.ncM || this.IsGameOver || (t.SetRayMaskActive(!1), t.FocusBoardDefaultListener())
                }
            }
        }
    }
    async b0M(t, i, e)
    {
        if (this.E0M = i; this.I0M = 0; this.T0M = new CustomPromise_1.CustomPromise; this.A0M(), !ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(i)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导未触发，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
        var s;
        h = ModelManager_1.ModelManager.GuideModel.CurrentGroupMap?.get(i);
        r = h?.FinishPromise;
        if (void 0 === h || void 0 === r || !MatchThreePresenter.U0M(h)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导没有可等待的图文步骤，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i], ["HasGroupInfo", void 0 !== h], ["HasFinishPromise", void 0 !== r]), !1;
        for (; 0 === this.I0M && !r.IsFulfilled();)
        {
            if (this.w0M) return !0;
            if (0 === h.StateMachine?.CurrentState) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导被服务端拒绝或已重置，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
            await GameUtils_1.GameUtils.WaitFrame()
        }
        return !!this.w0M || (s = this.T0M; 0 === this.I0M || void 0 === s ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 引导结束前未打开图文界面，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1) : ((s = await MatchThreePresenter.B0M(s.Promise, e)) || this.w0M || await GameUtils_1.GameUtils.WaitFrame(), s || this.w0M))
    }
    static U0M(t)
    {
        for (const i of t.StepInfoList)
            if (3 === i.Config.ContentType) return !0;
        return !1
    }
    static async B0M(t, i)
    {
        return Promise.race([t.then(() => !1), i.Promise.then(() => !0)])
    }
    A0M()
    {
        this.M0M || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.L0M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.P0M); this.M0M = !0)
    }
    D0M()
    {
        this.M0M && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.L0M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.P0M); this.M0M = !1)
    }
    x0M()
    {
        this.w0M = !0;
        this.R0M?.SetResult(void 0);
        this.T0M?.SetResult(void 0);
        this.D0M();
        this.E0M = 0;
        this.I0M = 0
    }
    async PlayInitialMechanicTipsAsync()
    {
        if (!this.ocM)
        {
            this.ocM = !0;
            this.scM();
            var t = this.Yzt;
            if (void 0 === t) this.j7S.length = 0;
            else
            {
                t.SetBoardNavigationInputBlocked(!0);
                t.SetRayMaskActive(!0);
                this.ncM = !0;
                try
                {
                    t.RefreshMechanics(), await this.v9S(t)
                }
                finally
                {
                    this.ncM = !1;
                    this.Yzt !== t || this.IsGameOver || (t.SetRayMaskActive(!1); t.SetBoardNavigationInputBlocked(!1))
                }
            }
        }
    }
    scM()
    {
        for (const i of this.G7S.Mechanics)
        {
            var t = i.CreateMountTip(this.G7S.Round);
            void 0 !== t && this.j7S.push(t)
        }
    }
    async PlaySwapAsync(t, i)
    {
        var e = this.Yzt;
        e && (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_MOVE_SUCCESS), await e.PlaySwapAsync(t, i); this.Yzt?.RefreshSkillEnergy())
    }
    async PlaySwapFailAsync(t, i)
    {
        var e = this.Yzt;
        e && (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_MOVE_FAIL), await e.PlaySwapFailAsync(t, i))
    }
    async PlayReshuffleAsync()
    {
        var t = this.Yzt;
        t && (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_REFRESH), await t.PlayReshuffleAsync())
    }
    async PlayBoardAsync(i)
    {
        var e = this.Yzt;
        if (e)
        {
            this.y9S(i);
            this.S9S(i.Clears, i.Hits);
            this.M9S(i.Clears, i.Hits);
            this.RmM(i.Clears, i.Hits);
            this.E9S(i.Clears);
            this.LmM(i.Clears);
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.$7S[t].length = 0;
            e.CaptureHitTargets(i.Hits; this.X7S), e.CaptureClearTargets(i.Clears), await e.PrepareSpawnsAsync(i.Clears);
            for (let t = 0; t < i.Clears.length; t++) this.$7S[i.Clears[t].Pos.Col].push(this.I9S(e, i, t));
            for (let t = 0; t < i.Hits.length; t++)
            {
                var s = i.Hits[t].Pos;
                this.e9S[this.T9S(s)] === t && this.Z7S[this.T9S(s)] < 0 && this.$7S[s.Col].push(this.R9S(e, i.Hits, t, !0))
            }
            this.w9S(i.Moves), e.BuildFallDurations(i.Moves);
            this.t1M = !1;
            this.z7S.length = 0;
            this.J7S.length = 0;
            for (var [t] of this.Y7S) this.J7S.push(e.DetachMovePiece(i.Moves[t]));
            for (let t = 0; t < this.Y7S.length; t++)
            {
                var [h, r] = this.Y7S[t];
                this.z7S.push(this.L9S(e, i.Moves, h, r; this.J7S[t]))
            }
            for (let t = this.W7S.length = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.W7S.push(this.P9S(t));
            await Promise.all(this.W7S);
            this.b9S(), await Promise.all(this.z7S), await e.FlushSpawnsAsync()
        }
    }
    async P9S(t)
    {
        await Promise.all(this.$7S[t])
    }
    T9S(t)
    {
        return t.Row * MatchThreeGameplayDefine_1.COLS + t.Col
    }
    y9S(i)
    {
        this.Z7S.fill(-1);
        this.e9S.fill(-1);
        this.i9S.fill(-1);
        for (let t = this.t9S.length = 0; t < i.Clears.length; t++) this.Z7S[this.T9S(i.Clears[t].Pos)] = t;
        for (let t = 0; t < i.Hits.length; t++)
        {
            var e = this.T9S(i.Hits[t].Pos);
            s = (this.t9S.push(-1); this.i9S[e]);
            s < 0 ? this.e9S[e] = t : this.t9S[s] = t;
            this.i9S[e] = t
        }
    }
    E9S(t)
    {
        this.Q7S.fill(0);
        for (const e of t) this.Q7S[e.Pos.Col]++;
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
        {
            var i = new CustomPromise_1.CustomPromise;
            this.K7S[t] = i;
            0 === this.Q7S[t] && i.SetResult(void 0)
        }
    }
    D9S(t)
    {
        --this.Q7S[t] <= 0 && this.K7S[t]?.SetResult(void 0)
    }
    b9S()
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.Q7S[t] <= 0 || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[PlayBoardAsync] 列任务已收工但该列未报满腾空数，下落将卡死（已强行放行）", ["Col", t], ["未报数";
this.Q7S[t]]); this.Q7S[t] = 0; this.K7S[t]?.SetResult(void 0))
    }
    w9S(i)
    {
        let e = this.Y7S.length = 0;
        for (let t = 1; t <= i.length; t++) t < i.length && i[t].Piece === i[e].Piece || (this.Y7S.push([e, t - e]); e = t)
    }
    async L9S(t, i, e, s, h)
    {
        for (let t = 0; t < s; t++)
        {
            var r = i[e + t];
            a = this.K7S[r.FromCol];
            a = (a && await a.Promise; this.K7S[r.ToCol]);
            a && await a.Promise
        }
        var n = i[e].FromRow < 0 ? this.i1M : void 0;
        await t.PlayMoveTripAsync(i, e, s, h, n)
    }
    S9S(i, e)
    {
        this.ymM.length = 0;
        this.SmM.length = 0;
        this.o9S.fill(-1);
        this.i9S.fill(-1);
        this.n9S.length = 0;
        for (let t = this.MmM.length = 0; t < i.length; t++)
        {
            var s;
            h = i[t].TrailFrom;
            h ? (s = this.PmM(i, e, h); this.ymM.push(s); this.bmM(h,
            {
                IsHit: !1,
                EventIndex: t
            })) : this.ymM.push(void 0)
        }
        for (let t = 0; t < e.length; t++)
        {
            var r;
            a = e[t].TrailFrom;
            a ? (r = this.PmM(i, e, a); this.SmM.push(r); this.bmM(a,
            {
                IsHit: !0,
                EventIndex: t
            })) : this.SmM.push(void 0)
        }
    }
    PmM(t, i, e)
    {
        var s = new CustomPromise_1.CustomPromise;
        return this.DmM(t, i, e) || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CreateStrikeGate] 拖尾源格本段无可放行事件，立即放行目标表现", ["Origin", `(${e.Row},${e.Col})`], ["ClearCount", t.length], ["HitCount", i.length]); s.SetResult(0)), s
    }
    DmM(t, i, e)
    {
        var e = this.T9S(e);
        s = this.Z7S[e];
        if (0 <= s && s < t.length)
        {
            t = t[s];
            if (!t.TrailFrom || t.OpensDirectedTrails) return !0
        }
        for (let t = this.e9S[e]; 0 <= t && t < i.length; t = this.t9S[t])
            if (i[t].OpensDirectedTrails) return !0;
        return !1
    }
    bmM(t, i)
    {
        var e = this.MmM.length;
        i = (this.MmM.push(i); this.n9S.push(-1); this.T9S(t));
        t = this.i9S[i];
        t < 0 ? this.o9S[i] = e : this.n9S[t] = e;
        this.i9S[i] = e
    }
    M9S(t, i)
    {
        this.s9S.fill(void 0);
        for (const e of t) this.U9S(t, i, e.WaitLandAt);
        for (const s of i) this.U9S(t, i, s.WaitLandAt)
    }
    U9S(t, i, e)
    {
        var s, h;
        e && (s = this.T9S(e); this.s9S[s] || (t = 0 <= (h = this.Z7S[s]) && void 0 !== t[h].TrailFrom; h = this.AmM(i, e), t || h ? this.s9S[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[BuildLandGates] 落地锚点本段无带拖尾的消除，等灯格将立刻起播", ["Anchor", `(${e.Row},${e.Col})`])))
    }
    AmM(t, i)
    {
        for (const e of t)
            if (e.Pos.Row === i.Row && e.Pos.Col === i.Col && void 0 !== e.TrailFrom) return !0;
        return !1
    }
    async B9S(t)
    {
        return t ? this.s9S[this.T9S(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    x9S(t)
    {
        this.s9S[this.T9S(t)]?.SetResult(void 0)
    }
    RmM(t, i)
    {
        this.EmM.fill(void 0);
        for (const e of t) this.UmM(t, i, e.WaitDetonationAt);
        for (const s of i) this.UmM(t, i, s.WaitDetonationAt)
    }
    UmM(t, i, e)
    {
        var s;
        e && (s = this.T9S(e); this.EmM[s] || (this.BmM(t, i, e) ? this.EmM[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[BuildDetonationGates] 引爆源本段无消除或受击事件，波及格将立刻起播", ["Source", `(${e.Row},${e.Col})`])))
    }
    BmM(t, i, e)
    {
        var e = this.T9S(e);
        s = this.Z7S[e];
        if (0 <= s && t[s].OpensDetonation) return !0;
        for (let t = this.e9S[e]; 0 <= t; t = this.t9S[t])
            if (i[t].OpensDetonation) return !0;
        return !1
    }
    async xmM(t)
    {
        return t ? this.EmM[this.T9S(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    kmM(t)
    {
        this.EmM[this.T9S(t)]?.SetResult(void 0)
    }
    LmM(t)
    {
        this.ImM = void 0;
        for (const i of t)
            if (6 === i.Reason) return void(this.ImM = new CustomPromise_1.CustomPromise)
    }
    async GmM(t)
    {
        this.ImM && 6 !== t?.Reason && 5 !== t?.Reason && await this.ImM.Promise
    }
    async I9S(t, i, e)
    {
        var s = i.Clears[e];
        h = (await this.GmM(s); this.e9S[this.T9S(s.Pos)]);
        i = (0 <= h && await this.R9S(t, i.Hits, h, !1); this.ymM[e]);
        i ? await this.k9S(t, s, i) : await this.G9S(t, s)
    }
    async R9S(i, e, s, t)
    {
        t && await this.GmM();
        for (let t = s; 0 <= t; t = this.t9S[t])
        {
            const a = e[t];
            await this.B9S(a.WaitLandAt), await this.xmM(a.WaitDetonationAt);
            var h = this.SmM[t];
            r = a.OpensDetonation || a.OpensDirectedTrails ? () =>
            {
                a.OpensDetonation && this.kmM(a.Pos), a.OpensDirectedTrails && this.O9S(a.Pos)
            } : void 0;
            h ? (h = await h.Promise, await i.PlayPieceHitAsync(this.X7S[t], a, r, () =>
            {
                this.x9S(a.Pos)
            }, h * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)) : await i.PlayPieceHitAsync(this.X7S[t], a, r)
        }
    }
    async G9S(t, i)
    {
        await this.B9S(i.WaitLandAt), await this.xmM(i.WaitDetonationAt);
        let e = 1 === i.Type;
        await t.ClearPieceAsync(i, i.DelayMs, () =>
        {
            this.x9S(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.kmM(i.Pos), (e = this.O9S(i.Pos) || e) || this.D9S(i.Pos.Col)
        }; 6 === i.Reason ? this.TmM : void 0), e && this.D9S(i.Pos.Col)
    }
    O9S(i)
    {
        let e = 0;
        for (let t = this.o9S[this.T9S(i)]; 0 <= t; t = this.n9S[t])
        {
            var s = this.MmM[t];
            (s.IsHit ? this.SmM : this.ymM)[s.EventIndex]?.SetResult(e), e++
        }
        return 0 < e
    }
    async k9S(t, i, e)
    {
        e = await e.Promise;
        await this.xmM(i.WaitDetonationAt);
        const s = 1 === i.Type;
        await t.ClearPieceAsync(i, e * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS, () =>
        {
            this.x9S(i.Pos), i.OpensDirectedTrails && this.O9S(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.kmM(i.Pos), s || this.D9S(i.Pos.Col)
        }), s && this.D9S(i.Pos.Col)
    }
    async PlayMechanicTipAsync(t)
    {
        this.Yzt && this.j7S.push(...t)
    }
    async v9S(t)
    {
        if (0 !== this.j7S.length)
            if (this.IsGameOver) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[PlayPendingMechanicTipsAsync] 胜负已定，丢弃机制提示", ["Pending";
this.j7S.length], ["State";
this.G7S.State]);
        this.j7S.length = 0;
        else try
        {
            for (const i of this.j7S) await t.ShowEnvTipsAsync(i.TextId, i.RemainingRounds, i.GenerateCount), await t.HideEnvTipsAsync();
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeEnvTipFinished")
        }
        finally
        {
            this.j7S.length = 0
        }
    }
    async PlaySkillTipAsync(t)
    {
        if (this.Yzt)
            for (const i of t) this.q9S(i).catch(t =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 技能招式横幅独立播放失败", ["Exception", String(t)])
            });
        this.Yzt.PlayRoleSkillAnimAsync(i.IsUltimate).catch(t =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 角色 Spine 独立播放失败", ["Exception", String(t)])
        }), await this.Yzt.PlaySkillCastEffectAsync(i.CastEffect, i.IsUltimate)
    }
    async q9S(t)
    {
        var i = this.Yzt;
        i && (await i.ShowSkillTipsAsync(t.Icon, t.NameKey), i.RefreshSkillEnergy(), await i.HideSkillTipsAsync())
    }
    async PlayPieceTransformAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async t => this.Yzt.TransformPieceAsync(t.Pos, t.Type, t.Piece)))
    }
    async PlayPieceAttachAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async t => this.Yzt.AttachPieceComponentsAsync(t.Pos, t.Piece)))
    }
    async PlayPieceRecolorAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async (t, i) => this.Yzt.PlayPieceRecolorAsync(t; this.F9S(t, i))))
    }
    F9S(t, i)
    {
        return i * (2 === t.Presentation ? MatchThreeGameplayDefine_1.ALLURE_ULTIMATE_RECOLOR_STEP_MS : MatchThreeGameplayDefine_1.TRAIL_LAUNCH_STEP_DELAY_MS)
    }
    async PlaySkillTrailAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async (t, i) => this.N9S(this.Yzt, t, i * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)))
    }
    async N9S(t, i, e)
    {
        await t.PlaySkillTrailAsync(i.Target, i.Type, e), await t.AttachPieceComponentsAsync(i.Target, i.Piece)
    }
    async PlayMechanicTrailAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async (t, i) => this.Yzt.PlayMechanicTrailAsync(t.EnvId, t.Target, t.MechanicType, i * MatchThreeGameplayDefine_1.TRAIL_LAUNCH_STEP_DELAY_MS)))
    }
    async PlayRecycleTrailSettleAsync(i)
    {
        var e = this.Yzt;
        if (e)
        {
            let t = 0;
            for (const s of i) t += s.TurnGain;
            await e.FlushRecycleTrailsAsync(), 0 < t && (await e.PlayTurnDeltaAsync(t); this.noM += t, e.RefreshTurn(this.G7S.RemainingTurns + this.noM))
        }
    }
    async PlayScorePopAsync(t)
    {
        for (const i of t) this.H7S += i.SegmentScore;
        return this.Yzt?.ShowScorePopAsync(this.H7S) ?? Promise.resolve()
    }
    HandleExitConfirmed()
    {
        var t;
        this.yhM() && (this.uk0() ? (t = this._9S(); this.G7S.Score <= 0 ? (this.NcM(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(t), ControllerHolder_1.ControllerHolder.MatchThreeController.End()) : this.ShM(1, MatchThreeDefine_1.SETTLE_REASON_QUIT)) : (this.NcM(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.End()))
    }
    yhM()
    {
        return !this.vhM && (this.vhM = !0)
    }
    ShM(t, i)
    {
        var e = this.l9S();
        this.NcM(t, i), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this._9S()), UiManager_1.UiManager.OpenView("MatchThreeSuccessPopView", e)
    }
    static V9S(t)
    {
        if (!(t <= 0))
        {
            if (0 < (ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelConfig(t)?.Difficulty ?? 0)) return !0;
            for (const i of ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetAllLevelSelectData() ?? [])
                if (i.HardLevelId === t) return !0
        }
        return !1
    }
    uk0()
    {
        var t = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
        return ((ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData())?.GetLevelConfig(t) ?? ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelConfig(t))?.EndLess ?? 0 === this.Goals.length
    }
    l9S()
    {
        var t = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
        i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        e = i?.GetLevelInfo(t);
        i = i?.GetLevelConfig(t) ?? ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetLevelConfig(t);
        t = this.uk0();
        s = !e?.Ylg;
        e = e?.SMs ?? 0;
        h = new MatchThreeSuccessPopView_1.MatchThreeSuccessPopParams;
        return h.IsEndless = t;
        h.Score = this.G7S.Score;
        h.IsNewRecord = t && this.G7S.Score > e;
        h.Rewards = s && 0 < (i?.RewardDrop ?? 0) && (!t || 0 < this.G7S.Score) ? ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.RewardDrop) : [];
        h.OnExit = MatchThreePresenter.H9S, t && (h.OnPrepareRetry = async () => ControllerHolder_1.ControllerHolder.MatchThreeController.PrepareRetryAfterWinAsync(); h.OnRetryAfterClose = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.RetryAfterWinAfterClose()
        }), h
    }
    _9S()
    {
        var t = new Map([[1;
this.G7S.Score]]);
        for (const i of this.Goals) i instanceof LevelGoal_1.ClearTypeCountGoal && t.set(i.CondType; this.G7S.ClearedCountOf(i.TargetType));
        return t
    }
    NcM(t, i)
    {
        var e, s;
        h = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
        h && (e = !0 === ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData()?.CheckChallengeComplete(h.LevelId), (s = new LogReportDefine_1.MatchThreeLevelSettleLogData).i_activity_id = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.ActivityId ?? 0; s.i_activity_type = Protocol_1.Aki.Protocol.uks.Proto_MatchThreeActivity; s.i_level_id = h.LevelId; s.i_inst_diff = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetReportDifficulty(h.LevelId); s.s_trace_id = h.TraceId; s.i_role_id = h.RoleId; s.i_result = t; s.i_reason = i; s.i_score = this.G7S.Score; s.i_score_limit = this.VcM(); s.i_round = this.G7S.RemainingTurns; s.i_count = this.G7S.Round; s.i_first_pass = 1 !== t || e ? 0 : 1; s.i_cost_time = this.HcM(); s.s_tag = this.jcM(), s.o_target_detail.push(this.$cM()), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s))
    }
    VcM()
    {
        let t = 0;
        for (const i of this.Goals)
        {
            if (1 === i.CondType) return i.Target;
            0 === t && i instanceof LevelGoal_1.ClearTypeCountGoal && (t = i.Target)
        }
        return t
    }
    HcM()
    {
        var t = Date.now() - this.hkC;
        return t <= 0 ? 0 : Math.round(t / 1e3)
    }
    jcM()
    {
        var t = [];
        for (const i of this.Goals) i.IsAchieved && t.push(String(i.CondType));
        return t.join(",")
    }
    $cM()
    {
        var t = this.G7S.Stats;
        i = new LogReportDefine_1.MatchThreeTargetDetailData;
        return i.i_big_skill = t.BigSkillCount;
        i.i_small_skill = t.SmallSkillCount;
        i.i_gen_bomb = t.GeneratedBombCount;
        i.i_gen_cross = t.GeneratedCrossCount;
        i.i_gen_ulti = t.GeneratedUltimateCount;
        i.i_del_bomb = t.ClearedBombCount;
        i.i_del_cross = t.ClearedCrossCount;
        i.i_del_ulti = t.ClearedUltimateCount;
        i.i_max_score = t.MaxSegmentScore;
        i.i_gen_round = t.HourglassTurnGain;
        i.i_del_glass = this.G7S.ClearedCountOf(2);
        i.i_del_bott = this.G7S.ClearedCountOf(3), i.o_round_count.push(...t.RoundCountByGrade), i
    }
    Dispose()
    {
        this.x0M();
        this.G7S.AbortResolve();
        this.j7S.length = 0;
        this.G7S.OnWin.delete(this.MeC);
        this.G7S.OnLose.delete(this.IeC);
        this.G7S.OnSegmentPlay.delete(this.h9S);
        this.G7S.Dispose();
        this.Yzt = void 0
    }
}
exports.MatchThreePresenter = MatchThreePresenter, (_a = MatchThreePresenter).m9S = 2;
MatchThreePresenter.H9S = () =>
{
    var t = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
    _a.V9S(t) && UiManager_1.UiManager.CloseView("MatchThreeLevelDetailView"), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
};
//# sourceMappingURL=MatchThreePresenter.js.map
