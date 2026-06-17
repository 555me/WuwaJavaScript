"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoNormalGameMode = void 0;
const UE = require("ue"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../WuWaGoUtil"),
    WuWaGoGameModeBase_1 = require("./WuWaGoGameModeBase");
class WuWaGoNormalGameMode extends WuWaGoGameModeBase_1.WuWaGoGameModeBase {
        constructor() {
            super(...arguments), this.Ib0 = Vector_1.Vector.Create(), this.mN0 = new Set
        }
        OnStart() {
            return !0
        }
        OnEnd() {
            return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
                .RestoreCameraFromAdjust(1), !0
        }
        OnTick(e) {
            ModelManager_1.ModelManager.WuWaGoModel.EnableDebug && this.IJo(this.GameData);
            var a = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.GetComponent(5),
                o = this.GameData.MainControlRole?.GetWorldLocation();
            a && o && (this.Ib0.FromUeVector(o), a.UpdateZoneFollowTargetPosition(this.Ib0)), this.sLC(e)
        }
        sLC(e) {
            this.RoundManager.IsBusy || (this.Jn0() ? this.OnGameOver(!0) : this.es0(e))
        }
        Jn0() {
            return !!this.GameData.MainControlRole && (ModelManager_1.ModelManager.WuWaGoModel.GetGridById(this
                    .GameData.MainControlRole.StandGridId)
                ?.IsEndPoint ?? !1)
        }
        es0(e) {
            this.RoundManager.Tick(e)
        }
        IJo(e) {
            var a = (Global_1.Global.BaseCharacter?.CharacterActorComponent)
                ?.ActorLocationProxy;
            if (a) {
                var o, r = new UE.LinearColor(0, 1, 0, 1),
                    a = (UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(),
                        `(${e.MainControlRole?.Coordinate.X??0},${e.MainControlRole?.Coordinate.Y??0},${e.MainControlRole?.Coordinate.Z??0})`,
                        void 0, r), this.RoundManager.CurProcessUnit);
                if (a && ((a = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e.OriginTransform, a.Role
                            .Coordinate))
                        .Z += 300, (o = Vector_1.Vector.Create())
                        .DeepCopy(a), o.Z -= 50, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData
                            .World, a.ToUeVector(), o.ToUeVector(), 100, r, 1, 25)), WuWaGoNormalGameMode.gN0)
                    for (var [, t] of e.Girds) this.fN0(e, t, t.LinkedDirections, r);
                if (WuWaGoNormalGameMode.CN0) {
                    var i = new UE.LinearColor(1, .4, 0, 1);
                    for (const l of this.pN0(e)) this.fN0(e, l, l.GearLinkDirections, i)
                }
            }
        }
        pN0(e) {
            this.mN0.clear();
            var a = [];
            for (const t of e.GetGameplayEntitiesByType(IComponent_1.EWuWaGoEntityType.Gear))
                for (const i of t.TrackEntityIds) {
                    var o, r = e.GetGameplayGridByPbDataId(i);
                    r?.HasGearPath && (o = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r.Coordinate), this.mN0
                        .has(o) || (this.mN0.add(o), a.push(r)))
                }
            return a
        }
        fN0(e, a, o, r) {
            var t = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e.OriginTransform, a.Coordinate),
                i = (UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.ToUeVector(), 15, 12,
                        r, 1), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t
                    .ToUeVector(), `${a.Coordinate.X},${a.Coordinate.Y},` + a.Coordinate.Z, void 0, r), Vector_1
                    .Vector.Create()),
                l = Quat_1.Quat.Create(),
                _ = (e.OriginTransform?.GetRotation()
                    .Multiply(a.Rotator.Quaternion(), l), l.RotateVector(Vector_1.Vector.Create(0, 0, 20), i), t
                    .AdditionEqual(i), WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize),
                s = e.OriginTransform.GetRotation(),
                u = Vector_1.Vector.Create(),
                n = Vector_1.Vector.Create(),
                G = Vector_1.Vector.Create(),
                W = "Vertical" === a.GridShape ? a.WallFrame : void 0;
            if ("Vertical" !== a.GridShape || W)
                for (const v of o) {
                    var d = W ? v.X * W.WallNormalX + v.Y * W.WallNormalY : 0,
                        h = W?.WallNormalX ?? 0,
                        c = W?.WallNormalY ?? 0,
                        h = v.X - d * h,
                        d = v.Y - d * c,
                        c = "Horizontal" === a.GridShape ? 0 : v.Z,
                        M = Math.max(Math.abs(h), Math.abs(d), Math.abs(c));
                    0 !== M && (u.Set(h * (h = .5 / M), d * h, c * h), u.MultiplyEqual(_), s.RotateVector(u, n), t
                        .Addition(n, G), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World,
                            t.ToUeVector(), G.ToUeVector(), 100, r, 1, 5))
                }
        }
    }(exports.WuWaGoNormalGameMode = WuWaGoNormalGameMode)
    .gN0 = !0, WuWaGoNormalGameMode.CN0 = !1;
//# sourceMappingURL=WuWaGoNormalGameMode.js.map
