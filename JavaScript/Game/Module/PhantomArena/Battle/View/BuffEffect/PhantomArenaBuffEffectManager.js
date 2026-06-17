"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBuffEffectManager = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    PhantomArenaBuffEffectAddBuff_1 = require("./PhantomArenaBuffEffectAddBuff"),
    PhantomArenaBuffEffectChooseCard_1 = require("./PhantomArenaBuffEffectChooseCard");
class PhantomArenaBuffEffectManager {
    constructor(a) {
        this.Proxy = a
    }
    async ShowSkillEffect() {
        var a = ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.PopBuffEffectData();
        a && (a.Effect ? a.Effect.j7n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(a.Effect.j7n, a.NotifyId), await this
            .ShowSkillEffect()) : await this.ABm(a) : await this.ShowSkillEffect())
    }
    async TriggerSkillEffectByNpc(a) {
        a.Effect && (a.Effect.j7n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(a.Effect.j7n, a.NotifyId) : await this.ABm(a))
    }
    async ABm(a) {
        await Promise.all([this.N31(a), this.V31(a), this.j31(a), this.H31(a), this.$31(a), this.DBm(a), this.UBm(
            a), this.xBm(a), this.BBm(a), this.xJm(a), this.BJm(a), this.rnf(a)
        ])
    }
    async N31(a) {
        if (a.Effect?.iC1) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发抽牌效果");
            var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData,
                o = (t.RefreshCardLibraryNum(a.Effect.iC1.jg1), t.AddHandDataList(a.Effect.iC1.Jg1, !1), []);
            for (const e of a.Effect.iC1.Jg1) o.push(e.$g1);
            await this.Proxy.OwnArea.HandArea.AddCard(o)
        }
    }
    async V31(a) {
        var t;
        a.Effect?.JM1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc抽牌效果"), (t =
                ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData)
            .RefreshHandCardNum(a.Effect.JM1.ZM1, !1), t.RefreshCardLibraryNum(a.Effect.JM1.jg1), await this
            .Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.Effect.JM1.ZM1))
    }
    j31(a) {
        a.Effect?.tD1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发添加buff效果"),
            new PhantomArenaBuffEffectAddBuff_1.PhantomArenaBuffEffectAddBuff(a, this)
            .ShowBuffEffect())
    }
    H31(a) {
        a.Effect?.EG1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发选牌效果"),
            new PhantomArenaBuffEffectChooseCard_1.PhantomArenaBuffEffectChooseCard(a, this)
            .ShowChooseCard())
    }
    async $31(a) {
        var t;
        a.Effect?.IG1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc选牌效果"), (t =
                ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData)
            .RefreshHandCardNum(a.Effect.IG1.ZM1, !1), t.RefreshCardLibraryNum(a.Effect.IG1.jg1), await this
            .Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.Effect.IG1.ZM1))
    }
    async DBm(a) {
        var t;
        a.Effect?.zxm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发复制效果"), a.Effect.zxm
            ?.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer ? (t = a.Effect.zxm.cC1,
                ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.AddCardListToFight(t), await this
                .Proxy.OwnArea.FunctionalArea.CopyCardListToFight(t), this.Proxy.OwnArea.HandArea
                .RefreshHandCardSequence()) : a.Effect.zxm?.nys === Protocol_1.Aki.Protocol.pBm
            .Proto_GamerFighterNpc && (t = a.Effect.zxm.cC1, ModelManager_1.ModelManager.PhantomArenaBattleModel
                .OpponentData.SetBattleCardDataList(t), await this.Proxy.OpponentArea.FunctionalArea
                .CopyCardListToFight(t)))
    }
    async UBm(a) {
        var t, o, e, r;
        a.Effect?.Jxm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发销毁效果"), t = a.Effect.Jxm
            .cC1, a.Effect.Jxm?.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer ? (o =
                ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData, e = t.kg1, r = o
                .GetBattleCardByCardId(e), o.DestroyFightCard(e), await this.Proxy.OwnArea.FunctionalArea
                .DestroyCardByLibrary(r.Index), this.Proxy.OwnArea.HandArea.RefreshHandCardSequence()) : a
            .Effect.Jxm?.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterNpc && (o = ModelManager_1
                .ModelManager.PhantomArenaBattleModel.OpponentData, e = t.kg1, r = o.GetBattleCardByCardId(e), o
                .RemoveBattleCardDataByIndex(r.Index), await this.Proxy.OpponentArea.FunctionalArea
                .DestroyCardByIndex(r.Index)))
    }
    xBm(a) {
        a.Effect?.Zxm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发获取目标属性效果"), a.Effect.Zxm
            .nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer ? ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OwnData.RefreshCardAttr(a.Effect.Zxm.nBm, a.Effect.Zxm.sBm.Vg1) : a.Effect
            .Zxm.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterNpc && ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OpponentData.RefreshCardAttr(a.Effect.Zxm.nBm, a.Effect.Zxm.sBm.Vg1))
    }
    async BBm(a) {
        var t, o, e;
        a.Effect?.tBm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发召唤卡效果"), a.Effect.tBm
            ?.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer ? (e = a.Effect.tBm.cC1, o = a.Effect
                .tBm.iBm, (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData)
                .CallCardListToFight(e, o), t.RefreshCardLibraryNum(a.Effect.tBm.rBm), o === Protocol_1.Aki
                .Protocol.yBm.Proto_HandCard ? await this.Proxy.OwnArea.CallHandCardListToFight(e) : o ===
                Protocol_1.Aki.Protocol.yBm.Proto_Heap && await this.Proxy.OwnArea.CallLibraryCardListToFight(
                e), this.Proxy.OwnArea.HandArea.RefreshHandCardSequence()) : a.Effect.tBm?.nys === Protocol_1
            .Aki.Protocol.pBm.Proto_GamerFighterNpc && (t = a.Effect.tBm.cC1, o = a.Effect.tBm.iBm, (e =
                    ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData)
                .SetBattleCardDataList(t), o === Protocol_1.Aki.Protocol.yBm.Proto_HandCard ? (e
                    .RefreshHandCardNum(a.Effect.tBm.oBm), await this.Proxy.OpponentArea
                    .CallHandCardListToFight(t)) : o === Protocol_1.Aki.Protocol.yBm.Proto_Heap && (e
                    .RefreshCardLibraryNum(a.Effect.tBm.rBm), await this.Proxy.OpponentArea
                    .CallLibraryCardListToFight(t))))
    }
    async rHm(a) {
        var t;
        a.Tvm === Protocol_1.Aki.Protocol.Dvm.Suc && (a.Pvm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "PhantomArena", 10, "触发封印Npc领域效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel
                .OpponentData)
            .FieldData?.IsInSeal ?? !1 ? t.RefreshFieldLockData(a.Rvm) : (t.RefreshFieldLockData(a.Rvm, !1),
                await this.Proxy.ShowNpcFieldSealEffect())) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "PhantomArena", 10, "触发解封Npc领域效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel
            .OpponentData.RefreshFieldLockData(a.Rvm, !1), await this.Proxy.ShowNpcFieldUnlockEffect()))
    }
    async oHm(a) {
        var t, o;
        a.Tvm === Protocol_1.Aki.Protocol.Dvm.Suc ? (t = ModelManager_1.ModelManager.PhantomArenaBattleModel
                .OwnData, a.Pvm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发封印己方领域效果"), t
                    .RefreshFieldLockData(a.Rvm), await this.Proxy.ShowOwnFieldSealEffect()) : (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发解封己方领域效果"), ModelManager_1.ModelManager
                    .PhantomArenaBattleModel.OwnData.RefreshFieldLockData(a.Rvm), await this.Proxy
                    .ShowOwnFieldUnlockEffect()), (o = t.FieldData?.CardData) && t.HandCardToFightCard(o, a.cC1)) :
            a.Tvm === Protocol_1.Aki.Protocol.Dvm.Proto_Retrieve && (a.Pvm ? Log_1.Log.CheckInfo() && Log_1.Log
                .Info("PhantomArena", 10, "触发封印己方回收效果") : Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena",
                    10, "触发解封己方回收效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
                .RefreshRecycleLockData(a.Rvm, !1))
    }
    async xJm(a) {
        a.Effect?.Yxm && ((a = a.Effect.Yxm)
            .nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterNpc ? await this.rHm(a) : a.nys ===
            Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer && await this.oHm(a))
    }
    async BJm(a) {
        var t;
        a.Effect?.pzm && ((a = a.Effect.pzm)
            .vzm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc直伤效果"), ModelManager_1
                .ModelManager.PhantomArenaBattleModel.OwnData.RefreshBattleHpStatus(a.Szm, !1), t = this.Proxy
                .OwnArea.RolePanel.GetRoleRootItem(), await this.Proxy.OpponentArea.FunctionalArea
                .PlayDamageHitEffect(a.yzm, t), await this.Proxy.OwnArea.RolePanel.PlayBeHitEffect(-a.nAs)) : (
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发己方直伤效果"), ModelManager_1
                .ModelManager.PhantomArenaBattleModel.OpponentData.RefreshBattleHpStatus(a.Szm, !1), t = this
                .Proxy.OpponentArea.RolePanel.GetRoleRootItem(), await this.Proxy.OwnArea.FunctionalArea
                .PlayDamageHitEffect(a.yzm, t), await this.Proxy.OpponentArea.RolePanel.PlayBeHitEffect(-a.nAs))
            )
    }
    async rnf(a) {
        var t;
        a.Effect?.Xof && ((a = a.Effect.Xof)
            .nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer ? (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("PhantomArena", 10, "触发己方重构效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel
                    .OwnData)
                .RemoveFightCardListToRecycle(a.$g1), t.RefreshCardLibraryNum(a.rBm), await this.Proxy.OwnArea
                .FunctionalArea.ReconstructFightCardToRecycle(a.$g1), ModelManager_1.ModelManager
                .PhantomArenaBattleModel.RemoveWaitReconstructCardIdList(a.$g1), this.Proxy.OwnArea.HandArea
                .RefreshHandCardSequence()) : a.nys === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterNpc && ((
                    t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData)
                .RefreshCardLibraryNum(a.rBm), a.h5n === Protocol_1.Aki.Protocol.Rog.Proto_FromTypeFighter ? (
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc重构场上效果"), t
                    .RefreshCardLibraryNum(a.rBm), t.RemoveFightCardListToRecycle(a.$g1), await this.Proxy
                    .OpponentArea.FunctionalArea.ReconstructFightCardToRecycle(a.$g1)) : (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc重构手牌效果"), await this.Proxy.OpponentArea
                    .HandArea.BackToRecycle(a.$g1.length), t.RefreshCardLibraryNum(a.rBm), t.RefreshHandCardNum(
                        a.gog, !1), await this.Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.gog))))
    }
}
exports.PhantomArenaBuffEffectManager = PhantomArenaBuffEffectManager;
//# sourceMappingURL=PhantomArenaBuffEffectManager.js.map
