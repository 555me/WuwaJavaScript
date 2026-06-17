"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoBossTrackedMarker = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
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
class KurotatoBossTrackedMarker extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.DirectionArrow = void 0, this.TextureHpBar = void 0, this.MarkerActor = void 0, this
            .ResourceId = void 0, this.AnimSequencePlayer = void 0, this.ScreenPositionRef = (0, puerts_1.$ref)(
                void 0), this.TrackedEntityId = void 0, this.TrackedEntity = void 0, this.ScreenPosition =
            void 0, this.LastScreenPosition = void 0, this.PointTransport = Vector2D_1.Vector2D.Create(1, -1),
            this.InRange = !1, this.TempRotator = void 0, this.LimitA = 0, this.LimitB = 0, this.TickEnabled = !
            1, this.AttrMap = void 0, this.LastValidMaxHp = -1, this.CurrentBarPercent = -1, this
            .SourceBarPercent = 0, this.TargetBarPercent = 0, this.HpBarLerpTime = -1, this.HpBarLerpDuration =
            0, this.TrackedEntityId = t;
        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4),
            i = (this.TrackedEntity = i.KscEntities.get(t), this.ScreenPosition = Vector2D_1.Vector2D.Create(),
                this.LastScreenPosition = Vector2D_1.Vector2D.Create(), this.TempRotator = Rotator_1.Rotator
                .Create(), UiLayer_1.UiLayer.UiRootItem);
        this.LimitA = Math.min(MAX_A, ((i?.GetWidth() ?? 0) - MARGIN_A) / 2), this.LimitB = Math.min(MAX_B, ((i
            ?.GetHeight() ?? 0) - MARGIN_B) / 2)
    }
    get CurHp() {
        var t = this.AttrMap?.Get(3);
        return t && 0 < t ? t : 0
    }
    get MaxHp() {
        var t = this.AttrMap?.Get(2);
        return t && 0 < t ? this.LastValidMaxHp = t : this.LastValidMaxHp
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        this.DirectionArrow = this.GetItem(0), this.TextureHpBar = this.GetTexture(1), this.HpBarLerpDuration =
            CommonParamById_1.configCommonParamById.GetIntConfig("KurotatoBossHpBarAttenuateSpeed"), this
            .AnimSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .AnimSequencePlayer.BindSequenceCloseEvent(t => {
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
    async CreateByPoolResourceIdAsync(t, i) {
        await this.Bh_(t, i), this.IsDestroyOrDestroying || this.WaitToDestroy || await this.CreateByActorAsync(
            this.MarkerActor.Actor, i)
    }
    async Bh_(t, i) {
        this.ResourceId = t;
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.MarkerActor = await UiActorPool_1.UiActorPool.GetAsync(t), void 0 !== i && this.MarkerActor.UiItem
            .SetUIParent(i)
    }
    Recycle() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "KurotatoBossTrackedMarker.Recycle"),
            UiActorPool_1.UiActorPool.RecycleAsync(this.MarkerActor, this.ResourceId)
    }
    DelayRecycle() {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "KurotatoBossTrackedMarker.DelayRecycle"),
            this.AnimSequencePlayer.IsPlayingSequence("Start")) this.AnimSequencePlayer.StopSequenceByKey(
            "Start");
        else if (this.AnimSequencePlayer.IsPlayingSequence("Close")) return;
        this.AnimSequencePlayer.PlayOrReplaySequenceByName("Close")
    }
    OnTick(t) {
        var i;
        this.TickEnabled && Global_1.Global.CharacterController && this.TrackedEntity && (i = this.TrackedEntity
            .KscEntity) && (this.UpdateTargetPosition(i.D_K2_GetActorLocation()), this.Zav(t))
    }
    Zav(t) {
        var i;
        !this.AttrMap && (this.AttrMap = this.TrackedEntity?.KscEntity?.GetSkillComp()
            ?.AttrSet_?.Attrs_, !this.AttrMap) || this.MaxHp <= 0 || (i = MathUtils_1.MathUtils.Clamp(this
                .CurHp / this.MaxHp, 0, 1), this.CurrentBarPercent < 0 ? this.ehv(i) : i >= this
            .CurrentBarPercent ? (i !== this.CurrentBarPercent && this.ehv(i), this.HpBarLerpTime = -1) : ((
                    this.HpBarLerpTime < 0 || i !== this.TargetBarPercent) && (this.SourceBarPercent = this
                    .CurrentBarPercent, this.TargetBarPercent = i, this.HpBarLerpTime = 0), this
                .HpBarLerpTime += t, this.HpBarLerpTime >= this.HpBarLerpDuration ? (this.ehv(this
                    .TargetBarPercent), this.HpBarLerpTime = -1) : (i = this.HpBarLerpTime / this
                    .HpBarLerpDuration, this.ehv(MathUtils_1.MathUtils.Lerp(this.SourceBarPercent, this
                        .TargetBarPercent, i)))))
    }
    ehv(t) {
        this.CurrentBarPercent = t, this.TextureHpBar.SetFillAmount(t)
    }
    UpdateTargetPosition(t) {
        var i, s = Global_1.Global.CharacterController,
            e = UE.GameplayStatics.D_ProjectWorldToScreen(s, t, this.ScreenPositionRef),
            t = (e || ((t = (i = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(t))
                .X = -t.X, i = i.TransformPositionNoScale(t), UE.GameplayStatics.D_ProjectWorldToScreen(s,
                    i, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(t.X, t.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this
            .LastScreenPosition.DeepCopy(this.ScreenPosition), s = ModelManager_1.ModelManager
            .BattleUiModel, this.ScreenPosition.MultiplyEqual(s.ScreenPositionScale)
            .AdditionEqual(s.ScreenPositionOffset)
            .MultiplyEqual(this.PointTransport), this.InRange = this.ClampToEllipse(this.ScreenPosition, e),
            this.RootItem.SetAnchorOffset(this.ScreenPosition.ToUeVector2D()), this.InRange ? this
            .SetUiActive(!1) : (this.TempRotator.Reset(), this.TempRotator.Yaw = Math.atan2(this
                    .ScreenPosition.Y, this.ScreenPosition.X) * RAD_2_DEG - 90, this.DirectionArrow
                .SetUIRelativeRotation(this.TempRotator.ToUeRotator()), this.SetUiActive(!0)))
    }
    ClampToEllipse(t, i) {
        var s = t.X,
            e = t.Y,
            r = this.LimitA,
            h = this.LimitB;
        return !!(i && s * s / (r * r) + e * e / (h * h) <= 1) || (i = r * h / Math.sqrt(h * h * s * s + r * r *
            e * e), t.MultiplyEqual(i), !1)
    }
}
exports.KurotatoBossTrackedMarker = KurotatoBossTrackedMarker;
//# sourceMappingURL=KurotatoBossTrackedMarker.js.map
