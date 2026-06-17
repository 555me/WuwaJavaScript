"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicSpawnObstacles = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../GlobalData"),
    CharacterNameDefines_1 = require("../../Character/Common/CharacterNameDefines"),
    RefCompAirWallController_1 = require("../../SceneItem/RefCompController/RefCompAirWallController"),
    BulletPool_1 = require("../Model/BulletPool"),
    BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicSpawnObstacles extends BulletLogicController_1.BulletLogicController {
    constructor(e, t) {
        super(e, t), this.OC = void 0
    }
    OnInit() {
        var e = this.LogicController,
            t = MathUtils_1.MathUtils.DefaultTransformDouble,
            t = (this.OC = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t), GlobalData_1.GlobalData
                .IsPlayInEditor && this.OC.SetActorLabel("BulletCage", !0), e.Model);
        let l = void 0;
        var r, o = this.Bullet.GetBulletInfo();
        1 === t ? ((r = this.OC.AddComponentByClass(UE.StaticMeshComponent.StaticClass(), !1, MathUtils_1
                .MathUtils.DefaultTransform, !0))
            .SetStaticMesh(e.Mesh), l = r) : 2 === t && (l = this.OC.AddComponentByClass(UE.BoxComponent
            .StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !0)), l && (l
            .SetCollisionProfileName(e.ProfileName, !1), l.bCanCharacterStandOn = e.CanStandOn, this.OC.Tags
            .Add(CharacterNameDefines_1.CharacterNameDefines.NO_SLIDE), l.SetGenerateOverlapEvents(!1), l
            .CreationMethod = 3, l.SetVisibility(e.ShowModel), this.OC.FinishAddComponent(l, !1, MathUtils_1
                .MathUtils.DefaultTransform), e.NeedAttach ? this.OC.K2_AttachToActor(o.Actor, FNameUtil_1
                .FNameUtil.NONE, 2, 2, 1, !1) : this.OC.D_K2_SetActorTransform(o.Actor.D_GetTransform(), !1,
                void 0, !0), 1 === t ? ((r = BulletPool_1.BulletPool.CreateVector())
                .FromUeVector(e.Size), r.MultiplyEqual(.02), l.D_SetRelativeScale3D(r.ToUeVector()),
                BulletPool_1.BulletPool.RecycleVector(r)) : 2 === t && l.D_SetBoxExtent(UE.KismetMathLibrary
                .Conv_VectorToVectorDouble(e.Size))), e.IsAirWall && this.OC.Tags.Add(
            RefCompAirWallController_1.AIR_WALL)
    }
    OnBulletDestroy() {
        this.LogicController.NeedAttach && this.OC.K2_DetachFromActor(), ActorSystem_1.ActorSystem.Put(
            "BulletLogicSpawnObstacles.OnBulletDestroy", this.OC)
    }
}
exports.BulletLogicSpawnObstacles = BulletLogicSpawnObstacles;
//# sourceMappingURL=BulletLogicSpawnObstacles.js.map
