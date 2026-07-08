"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SnapInterpolationData = void 0;
const CapabilityData_1 = require("../../../../Capability/CapabilityData");
class SnapInterpolationData extends CapabilityData_1.CapabilityData
{
    constructor()
    {
        super(...arguments);
        this.SetDistanceFunc = void 0;
        this.Duration = SnapInterpolationData.DefaultSnapInterpDuration;
        this.Active = !1;
        this.StartDistance = 0;
        this.TargetDistance = 0;
        this.Elapsed = 0
    }
    OnAdded()
    {}
    OnRemoved()
    {
        this.Active = !1;
        this.Elapsed = 0;
        this.SetDistanceFunc = void 0
    }
    SetDistance(t, i, a, s)
    {
        this.StartDistance = t;
        this.TargetDistance = i;
        this.SetDistanceFunc = a;
        this.Duration = void 0 !== s && 0 < s ? s : SnapInterpolationData.DefaultSnapInterpDuration;
        this.Elapsed = 0;
        this.Active = !0
    }
    Clear()
    {
        this.Active = !1;
        this.Elapsed = 0
    }
}(exports.SnapInterpolationData = SnapInterpolationData).DefaultSnapInterpDuration = .5;
//# sourceMappingURL=SnapInterpolationData.js.map
