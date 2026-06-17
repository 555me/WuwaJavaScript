"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemInspectEffectModifyTipText = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ItemInspectEffectBase_1 = require("./ItemInspectEffectBase");
class ItemInspectEffectModifyTipText extends ItemInspectEffectBase_1.ItemInspectEffectBase {
    Execute(e) {
        var t = ModelManager_1.ModelManager.ItemInspectModel.GetViewName();
        t ? t && UiManager_1.UiManager.GetViewByName(t)
            ?.ExecuteModifyTipText(e.TipText, () => {
                this.FinishExecute(!0)
            }) : this.FinishExecute(!0)
    }
}
exports.ItemInspectEffectModifyTipText = ItemInspectEffectModifyTipText;
//# sourceMappingURL=ItemInspectEffectModifyTipText.js.map
