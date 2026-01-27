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
        super(t), this.S8f = Transform_1.Transform.Create(), this.S8f.Set(r.GetLocation(), r.GetRotation(), r.GetScale3D())
    }
    GetTransformData(t, r, e) {
        return t && t.DeepCopy(this.S8f.GetLocation()), r instanceof Quat_1.Quat ? r.DeepCopy(this.S8f.GetRotation()) : r instanceof Rotator_1.Rotator && this.S8f.GetRotation().Rotator(r), e && e.DeepCopy(this.S8f.GetScale3D()), !0
    }
    GetTransform(t) {
        return t.Set(this.S8f.GetLocation(), this.S8f.GetRotation(), this.S8f.GetScale3D()), !0
    }
    SetTransformData(t, r, e) {
        return t && this.S8f.SetLocation(t), r instanceof Quat_1.Quat ? this.S8f.SetRotation(r) : r instanceof Rotator_1.Rotator && this.S8f.SetRotation(r.Quaternion()), e && this.S8f.SetScale3D(e), !0
    }
    SetTransform(t) {
        return this.S8f.Set(t.GetLocation(), t.GetRotation(), t.GetScale3D()), !0
    }
}
exports.SunSpiritNonePerform = SunSpiritNonePerform;
//# sourceMappingURL=SunSpiritNonePerform.js.map