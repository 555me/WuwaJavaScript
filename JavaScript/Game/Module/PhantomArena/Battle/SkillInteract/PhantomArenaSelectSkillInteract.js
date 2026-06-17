"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaSelectSkillInteract = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomArenaSkillInteractBase_1 = require("./PhantomArenaSkillInteractBase");
class PhantomArenaSelectSkillInteract extends PhantomArenaSkillInteractBase_1.PhantomArenaSkillInteractBase {
    constructor() {
        super(...arguments), this.os1 = new Map, this.ns1 = -1, this.$81 = 0
    }
    kxf() {
        let t = void 0;
        t = this.Data.IsFight ? ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
            .GetBattleCardByCardId(this.Data.DataId) : ModelManager_1.ModelManager.PhantomArenaBattleModel
            .OwnData.GetHandCardDataByCardId(this.Data.DataId);
        var i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId);
        this.BattleProxy.SkillTriggerMask.ShowTriggerMask(i.ActiveSkillId), this.BattleProxy.SkillTriggerMask
            .RefreshSkill(i.Name, i.CardEffectDescription, i.CardEffectDescriptionParams)
    }
    qxf() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleCardByCardId(this.Data
                .DataId),
            i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId);
        this.BattleProxy.SkillTriggerMask.ShowTriggerMask(t.ClickActiveSkillId), this.BattleProxy
            .SkillTriggerMask.RefreshSkill(i.Name, i.DurableSkillDescription, i.DurableSkillDescriptionParams)
    }
    Oxf() {
        var t, i, a;
        this.BattleProxy.SkillTriggerMask.ShowTriggerMask(this.Data.DataId), this.Data.DataId && (i =
            ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleCardByCardId(this.Data
                .DataId), t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(i
                .ConfigId), i.IsField ? (i = 0 < t.PassiveSkillId.length ? t.CardEffectDescription : t
                .CountSkillDescription, a = 0 < t.PassiveSkillId.length ? t.CardEffectDescriptionParams : t
                .CountSkillDescriptionParams, this.BattleProxy.SkillTriggerMask.RefreshSkill(t.Name, i, a)
                ) : this.BattleProxy.SkillTriggerMask.RefreshSkill(t.Name, t.CardEffectDescription, t
                .CardEffectDescriptionParams))
    }
    Gxf() {
        var t, i, a, e;
        this.BattleProxy.SkillTriggerMask.ShowTriggerMask(this.Data.DataId), this.Data.DataId && (e =
            ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.RoleId, t = (e = ConfigManager_1
                .ConfigManager.PhantomArenaConfig.GetPhantomBattleCardRole(e))
            .ActiveSkillId.indexOf(this.Data.DataId), i = e.SkillNameList[t], a = e.SkillDescList[t], e = e
            .SkillDescParamsList[t] ? e.SkillDescParamsList[t].ArrayString : [], this.BattleProxy
            .SkillTriggerMask.RefreshSkill(i, a, e))
    }
    Fxf() {
        this.Data.IsRole ? this.Gxf() : this.Data.IsPassive ? this.Oxf() : this.Data.DataId && (this.Data
            .IsClickInteract ? this.qxf() : this.kxf())
    }
    W81() {
        this.Fxf(), this.BattleProxy.SkillTriggerMask.RefreshTips(this.os1.size, this.$81), this.BattleProxy
            .SkillTriggerMask.RefreshCancelBtnActive(this.Data.IsPassive)
    }
    Q81() {
        var t = [0, 1];
        this.Data.IsRole && t.push(2), this.BattleProxy.CanvasManager.SortOrderAreaCanvas(t, this.Data, this)
    }
    async OnExecute(t) {
        var i = this.Data.SelectNum;
        return i < 0 ? await this.RequestSelectResultInfo([]) ? 0 : 1 : (t.RegisterCantDragReason(5), this.$81 =
            Math.max(i, 1), await this.Info.StartSkillInteract?.(), t.ShowLine(), this.W81(), this.Q81(), 2)
    }
    async TryHandleFinish() {
        var t;
        return !!this.OnCheckCondition() && ((t = await this.OnHandleFinish()) && Log_1.Log.CheckInfo() && Log_1
            .Log.Info("PhantomArena", 10, "结束执行Buff交互操作"), t)
    }
    av() {
        this.BattleProxy.HideLine(), this.BattleProxy.SkillTriggerMask.HideTriggerMask(), this.BattleProxy
            .CanvasManager.ResetAreaCanvas();
        for (const t of this.os1.values()) this.BattleProxy.OwnArea.FunctionalArea.ResetCardSelectState(t);
        this.BattleProxy.UnRegisterCantDragReason(5)
    }
    OnReceiveClickData(t, i, a) {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "Buff期间,接收到卡牌点击", ["卡牌Id", t], [
            "是否选中", a
        ]), a && this.os1.size >= this.$81 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
            "Buff期间,已经选择的卡牌数量达到上限,无法再选择"), !1) : (a ? (this.os1.set(t, i), this.ns1 = t) : this.os1.delete(
            t), this.BattleProxy.SkillTriggerMask.RefreshTips(this.os1.size, this.$81), !0)
    }
    OnCheckCondition() {
        return this.os1.size >= this.$81
    }
    async OnHandleFinish() {
        var t, i = ModelManager_1.ModelManager.PhantomArenaBattleModel.GetFightIdList(Array.from(this.os1
            .keys())),
            i = await this.RequestSelectResultInfo(i);
        return i ? (this.av(), this.Info.FinishSkillInteract?.()) : -1 === this.ns1 && (t = this.os1.get(this
                .ns1), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                "执行Buff交互操作失败,回滚上一次选择的道具", ["CardId", this.ns1]), this.BattleProxy.OwnArea.FunctionalArea
            .ResetCardSelectState(t)), i
    }
    ReceiveClickData(t, ...i) {
        return 0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "取消执行Buff交互操作"), this
            .av(), this.Info.CancelSkillInteract?.(), !0) : 1 === t ? (this.TryHandleFinish(), !0) : this
            .OnReceiveClickData(i[0], i[1], i[2])
    }
}
exports.PhantomArenaSelectSkillInteract = PhantomArenaSelectSkillInteract;
//# sourceMappingURL=PhantomArenaSelectSkillInteract.js.map
