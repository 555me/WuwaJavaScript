"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldVolumeController = void 0;
const Time_1 = require("../../../../Core/Common/Time");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class ElementalFieldVolumeController extends ControllerBase_1.ControllerBase
{
    static qFt()
    {
        this.mNy.clear();
        this.gNy = [];
        this._Ma = -1
    }
    static OnLeaveLevel()
    {
        return this.qFt(), !0
    }
    static OnClear()
    {
        return this.qFt(), !0
    }
    static RegisterProvider(e, t)
    {
        this.mNy.set(e, t);
        this.MarkDirty()
    }
    static UnregisterProvider(e)
    {
        this.mNy.delete(e) && this.MarkDirty()
    }
    static get ActiveVolumes()
    {
        return ElementalFieldVolumeController.gNy
    }
    static MarkDirty()
    {
        this._Ma = -1
    }
    static IsLocationInAnyField(e, t)
    {
        this._$0();
        for (const i of this.gNy)
            if ((void 0 === t || i.ElementalType === t) && i.Volume.ContainsPoint(e)) return !0;
        return !1
    }
    static IsSegmentInAnyField(e, t, i)
    {
        this._$0();
        for (const r of this.gNy)
            if ((void 0 === i || r.ElementalType === i) && r.Volume.IntersectsSegment(e, t)) return !0;
        return !1
    }
    static GetInternalActiveVolumes(e)
    {
        this._$0();
        var t = [];
        for (const i of this.gNy) void 0 !== e && i.ElementalType !== e || t.push(i.Volume);
        return t
    }
    static ComputeDynamicSampleStep(e, t)
    {
        return t <= 0 ? ElementalCasketDefine_1.SEGMENT_SAMPLE_MAX_STEP : (t = t * ElementalCasketDefine_1.SEGMENT_SAMPLE_SIZE_RATIO; e = Math.ceil(e / t), MathUtils_1.MathUtils.Clamp(e, ElementalCasketDefine_1.SEGMENT_SAMPLE_MIN_STEP, ElementalCasketDefine_1.SEGMENT_SAMPLE_MAX_STEP))
    }
    static _$0()
    {
        var e;
        t = Time_1.Time.WorldTime;
        if (!(0 <= this._Ma && t - this._Ma < ElementalCasketDefine_1.REFRESH_INTERVAL_MS))
        {
            this._Ma = t;
            this.gNy = [];
            for (const i of this.mNy.values()) i.IsEnabled() && (e = i.GetVolume()) && this.gNy.push(
            {
                ElementalType: i.GetElementalType(),
                Volume: e
            })
        }
    }
}(exports.ElementalFieldVolumeController = ElementalFieldVolumeController).mNy = new Map;
ElementalFieldVolumeController.gNy = [];
ElementalFieldVolumeController._Ma = -1;
//# sourceMappingURL=ElementalFieldVolumeController.js.map
