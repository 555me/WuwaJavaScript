"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaHudConfig = void 0;
class MechaHudConfig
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
    get ExploreHudPitchUpMin()
    {
        return this.explorehudpitchupmin()
    }
    get ExploreHudPitchUpMax()
    {
        return this.explorehudpitchupmax()
    }
    get ExploreHudPitchDownMin()
    {
        return this.explorehudpitchdownmin()
    }
    get ExploreHudPitchDownMax()
    {
        return this.explorehudpitchdownmax()
    }
    get ExploreHudAltimeterScaleSpeed()
    {
        return this.explorehudaltimeterscalespeed()
    }
    get ExploreHudHorizonScaleSpeed()
    {
        return this.explorehudhorizonscalespeed()
    }
    get ExploreHudMaxPitch()
    {
        return this.explorehudmaxpitch()
    }
    get ExploreHudMaxRoll()
    {
        return this.explorehudmaxroll()
    }
    get ExploreHudCameraRotateMinSpeed()
    {
        return this.explorehudcamerarotateminspeed()
    }
    get ExploreHudCameraRotateMinSpeedMobile()
    {
        return this.explorehudcamerarotateminspeedmobile()
    }
    get ExploreHudRollAnimTime()
    {
        return this.explorehudrollanimtime()
    }
    get ExploreHudRollAnimSpeed()
    {
        return this.explorehudrollanimspeed()
    }
    get ExploreHudAnimInFight()
    {
        return this.explorehudaniminfight()
    }
    get AnnihilateHudPitchUpMin()
    {
        return this.annihilatehudpitchupmin()
    }
    get AnnihilateHudPitchUpMax()
    {
        return this.annihilatehudpitchupmax()
    }
    get AnnihilateHudPitchDownMin()
    {
        return this.annihilatehudpitchdownmin()
    }
    get AnnihilateHudPitchDownMax()
    {
        return this.annihilatehudpitchdownmax()
    }
    get AnnihilateHudAltimeterScaleSpeed()
    {
        return this.annihilatehudaltimeterscalespeed()
    }
    get AnnihilateHudHorizonScaleSpeed()
    {
        return this.annihilatehudhorizonscalespeed()
    }
    get AnnihilateHudMaxPitch()
    {
        return this.annihilatehudmaxpitch()
    }
    get AnnihilateHudMaxRoll()
    {
        return this.annihilatehudmaxroll()
    }
    get AnnihilateHudCameraRotateMinSpeed()
    {
        return this.annihilatehudcamerarotateminspeed()
    }
    get AnnihilateHudCameraRotateMinSpeedMobile()
    {
        return this.annihilatehudcamerarotateminspeedmobile()
    }
    get AnnihilateHudRollAnimTime()
    {
        return this.annihilatehudrollanimtime()
    }
    get AnnihilateHudRollAnimSpeed()
    {
        return this.annihilatehudrollanimspeed()
    }
    get AnnihilateHudAnimInFight()
    {
        return this.annihilatehudaniminfight()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMechaHudConfig(t, i)
    {
        return (i || new MechaHudConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    explorehudpitchupmin()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudpitchupmax()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudpitchdownmin()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudpitchdownmax()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudaltimeterscalespeed()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudhorizonscalespeed()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudmaxpitch()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudmaxroll()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudcamerarotateminspeed()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudcamerarotateminspeedmobile()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudrollanimtime()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    explorehudrollanimspeed()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    explorehudaniminfight()
    {
        var t = this.J7.__offset(this.z7, 30);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    annihilatehudpitchupmin()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudpitchupmax()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudpitchdownmin()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudpitchdownmax()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudaltimeterscalespeed()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudhorizonscalespeed()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudmaxpitch()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudmaxroll()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudcamerarotateminspeed()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudcamerarotateminspeedmobile()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudrollanimtime()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    annihilatehudrollanimspeed()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    annihilatehudaniminfight()
    {
        var t = this.J7.__offset(this.z7, 56);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.MechaHudConfig = MechaHudConfig;
//# sourceMappingURL=MechaHudConfig.js.map
