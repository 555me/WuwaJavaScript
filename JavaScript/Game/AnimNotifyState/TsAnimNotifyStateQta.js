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
class TsAnimNotifyStateQtaParam {
    constructor(t) {
        this.QtaHandleId = 0, this.QtaHandleId = t
    }
    static GetKey(t, e) {
        return t + "_" + e
    }
}
class TsAnimNotifyStateQta extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.QtaId = 0, this.当前实体为玩家控制时才触发 = !1, this.存在Tag时才触发 = void 0, this
            .开始时直接结束其它Qta = !0, this.ANS结束时再结算Qta = !1, this.ANS结束时尝试结算 = !1, this.技能被打断时不结算 = !0, this
            .ANS结束时停止Qta = !0
    }
    Constructor() {}
    K2_NotifyBegin(t, e, r) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "AnsQta:触发", ["", this.QtaId], ["i", this
            .exportIndex
        ]);
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var t = t.CharacterActorComponent,
            i = t?.Entity;
        if (this.当前实体为玩家控制时才触发) {
            if (!t?.Valid) return !1;
            if (!t.IsAutonomousProxy) return !1
        }
        return !(this.存在Tag时才触发 && this.存在Tag时才触发.TagName !== StringUtils_1.NONE_STRING && !i?.GetComponent(221)
            ?.HasTag(this.存在Tag时才触发.TagId) || (!(t = i?.GetComponent(44))
                ?.Valid || t?.IsSkillMontageInvalid(e.GetName()) ? (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Battle", 96, "AnsQta:触发:技能已无效", ["", this.QtaId], ["i", this.exportIndex], ["",
                        e.GetName()
                    ]), 1) : (t = ModelManager_1.ModelManager.CharacterModel?.GetHandleByEntity(i), i = i
                    ?.GetComponent(226)
                    ?.CreateAnimNotifyContent(e.GetName(), this.exportIndex), t && i && (this
                        .开始时直接结束其它Qta && ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta(),
                        e = ControllerHolder_1.ControllerHolder.QtaController.StartQta(this.QtaId, void 0,
                            2, {
                                MessageId: i,
                                EntityHandle: t
                            })
                        ?.HandleId ?? 0, this.ANS结束时再结算Qta && ControllerHolder_1.ControllerHolder
                        .QtaController.EnableExternalConditionMet(e, 1), i = TsAnimNotifyStateQtaParam
                        .GetKey(t.Id, this.exportIndex), TsAnimNotifyStateQta.ParamCachedMap.set(i,
                            new TsAnimNotifyStateQtaParam(e))), 0)))
    }
    K2_NotifyEnd(t, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "AnsQta:结束", ["", this.QtaId], ["i", this
            .exportIndex
        ]);
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default) {
            var t = t.CharacterActorComponent?.Entity,
                r = TsAnimNotifyStateQtaParam.GetKey(t?.Id ?? 0, this.exportIndex),
                i = TsAnimNotifyStateQta.ParamCachedMap.get(r);
            if (!i) return !1;
            TsAnimNotifyStateQta.ParamCachedMap.delete(r);
            r = i.QtaHandleId;
            if (0 < r) {
                i = (t?.GetComponent(44))
                    ?.IsSkillMontageInvalid(e.GetName());
                if (ControllerHolder_1.ControllerHolder.QtaController.GetCurrentQtaHandleId() !== r)
                return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "AnsQta:结束:正在运行其它Qta", [
                        "self", r
                    ]), !1;
                if (this.技能被打断时不结算 && i) return ControllerHolder_1.ControllerHolder.QtaController.StopQta(r, !
                    0), !0;
                if (this.ANS结束时再结算Qta) {
                    if (ControllerHolder_1.ControllerHolder.QtaController.OnExternalConditionMet(r, 1), !this
                        .技能被打断时不结算 || !i) return ControllerHolder_1.ControllerHolder.QtaController.ResolveQta(
                        r), !0
                } else if (this.ANS结束时尝试结算 && (!this.技能被打断时不结算 || !i)) return ControllerHolder_1
                    .ControllerHolder.QtaController.ResolveQta(r), !0;
                this.ANS结束时停止Qta && ControllerHolder_1.ControllerHolder.QtaController.StopQta(r)
            }
        }
        return !0
    }
    GetNotifyName() {
        return "特殊交互QTA"
    }
}
TsAnimNotifyStateQta.ParamCachedMap = new Map, exports.default = TsAnimNotifyStateQta;
//# sourceMappingURL=TsAnimNotifyStateQta.js.map
