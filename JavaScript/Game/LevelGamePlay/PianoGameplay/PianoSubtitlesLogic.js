"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoSubtitlesLogic = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
class PianoSubtitlesLogic
{
    constructor()
    {
        this.o8S = void 0;
        this.n8S = e =>
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            e && e.Entity && (e = e.Entity.GetComponent(399)) && (this.o8S && this.o8S.StopTextVoice(); this.o8S = e)
        };
        this.s8S = e =>
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            e && e.Entity && (e = e.Entity.GetComponent(399)) && this.o8S === e && (this.o8S = void 0)
        }
    }
    StartGameplay()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneTextOpen; this.n8S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneTextClose; this.s8S)
    }
    ExitGameplay()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneTextOpen; this.n8S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneTextClose; this.s8S);
        this.o8S = void 0
    }
}
exports.PianoSubtitlesLogic = PianoSubtitlesLogic;
//# sourceMappingURL=PianoSubtitlesLogic.js.map
