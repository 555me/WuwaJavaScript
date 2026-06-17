"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaSkillInteractBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class PhantomArenaSkillInteractBase {
    constructor() {
        this.BattleProxy = void 0, this.Info = void 0, this.Data = void 0
    }
    async Execute(t, e) {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "开始执行Buff交互操作"), this.BattleProxy = t,
            this.Info = e, this.Data = this.Info.GetData(), this.OnExecute(this.BattleProxy)
    }
    async RequestSelectResultInfo(t) {
        return this.Data.IsFight ? ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
            .RequestPhantomBattleSlotCardSkill(this.Data.DataId, t, this.Data.SkillId, this.Data.IsClickInteract) :
            this.Data.IsPassive ? this.PassiveSkillRequest(t) : this.Data.IsRole ? ControllerHolder_1
            .ControllerHolder.PhantomArenaBattleController.RequestBattleCardRoleSkill(this.Data.DataId, t) :
            ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestBattleCardSkill(this.Data
                .DataId, t)
    }
    async PassiveSkillRequest(t) {
        return ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.RequestPhantomBattleSelectTarget(t)
    }
}
exports.PhantomArenaSkillInteractBase = PhantomArenaSkillInteractBase;
//# sourceMappingURL=PhantomArenaSkillInteractBase.js.map
