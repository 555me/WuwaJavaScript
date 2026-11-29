"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AudioRecorderObject = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../Core/Audio/AudioSystem");
RecorderBlueprintFunctionLibrary_1 = require("./RecorderBlueprintFunctionLibrary");
class AudioRecorderObject
{
    constructor(i, t)
    {
        this.GQu = i;
        this.ae = t;
        this.iy = void 0
    }
    Start()
    {
        return this.iy = UE.NewObject(UE.KuroAudioRecorder.StaticClass());
        this.iy.StartRecorder(this.GQu; this.ae) ? (AudioSystem_1.AudioSystem.OnAudioRecordStart = this.iKM.bind(this); AudioSystem_1.AudioSystem.OnAudioRecordPause = this.rKM.bind(this); AudioSystem_1.AudioSystem.OnAudioRecordResume = this.oKM.bind(this); AudioSystem_1.AudioSystem.OnAudioRecordEnd = this.nKM.bind(this), !0) : (this.iy = void 0, !1)
    }
    StopRecorder(i)
    {
        this.iy && (AudioSystem_1.AudioSystem.OnAudioRecordStart = void 0; AudioSystem_1.AudioSystem.OnAudioRecordPause = void 0; AudioSystem_1.AudioSystem.OnAudioRecordResume = void 0; AudioSystem_1.AudioSystem.OnAudioRecordEnd = void 0; this.iy.StopRecorder(i); this.iy = void 0)
    }
    iKM(i, t, e)
    {
        this.iy?.RecordAudioStart(i, t, e, RecorderBlueprintFunctionLibrary_1.default.RecordingTimeNoBlueprint())
    }
    rKM(i)
    {
        this.iy?.RecordAudioPause(i, RecorderBlueprintFunctionLibrary_1.default.RecordingTimeNoBlueprint())
    }
    oKM(i)
    {
        this.iy?.RecordAudioResume(i, RecorderBlueprintFunctionLibrary_1.default.RecordingTimeNoBlueprint())
    }
    nKM(i)
    {
        this.iy?.RecordAudioEnd(i, RecorderBlueprintFunctionLibrary_1.default.RecordingTimeNoBlueprint())
    }
}
exports.AudioRecorderObject = AudioRecorderObject;
//# sourceMappingURL=AudioRecorder.js.map
