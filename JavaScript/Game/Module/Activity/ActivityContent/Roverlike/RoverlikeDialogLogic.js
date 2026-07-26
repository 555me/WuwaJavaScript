"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeDialogLogic = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
class RoverlikeDialogLogic
{
    constructor()
    {
        this.Per = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.HDe = void 0;
        this.Tiy = 0
    }
    PlayAudio(i, s)
    {
        this.Stop();
        i = (0, AudioSystem_1.parseAudioEventPath)(i);
        if (i)
        {
            const t = ++this.Tiy;
            this.HDe = s;
            this.Per = AudioSystem_1.AudioSystem.PostEvent(i, void 0,
            {
                CallbackMask: 1,
                CallbackHandler: i =>
                {
                    0 === i && this.Uxe(t)
                }
            })
        }
        else s?.()
    }
    Stop()
    {
        this.Tiy++;
        this.Per !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.Per, 0,
        {
            TransitionDuration: 0
        }); this.Per = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.HDe = void 0
    }
    Uxe(i)
    {
        i === this.Tiy && (this.Per = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE; i = this.HDe; this.HDe = void 0, i?.())
    }
}
exports.RoverlikeDialogLogic = RoverlikeDialogLogic;
//# sourceMappingURL=RoverlikeDialogLogic.js.map
