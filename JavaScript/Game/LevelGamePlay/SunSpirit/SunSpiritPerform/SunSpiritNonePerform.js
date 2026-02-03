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
        super(t), this.AYf = Transform_1.Transform.Create(), this.AYf.Set(r.GetLocation(), r.GetRotation(), r.GetScale3D())
    }
    GetTransformData(t, r, e) {
        return t && t.DeepCopy(this.AYf.GetLocation()), r instanceof Quat_1.Quat ? r.DeepCopy(this.AYf.GetRotation()) : r instanceof Rotator_1.Rotator && this.AYf.GetRotation().Rotator(r), e && e.DeepCopy(this.AYf.GetScale3D()), !0
    }
    GetTransform(t) {
        return t.Set(this.AYf.GetLocation(), this.AYf.GetRotation(), this.AYf.GetScale3D()), !0
    }
    SetTransformData(t, r, e) {
        return t && this.AYf.SetLocation(t), r instanceof Quat_1.Quat ? this.AYf.SetRotation(r) : r instanceof Rotator_1.Rotator && this.AYf.SetRotation(r.Quaternion()), e && this.AYf.SetScale3D(e), !0
    }
    SetTransform(t) {
        return this.AYf.Set(t.GetLocation(), t.GetRotation(), t.GetScale3D()), !0
    }
}
exports.SunSpiritNonePerform = SunSpiritNonePerform;
//# sourceMappingURL=SunSpiritNonePerform.js.map