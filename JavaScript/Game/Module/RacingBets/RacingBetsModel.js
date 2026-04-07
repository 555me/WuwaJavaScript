"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsModel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    CreatureController_1 = require("../../World/Controller/CreatureController"),
    InstanceDungeonEntranceController_1 = require("../InstanceDungeon/InstanceDungeonEntranceController"),
    UiSceneDangoActorManager_1 = require("../UiComponent/UiSceneDangoActorManager"),
    DangoDungeonCommandFactory_1 = require("./Command/DangoDungeonCommandFactory"),
    DangoDungeonCommandQueue_1 = require("./Command/DangoDungeonCommandQueue"),
    RacingBetsDungeonDangoInfo_1 = require("./Data/RacingBetsDungeonDangoInfo"),
    RacingBetsDefine_1 = require("./RacingBetsDefine");
class RacingBetsModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ETc = void 0, this.Pe1 = void 0, this.UseGmState = !1, this.gkc = new Map, this.Ckc = [], this.h8C = [], this._kc = new DangoDungeonCommandQueue_1.DangoDungeonCommandQueue, this.WFc = void 0, this.IsDungeonPlaying = !1, this.DungeonMatchId = 0, this.IsReplayDungeon = !1, this.LeaveDungeonOnEnd = !1, this.OnDangoDungeonEnd = e => {
            UiSceneDangoActorManager_1.UiSceneDangoActorManager.SetAllActorVisible(!0), this.j01(), this.UxC(), UiManager_1.UiManager.CloseView("RacingBetsGamePlayView", () => {
                this.N11()
            }), this.IsDungeonPlaying = !1, this.LeaveDungeonOnEnd && InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
        }, this.OnDangoDungeonPreviewEnd = e => {
            this.LeaveDungeonOnEnd && InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
        }, this.xxC = [], this.BxC = new Map, this.ne1 = [], this.Nx1 = void 0, this.Od1 = void 0, this.yO1 = !1, this.Kz1 = 0, this.Xz1 = 0
    }
    OnClear() {
        return this.UxC(), this.Fd1(), !0
    }
    OnPlayerInfoUpdate(e) {
        this.ETc ? this.ETc.RefreshPlayerData(e) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "OnPlayerInfoUpdate SeasonData is not undefined")
    }
    OnRacingBetsTaskNotify(e) {
        this.ETc && this.ETc.RefreshRewardData(e.CJ_)
    }
    OnRacingBetsMatchResultNotify(e) {
        var t;
        this.ETc && (this.Pe1 = e) && (t = e.mJ_, t = this.ETc.GetLegMatchData(t)) && t.RefreshLegMatchResultNotify(e)
    }
    OnRacingBetsOddsUpdate(e) {
        var t;
        this.ETc && (t = this.ETc.GetLegMatchData(e.mJ_)) && t.RefreshDangoOdds(e)
    }
    OnRacingBetsCloseSettleMenu(e) {
        this.ETc && this.ETc.AddCloseSettleLegMatchId(e)
    }
    RefreshLegMatchResult(e) {
        var t;
        this.ETc && (t = this.ETc.GetLegMatchData(e.mJ_)) && (t.RefreshLegMatchResult(e), 0 < e.YP1 && t.ParentGroupMatchData.RefreshGroupMatchResult(e), this.CheckMatchRedDot())
    }
    GetRacingBetsSeasonData() {
        return this.ETc
    }
    SetRacingBetsSeasonData(e) {
        void 0 !== this.ETc ? Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "SetRacingBetsSeasonData SeasonData is not undefined") : this.ETc = e
    }
    GetRacingBetsLegMatchData(e) {
        if (this.ETc) return this.ETc.GetLegMatchData(e)
    }
    GetLegMatchResultData() {
        return this.Pe1
    }
    SetLegMatchResultData(e) {
        this.Pe1 = e
    }
    GetRacingBetsGroupMatchData(e) {
        if (this.ETc) return this.ETc.GetGroupMatchData(e)
    }
    GetRacingBetsGearList() {
        if (this.ETc) return ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBettingGearList(this.ETc.Id)
    }
    GetRacingBetsBulletScreen(e) {
        if (!this.ETc) return [];
        var t = [];
        for (const n of ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsBulletScreenList(this.ETc.Id)) n.Type !== e || 0 !== n.DangoId && !this.GetDungeonDangoInfo(n.DangoId) || t.push(n);
        return t
    }
    IsFinalLegMatch(e) {
        return !!this.ETc && this.ETc.IsFinalLegMatch(e)
    }
    RacingBetsMatchStart(t, n) {
        if (this.IsDungeonPlaying) Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBets玩法重复开始");
        else {
            this.IsDungeonPlaying = !0, this.DungeonMatchId = t, this.IsReplayDungeon = n.Ep1, this.pkc(n.zz_), this.H01(t), this._kc.Init(), this._kc.BindCommandQueueEndCallBack(this.OnDangoDungeonEnd), this.vkc(this.h8C), this.ykc();
            for (let e = 0; e < n.BJ_.length; e++) {
                var a = n.BJ_[e];
                this.RacingBetsMatchRoundRefresh(t, a, e === n.BJ_.length - 1)
            }
            this._kc.Execute()
        }
    }
    pkc(e) {
        this.Ckc = [], this.gkc.clear();
        var t = [];
        for (const a of e) {
            var n = new RacingBetsDungeonDangoInfo_1.RacingBetsDungeonDangoInfo(a);
            this.gkc.set(n.DangoId, n), n.IsAbuDango() ? t.push(n) : this.Ckc.push(n)
        }
        this.Ckc.sort((e, t) => e.CurPoint !== t.CurPoint ? t.CurPoint - e.CurPoint : t.High - e.High);
        for (let e = 0; e < this.Ckc.length; e++) this.Ckc[e].Rank = e + 1;
        this.h8C = [...this.Ckc, ...t]
    }
    RacingBetsMatchRoundRefresh(e, t, n) {
        var a;
        this.RacingBetsMatchRoundActionRefresh(t), t.gBc ? (this.RefreshLegMatchResult(t.j7n), a = this.ETc.GetLegMatchData(e), this.Qv1(a)) : n && this.V11(this.ETc.Id, e, t.AJ_ + 1)
    }
    RacingBetsMatchPreview(e, t) {
        this.IsDungeonPlaying ? Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBets玩法重复开始") : (this.IsDungeonPlaying = !0, this.DungeonMatchId = e, this.pkc(t.zz_), this.H01(e), this._kc.Init(), this._kc.BindCommandQueueEndCallBack(this.OnDangoDungeonPreviewEnd), t = 1 === this.GetRacingBetsLegMatchData(e)?.Type ? this.h8C.filter(e => e.IsAbuDango()) : this.h8C, this.vkc(t), this.j11(!0), this._kc.Execute())
    }
    RacingBetsMatchRoundActionRefresh(t) {
        for (const n of t.ga1) {
            let e = void 0;
            switch (n.n3s) {
                case Protocol_1.Aki.Protocol.Ca1.Proto_MatchStart:
                    e = this.Skc();
                    break;
                case Protocol_1.Aki.Protocol.Ca1.da1:
                    e = this.Za1();
                    break;
                case Protocol_1.Aki.Protocol.Ca1.DangoRoundStart:
                    e = this.eh1(n.ma1.Kz_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.Proto_MatchRoundDice:
                    e = this.Ekc(t.AJ_, n.ca1.ca1);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.Proto_DangoMove:
                    e = this.Tkc(n.TJ_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.Proto_DangoSkill:
                    e = this.bkc(n.LJ_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.Proto_DangoChangeHigh:
                    e = this.Lkc(n.wJ_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.fa1:
                    e = this.rn1(n.fa1.Kz_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.Yy1:
                    e = this.yS1(n.Yy1.Kz_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.fI1:
                    e = this.mT1(n.fI1.Kz_);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.ARC:
                    e = this.VbC(n.ARC);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.S8C:
                    e = this.x8C(n.S8C);
                    break;
                case Protocol_1.Aki.Protocol.Ca1.lxC:
                    e = this.kxC(n.lxC)
            }
            e.ActionIndex = n.mTs, e.PushBulletScreenTimes(n.vNc)
        }
    }
    RefreshBetsDangoRankInfo(e) {
        let t = !1,
            n = 1;
        for (const i of e) {
            var a = this.gkc.get(i);
            !a || a.IsAbuDango() || (a.Rank !== n && (t = !0), a.LastRank = a.Rank, a.Rank = n, n++)
        }
        return t && this.Ckc.sort((e, t) => e.Rank - t.Rank), t
    }
    vkc(e) {
        var t = this.ETc.Id,
            n = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetMapPointList(t),
            e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsInitDungeonCommand(e, n, t);
        return this._kc.AddCommand(e), e
    }
    ykc() {
        var e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateOpenRacingBetsGameplayView();
        return this._kc.AddCommand(e), e
    }
    j11(e = !1) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateOpenRacingBetsGamePlayPreviewView(e);
        return this._kc.AddCommand(e), e
    }
    Skc() {
        var e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDungeonBeginCommand();
        return this._kc.AddCommand(e), e
    }
    Za1() {
        var e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsRoundStartCommand();
        return this._kc.AddCommand(e), e
    }
    eh1(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoRoundStartCommand(e);
        return this._kc.AddCommand(e), e
    }
    Ekc(e, t) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDiceCommand(e, t);
        return this._kc.AddCommand(e), e
    }
    bkc(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsSkillCommand(e);
        return this._kc.AddCommand(e), e
    }
    Tkc(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoMoveCommand(e);
        return this._kc.AddCommand(e), e
    }
    Lkc(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoChangeHighCommand(e);
        return this._kc.AddCommand(e), e
    }
    rn1(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsChangeDangoCameraBlendCommand(e);
        return this._kc.AddCommand(e), e
    }
    V11(e, t, n) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsNextRoundRequestCommand(e, t, n);
        return this._kc.AddCommand(e), e
    }
    Qv1(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateOpenRacingBetsDungeonResultView(e);
        return this._kc.AddCommand(e), e
    }
    yS1(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoDestinationCommand(e);
        return this._kc.AddCommand(e), e
    }
    mT1(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoRankChangeCommand(e);
        return this._kc.AddCommand(e), e
    }
    VbC(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsDangoTransmitCommand(e);
        return this._kc.AddCommand(e), e
    }
    x8C(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsBlackHoleTransmitCommand(e);
        return this._kc.AddCommand(e), e
    }
    kxC(e) {
        e = DangoDungeonCommandFactory_1.DangoDungeonCommandFactory.CreateRacingBetsOrganEffectCommand(e);
        return this._kc.AddCommand(e), e
    }
    CloseDangoGamePlayPreviewView() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsGamePlayPreviewView", !0), UiSceneDangoActorManager_1.UiSceneDangoActorManager.SetAllActorVisible(!0), this.j01(), UiManager_1.UiManager.CloseView("RacingBetsGamePlayPreviewView", () => {
            this.UxC(), this.IsDungeonPlaying = !1, this.N11(), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsGamePlayPreviewView", !1)
        })
    }
    N11() {
        ModelManager_1.ModelManager.ChessModel.ClearAll();
        for (const t of this.gkc.values()) {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.EntityId);
            e && CreatureController_1.CreatureController.SetEntityEnable(e.Entity, !1, "RacingBetsModel inactive dango")
        }
    }
    RacingBetsAbortDungeon() {
        this._kc?.Abort()
    }
    H01(e) {
        e = this.ETc.GetLegMatchData(e);
        3 === e.GroupMatchType ? AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "race_finals") : 1 === e.Type ? AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "race_groupstage") : AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "race_matchpoint")
    }
    j01() {
        4 === this.ETc.GetCurLegMatchData().GetLegMatchState() ? AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "race_finals") : AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "none")
    }
    GetDungeonRankDangoList() {
        return this.Ckc
    }
    GetDungeonDangoInfo(e) {
        return this.gkc.get(e)
    }
    GetDungeonDangoEntityId(e) {
        var t = this.gkc.get(e);
        return t ? t.EntityId : (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "团子副本无团子数据", ["dangoId", e]), 0)
    }
    IsDungeonBettingDango(e) {
        var t = this.GetRacingBetsLegMatchData(this.DungeonMatchId);
        return !!t && t.BetDangoId === e
    }
    GetCommandActionIndex() {
        return this._kc.CurCommandActionIndex
    }
    async LoadDiceMaterialParameterCollection() {
        if (!this.WFc) {
            const t = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(RacingBetsDefine_1.MPC_DICE_DATE_PATH, UE.MaterialParameterCollection, e => {
                this.WFc = e, t.SetResult(void 0)
            }, 102, "Ui.RacingBetsUi"), await t.Promise
        }
        return this.WFc
    }
    CheckInRacingBetsDungeon() {
        return 31 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.CreatureModel.GetInstanceId())?.InstSubType && ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()
    }
    AddDungeonEffectHandle(e) {
        0 !== e && this.xxC.push(e)
    }
    AddPointDynamicEffect(e, t) {
        0 !== t && this.BxC.set(e, t)
    }
    RefreshPointDynamicEffect(e) {
        var t, n = this.BxC.get(e);
        n && EffectSystem_1.EffectSystem.IsValid(n) && (t = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(e)) && (t = t.HasItem(), EffectSystem_1.EffectSystem.SetEffectHidden(n, t, `[RefreshPointDynamicEffect] Point ${e} has item: ` + t))
    }
    SetActivePointDynamicEffect(e, t) {
        var n = this.BxC.get(e);
        n && EffectSystem_1.EffectSystem.IsValid(n) && EffectSystem_1.EffectSystem.SetEffectHidden(n, t, `[SetActivePointDynamicEffect] Point ${e} is active: ` + t)
    }
    RefreshPointsDynamicEffects(e) {
        for (const t of Array.from(new Set(e))) this.RefreshPointDynamicEffect(t)
    }
    UxC() {
        for (const e of this.xxC) EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1.EffectSystem.StopEffectById(e, "[RacingBetsModel.ClearDungeonEffects]", !0);
        this.xxC.length = 0, this.BxC.clear()
    }
    GetIsFromActivityOpenDungeon() {
        var e = this.yO1;
        return this.yO1 = !1, e
    }
    SetIsFromActivityOpenDungeon() {
        this.yO1 = !0
    }
    GetRankData() {
        return this.ne1
    }
    GetSelfRank() {
        return this.Nx1
    }
    RacingBetsRankRefresh(e) {
        if (this.ne1 = [], e.f91) {
            var t = e.H6n,
                n = (this.Nx1 = {
                    RankStatus: t,
                    RankNum: 0,
                    HeadIcon: e.f91.lJ_,
                    Name: e.f91.H8n,
                    HitNum: e.f91.aJ_,
                    CashNum: e.f91._J_
                }, t === Protocol_1.Aki.Protocol.R8c.Proto_Top50 && (this.Nx1.RankNum = e.E8c), ModelManager_1.ModelManager.PlayerInfoModel?.GetId());
            for (const i of e.jRs) {
                var a = {
                    PlayerId: i.W5n,
                    PlayerHeadPhoto: i.lJ_,
                    RankNum: i.cJ_,
                    Name: i.H8n,
                    HitNum: i.aJ_,
                    CashNum: i._J_
                };
                t === Protocol_1.Aki.Protocol.R8c.cJ_ && a.PlayerId === n && (this.Nx1.RankNum = a.RankNum), this.ne1.push(a)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "团子排行榜数据异常，没有自身数据", ["data", e])
    }
    GetRacingBetsHistoryData() {
        if (this.ETc) {
            var e = [];
            for (const t of this.ETc.GetReverseLegMatchList()) 0 !== t.GetLegMatchState() && e.push(t);
            return e
        }
    }
    SetViewRedDotState(e) {
        let t = LocalStorage_1.LocalStorage.GetPlayer(e);
        t ? t.HasViewed = !0 : t = this.CreateDefaultRedDotState(), LocalStorage_1.LocalStorage.SetPlayer(e, t)
    }
    CreateDefaultRedDotState() {
        return {
            HasViewed: !0,
            LastViewedData: 0
        }
    }
    qd1(e) {
        this.Od1 = TimerSystem_1.RealTimeTimerSystem.EmitOnTime(() => {
            this.CheckRankRedDot()
        }, e * TimeUtil_1.TimeUtil.InverseMillisecond + TimerSystem_1.MIN_TIME)
    }
    Fd1() {
        this.Od1 && (TimerSystem_1.RealTimeTimerSystem.Remove(this.Od1), this.Od1 = void 0)
    }
    CheckRankRedDot() {
        var e, t, n, a, i;
        this.ETc && (this.Fd1(), e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsRankViewRecord) ?? ModelManager_1.ModelManager.RacingBetsModel.CreateDefaultRedDotState(), t = (n = this.ETc.GetCurLegMatchRankOpenTime())[0], n = n[1], a = TimeUtil_1.TimeUtil.GetServerTimeStamp(), i = e.HasViewed, e.LastViewedData < t ? a < t ? this.qd1(t - a + 1) : (e.HasViewed = !1, e.LastViewedData = t, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsRankViewRecord, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate), 0 !== n && a < n && this.qd1(n - a + 1)) : i && 0 !== n && a < n && this.qd1(n - a + 1))
    }
    CheckMatchRedDot() {
        if (this.ETc) {
            var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsMatchViewRecord) ?? ModelManager_1.ModelManager.RacingBetsModel.CreateDefaultRedDotState();
            let e = 0;
            var n, a = this.ETc.GetCurLegMatchData();
            a && (n = a.Id, e = a.IsLegMatchFinished() ? n : Math.max(0, n - 1)), (!t.HasViewed || e > t.LastViewedData) && (t.HasViewed = !1, t.LastViewedData = e, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsMatchViewRecord, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate))
        }
    }
    GetRacingBetsBulletScreenAlpha() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsBulletScreenAlphaRecord) ?? RacingBetsDefine_1.RACING_BETS_BULLET_SCREEN_MAX_ALPHA
    }
    SetRacingBetsBulletScreenAlpha(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsBulletScreenAlphaRecord, e)
    }
    GetRacingBetsBulletScreenShowType() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsBulletScreenShowTypeRecord) ?? 2
    }
    SetRacingBetsBulletScreenShowType(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsBulletScreenShowTypeRecord, e)
    }
    get RayTracingShadowsValue() {
        return this.Kz1
    }
    get DlssValue() {
        return this.Xz1
    }
    SetVisionValue(e, t) {
        this.Kz1 = e, this.Xz1 = t
    }
}
exports.RacingBetsModel = RacingBetsModel;
//# sourceMappingURL=RacingBetsModel.js.map