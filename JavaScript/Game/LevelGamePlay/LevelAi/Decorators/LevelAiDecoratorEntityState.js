"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelAiDecoratorEntityState = void 0;
const GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelAiDecorator_1 = require("../LevelAiDecorator");
class LevelAiDecoratorEntityState extends LevelAiDecorator_1.LevelAiDecorator {
    constructor() {
        super(...arguments), this.gIe = () => {
            var e = this.CheckCondition(1);
            this.NotifyEventBasedCondition(e)
        }
    }
    OnExecutionStart() {
        var e, t = this.Params;
        t && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId))
            ?.Valid && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t.State), e.Entity.GetComponent(
                    212)
                ?.AddTagAddOrRemoveListener(t, this.gIe))
    }
    OnExecutionFinish() {
        var e, t = this.Params;
        t && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId))
            ?.Valid && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t.State), e.Entity.GetComponent(
                    212)
                ?.RemoveTagAddOrRemoveListener(t, this.gIe))
    }
    CheckCondition(e) {
        var t, a = this.Params;
        return !!a && !!(t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a.EntityId))
            ?.Valid && !!(t = t.Entity.GetComponent(212)) && (t = t.ContainsTagByName(a.State), "Eq" === a
                .Compare ? t : !t)
    }
}
exports.LevelAiDecoratorEntityState = LevelAiDecoratorEntityState;
//# sourceMappingURL=LevelAiDecoratorEntityState.js.map
