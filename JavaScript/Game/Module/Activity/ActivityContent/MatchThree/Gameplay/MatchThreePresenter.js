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
        this.cvM = t;
        this.Yzt = void 0;
        this.dvM = [];
        this.mvM = 0;
        this.gvM = 0;
        this.fvM = !1;
        this.CvM = void 0;
        this.pvM = 0;
        this.vvM = [];
        this.e6M = !1;
        this.t6M = !1;
        this.PKM = !1;
        this.bKM = !1;
        this.DKM = 0;
        this.AKM = 0;
        this.UKM = void 0;
        this.BKM = void 0;
        this.xKM = !1;
        this.DxM = 0;
        this.yvM = Array.from(
        {
            length: MatchThreeGameplayDefine_1.COLS
        }, () => []);
        this.SvM = [];
        this.MvM = new Array(MatchThreeGameplayDefine_1.COLS);
        this.EvM = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.IvM = [];
        this.TvM = [];
        this.RvM = [];
        this.S3M = !1;
        this.wvM = [];
        this.LvM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.PvM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.bvM = [];
        this.DvM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.yHM = [];
        this.SHM = [];
        this.UvM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.BvM = [];
        this.MHM = [];
        this.xvM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.EHM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.IHM = void 0;
        this.$OM = !1;
        this.kvM = 0;
        this.GvM = t =>
        {
            var i = this.cvM.Energy;
            this.mvM += i - this.gvM - t;
            this.gvM = i;
            this.cvM.CollectSkillPoints(this.dvM; this.Energy);
            this.Yzt?.RefreshGoalProgress()
        };
        this.kKM = (t, i) =>
        {
            0 === this.DKM || "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || (((t = UiManager_1.UiManager.GetView(i))?.TutorialInfo ?? t?.OpenParam)?.OwnerStep?.OwnerGroup?.Id ?? 0) === this.DKM && (this.AKM = i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewOpened] 开场引导图文界面已打开", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.DKM], ["TutorialViewId", i])
        };
        this.GKM = (t, i) =>
        {
            "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || i !== this.AKM || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewClosed] 开场引导图文界面已完整关闭，放行天气提示", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.DKM], ["TutorialViewId", i]); this.UKM?.SetResult(void 0))
        };
        this.M3M = () =>
        {
            this.S3M || (this.S3M = !0, AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_TILE_ADD))
        };
        this.THM = () =>
        {
            this.IHM?.SetResult(void 0)
        };
        this.MeC = () =>
        {
            this.WOM() && this.KOM(1, MatchThreeDefine_1.SETTLE_REASON_NORMAL)
        };
        this.IeC = () =>
        {
            this.WOM() && this.t7M(0, MatchThreeDefine_1.SETTLE_REASON_NORMAL), UiManager_1.UiManager.OpenView("MatchThreeFailPopView"; this.FvM)
        };
        this.FvM = () =>
        {
            this.kvM++;
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(566);
            t.FunctionMap.set(1; this.NvM), t.FunctionMap.set(2; this.VvM), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.NvM = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this.qvM()), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
        };
        this.VvM = () =>
        {
            var t;
            this.kvM < MatchThreePresenter.HvM || !this.cvM.CanLowerGoalDifficulty ? this.RestartAsync() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(565)).FunctionMap.set(1, () =>
            {
                this.RestartAsync()
            }), t.FunctionMap.set(2; this.jvM), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.jvM = () =>
        {
            this.kvM = 0;
            this.RestartAsync(!0)
        };
        this.hkC = Date.now(), t.BindPresenter(this), t.OnWin.add(this.MeC), t.OnLose.add(this.IeC), t.OnSegmentPlay.add(this.GvM);
        this.$vM()
    }
    BindView(t)
    {
        this.Yzt = t
    }
    get Board()
    {
        return this.cvM.Board
    }
    get Goals()
    {
        return this.cvM.Goals
    }
    get RemainingTurns()
    {
        return this.cvM.RemainingTurns
    }
    get MaxTurns()
    {
        return this.cvM.MaxTurns
    }
    get LastTurnCostDelta()
    {
        return this.cvM.LastTurnCostDelta
    }
    get Score()
    {
        return this.cvM.Score
    }
    get LastValidMoves()
    {
        return this.cvM.LastValidMoves
    }
    get LastSwapAccepted()
    {
        return this.cvM.LastSwapAccepted
    }
    get IsGameOver()
    {
        return 3 === this.cvM.State || 4 === this.cvM.State
    }
    CanFocusBoard()
    {
        return !(this.PKM || this.t6M || this.cvM.InputLocked || 0 !== this.cvM.State || void 0 !== this.CvM || this.fvM || this.IsGameOver || void 0 === this.Yzt)
    }
    get Energy()
    {
        return Math.max(0; this.mvM)
    }
    get FullEnergy()
    {
        return this.cvM.FullEnergy
    }
    CollectSkillPoints()
    {
        return this.dvM
    }
    $vM()
    {
        this.gvM = this.cvM.Energy;
        this.mvM = this.gvM;
        this.cvM.CollectSkillPoints(this.dvM; this.Energy)
    }
    AddLandedTrailEnergy(t)
    {
        this.mvM += t;
        for (let t = 0; t < this.dvM.length; t++)
        {
            var i = this.dvM[t];
            this.dvM[t] = new SkillRunner_1.SkillPointDisplayData(i.EnergyNode, i.Icon; this.Energy >= i.EnergyNode, i.Released)
        }
    }
    RequestSwap(t, i)
    {
        var e;
        return !(this.PKM || this.t6M || this.cvM.InputLocked || void 0 !== this.CvM || this.fvM || this.IsGameOver || void 0 === this.Yzt || (e = new CustomPromise_1.CustomPromise; this.CvM = e; this.WvM(t, i, e), 0))
    }
    async RestartAsync(t = !1)
    {
        if (this.fvM) return !1;
        this.fvM = !0;
        try
        {
            if (this.Yzt?.SetBoardNavigationInputBlocked(!0); this.Yzt?.SetRayMaskActive(!0), await this.KvM(), t && this.cvM.LowerGoalDifficulty(), !this.cvM.Reset()) return !1;
            this.pvM = 0;
            this.Yzt?.DiscardEnergyTrails();
            this.$vM();
            var i = this.Yzt;
            return i ? (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_REFRESH), !!await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), t ? (this.e6M = !1; i.ShowTargetPop()) : i.FocusBoardDefaultListener(); this.$OM = !1; this.hkC = Date.now(), !0)) : !1
        }
        finally
        {
            this.Yzt?.SetBoardNavigationInputBlocked(!1);
            this.fvM = !1
        }
    }
    async RewindAsync(t = 1)
    {
        if (this.fvM || !this.cvM.CanRewind) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RewindAsync] 拒绝回退", ["Restarting";
