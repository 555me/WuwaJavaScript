"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStateQta extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.QtaId = 0, this.当前实体为玩家控制时才触发 = !1, this.存在Tag时才触发 = void 0, this.开始时直接结束其它Qta = !0, this.ANS结束时再结算Qta = !1, this.ANS结束时尝试结算 = !1, this.技能被打断时不结算 = !0, this.ANS结束时停止Qta = !0, this.QtaHandleId = 0, this.FromSkillId = 0
    }
    Constructor() {
        this.QtaHandleId = 0, this.FromSkillId = 0
    }
    K2_NotifyBegin(t, r, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "ANS触发Qta", ["", this.QtaId]);
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var t = t.CharacterActorComponent,
            i = t?.Entity;
        if (this.当前实体为玩家控制时才触发) {
            if (!t?.Valid) return !1;
            if (!t.IsAutonomousProxy) return !1
        }
        return !(this.存在Tag时才触发 && this.存在Tag时才触发.TagName !== StringUtils_1.NONE_STRING && !i?.GetComponent(220)?.HasTag(this.存在Tag时才触发.TagId) || ((t = i?.GetComponent(44)) && (this.FromSkillId = t.CurrentSkill?.SkillId ?? 0), t = ModelManager_1.ModelManager.CharacterModel?.GetHandleByEntity(i), i = i?.GetComponent(225)?.CreateAnimNotifyContent(r.GetName(), this.exportIndex), t && i && (this.开始时直接结束其它Qta && ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta(), r = ControllerHolder_1.ControllerHolder.QtaController.StartQta(this.QtaId, void 0, 2, {
            MessageId: i,
            EntityHandle: t
        }), this.QtaHandleId = r?.HandleId ?? 0, this.ANS结束时再结算Qta) && ControllerHolder_1.ControllerHolder.QtaController.EnableExternalConditionMet(this.QtaHandleId, 1), 0))
    }
    IsSameSkill(t) {
        t = t.GetEntityNoBlueprint()?.GetComponent(44);
        return !(!t || !t.CurrentSkill) && this.FromSkillId === t.CurrentSkill.SkillId
    }
    K2_NotifyEnd(t, r) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default && 0 < this.QtaHandleId) {
            if (this.ANS结束时再结算Qta) {
                if (ControllerHolder_1.ControllerHolder.QtaController.OnExternalConditionMet(this.QtaHandleId, 1), !this.技能被打断时不结算 || this.IsSameSkill(t)) return ControllerHolder_1.ControllerHolder.QtaController.ResolveQta(this.QtaHandleId), !0
            } else if (this.ANS结束时尝试结算 && (!this.技能被打断时不结算 || this.IsSameSkill(t))) return ControllerHolder_1.ControllerHolder.QtaController.ResolveQta(this.QtaHandleId), !0;
            this.ANS结束时停止Qta && ControllerHolder_1.ControllerHolder.QtaController.StopQta(this.QtaHandleId)
        }
        return !0
    }
    GetNotifyName() {
        return "特殊交互QTA"
    }
}
exports.default = TsAnimNotifyStateQta;
//# sourceMappingURL=TsAnimNotifyStateQta.js.map