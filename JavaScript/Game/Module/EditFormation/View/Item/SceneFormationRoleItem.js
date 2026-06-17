"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneFormationRoleItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector");
class SceneFormationRoleItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.cC = 0, this.q5t = void 0, this.Mne = void 0, this.G5t = void 0, this.b5t = void 0, this
            .dmo = void 0, this.W5t = () => {
                this.b5t && this.b5t(this.cC)
            }, this.cC = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.W5t]
        ]
    }
    OnStart() {
        this.dmo = UiSceneManager_1.UiSceneManager.InitRoleFormationActor(23), this.dmo.Model.CheckGetComponent(
                14)
            .Position = this.cC
    }
    OnHandleLoadScene() {
        this.dmo.Model.CheckGetComponent(1)
            ?.SetTransformByTag("RoleCase" + this.cC)
    }
    Refresh(e, s, i, t, r, o, n, a = 0) {
        this.Mne = e, this.G5t = r, this.GetItem(1)
            .SetUIActive(!1), this.dmo.Model.CheckGetComponent(16)
            .LoadModelByRoleDataId(e, s, !0, () => {
                var e, i = this.dmo.Model.CheckGetComponent(1),
                    t = (i?.MainMeshComponent?.Play(!0), UiModelUtil_1.UiModelUtil.SetVisible(this.dmo
                        .Model, !0), UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil
                        .GetDynamicFName("RoleCase" + this.cC), 1));
                t && 1 === this.cC && (e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(s)
                    .GetRoleSkinConfig()
                    .FormationOffset, (e = Vector_1.Vector.Create(e))
                    .Addition(Vector_1.Vector.Create(t.D_GetTransform()
                        .GetLocation()), e), i?.Actor.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0,
                        !0))
            })
    }
    OnHandleReleaseScene() {
        UiModelUtil_1.UiModelUtil.SetVisible(this.dmo.Model, !1)
    }
    OnBeforeDestroy() {
        UiSceneManager_1.UiSceneManager.DestroyRoleFormationActor(this.dmo)
    }
    BindOnSelectRole(e) {
        this.b5t = e
    }
    ResetRole() {
        this.Mne = void 0, this.G5t = void 0, this.GetItem(1)
            .SetUIActive(!0), UiModelUtil_1.UiModelUtil.SetVisible(this.dmo.Model, !1)
    }
    GetPlayer() {
        return this.q5t
    }
    GetConfigId() {
        return this.Mne
    }
    GetOnlineIndex() {
        return this.G5t
    }
}
exports.SceneFormationRoleItem = SceneFormationRoleItem;
//# sourceMappingURL=SceneFormationRoleItem.js.map
