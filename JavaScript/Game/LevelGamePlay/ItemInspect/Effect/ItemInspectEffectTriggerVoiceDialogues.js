"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemInspectEffectTriggerVoiceDialogues = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ItemInspectEffectBase_1 = require("./ItemInspectEffectBase");
class ItemInspectEffectTriggerVoiceDialogues extends ItemInspectEffectBase_1.ItemInspectEffectBase
{
    Execute(e)
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel.GetViewName();
        t ? UiManager_1.UiManager.GetViewByName(t)?.ExecuteTriggerVoiceDialogues(e, () =>
        {
            this.FinishExecute(!0)
        }) : this.FinishExecute(!0)
    }
}
exports.ItemInspectEffectTriggerVoiceDialogues = ItemInspectEffectTriggerVoiceDialogues;
//# sourceMappingURL=ItemInspectEffectTriggerVoiceDialogues.js.map
