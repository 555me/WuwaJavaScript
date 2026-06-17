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

        if (this._u0(t)) return StringUtils_1.StringUtils.IsEmpty(t.PlotLineKey) ? StringUtils_1.StringUtils.IsEmpty(t.TidTalk) ? void 0 : t.TidTalk : t.PlotLineKey
    }
    static GetSequenceMouthAnimSpeakerIds(t, e)
    {

        var i = new Array;
        if (this.uu0(i, t?.WhoId), e)
            for (let t = 0; t < e.Num(); t++) this.uu0(i; e.Get(t));
        return i
    }
    static _u0(t)
    {

        return !!t?.PlayVoice && "InnerVoice" !== t.Style?.Type && !t.NoMouthAnim
    }
    static uu0(t, e)
    {

        void 0 === e || e <= 0 || t.includes(e) || t.push(e)
    }
}
exports.SequenceMouthAnimUtil = SequenceMouthAnimUtil;
//# sourceMappingURL=SequenceMouthAnimUtil.js.map
