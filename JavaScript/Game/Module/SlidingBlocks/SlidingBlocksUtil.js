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
    static GetCoordKey(e, i) {
        return e + "," + i
    }
    static FillMinoMapByIndexGridConfig(e, i) {
        for (const o of e) {
            var t = Math.floor(o.Index / 10),
                r = o.Index % 10;
            StringUtils_1.StringUtils.IsBlank(o.Value.Block?.StyleName) || (r = SlidingBlocksUtil.ConvertConfigCoordToSmooth(r), t = SlidingBlocksUtil.ConvertConfigCoordToSmooth(t), i(o.Value.Block.StyleName, r, t))
        }
    }
    static FillMinoMapByGridConfig(e, i, t) {
        let r = 0,
            o = 0;
        for (const a of e) {
            var l, s;
            StringUtils_1.StringUtils.IsBlank(a.Block?.StyleName) || (l = SlidingBlocksUtil.ConvertConfigCoordToSmooth(o), s = SlidingBlocksUtil.ConvertConfigCoordToSmooth(r), t(a.Block.StyleName, l, s)), ++o > i - 1 && (r++, o = 0)
        }
    }
    static GetTetrominoConfigByShapeName(e) {
        e = TetrisShapeConfigByName_1.configTetrisShapeConfigByName.GetConfig(e);
        if (e) {
            var i = JSON.parse(e.Shape);
            if (i) return {
                ShapeName: e.Name,
                Type: SlidingBlocksDefine_1.ETetrominoType[e.LogicType],
                Board: i
            }
        }
    }
    static ConvertToTetrisRotationState(e) {
        let i = 0;
        switch (e) {
            case IAction_1.ETetrisRotation.Origin:
                i = 0;
                break;
            case IAction_1.ETetrisRotation.Clockwise90:
                i = 1;
                break;
            case IAction_1.ETetrisRotation.Clockwise180:
                i = 2;
                break;
            case IAction_1.ETetrisRotation.Clockwise270:
                i = 3
        }
        return i
    }
    static CreateDynamicCube(e, i, t, r, o) {
        if (o?.IsValid()) {
            var r = SlidingBlocksUtil.GetTransformByCoord(i, t, r);
            const l = ActorSystem_1.ActorSystem.Spawn(UE.Actor.StaticClass(), void 0, void 0);
            if (l?.IsValid()) {
                GlobalData_1.GlobalData.IsPlayInEditor && l.SetActorLabel(`TetrisPresetCube_${i}_` + t), l.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), l.D_K2_SetActorTransform(r.ToUeTransform(), !1, void 0, !0);
                const s = l.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
                return s?.IsValid() && (s.SetStaticMesh(o), i = TetrisStyleConfigByName_1.configTetrisStyleConfigByName.GetConfig(e)) && (ResourceSystem_1.ResourceSystem.CheckAssetLoaded(i.MaterialPath, UE.MaterialInterface) ? (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(i.MaterialPath, UE.MaterialInterface), r = UE.KismetMaterialLibrary.CreateDynamicMaterialInstance(l, t), s.SetMaterial(0, r)) : ResourceSystem_1.ResourceSystem.LoadAsync(i.MaterialPath, UE.MaterialInterface, e => {
                    e = UE.KismetMaterialLibrary.CreateDynamicMaterialInstance(l, e);
                    s.SetMaterial(0, e)
                })), l
            }
            ActorSystem_1.ActorSystem.Put("SlidingBlocksController.CreateDynamicCube fail", l)
        }
    }
    static DestroyCube(e) {
        return ActorSystem_1.ActorSystem.Put("SlidingBlocksUtil.DestroyCube", e)
    }
    static GetWorldLocationByCoord(e, i, t, r) {
        var o = (SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting?.CubeSize ?? 1.8) * VehicleStreamDefine_1.METER_TO_CENTIMETER,
            e = (this.cz.Set(e * o, 0, -i * o), r ?? Vector_1.Vector.Create());
        return t.TransformPosition(this.cz, e), e
    }
    static GetTransformByCoord(e, i, t, r) {
        r = r ?? Transform_1.Transform.Create(), SlidingBlocksUtil.GetWorldLocationByCoord(e, i, t, r.GetLocation()), r.SetRotation(t.GetRotation()), e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.CubeSize;
        return r.SetScale3D(Vector_1.Vector.Create(e, e, e)), r
    }
    static CheckBeyondGrid(e, i, t) {
        var r = t.X,
            o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.PrepareAreaMinY,
            t = t.Y;
        return e < 0 || r < e || i < o || t < i
    }
    static ConvertConfigCoordToSmooth(e) {
        return e + .5
    }
    static StandardSmoothCoordToCellCenter(e) {
        return Math.floor(e) + .5
    }
}(exports.SlidingBlocksUtil = SlidingBlocksUtil).cz = Vector_1.Vector.Create();
//# sourceMappingURL=SlidingBlocksUtil.js.map