"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaPassiveSkillTriggerLogic = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    PhantomArenaSkillInteractFactory_1 = require("./PhantomArenaSkillInteractFactory");
class PhantomArenaPassiveSkillTriggerLogic {
    constructor(t, e) {
        this.ViewProxy = e, this.Data = void 0, this.Data = {
            InteractType: t.eF1,
            SelectFightIdList: t.uE1,
            SelectNum: t.D8n,
            IsRole: !1,
            IsPassive: !0,
            IsFight: !1,
            IsClickInteract: !1,
            DataId: t.HUf
        }
    }
    async Execute() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "触发被动技能选择"),
            await PhantomArenaSkillInteractFactory_1.PhantomArenaSkillInteractFactory.GetSkillInteract(this.Data
                .InteractType)
            .Execute(this.ViewProxy, this)
    }
    GetData() {
        return this.Data
    }
}
exports.PhantomArenaPassiveSkillTriggerLogic = PhantomArenaPassiveSkillTriggerLogic;
//# sourceMappingURL=PhantomArenaPassiveSkillTriggerLogic.js.map
