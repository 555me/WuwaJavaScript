"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoNormalGameMode = void 0;
const UE = require("ue");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
WuWaGoGameModeBase_1 = require("./WuWaGoGameModeBase");
class WuWaGoNormalGameMode extends WuWaGoGameModeBase_1.WuWaGoGameModeBase
{
    constructor()
    {
        super(...arguments);
        this.Tuv = Vector_1.Vector.Create();
        this.mN0 = new Set;
        this.Ruv = Vector_1.Vector.Create();
        this.Luv = Vector_1.Vector.Create();
        this.wuv = Vector_1.Vector.Create();
        this.buv = Vector_1.Vector.Create();
        this.Puv = Vector_1.Vector.Create();
        this.Auv = Quat_1.Quat.Create()
    }
    OnStart()
    {
        return this.Uuv(), !0
    }
    OnEnd()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.RestoreCameraFromAdjust(1), !0
    }
    OnTick(o)
    {
        ModelManager_1.ModelManager.WuWaGoModel.EnableDebug && this.IJo(this.GameData);
        this.Duv();
        this.IsDeathSequenceActive || this.IsCinematicPlaying || this.RoundManager.Tick(o)
    }
    Uuv()
    {
        this.Duv() && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.GetComponent(5)?.SnapZoneFollowToCurrentTarget()
    }
    Duv()
    {
        var o = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.GetComponent(5);
        a = this.GameData.MainControlRole?.GetWorldLocation();
        return !(!o || !a || (this.Tuv.FromUeVector(a), o.UpdateZoneFollowTargetPosition(this.Tuv), 0))
    }
    IJo(o)
    {
        this.xuv(o);
        this.Buv(o), WuWaGoNormalGameMode.gN0 && this.kuv(o), WuWaGoNormalGameMode.CN0 && this.Guv(o)
    }
    xuv(o)
    {
        var a = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        a && (o = o.MainControlRole?.Coordinate, UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(), `(${o?.X??0},${o?.Y??0},${o?.Z??0})`, void 0, WuWaGoNormalGameMode.TZp))
    }
    Buv(o)
    {
        var a = this.RoundManager.CurProcessUnit;
        a && ((o = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, a.Role.Coordinate)).Z += 300, (a = Vector_1.Vector.Create()).DeepCopy(o), a.Z -= 50, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, o.ToUeVector(), a.ToUeVector(), 100, WuWaGoNormalGameMode.TZp, 1, 25))
    }
    kuv(o)
    {
        for (var [, a] of o.Girds) this.fN0(o, a, a.LinkedDirections, WuWaGoNormalGameMode.TZp)
    }
    Guv(o)
    {
        for (const a of this.pN0(o)) this.fN0(o, a, a.GearLinkDirections, WuWaGoNormalGameMode.quv)
    }
    pN0(o)
    {
        this.mN0.clear();
        var a = [];
        for (const t of o.GetGameplayEntitiesByType(IComponent_1.EWuWaGoEntityType.Gear))
            for (const i of t.TrackEntityIds)
            {
                var e;
                r = o.GetGameplayGridByPbDataId(i);
                r?.HasGearPath && (e = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r.Coordinate); this.mN0.has(e) || (this.mN0.add(e), a.push(r)))
            }
        return a
    }
    fN0(o, a, e, r)
    {
        var t = "Vertical" === a.GridShape ? a.WallFrame : void 0;
        if ("Vertical" !== a.GridShape || t)
        {
            var i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, a.Coordinate);
            l = (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i.ToUeVector(), 15, 12, r, 1), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, i.ToUeVector(), `${a.Coordinate.X},${a.Coordinate.Y},` + a.Coordinate.Z, void 0, r), o.OriginTransform.GetRotation());
            s = (l.Multiply(a.Rotator.Quaternion(); this.Auv); this.Auv.RotateVector(WuWaGoNormalGameMode.Ouv; this.Luv), i.Addition(this.Luv; this.Ruv), WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize);
            G = t?.WallNormalX ?? 0;
            _ = t?.WallNormalY ?? 0;
            for (const d of e)
            {
                var u = t ? d.X * G + d.Y * _ : 0;
                h = d.X - u * G;
                u = d.Y - u * _;
                n = "Horizontal" === a.GridShape ? 0 : d.Z;
                W = Math.max(Math.abs(h), Math.abs(u), Math.abs(n));
                0 !== W && (this.wuv.Set(h * (h = .5 / W), u * h, n * h); this.wuv.MultiplyEqual(s), l.RotateVector(this.wuv; this.buv); this.Ruv.Addition(this.buv; this.Puv), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.Ruv.ToUeVector(); this.Puv.ToUeVector(), 100, r, 1, 5))
            }
        }
    }
}(exports.WuWaGoNormalGameMode = WuWaGoNormalGameMode).gN0 = !0;
WuWaGoNormalGameMode.CN0 = !1;
WuWaGoNormalGameMode.Ouv = Vector_1.Vector.Create(0, 0, 20);
WuWaGoNormalGameMode.TZp = new UE.LinearColor(0, 1, 0, 1);
WuWaGoNormalGameMode.quv = new UE.LinearColor(1, .4, 0, 1);
//# sourceMappingURL=WuWaGoNormalGameMode.js.map
