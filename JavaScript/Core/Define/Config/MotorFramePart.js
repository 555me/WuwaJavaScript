"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFramePart = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFramePart
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get Icon()
    {

        return this.icon()
    }
    get CameraIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.cameraidsLength(); this.cameraids, this)
    }
    get DetailCameraIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.detailcameraidsLength(); this.detailcameraids, this)
    }
    get EditCameraIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.editcameraidsLength(); this.editcameraids, this)
    }
    get EditDetailCameraIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.editdetailcameraidsLength(); this.editdetailcameraids, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorFramePart(t, i)
    {

        return (i || new MotorFramePart).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetCameraidsAt(t)
    {

        return this.cameraids(t)
    }
    cameraids(t, i)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    cameraidsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetDetailcameraidsAt(t)
    {

        return this.detailcameraids(t)
    }
    detailcameraids(t, i)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    detailcameraidsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEditcameraidsAt(t)
    {

        return this.editcameraids(t)
    }
    editcameraids(t, i)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    editcameraidsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEditdetailcameraidsAt(t)
    {

        return this.editdetailcameraids(t)
    }
    editdetailcameraids(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    editdetailcameraidsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.MotorFramePart = MotorFramePart;
//# sourceMappingURL=MotorFramePart.js.map
