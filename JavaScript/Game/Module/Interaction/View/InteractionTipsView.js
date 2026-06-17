"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionTipsView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneItemCaptureController_1 = require("../../../NewWorld/SceneItem/Controller/SceneItemCaptureController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    BattleUiTweenAnimPlayer_1 = require("../../BattleUi/Views/BattleUiTweenAnimPlayer");
class InteractionTipsView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.uj1 = void 0, this.vJa = void 0, this.Eah = new BattleUiTweenAnimPlayer_1
            .BattleUiTweenAnimPlayer, this.yB = Vector_1.Vector.Create(), this.ScreenPosition = Vector2D_1
            .Vector2D.Create(), this.ICt = Vector2D_1.Vector2D.Create(), this.vq = !1, this.sKe = TickSystem_1
            .TickSystem.InvalidId, this.J_ = e => {
                this.Cl()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.RootItem?.SetUIActive(!1), this.Eah.InitTweenAnim(0, this.GetItem(0)), this.Eah.InitTweenAnim(1,
            this.GetItem(1)), this.v0t()
    }
    OnBeforeShow() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe), this.Eah
            .StopTweenAnim(1), this.Eah.PlayTweenAnim(0)
    }
    async OnBeforeHideAsync() {
        this.Eah.StopTweenAnim(0), await this.Eah.PlayTweenAnimAsync(1)
    }
    OnAfterHide() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    OnBeforeDestroy() {
        this.S0t()
    }
    SetEnable(e) {
        this.vq = e, this.Cl()
    }
    v0t() {
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "InteractionTipsView", 0, !0, void 0, !0)
            .Id
    }
    S0t() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
            TickSystem_1.TickSystem.InvalidId)
    }
    Cl() {
        var e, t, i;
        this.uj1 && this.vq && this.vJa && SceneItemCaptureController_1.SceneItemCaptureController.IsVisible(
            this.vJa) ? (e = Global_1.Global.CharacterController, t = this.uj1.D_GetTransform()
            .TransformPositionNoScale(this.yB.ToUeVector()), i = (0, puerts_1.$ref)(void 0), UE
            .GameplayStatics.D_ProjectWorldToScreen(e, t, i) ? (this.RootItem.IsUIActiveSelf() || (this
                    .RootItem.SetUIActive(!0), this.Eah.StopTweenAnim(1), this.Eah.PlayTweenAnim(0)), e =
                this.ScreenPosition, t = (0, puerts_1.$unref)(i), e.Set(t.X, t.Y), this.ICt.Equals(e, .1) ||
                (this.ICt.DeepCopy(e), i = ModelManager_1.ModelManager.BattleUiModel, e.MultiplyEqual(i
                        .ScreenPositionScale)
                    .AdditionEqual(i.ScreenPositionOffset)
                    .MultiplyEqual(Vector2D_1.Vector2D.Create(1, -1)), this.RootItem.SetAnchorOffset(e
                        .ToUeVector2D()))) : this.RootItem.IsUIActiveSelf() && this.RootItem.SetUIActive(!1)
            ) : this.RootItem?.SetUIActive(!1)
    }
    SetOwnerEntity(e) {
        this.vJa = e, this.uj1 = e?.GetComponent(1)
            ?.Owner
    }
    SetOffset(e) {
        this.yB.DeepCopy(e)
    }
    DestroySelf(e) {
        this.RootItem?.SetUIActive(!1), this.Destroy(e)
    }
}
exports.InteractionTipsView = InteractionTipsView;
//# sourceMappingURL=InteractionTipsView.js.map
