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
        this.hGS = () =>
        {
            this.Callback?.()
        }
    }
    OnListen(e, t, n)
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.hGS) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.hGS)
    }
    OnUnListen()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.hGS) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.hGS)
    }
}
exports.LevelConditionListenerCheckIsTargetHoldElementalBox = LevelConditionListenerCheckIsTargetHoldElementalBox;
//# sourceMappingURL=LevelConditionListenerCheckIsTargetHoldElementalBox.js.map
