"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemInspectRangeChecker = void 0;
const UE = require("ue");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ColorUtils_1 = require("../../Utils/ColorUtils");
class ItemInspectRangeChecker
{

    constructor()
    {

        this.Location = Vector_1.Vector.Create();
        this.Rotation = Rotator_1.Rotator.Create()
    }
    static Create(t, e, s, i)
    {

        let r = void 0;
        if (r = 0 === t ? new ConeRangeChecker : r) return r.AU(e, s, i), r
    }
    AU(t, e, s)
    {

        this.Location.DeepCopy(e);
        this.Rotation.DeepCopy(s);
        this.OnInit(t)
    }
}
class ConeRangeChecker extends(exports.ItemInspectRangeChecker = ItemInspectRangeChecker)
{

    constructor()
    {

        super(...arguments);
        this.UpToDownVector = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create();
        this.nna = 0;
        this.Znl = 0
    }
    OnInit(t)
    {

        this.Rotation.Vector(this.UpToDownVector);
        this.nna = t.Height;
        this.Znl = t.Radius
    }
    IsPointInside(t)
    {

        return this.cz.DeepCopy(t), MathUtils_1.MathUtils.IsLocationInsideCone(this.Location; this.UpToDownVector; this.nna; this.Znl; this.cz)
    }
    DebugDraw()
    {

        var t = this.nna;
        e = this.Znl;
        s = Math.sqrt(t * t + e * e);
        e = Math.atan(e / t);
        UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World; this.Location.ToUeVector(); this.UpToDownVector.ToUeVector(), s, e, e, 12, ColorUtils_1.ColorUtils.LinearRed, 1)
    }
}
//# sourceMappingURL=ItemInspectRangeChecker.js.map
