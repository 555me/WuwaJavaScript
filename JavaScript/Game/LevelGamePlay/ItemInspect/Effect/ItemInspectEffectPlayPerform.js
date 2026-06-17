"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemInspectEffectPlayPerform = void 0;
const GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../../Render/Scene/Interaction/SceneInteractionManager"),
    ItemInspectEffectBase_1 = require("./ItemInspectEffectBase");
class ItemInspectEffectPlayPerform extends ItemInspectEffectBase_1.ItemInspectEffectBase {
    Execute(e) {
        var t = ModelManager_1.ModelManager.ItemInspectModel.CurItemId;
        for (const r of e.Tags) {
            var a = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r);
            a && SceneInteractionManager_1.SceneInteractionManager.Get()
                .PlayExtraEffectByTag(t, a, !1)
        }
        this.FinishExecute(!0)
    }
}
exports.ItemInspectEffectPlayPerform = ItemInspectEffectPlayPerform;
//# sourceMappingURL=ItemInspectEffectPlayPerform.js.map
