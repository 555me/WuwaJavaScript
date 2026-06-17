"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleModel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    PhantomArenaBattleData_1 = require("./PhantomArenaBattleData"),
    PhantomArenaBuffEffectData_1 = require("./PhantomArenaBuffEffectData"),
    PhantomArenaOpponentData_1 = require("./PhantomArenaOpponentData"),
    PhantomArenaOwnData_1 = require("./PhantomArenaOwnData"),
    PhantomArenaReplaceCardData_1 = require("./PhantomArenaReplaceCardData"),
    PhantomArenaSelectCardData_1 = require("./PhantomArenaSelectCardData");
class PhantomArenaBattleModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.LoadingConfig = void 0, this.InstId = 0, this.ReplaceCardData = void 0, this
            .OwnData = void 0, this.OpponentData = void 0, this.BattleData = void 0, this.BuffEffectData =
            void 0, this.SelectCardData = void 0, this.IsNeedShowTimeEndConfirm = !0, this.usu = 0, this.Nhu =
            0, this.Vhu = ConfigManager_1.ConfigManager.CommonConfig.GetPhantomArenaBattleSpeed(), this.jhu = !
            1, this.Scu = !1, this.HD1 = void 0, this.Mcu = void 0, this.L8u = !1, this.A8u = new Map, this
            .vqm = 0, this.IsOldBvb = !1, this.IsBattleLoading = !1, this.CurrentLoading = 0, this
            .OnClickExitButtonConfirm = () => {
                this.SetIsInBattle(!1), AudioSystem_1.AudioSystem.ExecuteAction("play_music_arena_battle", 0)
            }, this.tAg = new Map, this.iAg = new Map
    }
    get Round() {
        return this.usu
    }
    get ChallengeId() {
        return this.vqm
    }
    InitData() {
        this.usu = 1, this.ReplaceCardData = new PhantomArenaReplaceCardData_1.PhantomArenaReplaceCardData, this
            .OwnData = new PhantomArenaOwnData_1.PhantomArenaOwnData, this.OpponentData =
            new PhantomArenaOpponentData_1.PhantomArenaOpponentData, this.BattleData =
            new PhantomArenaBattleData_1.PhantomArenaBattleData, this.BuffEffectData =
            new PhantomArenaBuffEffectData_1.PhantomArenaBuffEffectData, this.SelectCardData =
            new PhantomArenaSelectCardData_1.PhantomArenaSelectCardData
    }
    SetChallengeId(t) {
        this.vqm = t;
        t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(t), t = ConfigManager_1
            .ConfigManager.ActivityConfig.GetActivityConfig(t.ActivityId);
        this.IsOldBvb = t?.Type === Protocol_1.Aki.Protocol.uks.Proto_PhantomBattle
    }
    SetRound(t) {
        this.usu = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshRound)
    }
    SetReplaceCardToHandCard(t) {
        this.ReplaceCardData.ClearReplaceCardData(), this.OwnData.RefreshCardLibraryNum(t.aE1), this.OwnData
            .InitHandData(t.Jg1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ReplaceCardFinish)
    }
    SetReplaceCardToHandCardWithoutChange(t) {
        this.OwnData.InitHandData(t)
    }
    RefreshFighterAttr(t, e) {
        t === this.OwnData.FightId ? this.OwnData.RefreshBattleAttr(e) : t === this.OpponentData.FightId ? this
            .OpponentData.RefreshBattleAttr(e) : (this.OpponentData.RefreshCardAttr(t, e), this.OwnData
                .RefreshCardAttr(t, e))
    }
    InitTaskData(t) {
        for (const e of t)(0 === e.Fg1 ? this.OpponentData : this.OwnData)
            .InitTaskData(e)
    }
    InitFieldData() {
        this.OpponentData.InitFieldData(), this.OwnData.InitFieldData()
    }
    InitRecycleData() {
        this.OpponentData.InitRecycleData(), this.OwnData.InitRecycleData()
    }
    RefreshFieldAndRecycleLockData(t) {
        for (const e of t) e.Tvm === Protocol_1.Aki.Protocol.Dvm.Proto_Retrieve ? (e.kg1 === this.OpponentData
                .FightId ? this.OpponentData : this.OwnData)
            .RefreshRecycleLockData(e.Rvm) : e.Tvm === Protocol_1.Aki.Protocol.Dvm.Suc && (e.kg1 === this
                .OpponentData.FightId ? this.OpponentData : this.OwnData)
            .RefreshFieldLockData(e.Rvm)
    }
    RefreshTaskData(t) {
        for (const e of t) 0 === e.Fg1 ? this.OpponentData.RefreshTaskData(e) : 1 === e.Fg1 && this.OwnData
            .RefreshTaskData(e)
    }
    CheckSkillEnoughCost(t) {
        return 0 <= this.OwnData.GetBattleStatusValue(Protocol_1.Aki.Protocol.qC1
            .Proto_PhantomBattleCostPoint) - ConfigManager_1.ConfigManager.PhantomArenaConfig
            .GetPhantomBattleSkillConfig(t)
            .CostConsume
    }
    GetFightIdList(t) {
        var e = [];
        return e.push(...this.OwnData.GetFightIdList(t)), e.push(...this.OpponentData.GetFightIdList(t)), e
    }
    SetSpeedUp() {
        this.Nhu += 1, this.Nhu >= this.Vhu.length && (this.Nhu = 0), this.ApplySpeedUp()
    }
    ApplySpeedUp() {
        this.jhu && (ControllerHolder_1.ControllerHolder.GameModeController.SetTimeDilation(this.Vhu[this.Nhu],
            3), this.ApplySpeedBuff(this.Vhu[this.Nhu]))
    }
    GetSpeedUpText() {
        return this.Vhu[this.Nhu] ?? 1
    }
    SetNormalSpeed() {
        this.ApplySpeedBuff(1), ControllerHolder_1.ControllerHolder.GameModeController.SetTimeDilation(1, 3)
    }
    ApplySpeedBuff(t) {
        var t = 1 / t,
            e = Global_1.Global.BaseCharacter;
        void 0 !== e && UE.KismetSystemLibrary.IsValid(e) && (e = e.EntityId, e = EntitySystem_1.EntitySystem
            .GetComponent(e, 136)) && e.SetForeverTimeScale(14, t)
    }
    SetIsInBattle(t) {
        (this.jhu = t) ? (this.SetTurnCountResultEnd(!1), this.SetDealCardNotify(void 0), this
            .SetPhantomBattleBoardSettleNotify(void 0), this.ApplySpeedUp()) : this.SetNormalSpeed()
    }
    GetTurnCountResultEnd() {
        return this.Scu
    }
    SetTurnCountResultEnd(t) {
        this.Scu = t
    }
    SetDealCardNotify(t) {
        this.HD1 = t
    }
    SetPhantomBattleBoardSettleNotify(t) {
        (this.Mcu = t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .PhantomBattleBoardSettleNotify)
    }
    GetDealCardNotify() {
        return this.HD1
    }
    GetPhantomBattleSettleNotify() {
        return this.Mcu
    }
    TryPhantomBattleDealCardNotify() {
        this.SetTurnCountResultEnd(!0);
        var t = this.GetDealCardNotify(),
            e = this.GetPhantomBattleSettleNotify();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 77, "声骸竞技场BvB结算表现结束", ["canNext", void 0 !==
                t || void 0 !== e
            ]), t ? ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
            .PhantomBattleDealCardNotify(t) : e && ControllerHolder_1.ControllerHolder
            .PhantomArenaBattleController.TriggerPhantomBattleBoardSettle()
    }
    GetPhantomTagMap() {
        if (!this.L8u) {
            var t;
            this.L8u = !0;
            for (const e of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleAllFactor()) e
                .IsBeforeBattle || StringUtils_1.StringUtils.IsBlank(e.Tag) || (t = GameplayTagUtils_1
                    .GameplayTagUtils.GetTagIdByName(e.Tag), this.A8u.set(t, e.Id))
        }
        return this.A8u
    }
    AddWaitCallCardIdList(t) {
        for (const a of t) {
            var e = this.OwnData.GetBattleCardByCardId(a);
            this.tAg.set(a, e.Index)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "添加等待召唤卡牌ID列表", ["CardIdList", t], [
            "WaitCallCardIdMap", this.tAg.size
        ])
    }
    RemoveWaitCallCardIdList(t) {
        for (const e of t) this.tAg.delete(e);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "移除等待召唤卡牌ID列表", ["CardIdList", t], [
            "WaitCallCardIdMap", this.tAg.size
        ])
    }
    InWaitCallCardIdList(t) {
        return this.tAg.has(t)
    }
    rAg() {
        this.tAg.clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "清空等待召唤卡牌ID列表")
    }
    AddWaitReconstructCardIdList(t) {
        for (const a of t) {
            var e = this.OwnData.GetBattleCardByCardId(a);
            this.iAg.set(a, e.Index)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "添加等待重构卡牌ID列表", ["CardIdList", t], [
            "WaitReconstructCardIdSet", this.iAg.size
        ])
    }
    RemoveWaitReconstructCardIdList(t) {
        for (const e of t) this.iAg.delete(e);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "移除等待重构卡牌ID列表", ["CardIdList", t], [
            "WaitReconstructCardIdMap", this.iAg.size
        ])
    }
    InWaitReconstructCardIdList(t) {
        return this.iAg.has(t)
    }
    oAg() {
        this.iAg.clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "清空等待重构卡牌ID列表")
    }
    CanSetSlotIndex(t) {
        for (const e of this.tAg.values())
            if (e === t) return !1;
        for (const a of this.iAg.values())
            if (a === t) return !1;
        return !0
    }
    CanDragCard(t) {
        return !this.InWaitCallCardIdList(t) && !this.InWaitReconstructCardIdList(t)
    }
    ClearWaitBattleData() {
        this.rAg(), this.oAg()
    }
}
exports.PhantomArenaBattleModel = PhantomArenaBattleModel;
//# sourceMappingURL=PhantomArenaBattleModel.js.map
