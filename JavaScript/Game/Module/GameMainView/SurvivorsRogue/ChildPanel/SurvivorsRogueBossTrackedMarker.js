"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueBossTrackedMarker = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    Global_1 = require("../../../../Global"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiActorPool_1 = require("../../../../Ui/UiActorPool"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MAX_A = 1176,
    MARGIN_A = 1008,
    MAX_B = 712.5,
    MARGIN_B = 495,
    RAD_2_DEG = 180 / Math.PI;
class SurvivorsRogueBossTrackedMarker extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.DirectionArrow = void 0, this.MarkerActor = void 0, this.ResourceId = void 0, this
            .AnimSequencePlayer = void 0, this.ScreenPositionRef = (0, puerts_1.$ref)(void 0), this
            .TrackedEntityId = void 0, this.TrackedEntity = void 0, this.ScreenPosition = void 0, this
            .LastScreenPosition = void 0, this.PointTransport = Vector2D_1.Vector2D.Create(1, -1), this
            .InRange = !1, this.TempRotator = void 0, this.LimitA = 0, this.LimitB = 0, this.TickEnabled = !1,
            this.TrackedEntityId = e;
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(1),
            t = (this.TrackedEntity = t.KscEntities.get(e), this.ScreenPosition = Vector2D_1.Vector2D.Create(),
                this.LastScreenPosition = Vector2D_1.Vector2D.Create(), this.TempRotator = Rotator_1.Rotator
                .Create(), UiLayer_1.UiLayer.UiRootItem);
        this.LimitA = Math.min(MAX_A, ((t?.GetWidth() ?? 0) - MARGIN_A) / 2), this.LimitB = Math.min(MAX_B, ((t
            ?.GetHeight() ?? 0) - MARGIN_B) / 2)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.DirectionArrow = this.GetItem(0), this.AnimSequencePlayer = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetRootItem()), this.AnimSequencePlayer.BindSequenceCloseEvent(e => {
                "Close" === e && this.Recycle()
            })
    }
    OnAfterShow() {
        super.OnAfterShow(), this.AnimSequencePlayer.IsPlayingSequence("Close") && this.AnimSequencePlayer
            .StopSequenceByKey("Close"), this.AnimSequencePlayer.PlayOrReplaySequenceByName("Start")
    }
    OnBeforeShow() {
        this.TickEnabled = !0
    }
    OnBeforeHide() {
        this.TickEnabled = !1
    }
    async CreateByPoolResourceIdAsync(e, t) {
        await this.Bh_(e, t), this.IsDestroyOrDestroying || this.WaitToDestroy || await this.CreateByActorAsync(
            this.MarkerActor.Actor, t)
    }
    async Bh_(e, t) {
        this.ResourceId = e;
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.MarkerActor = await UiActorPool_1.UiActorPool.GetAsync(e), void 0 !== t && this.MarkerActor.UiItem
            .SetUIParent(t)
    }
    Recycle() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79,
            "SurvivorsRogueBossTrackedMarker.Recycle"), UiActorPool_1.UiActorPool.RecycleAsync(this
            .MarkerActor, this.ResourceId)
    }
    DelayRecycle() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79,
                "SurvivorsRogueBossTrackedMarker.DelayRecycle"), this.AnimSequencePlayer.IsPlayingSequence(
                "Start")) this.AnimSequencePlayer.StopSequenceByKey("Start");
        else if (this.AnimSequencePlayer.IsPlayingSequence("Close")) return;
        this.AnimSequencePlayer.PlayOrReplaySequenceByName("Close")
    }
    OnTick(e) {
        var t;
        this.TickEnabled && Global_1.Global.CharacterController && this.TrackedEntity && (t = this.TrackedEntity
            .KscEntity) && this.UpdateTargetPosition(t.D_K2_GetActorLocation())
    }
    UpdateTargetPosition(e) {
        var t, i = Global_1.Global.CharacterController,
            s = UE.GameplayStatics.D_ProjectWorldToScreen(i, e, this.ScreenPositionRef),
            e = (s || ((e = (t = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(e))
                .X = -e.X, t = t.TransformPositionNoScale(e), UE.GameplayStatics.D_ProjectWorldToScreen(i,
                    t, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(e.X, e.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this
            .LastScreenPosition.DeepCopy(this.ScreenPosition), i = ModelManager_1.ModelManager
            .BattleUiModel, this.ScreenPosition.MultiplyEqual(i.ScreenPositionScale)
            .AdditionEqual(i.ScreenPositionOffset)
            .MultiplyEqual(this.PointTransport), this.InRange = this.ClampToEllipse(this.ScreenPosition, s),
            this.RootItem.SetAnchorOffset(this.ScreenPosition.ToUeVector2D()), this.InRange ? this
            .SetUiActive(!1) : (this.TempRotator.Reset(), this.TempRotator.Yaw = Math.atan2(this
                    .ScreenPosition.Y, this.ScreenPosition.X) * RAD_2_DEG, this.DirectionArrow
                .SetUIRelativeRotation(this.TempRotator.ToUeRotator()), this.SetUiActive(!0)))
    }
    ClampToEllipse(e, t) {
        var i = e.X,
            s = e.Y,
            r = this.LimitA,
            o = this.LimitB;
        return !!(t && i * i / (r * r) + s * s / (o * o) <= 1) || (t = r * o / Math.sqrt(o * o * i * i + r * r *
            s * s), e.MultiplyEqual(t), !1)
    }
}
exports.SurvivorsRogueBossTrackedMarker = SurvivorsRogueBossTrackedMarker;
//# sourceMappingURL=SurvivorsRogueBossTrackedMarker.js.map
