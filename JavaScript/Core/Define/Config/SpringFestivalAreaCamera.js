"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringFestivalAreaCamera = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
Vector_1 = require("./SubType/Vector");
class SpringFestivalAreaCamera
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
    get CameraName()
    {

        return this.cameraname()
    }
    get CameraLocation()
    {

        return this.cameralocation()
    }
    get CameraRotator()
    {

        return this.camerarotator()
    }
    get CameraFov()
    {

        return this.camerafov()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsSpringFestivalAreaCamera(t, r)
    {

        return (r || new SpringFestivalAreaCamera).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cameraname(t)
    {

        var r = this.J7.__offset(this.z7, 6);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    cameralocation(t)
    {

        var r = this.J7.__offset(this.z7, 8);
        return r ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + r); this.J7) : null
    }
    camerarotator(t)
    {

        var r = this.J7.__offset(this.z7, 10);
        return r ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + r); this.J7) : null
    }
    camerafov()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 90
    }
}
exports.SpringFestivalAreaCamera = SpringFestivalAreaCamera;
//# sourceMappingURL=SpringFestivalAreaCamera.js.map
