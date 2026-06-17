"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerGamePlayModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../../NewWorld/Character/Common/CharacterNameDefines");
UiManager_1 = require("../../../Ui/UiManager");
CreatureController_1 = require("../../../World/Controller/CreatureController");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager");
GuessJokerActionRunner_1 = require("./Data/GuessJokerActionRunner");
GuessJokerCardData_1 = require("./Data/GuessJokerCardData");
GuessJokerPlotActionRunner_1 = require("./Data/GuessJokerPlotActionRunner");
GuessJokerRoleData_1 = require("./Data/GuessJokerRoleData");
GuessJokerStageFsm_1 = require("./FSM/GuessJokerStageFsm");
GuessJokerDefine_1 = require("./GuessJokerDefine");
GuessJokerUtils_1 = require("./GuessJokerUtils");
class GuessJokerGamePlayModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.CLf = void 0;
        this.C_u = !1;
        this.IsExit = !1;
        this.nLf = void 0;
        this.N8g = void 0;
        this.V8g = void 0;
        this.yq = -1;
        this.SZg = "";
        this.dFe = -1;
        this.IsFinish = !1;
        this.W2f = void 0;
        this.Q2f = void 0;
        this.rnu = new Map;
        this.RoundNumber = 0;
        this.qkt = [];
        this.FirstPlayerTurn = 1;
        this._Lf = 1;
        this.Q9o = void 0;
        this.Llg = void 0;
        this.ShowInitialNoPairTip = !0;
        this.pTg = new Map;
        this.YOg = void 0;
        this.hGg = void 0;
        this.lGg = void 0;
        this.i9g = new Map;
        this.IsShowAiCards = !1;
        this.OnPlotSequenceEnd = () =>
        {

            this.GetGamePlayView() && this.OpenGamePlayView()
        };
        this.H8g = e =>
        {

            this.CLf.Tick(e);
            this.Q9o?.Tick(e);
            this.Llg?.Tick(e)
        };
        this.j8g = e =>
        {

            this.$8g()
        };
        this.KNg = new Set;
        this.W8g = new Set
    }
    OnInit()
    {

        var e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelList();
        return 0 === e.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker初始化失败：关卡配置表为空"), !1) : (this.yq = e[0].Id, !0)
    }
    OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceEnd; this.OnPlotSequenceEnd);
        this.W8g.clear(), !0
    }
    InitGame()
    {

        this.C_u = !0;
        this.rnu.clear();
        this.i9g.clear()
    }
    EnterGame(e, t, r)
    {

        ModelManager_1.ModelManager.SpringManorModel.ActivityData ? this.C_u ? Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker进入游戏失败：游戏已经开始") : (this.InitGame(); this.InitData(e, t, r); this.InitStateMachine(); this.ChangeState(1); this.EVu()) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker进入游戏失败：活动数据不存在")
    }
    NextRound()
    {

        this.RoundNumber++;
        this.i9g.clear()
    }
    async RematchGame(e, t, r)
    {

        this.nLf && await this.CloseGamePlayViewAsync();
        this.ClearData();
        this.EnterGame(e, t, r)
    }
    ExitGame()
    {

        this.IsExit || (this.IsExit = !0; this.ChangeState(6))
    }
    GameEnd()
    {

        this.SetNpcPokerState(0), UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor();
        this.ClearData()
    }
    SettleGameClear()
    {

        this.C_u = !1
    }
    get InGame()
    {

        return this.C_u
    }
    InitData(e, t, r)
    {

        this.yq = t;
        this.SZg = r;
        r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(t);
        if (r)
        {

            if (this.dFe = r.AiRole, Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "GuessJoker初始化Npc roleId", ["levelId", t], ["RoleId";
this.dFe]), e.xXm && e.xXm.Yru)
            {

                for (const a of e.xXm.Yru)
                {

                    var s = new GuessJokerCardData_1.GuessJokerCardData(a);
                    s.SetBelongPlayerType(1);
                    this.rnu.set(a, s)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "GuessJoker初始化AI手牌", ["cardIdList", e.xXm.Yru.join(",")])
            }
            if (e.BXm && e.BXm.Yru)
            {

                for (const o of e.BXm.Yru)
                {

                    var i = new GuessJokerCardData_1.GuessJokerCardData(o);
                    i.SetBelongPlayerType(0);
                    this.rnu.set(o, i)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "GuessJoker初始化玩家手牌", ["cardIdList", e.BXm.Yru.join(",")])
            }
            this.RoundNumber = 0;
            this.FirstPlayerTurn = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(e.mvf);
            e = r.InitHP;
            this.W2f = new GuessJokerRoleData_1.GuessJokerRoleData(1, e);
            this.Q2f = new GuessJokerRoleData_1.GuessJokerRoleData(0, e);
            r = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(this.yq);
            this.IsFinish = r?.FirstPass ?? !1;
            this.ShowInitialNoPairTip = !this.r9g(1) || !this.r9g(0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker初始化数据失败：关卡配置不存在", ["levelId", t])
    }
    GetBlankCardData()
    {

        for (const e of this.rnu.values())
            if (2 === e.Type) return e
    }
    GetJokerCardId()
    {

        for (const e of this.rnu.values())
            if (1 === e.Type) return e.Id;
        return Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取鬼牌失败：鬼牌数据不存在"), -1
    }
    RemoveCardData(e)
    {

        for (const t of e) this.rnu.get(t) && this.rnu.delete(t)
    }
    ClearData()
    {

        this.C_u = !1;
        this.IsExit = !1;
        this.rnu.clear();
        this.Q9o?.Destroy();
        this.Q9o = void 0;
        this.Llg?.Destroy();
        this.Llg = void 0;
        this._1o();
        this.W2f = void 0;
        this.Q2f = void 0;
        this.ShowInitialNoPairTip = !0;
        this.dFe = -1;
        this.SZg = "";
        this.pTg.clear();
        this.YOg?.Clear();
        this.YOg = void 0;
        this.hGg = void 0;
        this.lGg = void 0;
        this.CLf = void 0
    }
    EVu()
    {

        this.N8g && this._1o();
        this.N8g = TimerSystem_1.GameplayTimerSystem.Forever(this.H8g, TimerSystem_1.MIN_TIME)
    }
    _1o()
    {

        TimerSystem_1.GameplayTimerSystem.Has(this.N8g) && (TimerSystem_1.GameplayTimerSystem.Remove(this.N8g); this.N8g = void 0), TimerSystem_1.GameplayTimerSystem.Has(this.V8g) && (TimerSystem_1.GameplayTimerSystem.Remove(this.V8g); this.V8g = void 0)
    }
    InitStateMachine()
    {

        this.CLf = new GuessJokerStageFsm_1.GuessJokerStageFsm;
        this.CLf.Init()
    }
    ChangeState(e)
    {

        this.CLf.ChangeState(e)
    }
    OpenGamePlayView(r)
    {

        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor(), UiManager_1.UiManager.OpenView("GuessJokerGamePlayView"; this.EntityId, (e, t) =>
        {

            e ? (this.nLf = UiManager_1.UiManager.GetView(t); this.Q9o || (this.Q9o = new GuessJokerActionRunner_1.GuessJokerActionRunner); this.Llg || (this.Llg = new GuessJokerPlotActionRunner_1.GuessJokerPlotActionRunner); this.SetNpcPokerState(0), r?.()) : (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker打开游戏界面失败"); this.ExitGame())
        })
    }
    async CloseGamePlayViewAsync()
    {

        await UiManager_1.UiManager.CloseViewAsync("GuessJokerGamePlayView");
        this.GameEnd();
        this.nLf = void 0
    }
    GetGamePlayView()
    {

        if (this.nLf) return this.nLf;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取游戏界面失败：游戏界面未打开")
    }
    PushActions(e)
    {

        this.Q9o ? this.Q9o.PushActions(e) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker PushActions Fail：ActionRunner is undefined")
    }
    PushPlotActions(e)
    {

        this.Llg ? this.Llg.PushPlotActions(e) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker PushPlotActions Fail：PlotActionRunner is undefined")
    }
    SetWinner(e)
    {

        this._Lf = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(e)
    }
    GetWinner()
    {

        return this._Lf
    }
    GetLevelId()
    {

        return this.yq
    }
    UpdateTaskData(e)
    {

        this.qkt.length = 0;
        this.qkt.push(...e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GuessJokerCardUpdateTaskData)
    }
    GetTaskDataList()
    {

        var e = [...this.qkt];
        return this.qkt.length = 0, e
    }
    r9g(e)
    {

        var e = this.GetHandCardsByPlayer(e);
        t = new Set;
        for (const s of e)
        {

            var r = s.Value;
            if (t.has(r)) return !0;
            t.add(r)
        }
        return !1
    }
    GetRoleId()
    {

        return this.dFe
    }
    get EntityId()
    {

        var e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(this.dFe);
        return e ? e.NpcId : -1
    }
    GetRoleData(e)
    {

        return 1 === e ? this.W2f || void(Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取角色数据失败：AI角色数据不存在")) : this.Q2f || void(Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取角色数据失败：玩家角色数据不存在"))
    }
    UpdateHp(e, t)
    {

        this.GetRoleData(e).SetHp(t)
    }
    GetPlayerPlayCardIdList()
    {

        var e = this.GetHandCardsByPlayer(0);
        t = new Map;
        for (const n of e)
        {

            var r = n.Value;
            t.has(r) || t.set(r, []), t.get(r).push(n)
        }
        var s, i;
        a = [];
        for ([s, i] of t.entries())
        {

            var o = i.length;
            if (!(o < 2))
            {

                if (2 < o)
                    for (const h of i) 2 === h.Type && i.splice(i.indexOf(h), 1);
                o = i.map(e => e.Id);
                a.push(
                {

                    Value: s,
                    CardIdList: o
                })
            }
        }
        return a
    }
    GetAllCardDataList()
    {

        return Array.from(this.rnu.values())
    }
    GetCardDataById(e)
    {

        return this.rnu.get(e)
    }
    QueryCards(e)
    {

        var t = [];
        for (const r of this.rnu.values()) e(r) && t.push(r);
        return t
    }
    GetHandCardsByPlayer(t)
    {

        return this.QueryCards(e => e.GetBelongPlayerType() === t)
    }
    GetAllCardsByPlayer(t)
    {

        return this.QueryCards(e => e.GetBelongPlayerType() === t)
    }
    UpdateCardBelongPlayerType(e; t = void 0)
    {

        Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, `更新卡牌归属玩家类型：${

e.join(",")
}, ` + t);
        for (const s of e)
        {

            var r = this.rnu.get(s);
            r && r.SetBelongPlayerType(t)
        }
    }
    GetLevelIdByNpcId(e)
    {

        e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelByNpcId(e);
        return void 0 === e ? -1 : e.Id
    }
    GetLastUsedPlotId(e)
    {

        return this.pTg.get(e) ?? void 0
    }
    SetLastUsedPlotId(e, t)
    {

        this.pTg.set(e, t)
    }
    CheckBlankCardDisable()
    {

        for (const e of this.rnu.values())
            if (2 === e.Type) return !1;
        return !0
    }
    GetAiSkillId()
    {

        var e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(this.yq);
        return e ? e.AiCardSkill : -1
    }
    MarkRoundStartTipShown(e)
    {

        this.i9g.set(e, !0)
    }
    HasShownRoundStartTip(e)
    {

        return !0 === this.i9g.get(e)
    }
    IsInFirstTutorial()
    {

        var e;
        return !!this.C_u && this.yq === GuessJokerDefine_1.GUESS_JOKER_JINXI_LEVEL_ID && !!(e = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(this.yq)) && !e.FirstPass
    }
    GetPlayerNameByType(e)
    {

        return 0 === e ? ModelManager_1.ModelManager.FunctionModel.GetPlayerName() : (e = this.GetRoleId(), (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)) ? (e = e.Name, MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? e) : "")
    }
    EnterNpcPokerState(e)
    {

        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (!e || !e.Entity) return !1;
        e.Entity.GetComponent(112)?.SyncLinkGameplayAnimBlueprint(2);
        var t = e.Entity.GetComponent(50);
        if (!t) return !1;
        t.IsRegionMoveMode = !0;
        t = e.Entity.GetComponent(3)?.Actor?.Mesh;
        return !!t && !!(e = t.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)) && (e.SetPokerState(0), !0)
    }
    SetNpcPokerState(e)
    {

        var t;
        r = this.GetNpcAnimInst(this.EntityId);
        return !!r && (1 !== e && 2 !== e || (t = Math.floor(Math.random() * GuessJokerDefine_1.GUESS_JOKER_AI_BECHOOSE_CARD_EMOTION_COUNT); r.SetBeChooseEmotionIndex(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "Set NPC Be Choose Emotion Index：" + t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "Set NPC Poker State：" + (0, GuessJokerDefine_1.getPokerStateName)(e)); r.SetPokerState(e), !0)
    }
    SetNpcEnterInteractiveStage(e)
    {

        var t = this.GetNpcAnimInst(this.EntityId);
        t && t.SetPlayerInteractiveStage(e)
    }
    UpdateNpcIdleState()
    {

        var e = this.GetHandCardsByPlayer(1);
        t = this.GetHandCardsByPlayer(0);
        r = e.length;
        t = t.length;
        e = e.some(e => 1 === e.Type);
        let s = 0;
        s = t > GuessJokerDefine_1.GUESS_JOKER_CARD_PLAYER_CARDS_COUNT_LIMIT_ADVANTAGE ? 0 : t < GuessJokerDefine_1.GUESS_JOKER_CARD_PLAYER_CARDS_COUNT_LIMIT_ADVANTAGE && e ? 1 : r < GuessJokerDefine_1.GUESS_JOKER_CARD_AI_CARDS_COUNT_LIMIT_ADVANTAGE && e ? 2 : 0;
        this.SetNpcIdleState(s)
    }
    SetNpcIdleState(e)
    {

        var t = this.GetNpcAnimInst(this.EntityId);
        return !!t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("GuessJokerCard", 78, "【action】Set NPC Idle State：" + (0, GuessJokerDefine_1.getPokerIdleStateName)(e)); t.SetPokerIdleState(e), !0)
    }
    GetNpcAnimInst(e)
    {

        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (t && t.Entity)
        {

            t = t.Entity.GetComponent(3)?.Actor?.Mesh;
            if (t)
            {

                t = t.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY);
                if (t) return t;
                Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取NPC动画实例失败：动画实例不存在", ["NpcId", e], ["AnimInstance", t ? "存在" : "不存在"])
            }
        }
    }
    GetLevelIdList()
    {

        var e = [];
        for (const t of ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelList()) e.push(t.Id);
        return 0 === e.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker获取关卡ID列表失败：关卡配置表为空"), []) : e
    }
    SetActiveDialogLogic(e)
    {

        this.YOg = e
    }
    GetActiveDialogLogic()
    {

        return this.YOg
    }
    SetPlayerDrawnCard(e)
    {

        this.hGg = e
    }
    SetAiDrawnCard(e)
    {

        this.lGg = e
    }
    HasPlayerNewCardInHand()
    {

        var e;
        return void 0 !== this.hGg && void 0 !== (e = this.rnu.get(this.hGg)) && 0 === e.GetBelongPlayerType()
    }
    HasAiNewCardInHand()
    {

        var e;
        return void 0 !== this.lGg && void 0 !== (e = this.rnu.get(this.lGg)) && 1 === e.GetBelongPlayerType()
    }
    ClearPlayerDrawnCard()
    {

        this.hGg = void 0
    }
    ClearAiDrawnCard()
    {

        this.lGg = void 0
    }
    EnableGuessJokerNpcSit(e)
    {

        let t = 0;
        r = 0;
        for (const s of ConfigManager_1.ConfigManager.GuessJokerConfig.GetNpcAndChairMatchInfo())
            if (s.NpcId === e || s.ChairId === e)
            {

                t = s.ChairId;
                r = s.NpcId;
                break
            } 0 === t || 0 === r || (this.W8g.add(r); this.V8g) || (this.V8g = TimerSystem_1.GameplayTimerSystem.Forever(this.j8g, TimerSystem_1.MIN_TIME))
    }
    $8g()
    {

        if (0 !== this.W8g.size)
        {

            for (const t of this.W8g)
            {

                var e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetNpcAndChairMatchInfo().find(e => e.NpcId === t)?.ChairId ?? 0;
                e ? this.K8g(t) && this.Q8g(e) && (this.GuessJokerDoSitDown(t, e); this.W8g.delete(t)) : this.W8g.delete(t)
            }
            0 === this.W8g.size && this.V8g && TimerSystem_1.GameplayTimerSystem.Has(this.V8g) && (TimerSystem_1.GameplayTimerSystem.Remove(this.V8g); this.V8g = void 0)
        }
    }
    K8g(e)
    {

        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity;
        return !!e && !!e?.GetComponent(100)
    }
    Q8g(e)
    {

        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity;
        return !!e && !!(e = e.GetComponent(212)) && !(!(e = e.GetSubEntityInteractLogicController()) || !e.IsSceneInteractionLoadCompleted())
    }
    GuessJokerDoSitDown(e, t)
    {

        var r, s;
        i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity;
        i && (r = i?.GetComponent(100); t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)?.Entity, r) && t && (s = t.GetComponent(212)?.GetSubEntityInteractLogicController()) && s.IsSceneInteractionLoadCompleted() && (s?.Possess(i), s?.IgnoreCollision(), r.DoSitDownAction(t), (s = i.GetComponent(190)?.MainAnimInstance)?.LogicParams && (s.LogicParams.SitDownType = 1; s.LogicParams.bSitDown = !0); this.EnterNpcPokerState(e))
    }
    GetAllGuessJokerNpcIds()
    {

        var e = [];
        for (const r of ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelList())
        {

            var t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(r.AiRole);
            t && e.push(t.NpcId)
        }
        return e
    }
    CheckIsGuessJokerEntityId(e)
    {

        let t = !1;
        for (const r of ConfigManager_1.ConfigManager.GuessJokerConfig.GetNpcAndChairMatchInfo())
            if (r.NpcId === e || r.ChairId === e)
            {

                t = !0;
                break
            } return t
    }
    HideAllGuessJokerNpc()
    {

        for (const e of this.GetAllGuessJokerNpcIds()) this.HideGuessJokerNpc(e)
    }
    ShowAllGuessJokerNpc()
    {

        for (const e of this.GetAllGuessJokerNpcIds()) this.jFg(e)
    }
    ShowOnlyGuessJokerNpc(e)
    {

        for (const t of this.GetAllGuessJokerNpcIds()) t === e ? this.jFg(t) : this.HideGuessJokerNpc(t)
    }
    HideGuessJokerNpc(e)
    {

        var t;
        this.KNg.has(e) || this.GetAllGuessJokerNpcIds().includes(e) && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))?.Valid && t.Entity && (CreatureController_1.CreatureController.SetEntityEnable(t.Entity, !1, "[GuessJoker] 隐藏猜鬼牌NPC"); this.KNg.add(e))
    }
    jFg(e)
    {

        var t;
        this.KNg.has(e) && ((t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))?.Valid && t.Entity && CreatureController_1.CreatureController.SetEntityEnable(t.Entity, !0, "[GuessJoker] 显示猜鬼牌NPC"); this.KNg.delete(e))
    }
    ClearHideJokerNpcRecord(e)
    {

        this.KNg.delete(e)
    }
    async OpenSelectRoleView(e = 0)
    {

        ModelManager_1.ModelManager.SpringManorModel.ActivityData && (await UiManager_1.UiManager.OpenViewAsync("GuessJokerSelectRoleView"; 0 === e ? this.yq : e); this.ShowAllGuessJokerNpc())
    }
    CheckRedDot()
    {

        var e = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
        if (!e) return !1;
        if (!e.IsFunctionUnlocked(1)) return !1;
        let t = 0;
        r = !1;
        for (const a of ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelList())
        {

            var s = e.GetGuessJokerGameData(a.Id);
            if (s)
            {

                if (s.FirstPass && !s.RewardGet)
                {

                    r = !0;
                    break
                }
                if (s.Unlock && !s.FirstPass)
                {

                    t = a.Id;
                    break
                }
            }
        }
        var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GuessJokerUnlockLevelClicked) ?? new Set;
        return r || 0 !== t && !i.has(t)
    }
    GetSkillEffectPlayStrategy(e)
    {

        e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(e);
        return e && 1 === e.EffectPlayStrategy ? 1 : 0
    }
    ShouldPlaySkillEffect(e)
    {

        switch (this.GetSkillEffectPlayStrategy(e))
        {

            case 0:
                return !0;
            case 1:
                return !1;
            default:
                return !0
        }
    }
    ShowPlayGiveUpSkillTip(e)
    {

        e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(e);
        return !!e && e.ShowGiveUpTip
    }
    GuessJokerExitSaveReport()
    {

        var e, t, r;
        this.C_u && ((e = new LogReportDefine_1.GuessJokerExitSaveReport).i_level_id = this.yq; e.s_trace_id = this.SZg; e.i_turn_id = this.RoundNumber; t = this.GetRoleData(0)?.GetHp() ?? 0; r = this.GetRoleData(1)?.GetHp() ?? 0; e.i_role_hp = t; e.i_enemy_hp = r, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
    }
}
exports.GuessJokerGamePlayModel = GuessJokerGamePlayModel;
//# sourceMappingURL=GuessJokerGamePlayModel.js.map
