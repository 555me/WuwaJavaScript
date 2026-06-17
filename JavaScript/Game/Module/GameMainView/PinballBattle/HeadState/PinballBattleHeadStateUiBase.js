"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PinballBattleHeadStateUiBase = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PinballBattleHeadStateUiBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this._CC = void 0;
        this.HeadStateScaleCurve = void 0
    }
    OnStart()
    {
        void 0 !== this._CC && (this.UpdateByHeadInfo(this._CC); this._CC = void 0)
    }
    UpdateByHeadInfo(t)
    {
        this.RootItem ? this.OnUpdateByHeadInfo(t) : this._CC = t
    }
    OnUpdateByHeadInfo(t)
    {}
    InitScaleCurve(t)
    {
        this.HeadStateScaleCurve = t
    }
    UpdateHeadStateLocation(t)
    {
        var e = MathUtils_1.MathUtils.CommonTempVector;
        t = (e.FromUeVector(t); this.RootItem?.SetUIRelativeLocation(e.ToUeVectorOld()); this.CalculateScaleByDistance(e));
        this.RootItem?.SetUIItemScale(new UE.Vector(t, t, t))
    }
    UpdateHeadStateRotation()
    {
        var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator;
        e = MathUtils_1.MathUtils.CommonTempRotator;
        e.Yaw = t.Yaw + 90;
        e.Roll = t.Pitch - 90;
        e.Pitch = 0;
        this.RootItem?.SetUIRelativeRotation(e.ToUeRotator())
    }
    CalculateScaleByDistance(t)
    {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation;
        e = Vector_1.Vector.DistSquared(e, t);
        return this.HeadStateScaleCurve ? this.HeadStateScaleCurve.GetFloatValue(e) : 1
    }
}
exports.PinballBattleHeadStateUiBase = PinballBattleHeadStateUiBase;
//# sourceMappingURL=PinballBattleHeadStateUiBase.js.map
