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
        this.lsM = t;
        this.Yzt = void 0;
        this._sM = [];
        this.usM = 0;
        this.csM = 0;
        this.dsM = !1;
        this.msM = void 0;
        this.gsM = 0;
        this.fsM = [];
        this.AbM = !1;
        this.UbM = !1;
        this.Z2M = !1;
        this.ekM = !1;
        this.tkM = 0;
        this.ikM = 0;
        this.rkM = void 0;
        this.okM = void 0;
        this.nkM = !1;
        this.wyM = 0;
        this.CsM = Array.from(
        {
            length: MatchThreeGameplayDefine_1.COLS
        }, () => []);
        this.psM = [];
        this.vsM = new Array(MatchThreeGameplayDefine_1.COLS);
        this.ysM = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.SsM = [];
        this.MsM = [];
        this.EsM = [];
        this.DRM = !1;
        this.IsM = [];
        this.TsM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.RsM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.wsM = [];
        this.LsM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.dUM = [];
        this.mUM = [];
        this.bsM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(-1);
        this.DsM = [];
        this.gUM = [];
        this.AsM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.fUM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS);
        this.CUM = void 0;
        this.FIM = !1;
        this.UsM = 0;
        this.BsM = t =>
        {
            var i = this.lsM.Energy;
            this.usM += i - this.csM - t;
            this.csM = i;
            this.lsM.CollectSkillPoints(this._sM; this.Energy);
            this.Yzt?.RefreshGoalProgress()
        };
        this.skM = (t, i) =>
        {
            0 === this.tkM || "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || (((t = UiManager_1.UiManager.GetView(i))?.TutorialInfo ?? t?.OpenParam)?.OwnerStep?.OwnerGroup?.Id ?? 0) === this.tkM && (this.ikM = i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewOpened] 开场引导图文界面已打开", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.tkM], ["TutorialViewId", i])
        };
        this.akM = (t, i) =>
        {
            "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || i !== this.ikM || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[OnInitialTutorialViewClosed] 开场引导图文界面已完整关闭，放行天气提示", ["LevelId", ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0], ["GuideGroupId";
this.tkM], ["TutorialViewId", i]); this.rkM?.SetResult(void 0))
        };
        this.URM = () =>
        {
            this.DRM || (this.DRM = !0, AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_TILE_ADD))
        };
        this.pUM = () =>
        {
            this.CUM?.SetResult(void 0)
        };
        this.MeC = () =>
        {
            this.NIM() && this.VIM(1, MatchThreeDefine_1.SETTLE_REASON_NORMAL)
        };
        this.IeC = () =>
        {
            this.NIM() && this.IDM(0, MatchThreeDefine_1.SETTLE_REASON_NORMAL), UiManager_1.UiManager.OpenView("MatchThreeFailPopView"; this.GsM)
        };
        this.GsM = () =>
        {
            this.UsM++;
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(566);
            t.FunctionMap.set(1; this.OsM), t.FunctionMap.set(2; this.qsM), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.OsM = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this.ksM()), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
        };
        this.qsM = () =>
        {
            var t;
            this.UsM < MatchThreePresenter.FsM || !this.lsM.CanLowerGoalDifficulty ? this.RestartAsync() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(565)).FunctionMap.set(1, () =>
            {
                this.RestartAsync()
            }), t.FunctionMap.set(2; this.NsM), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        };
        this.NsM = () =>
        {
            this.UsM = 0;
            this.RestartAsync(!0)
        };
        this.hkC = Date.now(), t.BindPresenter(this), t.OnWin.add(this.MeC), t.OnLose.add(this.IeC), t.OnSegmentPlay.add(this.BsM);
        this.VsM()
    }
    BindView(t)
    {
        this.Yzt = t
    }
    get Board()
    {
        return this.lsM.Board
    }
    get Goals()
    {
        return this.lsM.Goals
    }
    get RemainingTurns()
    {
        return this.lsM.RemainingTurns
    }
    get MaxTurns()
    {
        return this.lsM.MaxTurns
    }
    get LastTurnCostDelta()
    {
        return this.lsM.LastTurnCostDelta
    }
    get Score()
    {
        return this.lsM.Score
    }
    get LastValidMoves()
    {
        return this.lsM.LastValidMoves
    }
    get LastSwapAccepted()
    {
        return this.lsM.LastSwapAccepted
    }
    get IsGameOver()
    {
        return 3 === this.lsM.State || 4 === this.lsM.State
    }
    CanFocusBoard()
    {
        return !(this.Z2M || this.UbM || this.lsM.InputLocked || 0 !== this.lsM.State || void 0 !== this.msM || this.dsM || this.IsGameOver || void 0 === this.Yzt)
    }
    get Energy()
    {
        return Math.max(0; this.usM)
    }
    get FullEnergy()
    {
        return this.lsM.FullEnergy
    }
    CollectSkillPoints()
    {
        return this._sM
    }
    VsM()
    {
        this.csM = this.lsM.Energy;
        this.usM = this.csM;
        this.lsM.CollectSkillPoints(this._sM; this.Energy)
    }
    AddLandedTrailEnergy(t)
    {
        this.usM += t;
        for (let t = 0; t < this._sM.length; t++)
        {
            var i = this._sM[t];
            this._sM[t] = new SkillRunner_1.SkillPointDisplayData(i.EnergyNode, i.Icon; this.Energy >= i.EnergyNode, i.Released)
        }
    }
    RequestSwap(t, i)
    {
        var e;
        return !(this.Z2M || this.UbM || this.lsM.InputLocked || void 0 !== this.msM || this.dsM || this.IsGameOver || void 0 === this.Yzt || (e = new CustomPromise_1.CustomPromise; this.msM = e; this.HsM(t, i, e), 0))
    }
    async RestartAsync(t = !1)
    {
        if (this.dsM) return !1;
        this.dsM = !0;
        try
        {
            if (this.Yzt?.SetBoardNavigationInputBlocked(!0); this.Yzt?.SetRayMaskActive(!0), await this.jsM(), t && this.lsM.LowerGoalDifficulty(), !this.lsM.Reset()) return !1;
            this.gsM = 0;
            this.Yzt?.DiscardEnergyTrails();
            this.VsM();
            var i = this.Yzt;
            return i ? (AudioSystem_1.AudioSystem.PostEvent(MatchThreeGameplayDefine_1.AUDIO_REFRESH), !!await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), t ? (this.AbM = !1; i.ShowTargetPop()) : i.FocusBoardDefaultListener(); this.FIM = !1; this.hkC = Date.now(), !0)) : !1
        }
        finally
        {
            this.Yzt?.SetBoardNavigationInputBlocked(!1);
            this.dsM = !1
        }
    }
    async RewindAsync(t = 1)
    {
        if (this.dsM || !this.lsM.CanRewind) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RewindAsync] 拒绝回退", ["Restarting";
