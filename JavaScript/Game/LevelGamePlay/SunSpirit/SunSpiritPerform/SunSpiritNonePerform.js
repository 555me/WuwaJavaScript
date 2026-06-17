"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritNonePerform = void 0;
const Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    SunSpiritBasePerform_1 = require("./SunSpiritBasePerform");
class SunSpiritNonePerform extends SunSpiritBasePerform_1.SunSpiritBasePerform {
    constructor(t, r) {
        super(t), this.DYf = Transform_1.Transform.Create(), this.DYf.Set(r.GetLocation(), r.GetRotation(), r
            .GetScale3D())
    }
    GetTransformData(t, r, e) {
        return t && t.DeepCopy(this.DYf.GetLocation()), r instanceof Quat_1.Quat ? r.DeepCopy(this.DYf
                .GetRotation()) : r instanceof Rotator_1.Rotator && this.DYf.GetRotation()
            .Rotator(r), e && e.DeepCopy(this.DYf.GetScale3D()), !0
    }
    GetTransform(t) {
        return t.Set(this.DYf.GetLocation(), this.DYf.GetRotation(), this.DYf.GetScale3D()), !0
    }
    SetTransformData(t, r, e) {
        return t && this.DYf.SetLocation(t), r instanceof Quat_1.Quat ? this.DYf.SetRotation(r) :
            r instanceof Rotator_1.Rotator && this.DYf.SetRotation(r.Quaternion()), e && this.DYf.SetScale3D(e),
            !0
    }
    SetTransform(t) {
        return this.DYf.Set(t.GetLocation(), t.GetRotation(), t.GetScale3D()), !0
    }
}
exports.SunSpiritNonePerform = SunSpiritNonePerform;
//# sourceMappingURL=SunSpiritNonePerform.js.map
