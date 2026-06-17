"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiAudioModel = void 0;
const AudioDefine_1 = require("../../Core/Audio/AudioDefine"),
    AudioSystem_1 = require("../../Core/Audio/AudioSystem"),
    Log_1 = require("../../Core/Common/Log");
class UiAudioModel {
    static AddAudioStateData(i) {
        this.nCr.add(i)
    }
    static RemoveAudioStateData(i) {
        return this.nCr.delete(i)
    }
    static sCr() {
        let i = 0;
        for (const e of this.nCr.values()) i < e.Level && (i = e.Level);
        return i
    }
    static aCr() {
        let i = 0;
        for (const e of this.nCr.values()) i = i + e.Alpha - i * e.Alpha;
        return i
    }
    static SetLoopAudioEventShow(i, e, t) {
        0 === this.LastLoopAudio.ViewId ? (this.LastLoopAudio.ViewId = i, this.LastLoopAudio.EventName = t, this
                .LastLoopAudio.Handle = AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Audio", 75, "Audio BGM, New View", ["viewId", i], ["event", t])) : i !== this.LastLoopAudio
            .ViewId && t !== this.LastLoopAudio.EventName ? (AudioSystem_1.AudioSystem.ExecuteAction(this
                    .LastLoopAudio.Handle, 0), this.LastLoopAudio.ViewId = i, this.LastLoopAudio.EventName = t, this
                .LastLoopAudio.Handle = AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Audio", 75, "Audio BGM, New BGM", ["viewId", i], ["event", t])) : (this.LastLoopAudio
                .ViewId = i, this.LastLoopAudio.EventName = t, AudioSystem_1.AudioSystem.ExecuteAction(this
                    .LastLoopAudio.Handle, 2), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 75,
                    "Audio BGM, Show Same", ["viewId", i], ["event", t]))
    }
    static SetLoopAudioEventHide(i, e, t) {
        i === this.LastLoopAudio.ViewId && (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio.Handle, 1),
            Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 75, "Audio BGM, Hide", ["viewId", i], ["event",
            t])
    }
    static SetLoopAudioEventDestroy(i, e, t) {
        i === this.LastLoopAudio.ViewId && (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio.Handle, 0),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 75, "Audio BGM, Destroy", ["viewId", i], ["event",
                t
            ]), this.LastLoopAudio.ViewId = 0, this.LastLoopAudio.EventName = "", this.LastLoopAudio.Handle = 0)
    }
    static KeepLoopAudioEventShow(i, e) {
        var t;
        0 !== this.LastLoopAudio.ViewId && (t = this.LastLoopAudio.EventName, UiAudioModel.SetLoopAudioEventShow(i,
            e, t))
    }
    static KeepLoopAudioEventHide(i, e) {
        var t;
        this.LastLoopAudio.ViewId === i && (t = this.LastLoopAudio.EventName, UiAudioModel.SetLoopAudioEventHide(i,
            e, t))
    }
    static KeepLoopAudioEventDestroy(i, e) {
        var t;
        this.LastLoopAudio.ViewId === i && (t = this.LastLoopAudio.EventName, UiAudioModel.SetLoopAudioEventDestroy(
            i, e, t))
    }
    static SetRtpcLevelOpening(i) {
        AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RPTC_COVER_LEVEL_OPENING, i), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Audio", 10, "Audio计算结果", [AudioDefine_1.RPTC_COVER_LEVEL_OPENING, i])
    }
    static SetRtpcLevelClosing(i) {
        AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RPTC_COVER_LEVEL_CLOSING, i), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Audio", 10, "Audio计算结果", [AudioDefine_1.RPTC_COVER_LEVEL_CLOSING, i])
    }
    static CalculateRtpcValueAndApply() {
        var i = this.sCr(),
            e = (AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_COVER_LEVEL, i), this.aCr()),
            t = (AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_COVER_ALPHA, i), i - this.hCr);
        this.hCr = i, AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_COVER_LEVEL_DELTA, i), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Audio", 10, "Audio计算结果", [AudioDefine_1.RTPC_COVER_LEVEL, i], [
                AudioDefine_1.RTPC_COVER_ALPHA, e
            ], [AudioDefine_1.RTPC_COVER_LEVEL_DELTA, t])
    }
}(exports.UiAudioModel = UiAudioModel)
.nCr = new Set, UiAudioModel.hCr = 0, UiAudioModel.LastLoopAudio = {
    ViewId: 0,
    EventName: "",
    Handle: 0
};
//# sourceMappingURL=UiAudioModel.js.map
