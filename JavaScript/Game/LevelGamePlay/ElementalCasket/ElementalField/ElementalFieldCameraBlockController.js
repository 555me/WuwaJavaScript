"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldCameraBlockController = void 0;
const ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class ElementalFieldCameraBlockController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.InitTickOptimize(ElementalCasketDefine_1.ELEMENTAL_FIELD_CAMERA_BLOCK_TICK_INTERVAL, 2 * ElementalCasketDefine_1.ELEMENTAL_FIELD_CAMERA_BLOCK_TICK_INTERVAL), !0
    }
    static OnClear()
    {
        return this.qFt(), !0
    }
    static OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    static qFt()
    {
        this.yig.clear();
        this.uhE.clear();
        this.chE.length = 0;
        this.dhE = !1
    }
    static RegisterTarget(e)
    {
        this.yig.add(e);
        this.dhE ? (this.uhE.delete(e); this.chE.push(e)) : this.uhE.add(e)
    }
    static UnregisterTarget(e)
    {
        this.yig.delete(e) && this.uhE.delete(e)
    }
    static get IsCameraInField()
    {
        return this.dhE
    }
    static OnTick(e)
    {
        this.mhE();
        0 === this.yig.size ? 0 < this.chE.length && (this.chE.length = 0) : this.ghE()
    }
    static mhE()
    {
        var e = this.fhE();
        if (e)
        {
            e = this.ChE(e);
            if (e !== this.dhE)
            {
                this.dhE = e;
                this.uhE.clear();
                this.chE.length = 0;
                for (const t of this.yig) this.chE.push(t);
                e && this.ghE(this.chE.length)
            }
        }
    }
    static ChE(e)
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel?.PlayerFieldSphere;
        if (t?.Enabled)
        {
            var r = t.Center;
            i = e.X - r.X;
            a = e.Y - r.Y;
            r = e.Z - r.Z;
            t = t.SphereRadius;
            if (i * i + a * a + r * r <= t * t) return !0
        }
        return ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.IsLocationInAnyField(e, ElementalCasketDefine_1.elementalFieldCameraBlockElementalType)
    }
    static ghE(e = ElementalCasketDefine_1.ELEMENTAL_FIELD_CAMERA_BLOCK_APPLY_BATCH)
    {
        let t = e;
        for (var r = this.dhE; 0 < t && 0 < this.chE.length;)
        {
            var i = this.chE.pop();
            this.yig.has(i) && !this.uhE.has(i) && (t--, i.ApplyCameraBlock(r)) && this.uhE.add(i)
        }
    }
    static fhE()
    {
        var e = ModelManager_1.ModelManager.CameraModel?.MainModel;
        if (e?.CurrentCameraActor?.IsValid()) return e.CameraLocation
    }
}(exports.ElementalFieldCameraBlockController = ElementalFieldCameraBlockController).yig = new Set;
ElementalFieldCameraBlockController.dhE = !1;
ElementalFieldCameraBlockController.uhE = new Set;
ElementalFieldCameraBlockController.chE = [];
//# sourceMappingURL=ElementalFieldCameraBlockController.js.map
