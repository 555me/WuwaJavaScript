"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PanoramicPointView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TrackDefine_1 = require("../../Module/Track/TrackDefine"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    InputMultiKeyItem_1 = require("../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    CENTER_Y = 62.5,
    center = Vector2D_1.Vector2D.Create(0, CENTER_Y);
class PanoramicPointView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.r8m = void 0, this.Qtt = void 0, this.ScreenPositionRef = (0, puerts_1.$ref)(
                void 0), this.Hea = void 0, this.zLe = Vector_1.Vector.Create(), this.ScreenPosition =
            Vector2D_1.Vector2D.Create(), this.ICt = Vector2D_1.Vector2D.Create(), this.cie = Rotator_1.Rotator
            .Create(), this.y$e = 0, this.I$e = 0, this.TCt = !1, this.A$e = Vector2D_1.Vector2D.Create(1, -1),
            this.v9a = 0, this.Id = -1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    OnStart() {
        var t = UiLayer_1.UiLayer.UiRootItem;
        this.y$e = Math.min(TrackDefine_1.MAX_A, ((t?.GetWidth() ?? 0) - TrackDefine_1.MARGIN_A) / 2), this
            .I$e = Math.min(TrackDefine_1.MAX_B, ((t?.GetHeight() ?? 0) - TrackDefine_1.MARGIN_B) / 2), this
            .RootItem?.SetUIActive(!0), this.r8m = this.GetItem(1), this.r8m.SetUIActive(!1), this.Qtt
            ?.SetUiActive(!1), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.ICt
            .Reset(), this.ScreenPosition.Reset(), this.RootItem.ResetRelativeTransform(), this.RootItem
            .SetAnchorOffset(new UE.Vector2D(0, 0)), Info_1.Info.IsInTouch() || this.RootItem
            .GetParentAsUIItem()
            ?.SetUIRelativeRotation(new UE.Rotator(0, 0, 0)), this.v9a = 0
    }
    async OnBeforeStartAsync() {
        var t;
        Info_1.Info.IsInTouch() || (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, (t = this.GetItem(
            2)) && await this.Qtt?.CreateByActorAsync(t.GetOwner()), this.Qtt?.RefreshByActionOrAxis({
                ActionOrAxisName: "锁定目标"
            }), this.Qtt?.Show())
    }
    OnAfterShow() {}
    DestroySelf(t) {
        this.Hea?.StopCurrentSequence(), t && t()
    }
    Update() {
        var t, e = Global_1.Global.CharacterController,
            i = this.zLe.ToUeVector(),
            s = UE.GameplayStatics.D_ProjectWorldToScreen(e, i, this.ScreenPositionRef),
            i = (s || ((i = (t = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(i))
                .X = -i.X, t = t.TransformPositionNoScale(i), UE.GameplayStatics.D_ProjectWorldToScreen(e,
                    t, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(i.X, i.Y), this.ICt.Equals(this.ScreenPosition, 1) || (this.ICt.DeepCopy(this
                .ScreenPosition), e = ModelManager_1.ModelManager.BattleUiModel, this.ScreenPosition
            .MultiplyEqual(e.ScreenPositionScale)
            .AdditionEqual(e.ScreenPositionOffset)
            .MultiplyEqual(this.A$e), this.TCt = this.ClampToEllipse(this.ScreenPosition, s), t = this
            .ScreenPosition.AdditionEqual(center), this.RootItem.SetAnchorOffset(t.ToUeVector2D()), this
            .TCt ? (this.RootItem.bIsUIActive || this.RootItem.SetUIActive(!0), this.r8m.SetUIActive(!1)) :
            (ControllerHolder_1.ControllerHolder.PanoramicController.CheckDisablePanoramic() ? this.RootItem
                .bIsUIActive && this.RootItem.SetUIActive(!1) : this.RootItem.bIsUIActive || this.RootItem
                .SetUIActive(!0), this.cie.Reset(), this.cie.Yaw = Math.atan2(this.ScreenPosition.Y, this
                    .ScreenPosition.X) * TrackDefine_1.RAD_2_DEG, this.r8m.SetUIRelativeRotation(this.cie
                    .ToUeRotator()), this.r8m.SetUIActive(!0)))
    }
    SetTargetPos(t) {
        this.zLe.X = t?.X ?? 0, this.zLe.Y = t?.Y ?? 0, this.zLe.Z = t?.Z ?? 0
    }
    ClampToEllipse(t, e) {
        var i = t.X,
            s = t.Y,
            r = this.y$e,
            h = this.I$e;
        return !!(e && i * i / (r * r) + s * s / (h * h) <= 1) || (e = r * h / Math.sqrt(h * h * i * i + r * r *
            s * s), t.MultiplyEqual(e), !1)
    }
    ChangePointType(t) {
        if (this.v9a === t) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45,
            "[环视]ChangePointType 相等的Type 不执行变化", ["type", t]), Info_1.Info.IsInTouch() || (1 === this.v9a ?
            this.Qtt?.GetActive() || this.Qtt?.SetUiActive(!0) : this.Qtt?.GetActive() && this.Qtt
            ?.SetUiActive(!1));
        else {
            switch (t) {
                case 0:
                    switch (this.v9a) {
                        case 0:
                            break;
                        case 1:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("AtoB");
                            break;
                        case 2:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("DtoB")
                    }
                    break;
                case 1:
                    switch (this.v9a) {
                        case 0:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("BtoA");
                            break;
                        case 1:
                            break;
                        case 2:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("DtoA")
                    }
                    break;
                case 2:
                    switch (this.v9a) {
                        case 0:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("BtoD");
                            break;
                        case 1:
                            this.Hea?.StopCurrentSequence(), this.Hea?.PlayLevelSequenceByName("AtoD")
                    }
            }
            this.v9a = t, Info_1.Info.IsInTouch() || (1 === this.v9a ? this.Qtt?.SetUiActive(!0) : this.Qtt
                ?.SetUiActive(!1)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 45,
                "[环视]ChangePointType 现在的Type是", ["type", t])
        }
    }
}
exports.PanoramicPointView = PanoramicPointView;
//# sourceMappingURL=PanoramicPointView.js.map
