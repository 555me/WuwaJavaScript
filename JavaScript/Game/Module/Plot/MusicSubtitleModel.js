"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicSubtitleModel = void 0;
const cpp_1 = require("cpp");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
AUDIO_START_SEEK_THRESHOLD = 40;
class MusicSubtitleModel
{
    static CreateViewParam(e)
    {
        var t = cpp_1.KuroTime.GetMilliseconds64();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕请求开始", ["time", t]),
        {
            ...e,
            MusicSubtitleOpenTime: t
        }
    }
    static SeekToStartTime(e, t, i)
    {
        var o = e.MusicSubtitleOpenTime;
        if (void 0 !== o) return e.MusicSubtitleOpenTime = void 0;
        e = cpp_1.KuroTime.GetMilliseconds64() - o, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕正式开始", ["delayTime", e]), e <= AUDIO_START_SEEK_THRESHOLD ? 0 : (AudioSystem_1.AudioSystem.SeekOnEvent(t, e,
        {
            Handle: i
        }), e)
    }
}
exports.MusicSubtitleModel = MusicSubtitleModel;
//# sourceMappingURL=MusicSubtitleModel.js.map
