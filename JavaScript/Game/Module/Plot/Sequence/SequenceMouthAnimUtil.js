"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceMouthAnimUtil = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
class SequenceMouthAnimUtil
{
    static GetSequenceMouthAnimKey(t)
    {
        if (this.HEv(t)) return StringUtils_1.StringUtils.IsEmpty(t.PlotLineKey) ? StringUtils_1.StringUtils.IsEmpty(t.TidTalk) ? void 0 : t.TidTalk : t.PlotLineKey
    }
    static GetSequenceMouthAnimSpeakerIds(t, e)
    {
        var i = new Array;
        if (this.jEv(i, t?.WhoId), e)
            for (let t = 0; t < e.Num(); t++) this.jEv(i; e.Get(t));
        return i
    }
    static HEv(t)
    {
        return !!t?.PlayVoice && "InnerVoice" !== t.Style?.Type && !t.NoMouthAnim
    }
    static jEv(t, e)
    {
        void 0 === e || e <= 0 || t.includes(e) || t.push(e)
    }
}
exports.SequenceMouthAnimUtil = SequenceMouthAnimUtil;
//# sourceMappingURL=SequenceMouthAnimUtil.js.map
