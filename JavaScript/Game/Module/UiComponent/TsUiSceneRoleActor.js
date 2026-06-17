"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
Vector_1 = require("../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../Manager/ModelManager");
UiModelSystem_1 = require("../UiModel/UiModel/UiModelSystem");
class TsUiSceneRoleActor extends UE.Actor
{

    constructor()
    {

        super(...arguments);
        this.Model = void 0;
        this.RoleActorIndex = 0;
        this.BeforeMoveOutPos = Vector_1.Vector.ZeroVectorDouble
    }
    Constructor()
    {

        this.Model = void 0;
        this.RoleActorIndex = 0;
        this.BeforeMoveOutPos = Vector_1.Vector.ZeroVectorDouble
    }
    Init(t, e)
    {

        this.RoleActorIndex = t;
        this.SetTickableWhenPaused(!0);
        this.SetActorTickEnabled(!0);
        this.CustomTimeDilation = ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, UE.KuroRenderingRuntimeBPPluginBPLibrary.SetActorUISceneRendering(this, !0);
        this.Model = UiModelSystem_1.UiModelSystem.CreateUiModelByUseWay(e, this);
        this.Model?.Init();
        this.Model?.Start();
        this.SetPrimitiveEntityType(1)
    }
    ReceiveTick(t)
    {

        this.Model?.Tick(t)
    }
    GetRoleActorIndex()
    {

        return this.RoleActorIndex
    }
    Destroy()
    {

        this.Model?.End();
        this.Model?.Clear();
        this.Model = void 0;
        this.RoleActorIndex = 0, UE.KuroActorManager.DestroyActor(this)
    }
    IsShowUiWepaonEffect()
    {

        return !0
    }
    SetMoveOutActor()
    {

        this.BeforeMoveOutPos = this.D_K2_GetActorLocation();
        this.D_K2_SetActorLocation(Vector_1.Vector.ZeroVectorDouble, !1, void 0, !1)
    }
    SetMoveInActor()
    {

        this.D_K2_SetActorLocation(this.BeforeMoveOutPos, !1, void 0, !1)
    }
}
exports.default = TsUiSceneRoleActor;
//# sourceMappingURL=TsUiSceneRoleActor.js.map
