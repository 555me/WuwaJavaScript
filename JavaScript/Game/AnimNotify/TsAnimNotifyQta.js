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
class TsAnimNotifyQta extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.QtaId = 0, this.当前实体为玩家控制时才触发 = !1, this.存在Tag时才触发 = void 0, this
            .开始时直接结束其它Qta = !0
    }
    Constructor() {}
    K2_Notify(r, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "AN触发Qta", ["", this.QtaId]);
        r = r.GetOwner();
        if (!(r instanceof TsBaseCharacter_1.default)) return !1;
        var r = r.CharacterActorComponent,
            t = r?.Entity;
        if (this.当前实体为玩家控制时才触发) {
            if (!r?.Valid) return !1;
            if (!r.IsAutonomousProxy) return !1
        }
        return !(this.存在Tag时才触发 && this.存在Tag时才触发.TagName !== StringUtils_1.NONE_STRING && !t?.GetComponent(221)
            ?.HasTag(this.存在Tag时才触发.TagId) || (r = ModelManager_1.ModelManager.CharacterModel
                ?.GetHandleByEntity(t), t = t?.GetComponent(226)
                ?.CreateAnimNotifyContent(e.GetName(), this.exportIndex), r && t && (this.开始时直接结束其它Qta &&
                    ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta(), ControllerHolder_1
                    .ControllerHolder.QtaController.StartQta(this.QtaId, void 0, 1, {
                        MessageId: t,
                        EntityHandle: r
                    })), 0))
    }
    GetNotifyName() {
        return "特殊交互QTA"
    }
}
exports.default = TsAnimNotifyQta;
//# sourceMappingURL=TsAnimNotifyQta.js.map
