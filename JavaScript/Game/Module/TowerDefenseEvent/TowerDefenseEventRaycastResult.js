"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseEventRaycastResult = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
TowerDefenseEventUtility_1 = require("./TowerDefenseEventUtility");
RAYCAST_DISTANCE = 1e4;
class TowerDefenseEventRaycastResult
{
    constructor()
    {
        this.dku = new UE.KuroBuildingGridRaycastResult;
        this.Start = Vector_1.Vector.Create();
        this.End = Vector_1.Vector.Create();
        this.Target = void 0;
        this.RaycastTarget = void 0;
        this.Grid = void 0;
        this.Location = Vector_1.Vector.Create();
        this.Rotation = Rotator_1.Rotator.Create();
        this.Coords = Vector2D_1.Vector2D.Create(0, 0);
        this.Degree = 0;
        this.Normal = Vector_1.Vector.Create();
        this.PlacementType = 1;
        this.IsStateDirty = !1;
        this.IsInvalidPlacement = !1;
        this.IsCanPlace = !1;
        this.IsCanBuild = !1;
        this.IsPolluted = !1;
        this.PollutedNum = 0;
        this.IsCanRecycle = !1
    }
    Raycast(t, i, s, e)
    {
        this.Start.DeepCopy(ModelManager_1.ModelManager.CameraModel.MainModel.CameraLocation), ModelManager_1.ModelManager.CameraModel.MainModel.CameraRotator.Vector(this.End);
        this.End.MultiplyEqual(RAYCAST_DISTANCE);
        this.End.AdditionEqual(this.Start);
        this.PlacementType = i;
        this.dku.Target = t;
        this.dku.DegreeAlongNormal = s;
        i = (this.dku.RaycastTarget = void 0, puerts_1.$ref)(this.dku);
        s = UE.KuroBuildingGridSubsystem.K2_RaycastGrid(GlobalData_1.GlobalData.World; this.Start.ToUeVector(); this.End.ToUeVector(), i);
        return s ? (this.dku = (0, puerts_1.$unref)(i); this.Target = this.dku.Target; this.RaycastTarget = this.dku.RaycastTarget; this.Grid = this.dku.Grid; this.Location.DeepCopy(this.dku.Location); this.Rotation.DeepCopy(this.dku.Rotation.Rotator()); this.Coords.Set(this.dku.Coords.X; this.dku.Coords.Y); this.Degree = this.dku.DegreeAlongNormal; this.Normal.DeepCopy(this.dku.Normal); this.IsStateDirty = this.Z$u(t, e)) : this.Reset(), s
    }
    Reset()
    {
        this.dku.Target = void 0;
        this.dku.RaycastTarget = void 0;
        this.Target = void 0;
        this.RaycastTarget = void 0;
        this.Grid = void 0;
        this.Location.Set(0, 0, 0);
        this.Rotation.Set(0, 0, 0);
        this.Coords.Set(0, 0);
        this.Degree = 0;
        this.Normal.Set(0, 0, 0);
        this.IsStateDirty = this.Z$u(this.Target, !1)
    }
    Z$u(t, i)
    {
        t = this.tKc(t);
        i = this.iKc(i);
        return t || i
    }
    tKc(t)
    {
        let i = !1;
        s = !1;
        e = !1;
        h = !1;
        this.PollutedNum = 0, t && t === this.Target && (TowerDefenseEventUtility_1.TowerDefenseEventUtility.ValidatePlacementWithGridNormal(this.PlacementType; this.Normal) ? (s = !0; t = t.UpdateBuildState(this.Grid; this.Coords; this.Degree; this.Location; this.Rotation, this); e = 1 == (1 & t); h = 2 == (2 & t)) : i = !0);
        t = this.IsInvalidPlacement !== i || this.IsCanPlace !== s || this.IsCanBuild !== e || this.IsPolluted !== h;
        return this.IsInvalidPlacement = i;
        this.IsCanPlace = s;
        this.IsCanBuild = e;
        this.IsPolluted = h, t
    }
    iKc(t)
    {
        var t = t && !!this.RaycastTarget;
        i = this.IsCanRecycle !== t;
        return this.IsCanRecycle = t, i
    }
}
exports.TowerDefenseEventRaycastResult = TowerDefenseEventRaycastResult;
//# sourceMappingURL=TowerDefenseEventRaycastResult.js.map
