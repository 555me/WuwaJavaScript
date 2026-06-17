"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowPostAudioEvent = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowPostAudioEvent extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.Afg = ""
    }
    Init(e)
    {

        return this.Afg = e, this
    }
    OnExecute()
    {

        AudioSystem_1.AudioSystem.PostEvent(this.Afg);
        this.FinishExecute(!0)
    }
}
exports.LevelFlowPostAudioEvent = LevelFlowPostAudioEvent;
//# sourceMappingURL=LevelFlowPostAudioEvent.js.map
