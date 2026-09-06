"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckIsTargetHoldElementalBox = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckIsTargetHoldElementalBox extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.EES = () =>
        {
            this.Callback?.()
        }
    }
    OnListen(e, t, n)
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.EES) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.EES)
    }
    OnUnListen()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.EES) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.EES)
    }
}
exports.LevelConditionListenerCheckIsTargetHoldElementalBox = LevelConditionListenerCheckIsTargetHoldElementalBox;
//# sourceMappingURL=LevelConditionListenerCheckIsTargetHoldElementalBox.js.map