this.fvM], ["CanRewind";
this.cvM.CanRewind], ["State";
this.cvM.State]);
        else
        {
            this.fvM = !0;
            try
            {
                var i;
                this.Yzt?.SetBoardNavigationInputBlocked(!0);
                this.Yzt?.SetRayMaskActive(!0), await this.KvM(), await this.cvM.RewindAsync(t) && (this.pvM = 0; this.Yzt?.DiscardEnergyTrails(); this.$vM(); i = this.Yzt) && await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), i.FocusBoardDefaultListener())
            }
            finally
            {
                this.Yzt?.SetBoardNavigationInputBlocked(!1);
                this.fvM = !1
            }
        }
    }
    async KvM()
    {
        this.CvM && (this.cvM.AbortResolve(), await this.CvM.Promise)
    }
    async WvM(t, i, e)
    {
        try
        {
            var s, h;
            this.Yzt?.SetBoardNavigationInputBlocked(!0);
            this.Yzt?.SetRayMaskActive(!0);
            this.pvM = 0;
            this.vvM.length = 0;
            this.DxM = 0, await this.cvM.OnPlayerSwapInput(t, i);
            this.cvM.IsResolveAborted || (s = this.Yzt) && (await s.ReconcileBoardAsync(), s.RefreshTurn(), 0 != (h = -this.cvM.LastTurnCostDelta - this.DxM) && s.PlayTurnDelta(h), await s.FlushEnergyTrailsAsync(); this.$vM(), s.RefreshSkillEnergy(), 0 < this.pvM && (await s.ShowGradePopAsync(this.pvM), await s.HideScoreAndGradeAsync()), s.RefreshMechanics(), await this.QvM(s); this.cvM.LastSwapAccepted && s.ResetHintCountdown(); s.SetRayMaskActive(!1); s.SetBoardNavigationInputBlocked(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeBoardSettled))
        }
        finally
        {
            this.CvM === e && (this.CvM = void 0);
            e.SetResult(void 0)
        }
    }
    CollectMechanicDisplays()
    {
        var t;
        i = [];
        e = [];
        for (const s of this.cvM.Mechanics) s instanceof LevelMechanic_1.GenerateSpecialPieceMechanic ? this.cvM.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, s.RoundsUntilFire(this.cvM.Round), s.GenerateCount, !0), MatchThreePresenter.RHM(i, e, t, s.MountRound)) : s instanceof LevelMechanic_1.RecycleSpecialPieceMechanic && this.cvM.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, 0, 0, !1), MatchThreePresenter.RHM(i, e, t, s.MountRound));
        return i
    }
    static RHM(t, i, e, s)
    {
        let h = 0;
        for (; h < i.length && i[h] <= s;) h++;
        t.splice(h, 0, e), i.splice(h, 0, s)
    }
    async TryPlayInitialGuideThenMechanicTipsAsync()
    {
        if (!this.e6M && !this.PKM)
        {
            var t = this.Yzt;
            if (void 0 !== t)
            {
                this.PKM = !0;
                this.xKM = !1;
                var i = new CustomPromise_1.CustomPromise;
                this.BKM = i;
                t.SetRayMaskActive(!0);
                try
                {
                    var e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
                    s = (0, MatchThreeDefine_1.TryGetInitialGuideGroupId)(e);
                    if (void 0 !== s)
                        if (await this.OKM(e, s, i) || this.xKM || this.Yzt !== t) return;
                    await this.PlayInitialMechanicTipsAsync()
                }
                finally
                {
                    this.BKM === i && (this.qKM(); this.BKM = void 0; this.UKM = void 0; this.DKM = 0; this.AKM = 0; this.PKM = !1);
                    this.xKM || this.Yzt !== t || this.t6M || this.IsGameOver || (t.SetRayMaskActive(!1), t.FocusBoardDefaultListener())
                }
            }
        }
    }
    async OKM(t, i, e)
    {
        if (this.DKM = i; this.AKM = 0; this.UKM = new CustomPromise_1.CustomPromise; this.FKM(), !ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(i)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导未触发，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
        var s;
        h = ModelManager_1.ModelManager.GuideModel.CurrentGroupMap?.get(i);
        r = h?.FinishPromise;
        if (void 0 === h || void 0 === r || !MatchThreePresenter.NKM(h)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导没有可等待的图文步骤，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i], ["HasGroupInfo", void 0 !== h], ["HasFinishPromise", void 0 !== r]), !1;
        for (; 0 === this.AKM && !r.IsFulfilled();)
        {
            if (this.xKM) return !0;
            if (0 === h.StateMachine?.CurrentState) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导被服务端拒绝或已重置，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
            await GameUtils_1.GameUtils.WaitFrame()
        }
        return !!this.xKM || (s = this.UKM; 0 === this.AKM || void 0 === s ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 引导结束前未打开图文界面，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1) : ((s = await MatchThreePresenter.VKM(s.Promise, e)) || this.xKM || await GameUtils_1.GameUtils.WaitFrame(), s || this.xKM))
    }
    static NKM(t)
    {
        for (const i of t.StepInfoList)
            if (3 === i.Config.ContentType) return !0;
        return !1
    }
    static async VKM(t, i)
    {
        return Promise.race([t.then(() => !1), i.Promise.then(() => !0)])
    }
    FKM()
    {
        this.bKM || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.kKM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.GKM); this.bKM = !0)
    }
    qKM()
    {
        this.bKM && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.kKM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.GKM); this.bKM = !1)
    }
    HKM()
    {
        this.xKM = !0;
        this.BKM?.SetResult(void 0);
        this.UKM?.SetResult(void 0);
        this.qKM();
        this.DKM = 0;
        this.AKM = 0
    }
    async PlayInitialMechanicTipsAsync()
    {
        if (!this.e6M)
        {
            this.e6M = !0;
            this.i6M();
            var t = this.Yzt;
            if (void 0 === t) this.vvM.length = 0;
            else
            {
                t.SetBoardNavigationInputBlocked(!0);
                t.SetRayMaskActive(!0);
                this.t6M = !0;
                try
                {
                    t.RefreshMechanics(), await this.QvM(t)
                }
                finally
                {
                    this.t6M = !1;
                    this.Yzt !== t || this.IsGameOver || (t.SetRayMaskActive(!1); t.SetBoardNavigationInputBlocked(!1))
                }
            }
        }
    }
    i6M()
    {
        for (const i of this.cvM.Mechanics)
        {
            var t = i.CreateMountTip(this.cvM.Round);
            void 0 !== t && this.vvM.push(t)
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
            this.XvM(i);
            this.YvM(i.Clears, i.Hits);
            this.zvM(i.Clears, i.Hits);
            this.wHM(i.Clears, i.Hits);
            this.JvM(i.Clears);
            this.LHM(i.Clears);
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.yvM[t].length = 0;
            e.CaptureHitTargets(i.Hits; this.IvM), e.CaptureClearTargets(i.Clears), await e.PrepareSpawnsAsync(i.Clears);
            for (let t = 0; t < i.Clears.length; t++) this.yvM[i.Clears[t].Pos.Col].push(this.ZvM(e, i, t));
            for (let t = 0; t < i.Hits.length; t++)
            {
                var s = i.Hits[t].Pos;
                this.PvM[this.eyM(s)] === t && this.LvM[this.eyM(s)] < 0 && this.yvM[s.Col].push(this.tyM(e, i.Hits, t, !0))
            }
            this.iyM(i.Moves), e.BuildFallDurations(i.Moves);
            this.S3M = !1;
            this.RvM.length = 0;
            this.wvM.length = 0;
            for (var [t] of this.TvM) this.wvM.push(e.DetachMovePiece(i.Moves[t]));
            for (let t = 0; t < this.TvM.length; t++)
            {
                var [h, r] = this.TvM[t];
                this.RvM.push(this.ryM(e, i.Moves, h, r; this.wvM[t]))
            }
            for (let t = this.SvM.length = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.SvM.push(this.oyM(t));
            await Promise.all(this.SvM);
            this.nyM(), await Promise.all(this.RvM), await e.FlushSpawnsAsync()
        }
    }
    async oyM(t)
    {
        await Promise.all(this.yvM[t])
    }
    eyM(t)
    {
        return t.Row * MatchThreeGameplayDefine_1.COLS + t.Col
    }
    XvM(i)
    {
        this.LvM.fill(-1);
        this.PvM.fill(-1);
        this.DvM.fill(-1);
        for (let t = this.bvM.length = 0; t < i.Clears.length; t++) this.LvM[this.eyM(i.Clears[t].Pos)] = t;
        for (let t = 0; t < i.Hits.length; t++)
        {
            var e = this.eyM(i.Hits[t].Pos);
            s = (this.bvM.push(-1); this.DvM[e]);
            s < 0 ? this.PvM[e] = t : this.bvM[s] = t;
            this.DvM[e] = t
        }
    }
    JvM(t)
    {
        this.EvM.fill(0);
        for (const e of t) this.EvM[e.Pos.Col]++;
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
        {
            var i = new CustomPromise_1.CustomPromise;
            this.MvM[t] = i;
            0 === this.EvM[t] && i.SetResult(void 0)
        }
    }
    syM(t)
    {
        --this.EvM[t] <= 0 && this.MvM[t]?.SetResult(void 0)
    }
    nyM()
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.EvM[t] <= 0 || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[PlayBoardAsync] 列任务已收工但该列未报满腾空数，下落将卡死（已强行放行）", ["Col", t], ["未报数";
this.EvM[t]]); this.EvM[t] = 0; this.MvM[t]?.SetResult(void 0))
    }
    iyM(i)
    {
        let e = this.TvM.length = 0;
        for (let t = 1; t <= i.length; t++) t < i.length && i[t].Piece === i[e].Piece || (this.TvM.push([e, t - e]); e = t)
    }
    async ryM(t, i, e, s, h)
    {
        for (let t = 0; t < s; t++)
        {
            var r = i[e + t];
            a = this.MvM[r.FromCol];
            a = (a && await a.Promise; this.MvM[r.ToCol]);
            a && await a.Promise
        }
        var n = i[e].FromRow < 0 ? this.M3M : void 0;
        await t.PlayMoveTripAsync(i, e, s, h, n)
    }
    YvM(i, e)
    {
        this.yHM.length = 0;
        this.SHM.length = 0;
        this.UvM.fill(-1);
        this.DvM.fill(-1);
        this.BvM.length = 0;
        for (let t = this.MHM.length = 0; t < i.length; t++)
        {
            var s;
            h = i[t].TrailFrom;
            h ? (s = this.PHM(i, e, h); this.yHM.push(s); this.bHM(h,
            {
                IsHit: !1,
                EventIndex: t
            })) : this.yHM.push(void 0)
        }
        for (let t = 0; t < e.length; t++)
        {
            var r;
            a = e[t].TrailFrom;
            a ? (r = this.PHM(i, e, a); this.SHM.push(r); this.bHM(a,
            {
                IsHit: !0,
                EventIndex: t
            })) : this.SHM.push(void 0)
        }
    }
    PHM(t, i, e)
    {
        var s = new CustomPromise_1.CustomPromise;
        return this.DHM(t, i, e) || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CreateStrikeGate] 拖尾源格本段无可放行事件，立即放行目标表现", ["Origin", `(${e.Row},${e.Col})`], ["ClearCount", t.length], ["HitCount", i.length]); s.SetResult(0)), s
    }
    DHM(t, i, e)
    {
        var e = this.eyM(e);
        s = this.LvM[e];
        if (0 <= s && s < t.length)
        {
            t = t[s];
            if (!t.TrailFrom || t.OpensDirectedTrails) return !0
        }
        for (let t = this.PvM[e]; 0 <= t && t < i.length; t = this.bvM[t])
            if (i[t].OpensDirectedTrails) return !0;
        return !1
    }
    bHM(t, i)
    {
        var e = this.MHM.length;
        i = (this.MHM.push(i); this.BvM.push(-1); this.eyM(t));
        t = this.DvM[i];
        t < 0 ? this.UvM[i] = e : this.BvM[t] = e;
        this.DvM[i] = e
    }
    zvM(t, i)
    {
        this.xvM.fill(void 0);
        for (const e of t) this.hyM(t, i, e.WaitLandAt);
        for (const s of i) this.hyM(t, i, s.WaitLandAt)
    }
    hyM(t, i, e)
    {
        var s, h;
        e && (s = this.eyM(e); this.xvM[s] || (t = 0 <= (h = this.LvM[s]) && void 0 !== t[h].TrailFrom; h = this.AHM(i, e), t || h ? this.xvM[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[BuildLandGates] 落地锚点本段无带拖尾的消除，等灯格将立刻起播", ["Anchor", `(${e.Row},${e.Col})`])))
    }
    AHM(t, i)
    {
        for (const e of t)
            if (e.Pos.Row === i.Row && e.Pos.Col === i.Col && void 0 !== e.TrailFrom) return !0;
        return !1
    }
    async lyM(t)
    {
        return t ? this.xvM[this.eyM(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    _yM(t)
    {
        this.xvM[this.eyM(t)]?.SetResult(void 0)
    }
    wHM(t, i)
    {
        this.EHM.fill(void 0);
        for (const e of t) this.UHM(t, i, e.WaitDetonationAt);
        for (const s of i) this.UHM(t, i, s.WaitDetonationAt)
    }
    UHM(t, i, e)
    {
        var s;
        e && (s = this.eyM(e); this.EHM[s] || (this.BHM(t, i, e) ? this.EHM[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[BuildDetonationGates] 引爆源本段无消除或受击事件，波及格将立刻起播", ["Source", `(${e.Row},${e.Col})`])))
    }
    BHM(t, i, e)
    {
        var e = this.eyM(e);
        s = this.LvM[e];
        if (0 <= s && t[s].OpensDetonation) return !0;
        for (let t = this.PvM[e]; 0 <= t; t = this.bvM[t])
            if (i[t].OpensDetonation) return !0;
        return !1
    }
    async xHM(t)
    {
        return t ? this.EHM[this.eyM(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    kHM(t)
    {
        this.EHM[this.eyM(t)]?.SetResult(void 0)
    }
    LHM(t)
    {
        this.IHM = void 0;
        for (const i of t)
            if (6 === i.Reason) return void(this.IHM = new CustomPromise_1.CustomPromise)
    }
    async GHM(t)
    {
        this.IHM && 6 !== t?.Reason && 5 !== t?.Reason && await this.IHM.Promise
    }
    async ZvM(t, i, e)
    {
        var s = i.Clears[e];
        h = (await this.GHM(s); this.PvM[this.eyM(s.Pos)]);
        i = (0 <= h && await this.tyM(t, i.Hits, h, !1); this.yHM[e]);
        i ? await this.uyM(t, s, i) : await this.cyM(t, s)
    }
    async tyM(i, e, s, t)
    {
        t && await this.GHM();
        for (let t = s; 0 <= t; t = this.bvM[t])
        {
            const a = e[t];
            await this.lyM(a.WaitLandAt), await this.xHM(a.WaitDetonationAt);
            var h = this.SHM[t];
            r = a.OpensDetonation || a.OpensDirectedTrails ? () =>
            {
                a.OpensDetonation && this.kHM(a.Pos), a.OpensDirectedTrails && this.dyM(a.Pos)
            } : void 0;
            h ? (h = await h.Promise, await i.PlayPieceHitAsync(this.IvM[t], a, r, () =>
            {
                this._yM(a.Pos)
            }, h * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)) : await i.PlayPieceHitAsync(this.IvM[t], a, r)
        }
    }
    async cyM(t, i)
    {
        await this.lyM(i.WaitLandAt), await this.xHM(i.WaitDetonationAt);
        let e = 1 === i.Type;
        await t.ClearPieceAsync(i, i.DelayMs, () =>
        {
            this._yM(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.kHM(i.Pos), (e = this.dyM(i.Pos) || e) || this.syM(i.Pos.Col)
        }; 6 === i.Reason ? this.THM : void 0), e && this.syM(i.Pos.Col)
    }
    dyM(i)
    {
        let e = 0;
        for (let t = this.UvM[this.eyM(i)]; 0 <= t; t = this.BvM[t])
        {
            var s = this.MHM[t];
            (s.IsHit ? this.SHM : this.yHM)[s.EventIndex]?.SetResult(e), e++
        }
        return 0 < e
    }
    async uyM(t, i, e)
    {
        e = await e.Promise;
        await this.xHM(i.WaitDetonationAt);
        const s = 1 === i.Type;
        await t.ClearPieceAsync(i, e * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS, () =>
        {
            this._yM(i.Pos), i.OpensDirectedTrails && this.dyM(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.kHM(i.Pos), s || this.syM(i.Pos.Col)
        }), s && this.syM(i.Pos.Col)
    }
    async PlayMechanicTipAsync(t)
    {
        this.Yzt && this.vvM.push(...t)
    }
    async QvM(t)
    {
        if (0 !== this.vvM.length)
            if (this.IsGameOver) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[PlayPendingMechanicTipsAsync] 胜负已定，丢弃机制提示", ["Pending";
this.vvM.length], ["State";
this.cvM.State]);
        this.vvM.length = 0;
        else try
        {
            for (const i of this.vvM) await t.ShowEnvTipsAsync(i.TextId, i.RemainingRounds, i.GenerateCount), await t.HideEnvTipsAsync();
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeEnvTipFinished")
        }
        finally
        {
            this.vvM.length = 0
        }
    }
    async PlaySkillTipAsync(t)
    {
        if (this.Yzt)
            for (const i of t) this.myM(i).catch(t =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 技能招式横幅独立播放失败", ["Exception", String(t)])
            });
        this.Yzt.PlayRoleSkillAnimAsync(i.IsUltimate).catch(t =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 角色 Spine 独立播放失败", ["Exception", String(t)])
        }), await this.Yzt.PlaySkillCastEffectAsync(i.CastEffect, i.IsUltimate)
    }
    async myM(t)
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
        this.Yzt && await Promise.all(t.map(async (t, i) => this.Yzt.PlayPieceRecolorAsync(t; this.gyM(t, i))))
    }
    gyM(t, i)
    {
        return i * (2 === t.Presentation ? MatchThreeGameplayDefine_1.ALLURE_ULTIMATE_RECOLOR_STEP_MS : MatchThreeGameplayDefine_1.TRAIL_LAUNCH_STEP_DELAY_MS)
    }
    async PlaySkillTrailAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async (t, i) => this.fyM(this.Yzt, t, i * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)))
    }
    async fyM(t, i, e)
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
            await e.FlushRecycleTrailsAsync(), 0 < t && (await e.PlayTurnDeltaAsync(t); this.DxM += t, e.RefreshTurn(this.cvM.RemainingTurns + this.DxM))
        }
    }
    async PlayScorePopAsync(t)
    {
        for (const i of t) this.pvM += i.SegmentScore;
        return this.Yzt?.ShowScorePopAsync(this.pvM) ?? Promise.resolve()
    }
    HandleExitConfirmed()
    {
        var t;
        this.WOM() && (this.uk0() ? (t = this.qvM(); this.cvM.Score <= 0 ? (this.t7M(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(t), ControllerHolder_1.ControllerHolder.MatchThreeController.End()) : this.KOM(1, MatchThreeDefine_1.SETTLE_REASON_QUIT)) : (this.t7M(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.End()))
    }
    WOM()
    {
        return !this.$OM && (this.$OM = !0)
    }
    KOM(t, i)
    {
        var e = this.OvM();
        this.t7M(t, i), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this.qvM()), UiManager_1.UiManager.OpenView("MatchThreeSuccessPopView", e)
    }
    static CyM(t)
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
    OvM()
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
        h.Score = this.cvM.Score;
        h.IsNewRecord = t && this.cvM.Score > e;
        h.Rewards = s && 0 < (i?.RewardDrop ?? 0) && (!t || 0 < this.cvM.Score) ? ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.RewardDrop) : [];
        h.OnExit = MatchThreePresenter.pyM, t && (h.OnPrepareRetry = async () => ControllerHolder_1.ControllerHolder.MatchThreeController.PrepareRetryAfterWinAsync(); h.OnRetryAfterClose = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.RetryAfterWinAfterClose()
        }), h
    }
    qvM()
    {
        var t = new Map([[1;
this.cvM.Score]]);
        for (const i of this.Goals) i instanceof LevelGoal_1.ClearTypeCountGoal && t.set(i.CondType; this.cvM.ClearedCountOf(i.TargetType));
        return t
    }
    t7M(t, i)
    {
        var e, s;
        h = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
        h && (e = !0 === ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData()?.CheckChallengeComplete(h.LevelId), (s = new LogReportDefine_1.MatchThreeLevelSettleLogData).i_activity_id = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.ActivityId ?? 0; s.i_activity_type = Protocol_1.Aki.Protocol.uks.Proto_MatchThreeActivity; s.i_level_id = h.LevelId; s.i_inst_diff = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetReportDifficulty(h.LevelId); s.s_trace_id = h.TraceId; s.i_role_id = h.RoleId; s.i_result = t; s.i_reason = i; s.i_score = this.cvM.Score; s.i_score_limit = this.i7M(); s.i_round = this.cvM.RemainingTurns; s.i_count = this.cvM.Round; s.i_first_pass = 1 !== t || e ? 0 : 1; s.i_cost_time = this.r7M(); s.s_tag = this.o7M(), s.o_target_detail.push(this.n7M()), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s))
    }
    i7M()
    {
        let t = 0;
        for (const i of this.Goals)
        {
            if (1 === i.CondType) return i.Target;
            0 === t && i instanceof LevelGoal_1.ClearTypeCountGoal && (t = i.Target)
        }
        return t
    }
    r7M()
    {
        var t = Date.now() - this.hkC;
        return t <= 0 ? 0 : Math.round(t / 1e3)
    }
    o7M()
    {
        var t = [];
        for (const i of this.Goals) i.IsAchieved && t.push(String(i.CondType));
        return t.join(",")
    }
    n7M()
    {
        var t = this.cvM.Stats;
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
        i.i_del_glass = this.cvM.ClearedCountOf(2);
        i.i_del_bott = this.cvM.ClearedCountOf(3), i.o_round_count.push(...t.RoundCountByGrade), i
    }
    Dispose()
    {
        this.HKM();
        this.cvM.AbortResolve();
        this.vvM.length = 0;
        this.cvM.OnWin.delete(this.MeC);
        this.cvM.OnLose.delete(this.IeC);
        this.cvM.OnSegmentPlay.delete(this.GvM);
        this.cvM.Dispose();
        this.Yzt = void 0
    }
}
exports.MatchThreePresenter = MatchThreePresenter, (_a = MatchThreePresenter).HvM = 2;
MatchThreePresenter.pyM = () =>
{
    var t = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
    _a.CyM(t) && UiManager_1.UiManager.CloseView("MatchThreeLevelDetailView"), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
};
//# sourceMappingURL=MatchThreePresenter.js.map
