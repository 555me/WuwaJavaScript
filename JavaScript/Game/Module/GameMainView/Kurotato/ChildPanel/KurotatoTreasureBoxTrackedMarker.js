"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoTreasureBoxTrackedMarker = void 0;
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
    RAD_2_DEG = 180 / Math.PI,
    AUTO_HIDE_DELAY_MS = 3e3;
class KurotatoTreasureBoxTrackedMarker extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.DirectionArrow = void 0, this.MarkerActor = void 0, this.ResourceId = void 0, this
            .AnimSequencePlayer = void 0, this.ScreenPositionRef = (0, puerts_1.$ref)(void 0), this
            .TrackedEntityId = void 0, this.TrackedEntity = void 0, this.ScreenPosition = void 0, this
            .LastScreenPosition = void 0, this.PointTransport = Vector2D_1.Vector2D.Create(1, -1), this
            .TempRotator = void 0, this.LimitA = 0, this.LimitB = 0, this.TickEnabled = !1, this.ElapsedMs = 0,
            this.HasHidden = !1, this.TrackedEntityId = t;
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4),
            e = (this.TrackedEntity = e.KscEntities.get(t), this.ScreenPosition = Vector2D_1.Vector2D.Create(),
                this.LastScreenPosition = Vector2D_1.Vector2D.Create(), this.TempRotator = Rotator_1.Rotator
                .Create(), UiLayer_1.UiLayer.UiRootItem);
        this.LimitA = Math.min(MAX_A, ((e?.GetWidth() ?? 0) - MARGIN_A) / 2), this.LimitB = Math.min(MAX_B, ((e
            ?.GetHeight() ?? 0) - MARGIN_B) / 2)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.DirectionArrow = this.GetItem(0), this.AnimSequencePlayer = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetRootItem()), this.AnimSequencePlayer.BindSequenceCloseEvent(t => {
                "Close" === t && this.Recycle()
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
    async CreateByPoolResourceIdAsync(t, e) {
        await this.Bh_(t, e), this.IsDestroyOrDestroying || this.WaitToDestroy || await this.CreateByActorAsync(
            this.MarkerActor.Actor, e)
    }
    async Bh_(t, e) {
        this.ResourceId = t;
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.MarkerActor = await UiActorPool_1.UiActorPool.GetAsync(t), void 0 !== e && this.MarkerActor.UiItem
            .SetUIParent(e)
    }
    Recycle() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "KurotatoTreasureBoxTrackedMarker.Recycle"),
            UiActorPool_1.UiActorPool.RecycleAsync(this.MarkerActor, this.ResourceId)
    }
    DelayRecycle() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86,
                "KurotatoTreasureBoxTrackedMarker.DelayRecycle"), this.AnimSequencePlayer.IsPlayingSequence(
                "Start")) this.AnimSequencePlayer.StopSequenceByKey("Start");
        else if (this.AnimSequencePlayer.IsPlayingSequence("Close")) return;
        this.AnimSequencePlayer.PlayOrReplaySequenceByName("Close")
    }
    OnTick(t) {
        var e;
        this.TickEnabled && !this.HasHidden && Global_1.Global.CharacterController && this.TrackedEntity && (e =
            this.TrackedEntity.KscEntity) && (this.ElapsedMs += t, this.ElapsedMs >= AUTO_HIDE_DELAY_MS ? (
            this.SetUiActive(!1), this.HasHidden = !0) : this.UpdateTargetPosition(e
            .D_K2_GetActorLocation()))
    }
    UpdateTargetPosition(t) {
        var e, i = Global_1.Global.CharacterController,
            r = UE.GameplayStatics.D_ProjectWorldToScreen(i, t, this.ScreenPositionRef),
            t = (r || ((t = (e = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(t))
                .X = -t.X, e = e.TransformPositionNoScale(t), UE.GameplayStatics.D_ProjectWorldToScreen(i,
                    e, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(t.X, t.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this
            .LastScreenPosition.DeepCopy(this.ScreenPosition), i = ModelManager_1.ModelManager
            .BattleUiModel, this.ScreenPosition.MultiplyEqual(i.ScreenPositionScale)
            .AdditionEqual(i.ScreenPositionOffset)
            .MultiplyEqual(this.PointTransport), e = this.ClampToEllipse(this.ScreenPosition, r), this
            .RootItem.SetAnchorOffset(this.ScreenPosition.ToUeVector2D()), e ? (this.SetUiActive(!1), this
                .HasHidden = !0) : (this.TempRotator.Reset(), this.TempRotator.Yaw = Math.atan2(this
                    .ScreenPosition.Y, this.ScreenPosition.X) * RAD_2_DEG - 90, this.DirectionArrow
                .SetUIRelativeRotation(this.TempRotator.ToUeRotator()), this.SetUiActive(!0)))
    }
    ClampToEllipse(t, e) {
        var i = t.X,
            r = t.Y,
            s = this.LimitA,
            o = this.LimitB;
        return !!(e && i * i / (s * s) + r * r / (o * o) <= 1) || (e = s * o / Math.sqrt(o * o * i * i + s * s *
            r * r), t.MultiplyEqual(e), !1)
    }
}
exports.KurotatoTreasureBoxTrackedMarker = KurotatoTreasureBoxTrackedMarker;
//# sourceMappingURL=KurotatoTreasureBoxTrackedMarker.js.map
