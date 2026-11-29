"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaCamera = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MechaCamera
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
    get UiCamera()
    {
        return this.uicamera()
    }
    get AllowUiCameraRotate()
    {
        return this.allowuicamerarotate()
    }
    get UiCameraSettings()
    {
        return this.uicamerasettings()
    }
    get UiCameraOffsetConfig()
    {
        return this.uicameraoffsetconfig()
    }
    get OverviewUiCamera()
    {
        return this.overviewuicamera()
    }
    get AllowOverviewUiCameraRotate()
    {
        return this.allowoverviewuicamerarotate()
    }
    get OverviewCameraSettings()
    {
        return this.overviewcamerasettings()
    }
    get OverviewCameraOffsetConfig()
    {
        return this.overviewcameraoffsetconfig()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaCamera(t, e)
    {
        return (e || new MechaCamera).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    uicamera(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    allowuicamerarotate()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    uicamerasettings(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    uicameraoffsetconfig(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    overviewuicamera(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    allowoverviewuicamerarotate()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    overviewcamerasettings(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    overviewcameraoffsetconfig(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MechaCamera = MechaCamera;
//# sourceMappingURL=MechaCamera.js.map
