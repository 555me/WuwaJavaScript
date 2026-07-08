"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SnapInterpolationCapability = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
Capability_1 = require("../../../../Capability/Capability");
SnapInterpolationData_1 = require("./SnapInterpolationData");
class SnapInterpolationCapability extends Capability_1.Capability
{
    GetDefaultConfig()
    {
        return {
            Tags: [],
            TickGroup: 0,
            TickGroupOrder: 100,
            InterruptsTags: []
        }
    }
    Setup()
    {}
    PreTick(t)
    {}
    ShouldActivate()
    {
        return !0 === this.OwnerGameObject?.GetCapabilityData(SnapInterpolationData_1.SnapInterpolationData)?.Active
    }
    ShouldDeactivate()
    {
        return !0 !== this.OwnerGameObject?.GetCapabilityData(SnapInterpolationData_1.SnapInterpolationData)?.Active
    }
    OnActivated()
    {}
    OnDeactivated()
    {}
    TickActive(t)
    {
        var a;
        i = this.OwnerGameObject?.GetCapabilityData(SnapInterpolationData_1.SnapInterpolationData);
        i && i.Active && void 0 !== i.SetDistanceFunc && (i.Elapsed += t * MathUtils_1.MathUtils.MillisecondToSecond; t = 0 < (t = i.Duration) ? MathUtils_1.MathUtils.Clamp(i.Elapsed / t, 0, 1) : 1; a = MathUtils_1.MathUtils.Lerp(i.StartDistance, i.TargetDistance, t); i.SetDistanceFunc(a, !1), 1 <= t) && (i.Active = !1; i.Elapsed = 0)
    }
}
exports.SnapInterpolationCapability = SnapInterpolationCapability;
//# sourceMappingURL=SnapInterpolationCapability.js.map
