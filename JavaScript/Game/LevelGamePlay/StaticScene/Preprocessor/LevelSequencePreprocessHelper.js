"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelSequencePreprocessHelper = void 0;
const Log_1 = require("../../../../Core/Common/Log");
FloatingSubtitleLanguageDiffPreprocessor_1 = require("./FloatingSubtitleLanguageDiffPreprocessor");
class LevelSequencePreprocessHelper
{
    static Apply(e, r)
    {
        r && ("FloatingSubtitleLanguageDiff" === (r = r.Type) ? FloatingSubtitleLanguageDiffPreprocessor_1.FloatingSubtitleLanguageDiffPreprocessor.Apply(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Level", 75, "[LevelSequencePreprocessHelper]未知预处理操作", ["type", r]))
    }
}
exports.LevelSequencePreprocessHelper = LevelSequencePreprocessHelper;
//# sourceMappingURL=LevelSequencePreprocessHelper.js.map
