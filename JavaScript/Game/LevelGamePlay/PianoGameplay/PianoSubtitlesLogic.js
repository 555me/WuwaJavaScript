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
        this.FxS = void 0;
        this.NxS = e =>
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            e && e.Entity && (e = e.Entity.GetComponent(395)) && (this.FxS && this.FxS.StopTextVoice(); this.FxS = e)
        };
        this.VxS = e =>
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            e && e.Entity && (e = e.Entity.GetComponent(395)) && this.FxS === e && (this.FxS = void 0)
        }
    }
    StartGameplay()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneTextOpen; this.NxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneTextClose; this.VxS)
    }
    ExitGameplay()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneTextOpen; this.NxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneTextClose; this.VxS);
        this.FxS = void 0
    }
}
exports.PianoSubtitlesLogic = PianoSubtitlesLogic;
//# sourceMappingURL=PianoSubtitlesLogic.js.map
