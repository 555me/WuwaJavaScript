"use strict";

function parseMp4FinishQuestFlagToSet(e)
{

    var r = new Set;
    if (e && 0 !== e.length)
        for (let t = 0; t < e.length; t++)
        {

            var s;
            o = e[t];
            i = Math.floor(o) >>> 0;
            if (0 != i)
                for (let e = 0; e < 32; e++) 1 == (i >>> e & 1) && (s = 32 * t + e + 1, r.add(s))
        }
    return r
}
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.parseMp4FinishQuestFlagToSet = void 0;
exports.parseMp4FinishQuestFlagToSet = parseMp4FinishQuestFlagToSet;
//# sourceMappingURL=ResourceUpdateUtils.js.map
