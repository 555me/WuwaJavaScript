"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksUtil = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    TetrisShapeConfigByName_1 = require("../../../Core/Define/ConfigQuery/TetrisShapeConfigByName"),
    TetrisStyleConfigByName_1 = require("../../../Core/Define/ConfigQuery/TetrisStyleConfigByName"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    GlobalData_1 = require("../../GlobalData"),
    VehicleStreamDefine_1 = require("../VehicleStream/VehicleStreamDefine"),
    SlidingBlocksDefine_1 = require("./SlidingBlocksDefine"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal");
class SlidingBlocksUtil {
    static GetCoordKey(e, t) {
        return e + "," + t
    }
    static FillMinoMapByIndexGridConfig(e, t, i) {
        for (const s of t) {
            var r = Math.floor(s.Index / e.X),
                o = s.Index % e.X;
            StringUtils_1.StringUtils.IsBlank(s.Value.Block?.StyleName) || (o = SlidingBlocksUtil
                .ConvertConfigCoordToSmooth(o), r = SlidingBlocksUtil.ConvertConfigCoordToSmooth(r), i(s.Value
                    .Block.StyleName, o, r))
        }
    }
    static FillMinoMapByGridConfig(e, t, i) {
        let r = 0,
            o = 0;
        for (const a of e) {
            var s, l;
            StringUtils_1.StringUtils.IsBlank(a.Block?.StyleName) || (s = SlidingBlocksUtil
                .ConvertConfigCoordToSmooth(o), l = SlidingBlocksUtil.ConvertConfigCoordToSmooth(r), i(a.Block
                    .StyleName, s, l)), ++o > t - 1 && (r++, o = 0)
        }
    }
    static GetTetrominoConfigByShapeName(e) {
        e = TetrisShapeConfigByName_1.configTetrisShapeConfigByName.GetConfig(e);
        if (e) {
            var t = JSON.parse(e.Shape);
            if (t) return {
                ShapeName: e.Name,
                Type: SlidingBlocksDefine_1.ETetrominoType[e.LogicType],
                Board: t
            }
        }
    }
    static ConvertToTetrisRotationState(e) {
        let t = 0;
        switch (e) {
            case IAction_1.ETetrisRotation.Origin:
                t = 0;
                break;
            case IAction_1.ETetrisRotation.Clockwise90:
                t = 1;
                break;
            case IAction_1.ETetrisRotation.Clockwise180:
                t = 2;
                break;
            case IAction_1.ETetrisRotation.Clockwise270:
                t = 3
        }
        return t
    }
    static CreateDynamicCube(e, t, i, r, o) {
        if (o?.IsValid()) {
            var r = SlidingBlocksUtil.GetTransformByCoord(t, i, r);
            const s = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), void 0, void 0);
            if (s?.IsValid()) {
                GlobalData_1.GlobalData.IsPlayInEditor && s.SetActorLabel(`TetrisPresetCube_${t}_` + i), s
                    .AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils
                        .DefaultTransform, !1), s.D_K2_SetActorTransform(r.ToUeTransform(), !1, void 0, !0);
                const l = s.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils
                    .DefaultTransform, !1);
                return l?.IsValid() && (l.SetStaticMesh(o), t = TetrisStyleConfigByName_1
                    .configTetrisStyleConfigByName.GetConfig(e)) && (ResourceSystem_1.ResourceSystem
                    .CheckAssetLoaded(t.MaterialPath, UE.MaterialInterface) ? (i = ResourceSystem_1
                        .ResourceSystem.GetLoadedAsset(t.MaterialPath, UE.MaterialInterface), r = UE
                        .KismetMaterialLibrary.CreateDynamicMaterialInstance(s, i), l.SetMaterial(0, r)) :
                    ResourceSystem_1.ResourceSystem.LoadAsync(t.MaterialPath, UE.MaterialInterface, e => {
                        e = UE.KismetMaterialLibrary.CreateDynamicMaterialInstance(s, e);
                        l.SetMaterial(0, e)
                    })), s
            }
            ActorSystem_1.ActorSystem.Put("SlidingBlocksController.CreateDynamicCube fail", s)
        }
    }
    static DestroyCube(e) {
        return ActorSystem_1.ActorSystem.Put("SlidingBlocksUtil.DestroyCube", e)
    }
    static GetWorldLocationByCoord(e, t, i, r) {
        var o = (SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting?.CubeSize ?? 1.8) * VehicleStreamDefine_1
            .METER_TO_CENTIMETER,
            e = (this.cz.Set(e * o, 0, -t * o), r ?? Vector_1.Vector.Create());
        return i.TransformPosition(this.cz, e), e
    }
    static GetTransformByCoord(e, t, i, r) {
        r = r ?? Transform_1.Transform.Create(), SlidingBlocksUtil.GetWorldLocationByCoord(e, t, i, r
        .GetLocation()), r.SetRotation(i.GetRotation()), e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting
            .CubeSize;
        return r.SetScale3D(Vector_1.Vector.Create(e, e, e)), r
    }
    static ConvertConfigCoordToSmooth(e) {
        return e + .5
    }
    static StandardSmoothCoordToCellCenter(e) {
        return Math.floor(e) + .5
    }
    static MapToHalfInteger(e) {
        var t = e + .5,
            i = Math.floor(t);
        return i === t ? e : i + .5
    }
}(exports.SlidingBlocksUtil = SlidingBlocksUtil)
.cz = Vector_1.Vector.Create();
//# sourceMappingURL=SlidingBlocksUtil.js.map
