"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckMusicBeatsEvent = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckMusicBeatsEvent extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Zge = (...e) => {
            var t = this.ListeningInfo.MusicEvent,
                n = e?.[0];
            t.Type === n && this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(
                EventDefine_1.EEventName.CheckMusicBeatsEvent, ...e))
        }
    }
    OnListen(e, t, n) {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckMusicBeatsEvent, this.Zge) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CheckMusicBeatsEvent, this.Zge)
    }
    OnUnListen() {
        this.Zge && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckMusicBeatsEvent, this.Zge) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CheckMusicBeatsEvent, this.Zge)
    }
}
exports.LevelConditionListenerCheckMusicBeatsEvent = LevelConditionListenerCheckMusicBeatsEvent;
//# sourceMappingURL=LevelConditionListenerCheckMusicBeatsEvent.js.map
