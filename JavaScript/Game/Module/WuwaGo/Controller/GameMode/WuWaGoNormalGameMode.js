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
        this.Yyv = Vector_1.Vector.Create();
        this.XN0 = new Set;
        this.zyv = Vector_1.Vector.Create();
        this.Jyv = Vector_1.Vector.Create();
        this.Zyv = Vector_1.Vector.Create();
        this.eSv = Vector_1.Vector.Create();
        this.tSv = Vector_1.Vector.Create();
        this.iSv = Quat_1.Quat.Create()
    }
    OnStart()
    {
        return this.rSv(), !0
    }
    OnEnd()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.RestoreCameraFromAdjust(1), !0
    }
    OnTick(o)
    {
        ModelManager_1.ModelManager.WuWaGoModel.EnableDebug && this.IJo(this.GameData);
        this.oSv();
        this.IsDeathSequenceActive || this.IsCinematicPlaying || this.RoundManager.Tick(o)
    }
    rSv()
    {
        this.oSv() && ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.GetComponent(5)?.SnapZoneFollowToCurrentTarget()
    }
    oSv()
    {
        var o = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.GetComponent(5);
        a = this.GameData.MainControlRole?.GetWorldLocation();
        return !(!o || !a || (this.Yyv.FromUeVector(a), o.UpdateZoneFollowTargetPosition(this.Yyv), 0))
    }
    IJo(o)
    {
        this.nSv(o);
        this.sSv(o), WuWaGoNormalGameMode.YN0 && this.aSv(o), WuWaGoNormalGameMode.JN0 && this.hSv(o)
    }
    nSv(o)
    {
        var a = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        a && (o = o.MainControlRole?.Coordinate, UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(), `(${o?.X??0},${o?.Y??0},${o?.Z??0})`, void 0, WuWaGoNormalGameMode.bZp))
    }
    sSv(o)
    {
        var a = this.RoundManager.CurProcessUnit;
        a && ((o = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, a.Role.Coordinate)).Z += 300, (a = Vector_1.Vector.Create()).DeepCopy(o), a.Z -= 50, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, o.ToUeVector(), a.ToUeVector(), 100, WuWaGoNormalGameMode.bZp, 1, 25))
    }
    aSv(o)
    {
        for (var [, a] of o.Girds) this.zN0(o, a, a.LinkedDirections, WuWaGoNormalGameMode.bZp)
    }
    hSv(o)
    {
        for (const a of this.ZN0(o)) this.zN0(o, a, a.GearLinkDirections, WuWaGoNormalGameMode.lSv)
    }
    ZN0(o)
    {
        this.XN0.clear();
        var a = [];
        for (const t of o.GetGameplayEntitiesByType(IComponent_1.EWuWaGoEntityType.Gear))
            for (const i of t.TrackEntityIds)
            {
                var e;
                r = o.GetGameplayGridByPbDataId(i);
                r?.HasGearPath && (e = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r.Coordinate); this.XN0.has(e) || (this.XN0.add(e), a.push(r)))
            }
        return a
    }
    zN0(o, a, e, r)
    {
        var t = "Vertical" === a.GridShape ? a.WallFrame : void 0;
        if ("Vertical" !== a.GridShape || t)
        {
            var i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, a.Coordinate);
            l = (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i.ToUeVector(), 15, 12, r, 1), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, i.ToUeVector(), `${a.Coordinate.X},${a.Coordinate.Y},` + a.Coordinate.Z, void 0, r), o.OriginTransform.GetRotation());
            s = (l.Multiply(a.Rotator.Quaternion(); this.iSv); this.iSv.RotateVector(WuWaGoNormalGameMode._Sv; this.Jyv), i.Addition(this.Jyv; this.zyv), WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize);
            G = t?.WallNormalX ?? 0;
            _ = t?.WallNormalY ?? 0;
            for (const d of e)
            {
                var u = t ? d.X * G + d.Y * _ : 0;
                h = d.X - u * G;
                u = d.Y - u * _;
                n = "Horizontal" === a.GridShape ? 0 : d.Z;
                W = Math.max(Math.abs(h), Math.abs(u), Math.abs(n));
                0 !== W && (this.Zyv.Set(h * (h = .5 / W), u * h, n * h); this.Zyv.MultiplyEqual(s), l.RotateVector(this.Zyv; this.eSv); this.zyv.Addition(this.eSv; this.tSv), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.zyv.ToUeVector(); this.tSv.ToUeVector(), 100, r, 1, 5))
            }
        }
    }
}(exports.WuWaGoNormalGameMode = WuWaGoNormalGameMode).YN0 = !0;
WuWaGoNormalGameMode.JN0 = !1;
WuWaGoNormalGameMode._Sv = Vector_1.Vector.Create(0, 0, 20);
WuWaGoNormalGameMode.bZp = new UE.LinearColor(0, 1, 0, 1);
WuWaGoNormalGameMode.lSv = new UE.LinearColor(1, .4, 0, 1);
//# sourceMappingURL=WuWaGoNormalGameMode.js.map
