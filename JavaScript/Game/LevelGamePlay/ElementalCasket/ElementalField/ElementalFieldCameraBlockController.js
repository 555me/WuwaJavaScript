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
        this.RTM.clear();
        this.wTM.length = 0;
        this.LTM = !1
    }
    static RegisterTarget(e)
    {
        this.yig.add(e);
        this.LTM ? (this.RTM.delete(e); this.wTM.push(e)) : this.RTM.add(e)
    }
    static UnregisterTarget(e)
    {
        this.yig.delete(e) && this.RTM.delete(e)
    }
    static get IsCameraInField()
    {
        return this.LTM
    }
    static OnTick(e)
    {
        this.PTM();
        0 === this.yig.size ? 0 < this.wTM.length && (this.wTM.length = 0) : this.bTM()
    }
    static PTM()
    {
        var e = this.DTM();
        if (e)
        {
            e = this.ATM(e);
            if (e !== this.LTM)
            {
                this.LTM = e;
                this.RTM.clear();
                this.wTM.length = 0;
                for (const t of this.yig) this.wTM.push(t);
                e && this.bTM(this.wTM.length)
            }
        }
    }
    static ATM(e)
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
    static bTM(e = ElementalCasketDefine_1.ELEMENTAL_FIELD_CAMERA_BLOCK_APPLY_BATCH)
    {
        let t = e;
        for (var r = this.LTM; 0 < t && 0 < this.wTM.length;)
        {
            var i = this.wTM.pop();
            this.yig.has(i) && !this.RTM.has(i) && (t--, i.ApplyCameraBlock(r)) && this.RTM.add(i)
        }
    }
    static DTM()
    {
        var e = ModelManager_1.ModelManager.CameraModel?.MainModel;
        if (e?.CurrentCameraActor?.IsValid()) return e.CameraLocation
    }
}(exports.ElementalFieldCameraBlockController = ElementalFieldCameraBlockController).yig = new Set;
ElementalFieldCameraBlockController.LTM = !1;
ElementalFieldCameraBlockController.RTM = new Set;
ElementalFieldCameraBlockController.wTM = [];
//# sourceMappingURL=ElementalFieldCameraBlockController.js.map
