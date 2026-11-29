"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitleLanguageDiffPreprocessor = exports.FLOATING_SUBTITLE_HORIZONTAL_TAG = exports.FLOATING_SUBTITLE_VERTICAL_TAG = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
exports.FLOATING_SUBTITLE_VERTICAL_TAG = "VT";
exports.FLOATING_SUBTITLE_HORIZONTAL_TAG = "HR";
class FloatingSubtitleLanguageDiffPreprocessor
{
    static Apply(e)
    {
        var t = this.GetLayoutTag();
        s = t === exports.FLOATING_SUBTITLE_VERTICAL_TAG ? exports.FLOATING_SUBTITLE_HORIZONTAL_TAG : exports.FLOATING_SUBTITLE_VERTICAL_TAG;
        UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, new UE.FName(t), !1), UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, new UE.FName(s), !0);
        this.MWM(e)
    }
    static Reset(e)
    {
        UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, new UE.FName(exports.FLOATING_SUBTITLE_VERTICAL_TAG), !1), UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, new UE.FName(exports.FLOATING_SUBTITLE_HORIZONTAL_TAG), !1);
        this.MWM(e)
    }
    static GetLayoutTag()
    {
        switch (LanguageSystem_1.LanguageSystem.PackageLanguageType)
        {
            case 0:
            case 5:
            case 2:
            case 3:
                return exports.FLOATING_SUBTITLE_VERTICAL_TAG;
            default:
                return exports.FLOATING_SUBTITLE_HORIZONTAL_TAG
        }
    }
    static IsLayoutTag(e)
    {
        return e === exports.FLOATING_SUBTITLE_VERTICAL_TAG || e === exports.FLOATING_SUBTITLE_HORIZONTAL_TAG
    }
    static MWM(e)
    {
        e.SequenceFlags |= 1;
        e.Signature = UE.Guid.NewGuid();
        var t = e instanceof UE.LevelSequence ? e.MovieScene?.MasterTracks : void 0;
        s = t?.Num() ?? 0;
        for (let e = 0; e < s; e++)
        {
            var r = t?.Get(e);
            if (r instanceof UE.MovieSceneSubTrack)
            {
                var a = r.Sections;
                for (let e = 0; e < a.Num(); e++)
                {
                    var o = a.Get(e);
                    o instanceof UE.MovieSceneSubSection && o.SubSequence && this.MWM(o.SubSequence)
                }
            }
        }
    }
}
exports.FloatingSubtitleLanguageDiffPreprocessor = FloatingSubtitleLanguageDiffPreprocessor;
//# sourceMappingURL=FloatingSubtitleLanguageDiffPreprocessor.js.map
