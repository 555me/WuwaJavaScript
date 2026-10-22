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
        this.u6M.clear();
        this.c6M.length = 0;
        this.d6M = !1
    }
    static RegisterTarget(e)
    {
        this.yig.add(e);
        this.d6M ? (this.u6M.delete(e); this.c6M.push(e)) : this.u6M.add(e)
    }
    static UnregisterTarget(e)
    {
        this.yig.delete(e) && this.u6M.delete(e)
    }
    static get IsCameraInField()
    {
        return this.d6M
    }
    static OnTick(e)
    {
        this.m6M();
        0 === this.yig.size ? 0 < this.c6M.length && (this.c6M.length = 0) : this.g6M()
    }
    static m6M()
    {
        var e = this.f6M();
        if (e)
        {
            e = this.C6M(e);
            if (e !== this.d6M)
            {
                this.d6M = e;
                this.u6M.clear();
                this.c6M.length = 0;
                for (const t of this.yig) this.c6M.push(t);
                e && this.g6M(this.c6M.length)
            }
        }
    }
    static C6M(e)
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
    static g6M(e = ElementalCasketDefine_1.ELEMENTAL_FIELD_CAMERA_BLOCK_APPLY_BATCH)
    {
        let t = e;
        for (var r = this.d6M; 0 < t && 0 < this.c6M.length;)
        {
            var i = this.c6M.pop();
            this.yig.has(i) && !this.u6M.has(i) && (t--, i.ApplyCameraBlock(r)) && this.u6M.add(i)
        }
    }
    static f6M()
    {
        var e = ModelManager_1.ModelManager.CameraModel?.MainModel;
        if (e?.CurrentCameraActor?.IsValid()) return e.CameraLocation
    }
}(exports.ElementalFieldCameraBlockController = ElementalFieldCameraBlockController).yig = new Set;
ElementalFieldCameraBlockController.d6M = !1;
ElementalFieldCameraBlockController.u6M = new Set;
ElementalFieldCameraBlockController.c6M = [];
//# sourceMappingURL=ElementalFieldCameraBlockController.js.map
