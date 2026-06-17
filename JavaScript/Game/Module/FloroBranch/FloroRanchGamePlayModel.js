"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGamePlayModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    FloroRanchCurrencyData_1 = require("./Data/FloroRanchCurrencyData"),
    FloroRanchEntityActionSystem_1 = require("./Entity/FloroRanchEntityActionSystem"),
    FloroRanchEntityCreateSystem_1 = require("./Entity/FloroRanchEntityCreateSystem"),
    FloroRanchDefine_1 = require("./FloroRanchDefine"),
    FloroRanchDailyInStageState_1 = require("./FSM/Stage/FloroRanchDailyInStageState"),
    FloroRanchStageFsm_1 = require("./FSM/Stage/FloroRanchStageFsm");
class FloroRanchGamePlayModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.SubInstanceId = 0, this.Races = [], this.SkillId = 0,
            this.eDp = void 0, this.IsOver = !1, this.CurStage = 0, this.RemindDay = 0, this.StageTarget = 0,
            this.StageDayCount = 0, this.TotalDayCount = 0, this.EnableToyCount = 0, this.F7c = 0, this.C_u = !
            1, this.IsEndlessMode = !1, this.CoinData = new FloroRanchCurrencyData_1.FloroRanchCurrencyData(1),
            this.DiamondData = new FloroRanchCurrencyData_1.FloroRanchCurrencyData(2), this.ZOu = 0, this
            .ShowEntityDebugInfo = !0, this.p_u = [], this.v_u = [], this.y_u = [], this.DungeonEntity = void 0,
            this.RoleEntity = void 0, this.N9o = new Map, this.sCu = [], this.P2i = [], this.S_u = void 0, this
            .bAu = [], this.ActionInfoList = [], this.NeedReStart = !1, this.NeedSettle = !1, this.IsPause = !1,
            this.IsExit = !1, this.$Ge = (t, i) => {
                var e = this.bAu.length;
                0 < e && this.bAu[e - 1] === i && this.bAu.pop()
            }, this.FloroRanchTimerSystem = new TimerSystem_1.TimerSystemInstance, this.TDe = void 0, this.s1t =
            1, this.LQu = !1, this.J_ = t => {
                this.IsPause || this.FloroRanchTimerSystem.Tick(t * this.s1t)
            }
    }
    SetCurrentActivityData(t) {
        this.eDp = t
    }
    GetCurrentActivityData() {
        return this.eDp || Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
            "FloroRanch获取当前活动数据失败：当前活动数据为空"), this.eDp
    }
    get IsInGamePlay() {
        return this.C_u
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), !0
    }
    InitGame(t, i, e, s) {
        this.ActivityId = t, this.Races = i, this.SkillId = e, this.IsOver = s
    }
    EnterGame(t) {
        ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId("Farm_ConnectBan") : this.C_u ? Log_1.Log.CheckError() && Log_1.Log.Error(
                "FloroRanchGamePlay", 58, "FloroRanch进入游戏失败：游戏已经开始") : (this.InitData(t.Zru), this
                .RefreshDailyTaskData(t.vlu), this.EVu(), this.InitStateMachine(), this.ChangeState(1))
    }
    InitStateMachine() {
        this.S_u = new FloroRanchStageFsm_1.FloroRanchStageFsm, this.S_u.Init()
    }
    CanFsmInsertSkillTask() {
        var t;
        return 2 === this.S_u.GetCurrentStateType() && !!((t = this.S_u.GetCurrentState()) &&
            t instanceof FloroRanchDailyInStageState_1.FloroRanchDailyInStageState) && !t.IsExecutingTask()
    }
    ChangeState(t) {
        this.S_u.ChangeState(t)
    }
    PauseGame() {
        if (this.C_u)
            if (this.IsPause) Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                "FloroRanch暂停游戏失败：游戏已经暂停");
            else {
                this.IsPause = !0;
                for (const t of this.GetShowCardEntityList()) t.GetUiItemComponent()
                    .Pause();
                this.RoleEntity?.GetUiItemComponent()
                    .Pause(), FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.Pause()
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch暂停游戏失败：游戏未开始")
    }
    ResumeGame() {
        if (this.C_u)
            if (this.IsPause) {
                this.IsPause = !1;
                for (const t of this.GetShowCardEntityList()) t.GetUiItemComponent()
                    .Resume();
                this.RoleEntity?.GetUiItemComponent()
                    .Resume(), FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.Resume()
            } else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "FloroRanch恢复游戏失败：游戏未暂停");
        else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch恢复游戏失败：游戏未开始")
    }
    ExitGame(t) {
        this.C_u ? ((this.NeedSettle = t) || this.eDp?.SetSavedStage(this.CurStage), this.IsExit = !0, this
            .ChangeState(5)) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "FloroRanch退出游戏失败：游戏未开始")
    }
    ReStartGame() {
        this.C_u ? (this.NeedReStart = !0, this.IsExit = !0, this.ChangeState(5)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch退出游戏失败：游戏未开始")
    }
    GameEnd() {
        this.C_u ? (this.IVu(), this.ExitAllEntity(), this.ClearData(), this.CloseAllRecordView()) : Log_1.Log
            .CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch退出游戏失败：游戏未开始")
    }
    InitData(t) {
        this.C_u = !0, this.RefreshBasicData(t), this.InitEntityData(t)
    }
    RefreshBasicData(t) {
        this.SubInstanceId = t.vru, this.CurStage = t.Gru, this.CoinData.SetTotal(Number(MathUtils_1.MathUtils
                .LongToBigInt(t.kru))), this.CoinData.SetAmount(Number(MathUtils_1.MathUtils.LongToBigInt(t
                .nlu))), this.DiamondData.SetTotal(Number(MathUtils_1.MathUtils.LongToBigInt(t.Oru))), this
            .DiamondData.SetAmount(Number(MathUtils_1.MathUtils.LongToBigInt(t.slu))), this.StageTarget =
            Number(MathUtils_1.MathUtils.LongToBigInt(t.alu)), this.EnableToyCount = t.kCu, this.IsEndlessMode =
            t.ZUu, this.StageDayCount = t.uDu, this.TotalDayCount = t.zOu, this.RemindDay = t.BNu, this
            .ActionInfoList.length = 0
    }
    InitEntityData(t) {
        this.N9o.clear(), this.p_u.length = 0, this.v_u.length = 0, this.y_u.length = 0, this.AddEntityList(t
            .Dru), this.AddEntityList(t.Bru), this.AddEntityList(t.qru), t.sxu && (this.DungeonEntity =
            FloroRanchEntityCreateSystem_1.FloroRanchEntityCreateSystem.CreateFloroRanchEntity(t.sxu), this
            .N9o.set(this.DungeonEntity.EntityId, this.DungeonEntity)), t.RUs && (this.RoleEntity =
            FloroRanchEntityCreateSystem_1.FloroRanchEntityCreateSystem.CreateFloroRanchEntity(t.RUs), this
            .N9o.set(this.RoleEntity.EntityId, this.RoleEntity))
    }
    OnDayStart(t) {
        this.CurStage = t.tDu, this.IsEndlessMode = t.j1u, this.TotalDayCount = t.zOu, this.RemindDay = t.BNu
    }
    OnStageStart(t) {
        this.StageTarget = Number(MathUtils_1.MathUtils.LongToBigInt(t.j6n)), this.StageDayCount = t._lu,
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh)
    }
    AddEntityList(t) {
        for (const i of t) this.AddEntity(i)
    }
    AddEntity(t) {
        var i, e;
        if (!this.N9o.has(t.Tru)) return i = FloroRanchEntityCreateSystem_1.FloroRanchEntityCreateSystem
            .CreateFloroRanchEntity(t), this.N9o.set(i.EntityId, i), this.CDu(i.EntityType, i), 1 === i
            .EntityType && (e = this.ZOu + 1, this.SetOwnCardEntityCount(e)), i;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch实体Id重复", ["entityId", t
            .Tru
        ])
    }
    RefreshEntityList(t) {
        for (const i of t) this.GetEntity(i.Tru)
            .RefreshEntityData(i)
    }
    RefreshRemoveEntityList(t) {
        for (const i of t) this.GetEntity(i)
            .CheckGetComponent(0)
            .Remove()
    }
    CheckEntityIsExist(t) {
        return this.N9o.has(t)
    }
    GetEntity(t) {
        if (t <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                "FloroRanch获取实体数据失败：实体Id错误", ["entityId", t]), this.N9o.has(t)) return this.N9o.get(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanch获取实体数据失败：实体不存在", [
            "entityId", t
        ])
    }
    RemoveOwnEntityData(t) {
        var i = t.CheckGetComponent(0);
        i.IsValid ? (i.Remove(), this.pDu(t.EntityType, t) && 1 === t.EntityType && (i = this.ZOu - 1, this
            .SetOwnCardEntityCount(i))) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay",
            78, "FloroRanch移除实体数据失败：实体重复移除", ["entityId", t.EntityId])
    }
    ClearRemoveEntity() {
        for (const t of this.N9o.values()) t.CheckGetComponent(0)
            .IsValid || this.N9o.delete(t.EntityId)
    }
    OnShopItemPurchased(t) {
        this.OnCurrencyChange(Number(MathUtils_1.MathUtils.LongToBigInt(t.nlu)), Number(MathUtils_1.MathUtils
            .LongToBigInt(t.slu)));
        let i = void 0;
        switch (t.h5n) {
            case Protocol_1.Aki.Protocol.Idu.Proto_BuyCard:
                i = t.Sdu, FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.AddEntity(i.pdu);
                break;
            case Protocol_1.Aki.Protocol.Idu.Proto_BuyGardGroup:
                i = t.Mdu, this.OpenAndRecordView("FloroRanchCardGroupSelectView", i.Yru);
                break;
            case Protocol_1.Aki.Protocol.Idu.Proto_BuyToy:
                var e = (i = t.Edu)
                    .ydu;
                this.CheckEntityIsExist(e.Tru) ? this.GetEntity(e.Tru)
                    .RefreshEntityData(e) : FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem
                    .AddEntity(e)
        }
    }
    OnTributeResult(t) {
        this.RemindDay = t.BNu, this.CurStage = t.tDu, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnFloroRanchStageInfoRefresh);
        var i = Number(MathUtils_1.MathUtils.LongToBigInt(t.nlu)),
            t = Number(MathUtils_1.MathUtils.LongToBigInt(t.slu));
        this.OnCurrencyChange(i, t)
    }
    OnCurrencyChange(t, i) {
        this.CoinData.SetAmount(t), this.DiamondData.SetAmount(i), this.GetGamePlayView()
            .RefreshCurrencyInfo()
    }
    OpenAndRecordView(s, t, o) {
        UiManager_1.UiManager.OpenView(s, t, (t, i) => {
            var e;
            t ? (t = this.GetGamePlayView(), e = UiManager_1.UiManager.GetView(i), t.AddChild(e), this
                .bAu.push(i), o?.()) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "FloroRanchGamePlay", 58, "FloroRanch打开界面失败", ["viewName", s])
        })
    }
    ShowRecordView() {
        for (const i of this.bAu) {
            var t = UiManager_1.UiManager.GetView(i);
            t && t.SetActive(!0)
        }
        this.GetGamePlayView()
            .SetShowButtonActive(!1)
    }
    HideRecordView() {
        for (const i of this.bAu) {
            var t = UiManager_1.UiManager.GetView(i);
            t && t.SetActive(!1)
        }
        this.GetGamePlayView()
            .SetShowButtonActive(!0)
    }
    CloseAllRecordView() {
        for (const t of this.bAu) UiManager_1.UiManager.CloseViewById(t);
        this.bAu.length = 0
    }
    get OwnCardEntityCount() {
        return this.ZOu
    }
    SetOwnCardEntityCount(t) {
        this.ZOu = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchCardEntityCountChange)
    }
    ExitAllEntity() {
        for (const i of this.N9o.values()) {
            var t = i.GetUiItemComponent();
            t && t.Exit()
        }
    }
    ClearData() {
        this.C_u = !1, this.ActivityId = 0, this.SubInstanceId = 0, this.Races.length = 0, this.SkillId = 0,
            this.CurStage = 0, this.RemindDay = 0, this.p_u.length = 0, this.v_u.length = 0, this.y_u.length =
            0, this.DungeonEntity = void 0, this.RoleEntity = void 0, this.P2i.length = 0, this.S_u = void 0,
            this.IsPause = !1, this.bAu.length = 0, this.F7c = 0, this.sCu.length = 0, this.ZOu = 0, this
            .NeedReStart = !1, this.IsExit = !1, this.eDp = void 0, this.ActionInfoList.length = 0, this.N9o
            .clear()
    }
    RefreshDailyTaskData(t) {
        this.P2i = t
    }
    GetDailyTaskList() {
        var t = [...this.P2i];
        return this.P2i.length = 0, t
    }
    CDu(t, i) {
        switch (t) {
            case 0:
                this.p_u.push(i);
                break;
            case 1:
                this.v_u.push(i);
                break;
            case 2:
                this.y_u.push(i);
                break;
            case 3:
                this.DungeonEntity ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                        "FloroRanch添加实体失败：DungeonEntity已存在 不可重复添加", ["entityId", i.EntityId]) : this
                    .DungeonEntity = i;
                break;
            case 4:
                this.RoleEntity ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "FloroRanch添加实体失败：RoleEntity已存在 不可重复添加", ["entityId", i.EntityId]) : this.RoleEntity = i;
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "FloroRanch添加实体失败：EntityType错误", ["type", t])
        }
    }
    pDu(t, i) {
        let e = -1;
        switch (t) {
            case 0:
                -1 !== (e = this.p_u.indexOf(i)) && this.p_u.splice(e, 1);
                break;
            case 1:
                -1 !== (e = this.v_u.indexOf(i)) && this.v_u.splice(e, 1);
                break;
            case 2:
                -1 !== (e = this.y_u.indexOf(i)) && this.y_u.splice(e, 1);
                break;
            case 3:
                this.DungeonEntity = void 0;
                break;
            case 4:
                this.RoleEntity = void 0;
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "RemoveEntityByType失败：EntityType错误", ["type", t])
        }
        var s = -1 !== e;
        return s || Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
            "RemoveEntityByType失败：实体不存在", ["entityId", i.EntityId]), s
    }
    GetShowCardEntityList() {
        var t = [];
        for (const e of this.v_u) {
            var i = e.CheckGetComponent(0);
            i.IsValid && -1 !== i.Point && t.push(e)
        }
        return t
    }
    GetShowToyEntityList() {
        var t = [];
        for (const e of this.y_u) {
            var i = e.CheckGetComponent(0);
            i.IsValid && -1 !== i.Point && t.push(e)
        }
        return t
    }
    GetCurToyCount() {
        return this.GetShowToyEntityList()
            .length
    }
    GetShowTerrainEntityList() {
        var t = [];
        for (const e of this.p_u) {
            var i = e.CheckGetComponent(0);
            i.IsValid && -1 !== i.Point && t.push(e)
        }
        return t
    }
    GetCardEntityByPoint(t) {
        for (const e of this.v_u) {
            var i = e.CheckGetComponent(0);
            if (i.IsValid && i.Point === t) return e
        }
    }
    GetTerrainEntityByPoint(t) {
        for (const e of this.p_u) {
            var i = e.CheckGetComponent(0);
            if (i.IsValid && i.Point === t) return e
        }
    }
    GetToyEntityByPoint(t) {
        for (const e of this.y_u) {
            var i = e.CheckGetComponent(0);
            if (i.IsValid && i.Point === t) return e
        }
    }
    ClearLastDayIncome() {
        this.F7c = 0;
        for (const t of this.N9o.values()) t.CheckGetComponent(0)
            .Income = 0
    }
    RefreshLastIncomeEntityList() {
        this.sCu.length = 0;
        for (const t of this.N9o.values()) this.sCu.push(t);
        this.sCu.sort((t, i) => {
            var e, s, o = t.CheckGetComponent(0),
                h = i.CheckGetComponent(0);
            return h.Income !== o.Income ? h.Income - o.Income : o.IsValid !== (e = h.IsValid) ? e ? 1 :
                -1 : (e = FloroRanchDefine_1.entityTypePriority[o.EntityType] ?? 0, (s =
                    FloroRanchDefine_1.entityTypePriority[h.EntityType] ?? 0) !== e ? e - s : (e = t
                    .GetRace()) !== (s = i.GetRace()) ? e - s : (e = t.GetRarity()) !== (s = i
                    .GetRarity()) ? s - e : o.EntityId - h.EntityId)
        })
    }
    GetLastIncomeEntityList(e, t, s) {
        let i = this.sCu,
            o = (i = i.filter(t => {
                var i = t.EntityType;
                return !(!this.CheckEntityTypeIsVisible(i) || (t = t.GetPoint(), !s && -1 === t)) && (e
                    .FilterTypeId < 0 || e.FilterTypeId === i)
            }))
            .map((t, i) => ({
                EntityData: t,
                Rank: i + 1
            }));
        return o = t ? o : o.slice()
            .reverse()
    }
    GetLastDayIncome() {
        return this.F7c
    }
    AddLastDayIncome(t) {
        this.F7c += t
    }
    SetStageTarget(t) {
        this.StageTarget = t
    }
    GetStageTarget() {
        return this.StageTarget
    }
    GetGamePlayView() {
        var t = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
        if (t) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "GetGamePlayView失败：view不存在")
    }
    CheckEntityTypeIsVisible(t) {
        return 1 === t || 2 === t || 0 === t
    }
    EVu() {
        this.TDe && this._1o(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(this.J_, TimerSystem_1
            .MIN_TIME), this.s1t = 1, this.LQu = !1
    }
    IVu() {
        this._1o(), this.s1t = 1, this.LQu = !1, this.FloroRanchTimerSystem.Clear()
    }
    _1o() {
        TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe),
            this.TDe = void 0)
    }
    SetTimeDilation(t) {
        this.s1t = t
    }
    GetTimeDilation() {
        return this.s1t
    }
    get IsSkip() {
        return this.LQu
    }
    set IsSkip(t) {
        this.LQu = t
    }
    GetPopupRewardStayTime() {
        return void 0 === FloroRanchDefine_1.floroRanchSpeedTimeMap[this.s1t] ? (Log_1.Log.CheckError() && Log_1
                .Log.Error("FloroRanchGamePlay", 78, "GetPopupRewardStayTime失败：TimeDilation错误", ["TimeDilation",
                    this.s1t
                ]), FloroRanchDefine_1.FLORO_RANCH_REWARD_POPUP_STAY_TIME) : FloroRanchDefine_1
            .floroRanchSpeedTimeMap[this.s1t].PopupRewardStayTime
    }
    GetPopupRewardWaitTime() {
        return void 0 === FloroRanchDefine_1.floroRanchSpeedTimeMap[this.s1t] ? (Log_1.Log.CheckError() && Log_1
                .Log.Error("FloroRanchGamePlay", 78, "GetPopupRewardWaitTime失败：TimeDilation错误", ["TimeDilation",
                    this.s1t
                ]), FloroRanchDefine_1.FLORO_RANCH_REWARD_POPUP_WAIT_TIME) : FloroRanchDefine_1
            .floroRanchSpeedTimeMap[this.s1t].PopupRewardWaitTime
    }
    GetBezierCurveTime() {
        return void 0 === FloroRanchDefine_1.floroRanchSpeedTimeMap[this.s1t] ? (Log_1.Log.CheckError() && Log_1
                .Log.Error("FloroRanchGamePlay", 78, "GetBezierCurveTime失败：TimeDilation错误", ["TimeDilation",
                    this.s1t
                ]), FloroRanchDefine_1.FLORO_RANCH_REWARD_COIN_BEZIER_TIME) : FloroRanchDefine_1
            .floroRanchSpeedTimeMap[this.s1t].BezierCurveTime
    }
    GetWageSettleWaitTime() {
        return void 0 === FloroRanchDefine_1.floroRanchSpeedTimeMap[this.s1t] ? (Log_1.Log.CheckError() && Log_1
                .Log.Error("FloroRanchGamePlay", 78, "GetWageSettleWaitTime失败：TimeDilation错误", ["TimeDilation",
                    this.s1t
                ]), FloroRanchDefine_1.FLORO_RANCH_DAY_WAGE_TASK_WAIT_TIME) : FloroRanchDefine_1
            .floroRanchSpeedTimeMap[this.s1t].WageSettleWaitTime
    }
}
exports.FloroRanchGamePlayModel = FloroRanchGamePlayModel;
//# sourceMappingURL=FloroRanchGamePlayModel.js.map
