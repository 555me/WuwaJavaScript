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
        a && (a.Effect ? a.Effect.j7n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Effect.j7n, a.NotifyId), await this.ShowSkillEffect()) : await this.oBm(a) : await this.ShowSkillEffect())
    }
    async TriggerSkillEffectByNpc(a) {
        a.Effect && (a.Effect.j7n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Effect.j7n, a.NotifyId) : await this.oBm(a))
    }
    async oBm(a) {
        await Promise.all([this.N31(a), this.V31(a), this.j31(a), this.H31(a), this.$31(a), this.nBm(a), this.sBm(a), this.aBm(a), this.hBm(a), this.cYm(a), this.dYm(a), this.Hif(a)])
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
        a.Effect?.JM1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc抽牌效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData).RefreshHandCardNum(a.Effect.JM1.ZM1, !1), t.RefreshCardLibraryNum(a.Effect.JM1.jg1), await this.Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.Effect.JM1.ZM1))
    }
    j31(a) {
        a.Effect?.tD1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发添加buff效果"), new PhantomArenaBuffEffectAddBuff_1.PhantomArenaBuffEffectAddBuff(a, this).ShowBuffEffect())
    }
    H31(a) {
        a.Effect?.EG1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发选牌效果"), new PhantomArenaBuffEffectChooseCard_1.PhantomArenaBuffEffectChooseCard(a, this).ShowChooseCard())
    }
    async $31(a) {
        var t;
        a.Effect?.IG1 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc选牌效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData).RefreshHandCardNum(a.Effect.IG1.ZM1, !1), t.RefreshCardLibraryNum(a.Effect.IG1.jg1), await this.Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.Effect.IG1.ZM1))
    }
    async nBm(a) {
        var t;
        a.Effect?.Ixm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发复制效果"), a.Effect.Ixm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer ? (t = a.Effect.Ixm.cC1, ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.AddCardListToFight(t), await this.Proxy.OwnArea.FunctionalArea.CopyCardListToFight(t)) : a.Effect.Ixm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc && (t = a.Effect.Ixm.cC1, ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.SetBattleCardDataList(t), await this.Proxy.OpponentArea.FunctionalArea.CopyCardListToFight(t)))
    }
    async sBm(a) {
        var t, o, e, r;
        a.Effect?.Txm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发销毁效果"), t = a.Effect.Txm.cC1, a.Effect.Txm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer ? (o = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData, e = t.kg1, r = o.GetBattleCardByCardId(e), o.DestroyFightCard(e), await this.Proxy.OwnArea.FunctionalArea.DestroyCardByLibrary(r.Index)) : a.Effect.Txm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc && (o = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData, e = t.kg1, r = o.GetBattleCardByCardId(e), o.RemoveBattleCardDataByIndex(r.Index), await this.Proxy.OpponentArea.FunctionalArea.DestroyCardByIndex(r.Index)))
    }
    aBm(a) {
        a.Effect?.bxm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发获取目标属性效果"), a.Effect.bxm.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer ? ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.RefreshCardAttr(a.Effect.bxm.Dxm, a.Effect.bxm.Uxm.Vg1) : a.Effect.bxm.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc && ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.RefreshCardAttr(a.Effect.bxm.Dxm, a.Effect.bxm.Uxm.Vg1))
    }
    async hBm(a) {
        var t, o, e;
        a.Effect?.wxm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发召唤卡效果"), a.Effect.wxm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer ? (e = a.Effect.wxm.cC1, o = a.Effect.wxm.Lxm, (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData).CallCardListToFight(e, o), t.RefreshCardLibraryNum(a.Effect.wxm.Pxm), o === Protocol_1.Aki.Protocol.Qxm.Proto_HandCard ? await this.Proxy.OwnArea.CallHandCardListToFight(e) : o === Protocol_1.Aki.Protocol.Qxm.Proto_Heap && await this.Proxy.OwnArea.CallLibraryCardListToFight(e)) : a.Effect.wxm?.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc && (t = a.Effect.wxm.cC1, o = a.Effect.wxm.Lxm, (e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData).SetBattleCardDataList(t), o === Protocol_1.Aki.Protocol.Qxm.Proto_HandCard ? (e.RefreshHandCardNum(a.Effect.wxm.Axm), await this.Proxy.OpponentArea.CallHandCardListToFight(t)) : o === Protocol_1.Aki.Protocol.Qxm.Proto_Heap && (e.RefreshCardLibraryNum(a.Effect.wxm.Pxm), await this.Proxy.OpponentArea.CallLibraryCardListToFight(t))))
    }
    async M9m(a) {
        var t;
        a.Tvm === Protocol_1.Aki.Protocol.Dvm.Suc && (a.Pvm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发封印Npc领域效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData).FieldData?.IsInSeal ?? !1 ? t.RefreshFieldLockData(a.Rvm) : (t.RefreshFieldLockData(a.Rvm, !1), await this.Proxy.ShowNpcFieldSealEffect())) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发解封Npc领域效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.RefreshFieldLockData(a.Rvm, !1), await this.Proxy.ShowNpcFieldUnlockEffect()))
    }
    async E9m(a) {
        var t, o;
        a.Tvm === Protocol_1.Aki.Protocol.Dvm.Suc ? (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData, a.Pvm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发封印己方领域效果"), t.RefreshFieldLockData(a.Rvm), await this.Proxy.ShowOwnFieldSealEffect()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发解封己方领域效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.RefreshFieldLockData(a.Rvm), await this.Proxy.ShowOwnFieldUnlockEffect()), (o = t.FieldData?.CardData) && t.HandCardToFightCard(o, a.cC1)) : a.Tvm === Protocol_1.Aki.Protocol.Dvm.Proto_Retrieve && (a.Pvm ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发封印己方回收效果") : Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发解封己方回收效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.RefreshRecycleLockData(a.Rvm, !1))
    }
    async cYm(a) {
        a.Effect?.Exm && ((a = a.Effect.Exm).nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc ? await this.M9m(a) : a.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer && await this.E9m(a))
    }
    async dYm(a) {
        var t;
        a.Effect?.YKm && ((a = a.Effect.YKm).zKm ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc直伤效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.RefreshBattleHpStatus(a.ZKm, !1), t = this.Proxy.OwnArea.RolePanel.GetRoleRootItem(), await this.Proxy.OpponentArea.FunctionalArea.PlayDamageHitEffect(a.JKm, t), await this.Proxy.OwnArea.RolePanel.PlayBeHitEffect(-a.nAs)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发己方直伤效果"), ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.RefreshBattleHpStatus(a.ZKm, !1), t = this.Proxy.OpponentArea.RolePanel.GetRoleRootItem(), await this.Proxy.OwnArea.FunctionalArea.PlayDamageHitEffect(a.JKm, t), await this.Proxy.OpponentArea.RolePanel.PlayBeHitEffect(-a.nAs)))
    }
    async Hif(a) {
        var t;
        a.Effect?.Bif && ((a = a.Effect.Bif).nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterPlayer ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发己方重构效果"), (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData).RemoveFightCardListToRecycle(a.$g1), t.RefreshCardLibraryNum(a.Pxm), await this.Proxy.OwnArea.FunctionalArea.ReconstructFightCardToRecycle(a.$g1), ModelManager_1.ModelManager.PhantomArenaBattleModel.RemoveWaitReconstructCardIdList(a.$g1)) : a.nys === Protocol_1.Aki.Protocol.$xm.Proto_GamerFighterNpc && ((t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData).RefreshCardLibraryNum(a.Pxm), a.h5n === Protocol_1.Aki.Protocol.b$f.Proto_FromTypeFighter ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc重构场上效果"), t.RefreshCardLibraryNum(a.Pxm), t.RemoveFightCardListToRecycle(a.$g1), await this.Proxy.OpponentArea.FunctionalArea.ReconstructFightCardToRecycle(a.$g1)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发Npc重构手牌效果"), await this.Proxy.OpponentArea.HandArea.BackToRecycle(a.$g1.length), t.RefreshCardLibraryNum(a.Pxm), t.RefreshHandCardNum(a.T$f, !1), await this.Proxy.OpponentArea.HandArea.RefreshHandCardNum(a.T$f))))
    }
}
exports.PhantomArenaBuffEffectManager = PhantomArenaBuffEffectManager;
//# sourceMappingURL=PhantomArenaBuffEffectManager.js.map