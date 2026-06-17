"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Log_1 = require("../../Core/Common/Log"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyBattleQte extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.BattleQteId = 0, this.当前实体为玩家控制时才触发 = !1, this.存在Tag时才触发 = void 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "AN触发战斗QTE");
        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        var e = e.CharacterActorComponent,
            t = e?.Entity;
        if (this.当前实体为玩家控制时才触发) {
            if (!e?.Valid) return !1;
            if (!e.IsAutonomousProxy) return !1
        }
        return !(this.存在Tag时才触发 && this.存在Tag时才触发.TagName !== StringUtils_1.NONE_STRING && !t?.GetComponent(221)
            ?.HasTag(this.存在Tag时才触发.TagId) || (e = ModelManager_1.ModelManager.CharacterModel
                ?.GetHandleByEntity(t), t = t?.GetComponent(226)
                ?.CreateAnimNotifyContent(r.GetName(), this.exportIndex), e && t && ControllerHolder_1
                .ControllerHolder.BattleQteController.StartBattleQte(this.BattleQteId, t, e, 0), 0))
    }
    GetNotifyName() {
        return "战斗QTE"
    }
}
exports.default = TsAnimNotifyBattleQte;
//# sourceMappingURL=TsAnimNotifyBattleQte.js.map