this.dsM], ["CanRewind";
this.lsM.CanRewind], ["State";
this.lsM.State]);
        else
        {
            this.dsM = !0;
            try
            {
                var i;
                this.Yzt?.SetBoardNavigationInputBlocked(!0);
                this.Yzt?.SetRayMaskActive(!0), await this.jsM(), await this.lsM.RewindAsync(t) && (this.gsM = 0; this.Yzt?.DiscardEnergyTrails(); this.VsM(); i = this.Yzt) && await i.ResetForRestartAsync() && (i.RefreshGoalProgress(), i.RefreshMechanics(), i.RefreshTurn(), i.RefreshSkillEnergy(), i.ResetHintCountdown(); i.SetRayMaskActive(!1); i.SetBoardNavigationInputBlocked(!1), i.FocusBoardDefaultListener())
            }
            finally
            {
                this.Yzt?.SetBoardNavigationInputBlocked(!1);
                this.dsM = !1
            }
        }
    }
    async jsM()
    {
        this.msM && (this.lsM.AbortResolve(), await this.msM.Promise)
    }
    async HsM(t, i, e)
    {
        try
        {
            var s, h;
            this.Yzt?.SetBoardNavigationInputBlocked(!0);
            this.Yzt?.SetRayMaskActive(!0);
            this.gsM = 0;
            this.fsM.length = 0;
            this.wyM = 0, await this.lsM.OnPlayerSwapInput(t, i);
            this.lsM.IsResolveAborted || (s = this.Yzt) && (await s.ReconcileBoardAsync(), s.RefreshTurn(), 0 != (h = -this.lsM.LastTurnCostDelta - this.wyM) && s.PlayTurnDelta(h), await s.FlushEnergyTrailsAsync(); this.VsM(), s.RefreshSkillEnergy(), 0 < this.gsM && (await s.ShowGradePopAsync(this.gsM), await s.HideScoreAndGradeAsync()), s.RefreshMechanics(), await this.$sM(s); this.lsM.LastSwapAccepted && s.ResetHintCountdown(); s.SetRayMaskActive(!1); s.SetBoardNavigationInputBlocked(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMatchThreeBoardSettled))
        }
        finally
        {
            this.msM === e && (this.msM = void 0);
            e.SetResult(void 0)
        }
    }
    CollectMechanicDisplays()
    {
        var t;
        i = [];
        e = [];
        for (const s of this.lsM.Mechanics) s instanceof LevelMechanic_1.GenerateSpecialPieceMechanic ? this.lsM.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, s.RoundsUntilFire(this.lsM.Round), s.GenerateCount, !0), MatchThreePresenter.vUM(i, e, t, s.MountRound)) : s instanceof LevelMechanic_1.RecycleSpecialPieceMechanic && this.lsM.Round >= s.MountRound && (t = new LevelMechanic_1.MechanicDisplayData(s.EnvId, s.TargetType, 0, 0, !1), MatchThreePresenter.vUM(i, e, t, s.MountRound));
        return i
    }
    static vUM(t, i, e, s)
    {
        let h = 0;
        for (; h < i.length && i[h] <= s;) h++;
        t.splice(h, 0, e), i.splice(h, 0, s)
    }
    async TryPlayInitialGuideThenMechanicTipsAsync()
    {
        if (!this.AbM && !this.Z2M)
        {
            var t = this.Yzt;
            if (void 0 !== t)
            {
                this.Z2M = !0;
                this.nkM = !1;
                var i = new CustomPromise_1.CustomPromise;
                this.okM = i;
                t.SetRayMaskActive(!0);
                try
                {
                    var e = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
                    s = (0, MatchThreeDefine_1.TryGetInitialGuideGroupId)(e);
                    if (void 0 !== s)
                        if (await this.hkM(e, s, i) || this.nkM || this.Yzt !== t) return;
                    await this.PlayInitialMechanicTipsAsync()
                }
                finally
                {
                    this.okM === i && (this.lkM(); this.okM = void 0; this.rkM = void 0; this.tkM = 0; this.ikM = 0; this.Z2M = !1);
                    this.nkM || this.Yzt !== t || this.UbM || this.IsGameOver || (t.SetRayMaskActive(!1), t.FocusBoardDefaultListener())
                }
            }
        }
    }
    async hkM(t, i, e)
    {
        if (this.tkM = i; this.ikM = 0; this.rkM = new CustomPromise_1.CustomPromise; this._kM(), !ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(i)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导未触发，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
        var s;
        h = ModelManager_1.ModelManager.GuideModel.CurrentGroupMap?.get(i);
        r = h?.FinishPromise;
        if (void 0 === h || void 0 === r || !MatchThreePresenter.ukM(h)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导没有可等待的图文步骤，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i], ["HasGroupInfo", void 0 !== h], ["HasFinishPromise", void 0 !== r]), !1;
        for (; 0 === this.ikM && !r.IsFulfilled();)
        {
            if (this.nkM) return !0;
            if (0 === h.StateMachine?.CurrentState) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 开场引导被服务端拒绝或已重置，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1;
            await GameUtils_1.GameUtils.WaitFrame()
        }
        return !!this.nkM || (s = this.rkM; 0 === this.ikM || void 0 === s ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 97, "[TryPlayInitialGuideAsync] 引导结束前未打开图文界面，直接播放天气提示", ["LevelId", t], ["GuideGroupId", i]), !1) : ((s = await MatchThreePresenter.ckM(s.Promise, e)) || this.nkM || await GameUtils_1.GameUtils.WaitFrame(), s || this.nkM))
    }
    static ukM(t)
    {
        for (const i of t.StepInfoList)
            if (3 === i.Config.ContentType) return !0;
        return !1
    }
    static async ckM(t, i)
    {
        return Promise.race([t.then(() => !1), i.Promise.then(() => !0)])
    }
    _kM()
    {
        this.ekM || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.skM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.akM); this.ekM = !0)
    }
    lkM()
    {
        this.ekM && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.skM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.akM); this.ekM = !1)
    }
    dkM()
    {
        this.nkM = !0;
        this.okM?.SetResult(void 0);
        this.rkM?.SetResult(void 0);
        this.lkM();
        this.tkM = 0;
        this.ikM = 0
    }
    async PlayInitialMechanicTipsAsync()
    {
        if (!this.AbM)
        {
            this.AbM = !0;
            this.BbM();
            var t = this.Yzt;
            if (void 0 === t) this.fsM.length = 0;
            else
            {
                t.SetBoardNavigationInputBlocked(!0);
                t.SetRayMaskActive(!0);
                this.UbM = !0;
                try
                {
                    t.RefreshMechanics(), await this.$sM(t)
                }
                finally
                {
                    this.UbM = !1;
                    this.Yzt !== t || this.IsGameOver || (t.SetRayMaskActive(!1); t.SetBoardNavigationInputBlocked(!1))
                }
            }
        }
    }
    BbM()
    {
        for (const i of this.lsM.Mechanics)
        {
            var t = i.CreateMountTip(this.lsM.Round);
            void 0 !== t && this.fsM.push(t)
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
            this.WsM(i);
            this.KsM(i.Clears, i.Hits);
            this.QsM(i.Clears, i.Hits);
            this.yUM(i.Clears, i.Hits);
            this.XsM(i.Clears);
            this.SUM(i.Clears);
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.CsM[t].length = 0;
            e.CaptureHitTargets(i.Hits; this.SsM), e.CaptureClearTargets(i.Clears), await e.PrepareSpawnsAsync(i.Clears);
            for (let t = 0; t < i.Clears.length; t++) this.CsM[i.Clears[t].Pos.Col].push(this.YsM(e, i, t));
            for (let t = 0; t < i.Hits.length; t++)
            {
                var s = i.Hits[t].Pos;
                this.RsM[this.zsM(s)] === t && this.TsM[this.zsM(s)] < 0 && this.CsM[s.Col].push(this.JsM(e, i.Hits, t, !0))
            }
            this.ZsM(i.Moves), e.BuildFallDurations(i.Moves);
            this.DRM = !1;
            this.EsM.length = 0;
            this.IsM.length = 0;
            for (var [t] of this.MsM) this.IsM.push(e.DetachMovePiece(i.Moves[t]));
            for (let t = 0; t < this.MsM.length; t++)
            {
                var [h, r] = this.MsM[t];
                this.EsM.push(this.eaM(e, i.Moves, h, r; this.IsM[t]))
            }
            for (let t = this.psM.length = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.psM.push(this.taM(t));
            await Promise.all(this.psM);
            this.iaM(), await Promise.all(this.EsM), await e.FlushSpawnsAsync()
        }
    }
    async taM(t)
    {
        await Promise.all(this.CsM[t])
    }
    zsM(t)
    {
        return t.Row * MatchThreeGameplayDefine_1.COLS + t.Col
    }
    WsM(i)
    {
        this.TsM.fill(-1);
        this.RsM.fill(-1);
        this.LsM.fill(-1);
        for (let t = this.wsM.length = 0; t < i.Clears.length; t++) this.TsM[this.zsM(i.Clears[t].Pos)] = t;
        for (let t = 0; t < i.Hits.length; t++)
        {
            var e = this.zsM(i.Hits[t].Pos);
            s = (this.wsM.push(-1); this.LsM[e]);
            s < 0 ? this.RsM[e] = t : this.wsM[s] = t;
            this.LsM[e] = t
        }
    }
    XsM(t)
    {
        this.ysM.fill(0);
        for (const e of t) this.ysM[e.Pos.Col]++;
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
        {
            var i = new CustomPromise_1.CustomPromise;
            this.vsM[t] = i;
            0 === this.ysM[t] && i.SetResult(void 0)
        }
    }
    raM(t)
    {
        --this.ysM[t] <= 0 && this.vsM[t]?.SetResult(void 0)
    }
    iaM()
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++) this.ysM[t] <= 0 || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[PlayBoardAsync] 列任务已收工但该列未报满腾空数，下落将卡死（已强行放行）", ["Col", t], ["未报数";
this.ysM[t]]); this.ysM[t] = 0; this.vsM[t]?.SetResult(void 0))
    }
    ZsM(i)
    {
        let e = this.MsM.length = 0;
        for (let t = 1; t <= i.length; t++) t < i.length && i[t].Piece === i[e].Piece || (this.MsM.push([e, t - e]); e = t)
    }
    async eaM(t, i, e, s, h)
    {
        for (let t = 0; t < s; t++)
        {
            var r = i[e + t];
            a = this.vsM[r.FromCol];
            a = (a && await a.Promise; this.vsM[r.ToCol]);
            a && await a.Promise
        }
        var n = i[e].FromRow < 0 ? this.URM : void 0;
        await t.PlayMoveTripAsync(i, e, s, h, n)
    }
    KsM(i, e)
    {
        this.dUM.length = 0;
        this.mUM.length = 0;
        this.bsM.fill(-1);
        this.LsM.fill(-1);
        this.DsM.length = 0;
        for (let t = this.gUM.length = 0; t < i.length; t++)
        {
            var s;
            h = i[t].TrailFrom;
            h ? (s = this.MUM(i, e, h); this.dUM.push(s); this.EUM(h,
            {
                IsHit: !1,
                EventIndex: t
            })) : this.dUM.push(void 0)
        }
        for (let t = 0; t < e.length; t++)
        {
            var r;
            a = e[t].TrailFrom;
            a ? (r = this.MUM(i, e, a); this.mUM.push(r); this.EUM(a,
            {
                IsHit: !0,
                EventIndex: t
            })) : this.mUM.push(void 0)
        }
    }
    MUM(t, i, e)
    {
        var s = new CustomPromise_1.CustomPromise;
        return this.IUM(t, i, e) || (Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[CreateStrikeGate] 拖尾源格本段无可放行事件，立即放行目标表现", ["Origin", `(${e.Row},${e.Col})`], ["ClearCount", t.length], ["HitCount", i.length]); s.SetResult(0)), s
    }
    IUM(t, i, e)
    {
        var e = this.zsM(e);
        s = this.TsM[e];
        if (0 <= s && s < t.length)
        {
            t = t[s];
            if (!t.TrailFrom || t.OpensDirectedTrails) return !0
        }
        for (let t = this.RsM[e]; 0 <= t && t < i.length; t = this.wsM[t])
            if (i[t].OpensDirectedTrails) return !0;
        return !1
    }
    EUM(t, i)
    {
        var e = this.gUM.length;
        i = (this.gUM.push(i); this.DsM.push(-1); this.zsM(t));
        t = this.LsM[i];
        t < 0 ? this.bsM[i] = e : this.DsM[t] = e;
        this.LsM[i] = e
    }
    QsM(t, i)
    {
        this.AsM.fill(void 0);
        for (const e of t) this.naM(t, i, e.WaitLandAt);
        for (const s of i) this.naM(t, i, s.WaitLandAt)
    }
    naM(t, i, e)
    {
        var s, h;
        e && (s = this.zsM(e); this.AsM[s] || (t = 0 <= (h = this.TsM[s]) && void 0 !== t[h].TrailFrom; h = this.TUM(i, e), t || h ? this.AsM[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[BuildLandGates] 落地锚点本段无带拖尾的消除，等灯格将立刻起播", ["Anchor", `(${e.Row},${e.Col})`])))
    }
    TUM(t, i)
    {
        for (const e of t)
            if (e.Pos.Row === i.Row && e.Pos.Col === i.Col && void 0 !== e.TrailFrom) return !0;
        return !1
    }
    async saM(t)
    {
        return t ? this.AsM[this.zsM(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    aaM(t)
    {
        this.AsM[this.zsM(t)]?.SetResult(void 0)
    }
    yUM(t, i)
    {
        this.fUM.fill(void 0);
        for (const e of t) this.RUM(t, i, e.WaitDetonationAt);
        for (const s of i) this.RUM(t, i, s.WaitDetonationAt)
    }
    RUM(t, i, e)
    {
        var s;
        e && (s = this.zsM(e); this.fUM[s] || (this.wUM(t, i, e) ? this.fUM[s] = new CustomPromise_1.CustomPromise : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[BuildDetonationGates] 引爆源本段无消除或受击事件，波及格将立刻起播", ["Source", `(${e.Row},${e.Col})`])))
    }
    wUM(t, i, e)
    {
        var e = this.zsM(e);
        s = this.TsM[e];
        if (0 <= s && t[s].OpensDetonation) return !0;
        for (let t = this.RsM[e]; 0 <= t; t = this.wsM[t])
            if (i[t].OpensDetonation) return !0;
        return !1
    }
    async LUM(t)
    {
        return t ? this.fUM[this.zsM(t)]?.Promise ?? Promise.resolve() : Promise.resolve()
    }
    PUM(t)
    {
        this.fUM[this.zsM(t)]?.SetResult(void 0)
    }
    SUM(t)
    {
        this.CUM = void 0;
        for (const i of t)
            if (6 === i.Reason) return void(this.CUM = new CustomPromise_1.CustomPromise)
    }
    async bUM(t)
    {
        this.CUM && 6 !== t?.Reason && 5 !== t?.Reason && await this.CUM.Promise
    }
    async YsM(t, i, e)
    {
        var s = i.Clears[e];
        h = (await this.bUM(s); this.RsM[this.zsM(s.Pos)]);
        i = (0 <= h && await this.JsM(t, i.Hits, h, !1); this.dUM[e]);
        i ? await this.haM(t, s, i) : await this.laM(t, s)
    }
    async JsM(i, e, s, t)
    {
        t && await this.bUM();
        for (let t = s; 0 <= t; t = this.wsM[t])
        {
            const a = e[t];
            await this.saM(a.WaitLandAt), await this.LUM(a.WaitDetonationAt);
            var h = this.mUM[t];
            r = a.OpensDetonation || a.OpensDirectedTrails ? () =>
            {
                a.OpensDetonation && this.PUM(a.Pos), a.OpensDirectedTrails && this._aM(a.Pos)
            } : void 0;
            h ? (h = await h.Promise, await i.PlayPieceHitAsync(this.SsM[t], a, r, () =>
            {
                this.aaM(a.Pos)
            }, h * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)) : await i.PlayPieceHitAsync(this.SsM[t], a, r)
        }
    }
    async laM(t, i)
    {
        await this.saM(i.WaitLandAt), await this.LUM(i.WaitDetonationAt);
        let e = 1 === i.Type;
        await t.ClearPieceAsync(i, i.DelayMs, () =>
        {
            this.aaM(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.PUM(i.Pos), (e = this._aM(i.Pos) || e) || this.raM(i.Pos.Col)
        }; 6 === i.Reason ? this.pUM : void 0), e && this.raM(i.Pos.Col)
    }
    _aM(i)
    {
        let e = 0;
        for (let t = this.bsM[this.zsM(i)]; 0 <= t; t = this.DsM[t])
        {
            var s = this.gUM[t];
            (s.IsHit ? this.mUM : this.dUM)[s.EventIndex]?.SetResult(e), e++
        }
        return 0 < e
    }
    async haM(t, i, e)
    {
        e = await e.Promise;
        await this.LUM(i.WaitDetonationAt);
        const s = 1 === i.Type;
        await t.ClearPieceAsync(i, e * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS, () =>
        {
            this.aaM(i.Pos), i.OpensDirectedTrails && this._aM(i.Pos)
        }, () =>
        {
            i.OpensDetonation && this.PUM(i.Pos), s || this.raM(i.Pos.Col)
        }), s && this.raM(i.Pos.Col)
    }
    async PlayMechanicTipAsync(t)
    {
        this.Yzt && this.fsM.push(...t)
    }
    async $sM(t)
    {
        if (0 !== this.fsM.length)
            if (this.IsGameOver) Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[PlayPendingMechanicTipsAsync] 胜负已定，丢弃机制提示", ["Pending";
this.fsM.length], ["State";
this.lsM.State]);
        this.fsM.length = 0;
        else try
        {
            for (const i of this.fsM) await t.ShowEnvTipsAsync(i.TextId, i.RemainingRounds, i.GenerateCount), await t.HideEnvTipsAsync();
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "MatchThreeEnvTipFinished")
        }
        finally
        {
            this.fsM.length = 0
        }
    }
    async PlaySkillTipAsync(t)
    {
        if (this.Yzt)
            for (const i of t) this.uaM(i).catch(t =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 技能招式横幅独立播放失败", ["Exception", String(t)])
            });
        this.Yzt.PlayRoleSkillAnimAsync(i.IsUltimate).catch(t =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlaySkillTipAsync] 角色 Spine 独立播放失败", ["Exception", String(t)])
        }), await this.Yzt.PlaySkillCastEffectAsync(i.CastEffect, i.IsUltimate)
    }
    async uaM(t)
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
        this.Yzt && await Promise.all(t.map(async (t, i) => this.Yzt.PlayPieceRecolorAsync(t; this.caM(t, i))))
    }
    caM(t, i)
    {
        return i * (2 === t.Presentation ? MatchThreeGameplayDefine_1.ALLURE_ULTIMATE_RECOLOR_STEP_MS : MatchThreeGameplayDefine_1.TRAIL_LAUNCH_STEP_DELAY_MS)
    }
    async PlaySkillTrailAsync(t)
    {
        this.Yzt && await Promise.all(t.map(async (t, i) => this.daM(this.Yzt, t, i * MatchThreeGameplayDefine_1.TRAIL_ARRIVE_STEP_DELAY_MS)))
    }
    async daM(t, i, e)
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
            await e.FlushRecycleTrailsAsync(), 0 < t && (await e.PlayTurnDeltaAsync(t); this.wyM += t, e.RefreshTurn(this.lsM.RemainingTurns + this.wyM))
        }
    }
    async PlayScorePopAsync(t)
    {
        for (const i of t) this.gsM += i.SegmentScore;
        return this.Yzt?.ShowScorePopAsync(this.gsM) ?? Promise.resolve()
    }
    HandleExitConfirmed()
    {
        var t;
        this.NIM() && (this.uk0() ? (t = this.ksM(); this.lsM.Score <= 0 ? (this.IDM(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(t), ControllerHolder_1.ControllerHolder.MatchThreeController.End()) : this.VIM(1, MatchThreeDefine_1.SETTLE_REASON_QUIT)) : (this.IDM(0, MatchThreeDefine_1.SETTLE_REASON_QUIT), ControllerHolder_1.ControllerHolder.MatchThreeController.End()))
    }
    NIM()
    {
        return !this.FIM && (this.FIM = !0)
    }
    VIM(t, i)
    {
        var e = this.xsM();
        this.IDM(t, i), ControllerHolder_1.ControllerHolder.MatchThreeController.SubmitResult(this.ksM()), UiManager_1.UiManager.OpenView("MatchThreeSuccessPopView", e)
    }
    static maM(t)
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
    xsM()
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
        h.Score = this.lsM.Score;
        h.IsNewRecord = t && this.lsM.Score > e;
        h.Rewards = s && 0 < (i?.RewardDrop ?? 0) && (!t || 0 < this.lsM.Score) ? ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.RewardDrop) : [];
        h.OnExit = MatchThreePresenter.gaM, t && (h.OnPrepareRetry = async () => ControllerHolder_1.ControllerHolder.MatchThreeController.PrepareRetryAfterWinAsync(); h.OnRetryAfterClose = () =>
        {
            ControllerHolder_1.ControllerHolder.MatchThreeController.RetryAfterWinAfterClose()
        }), h
    }
    ksM()
    {
        var t = new Map([[1;
this.lsM.Score]]);
        for (const i of this.Goals) i instanceof LevelGoal_1.ClearTypeCountGoal && t.set(i.CondType; this.lsM.ClearedCountOf(i.TargetType));
        return t
    }
    IDM(t, i)
    {
        var e, s;
        h = ControllerHolder_1.ControllerHolder.MatchThreeController.Context;
        h && (e = !0 === ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData()?.CheckChallengeComplete(h.LevelId), (s = new LogReportDefine_1.MatchThreeLevelSettleLogData).i_activity_id = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.ActivityId ?? 0; s.i_activity_type = Protocol_1.Aki.Protocol.uks.Proto_MatchThreeActivity; s.i_level_id = h.LevelId; s.i_inst_diff = ActivityMatchThreeConfig_1.ActivityMatchThreeConfig.GetReportDifficulty(h.LevelId); s.s_trace_id = h.TraceId; s.i_role_id = h.RoleId; s.i_result = t; s.i_reason = i; s.i_score = this.lsM.Score; s.i_score_limit = this.TDM(); s.i_round = this.lsM.RemainingTurns; s.i_count = this.lsM.Round; s.i_first_pass = 1 !== t || e ? 0 : 1; s.i_cost_time = this.RDM(); s.s_tag = this.wDM(), s.o_target_detail.push(this.LDM()), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(s))
    }
    TDM()
    {
        let t = 0;
        for (const i of this.Goals)
        {
            if (1 === i.CondType) return i.Target;
            0 === t && i instanceof LevelGoal_1.ClearTypeCountGoal && (t = i.Target)
        }
        return t
    }
    RDM()
    {
        var t = Date.now() - this.hkC;
        return t <= 0 ? 0 : Math.round(t / 1e3)
    }
    wDM()
    {
        var t = [];
        for (const i of this.Goals) i.IsAchieved && t.push(String(i.CondType));
        return t.join(",")
    }
    LDM()
    {
        var t = this.lsM.Stats;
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
        i.i_del_glass = this.lsM.ClearedCountOf(2);
        i.i_del_bott = this.lsM.ClearedCountOf(3), i.o_round_count.push(...t.RoundCountByGrade), i
    }
    Dispose()
    {
        this.dkM();
        this.lsM.AbortResolve();
        this.fsM.length = 0;
        this.lsM.OnWin.delete(this.MeC);
        this.lsM.OnLose.delete(this.IeC);
        this.lsM.OnSegmentPlay.delete(this.BsM);
        this.lsM.Dispose();
        this.Yzt = void 0
    }
}
exports.MatchThreePresenter = MatchThreePresenter, (_a = MatchThreePresenter).FsM = 2;
MatchThreePresenter.gaM = () =>
{
    var t = ControllerHolder_1.ControllerHolder.MatchThreeController.Context?.LevelId ?? 0;
    _a.maM(t) && UiManager_1.UiManager.CloseView("MatchThreeLevelDetailView"), ControllerHolder_1.ControllerHolder.MatchThreeController.End()
};
//# sourceMappingURL=MatchThreePresenter.js.map
