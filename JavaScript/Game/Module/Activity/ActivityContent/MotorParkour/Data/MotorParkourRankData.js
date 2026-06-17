"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourRankData = void 0;
const MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
class MotorParkourRankData
{

    constructor(t, i; s = []; e = !1)
    {

        this.Name = t;
        this.Time = i;
        this.LapTime = s;
        this.IsOwn = e;
        this.ShowTimeString = ""
    }
    UpdateShowTimeString(t, i, s)
    {

        t = this.LapTime[t - 1];
        s ? (s = MathUtils_1.MathUtils.GetFloatPointFloor(Math.abs(i - t) * TimeUtil_1.TimeUtil.Millisecond, 2); this.ShowTimeString = t < i ? `-${

s
}s` : `+${

s
}s`) : this.ShowTimeString = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(t * TimeUtil_1.TimeUtil.Millisecond)
    }
}
exports.MotorParkourRankData = MotorParkourRankData;
//# sourceMappingURL=MotorParkourRankData.js.map
