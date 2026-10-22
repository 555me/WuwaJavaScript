"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventSendClientEvent = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSendClientEvent extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t, n)
    {
        var a = e;
        let r = 0;
        switch (a.Target.Type)
        {
            case "Self":
                switch (t.Type)
                {
                    case 1:
                        if (!t || !t.EntityId) return;
                        r = t.EntityId;
                        break;
                    case 5:
                        if (!t || !t.TriggerEntityId) return;
                        r = t.TriggerEntityId
                }
                break;
            case "Ui":
                var s = a.Target;
                switch (s.Ui.Type)
                {
                    case "PlayPiano":
                        var l = s.Ui;
                        l && (l = l.EventType, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPianoGameplayUpdateSubtitle, l));
                        break;
                    case "FlyingFlower":
                        var l = s.Ui;
                        l && (l = l.EventType, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlyingFlowerUpdateSubtitle, l))
                }
                return
        }
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r);
        e?.Valid && e.Entity && EventSystem_1.EventSystem.EmitWithTarget(e.Entity, EventDefine_1.EEventName.CheckClientEvent, GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(a.EventName))
    }
}
exports.LevelEventSendClientEvent = LevelEventSendClientEvent;
//# sourceMappingURL=LevelEventSendClientEvent.js.map
