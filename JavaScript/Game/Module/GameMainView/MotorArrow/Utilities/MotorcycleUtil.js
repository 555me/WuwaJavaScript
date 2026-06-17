"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleUtil = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    HP_LEVEL1 = 1e5,
    HP_LEVEL2 = 1e8,
    SECOND_PER_MINUTE = 60,
    SECOND_PER_HOUR = 3600;
class MotorcycleUtil {
    static CompactNumberFormat(t) {
        return (t = Math.floor(t)) >= HP_LEVEL2 ? Math.floor(t / 1e6) + "M" : t >= HP_LEVEL1 ? Math.floor(t / 1e3) +
            "K" : t.toString()
    }
    static TimeFormat(t) {
        var t = t * MathUtils_1.MathUtils.MillisecondToSecond,
            E = Math.floor(t / SECOND_PER_HOUR),
            e = Math.floor(t % SECOND_PER_HOUR / SECOND_PER_MINUTE),
            t = Math.floor(t % SECOND_PER_MINUTE);
        return [E.toString()
            .padStart(2, "0"), e.toString()
            .padStart(2, "0"), t.toString()
            .padStart(2, "0")
        ].join(":")
    }
}
exports.MotorcycleUtil = MotorcycleUtil;
//# sourceMappingURL=MotorcycleUtil.js.map
