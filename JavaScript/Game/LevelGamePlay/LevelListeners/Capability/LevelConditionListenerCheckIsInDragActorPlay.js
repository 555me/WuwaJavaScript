"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckIsInDragActorPlay = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelListenerBase_1 = require("../LevelListenerBase");
class LevelConditionListenerCheckIsInDragActorPlay extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.Vav = e =>
        {
            this.Callback?.()
        }
    }
    OnListen(e, t, n)
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.Vav)
    }
    OnUnListen()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayActivationChanged; this.Vav)
    }
}
exports.LevelConditionListenerCheckIsInDragActorPlay = LevelConditionListenerCheckIsInDragActorPlay;
//# sourceMappingURL=LevelConditionListenerCheckIsInDragActorPlay.js.map
