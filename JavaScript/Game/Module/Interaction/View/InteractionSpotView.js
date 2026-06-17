"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionSpotView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    CENTER_Y = 62.5,
    center = Vector2D_1.Vector2D.Create(0, CENTER_Y);
class InteractionSpotView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RootActorRotation = void 0, this.p21 = void 0, this.v21 = void 0, this.Ctp =
            void 0, this.ptp = void 0, this.Wai = !1, this.I21 = !1, this.T21 = !1, this.Tmu = !1, this.dE0 = !
            1, this.Hea = void 0, this.MF1 = void 0, this.EF1 = !1, this.IF1 = !1, this.TF1 = void 0, this.bF1 =
            void 0, this.vJa = void 0, this.uj1 = void 0, this.yB = Vector_1.Vector.Create(), this
            .ScreenPosition = Vector2D_1.Vector2D.Create(), this.ICt = Vector2D_1.Vector2D.Create(), this
            .tHd = !1, this.vtp = t => {
                !this.dE0 && 0 < t ? (this.ptp.SetFillAmount(t), this.Ctp.SetUIActive(!0)) : this.Ctp
                    .SetUIActive(!1)
            }, this.$xt = t => {
                var i;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                        "[InteractionSpot DEBUG] OnSequenceEndEvent: ", ["sequenceName", t], ["inDestroyAnim",
                            this.IF1
                        ], ["destroyAnimName", this.TF1], ["lastShowInner", this.MF1]), this.IF1 && this.TF1 ===
                    t ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                            "[InteractionSpot DEBUG] OnSequenceEndEvent: Calling Destroy with callback"), i =
                        this.bF1, this.bF1 = void 0, this.Destroy(i)) : this.IF1 || this.EF1 && (this.EF1 = !1,
                        "NorOut" === t ? this.Hea?.PlayLevelSequenceByName("Select") : "Start" !== t &&
                        "UnSelect" !== t || this.Hea?.PlayLevelSequenceByName("Loop"))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.RootItem?.SetUIActive(!0), this.RootActorRotation = this.RootActor.K2_GetActorRotation(), this
            .p21 = this.GetItem(0), this.v21 = this.GetItem(1), this.Ctp = this.GetItem(2), this.ptp = this
            .GetSprite(3), this.p21.SetUIActive(!0), this.v21.SetUIActive(!1), this.Ctp.SetUIActive(!1), this
            .Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea
            .BindSequenceCloseEvent(this.$xt), Info_1.Info.IsMobileInputModel() && (this.Wai = !0)
    }
    OnBeforeShow() {
        this.tHd = !0, this.OnAddEventListener()
    }
    OnBeforeHide() {
        this.tHd = !1, this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        this.vJa?.Valid && EventSystem_1.EventSystem.AddWithTarget(this.vJa, EventDefine_1.EEventName
            .OnInteractionLongPressProgressChange, this.vtp)
    }
    OnRemoveEventListener() {
        this.vJa?.Valid && EventSystem_1.EventSystem.RemoveWithTarget(this.vJa, EventDefine_1.EEventName
            .OnInteractionLongPressProgressChange, this.vtp)
    }
    OnAfterShow() {
        this.b21()
    }
    DestroySelf(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31, "[InteractionSpot DEBUG] DestroySelf called: ",
                ["LastShowInner", this.MF1], ["callback", t ? "yes" : "no"]), this.tHd = !1, this.IF1 = !0, this
            .bF1 = t, this.Hea?.StopCurrentSequence(), this.Hea ? !0 === this.MF1 ? (this.TF1 = "SetOut", this
                .Hea.PlayLevelSequenceByName("SetOut")) : (this.TF1 = "NorOut", this.Hea
                .PlayLevelSequenceByName("NorOut")) : this.Destroy(t)
    }
    Update() {
        var t, i, e;
        this.uj1 && this.tHd && !this.IF1 && (t = Global_1.Global.CharacterController, i = this.uj1
            .D_GetTransform()
            .TransformPositionNoScale(this.yB.ToUeVector()), e = (0, puerts_1.$ref)(void 0), UE
            .GameplayStatics.D_ProjectWorldToScreen(t, i, e) ? (this.RootItem.SetUIActive(!0), t = (0,
                puerts_1.$unref)(e), this.ScreenPosition.Set(t.X, t.Y), this.ICt.Equals(this
                .ScreenPosition, 1) || (this.ICt.DeepCopy(this.ScreenPosition), i = Vector2D_1.Vector2D
                .Create(t.X, t.Y), e = ModelManager_1.ModelManager.BattleUiModel, i.MultiplyEqual(e
                    .ScreenPositionScale)
                .AdditionEqual(e.ScreenPositionOffset)
                .MultiplyEqual(Vector2D_1.Vector2D.Create(1, -1))
                .AdditionEqual(center), this.RootItem.SetAnchorOffset(i.ToUeVector2D()))) : this.RootItem
            .SetUIActive(!1))
    }
    SetOwnerEntity(t) {
        this.vJa = t
    }
    SetOwnerActor(t) {
        this.uj1 = t
    }
    SetIsSelect(t) {
        this.IF1 || (this.Wai = t, this.b21())
    }
    SetIsInEntityInteractRange(t) {
        this.IF1 || (this.I21 = t, this.b21())
    }
    SetIsTracking(t) {
        this.IF1 || (this.T21 = t, this.b21())
    }
    SetIsObstruct(t) {
        this.IF1 || (this.Tmu = t, this.b21())
    }
    SetOffset(t) {
        this.yB.DeepCopy(t)
    }
    SetSuppressLongPressProgress(t) {
        this.IF1 || (this.dE0 = t) && this.Ctp?.SetUIActive(!1)
    }
    b21() {
        var t;
        this.IF1 || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 31,
                "[InteractionSpot DEBUG] UpdateInteractionSpotPerform: BEFORE", ["LastShowInner", this.MF1]
                ), t = this.Wai && this.I21, this.T21 ? (this.p21.SetUIActive(!1), this.v21.SetUIActive(!
            0)) : (this.p21.SetUIActive(!0), this.v21.SetUIActive(!1)), this.MF1 !== t && (this.RF1(t), this
                .MF1 = t, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("HudUnit", 31,
                "[InteractionSpot DEBUG] UpdateInteractionSpotPerform: AFTER", ["LastShowInner", this.MF1]),
            this.p21.SetAlpha(this.Tmu ? .3 : 1), this.v21.SetAlpha(this.Tmu ? .3 : 1), this.ptp.SetAlpha(
                this.Tmu ? .3 : 1))
    }
    RF1(t) {
        this.IF1 || (this.EF1 = !1, this.Hea?.StopCurrentSequence(), void 0 === this.MF1 ? t ? this.Hea
            ?.PlayLevelSequenceByName("Select") : (this.Hea?.PlayLevelSequenceByName("Start"), this.EF1 =
                this.T21) : this.MF1 ? this.MF1 && (this.EF1 = this.T21, this.Hea?.PlayLevelSequenceByName(
                "UnSelect")) : this.Hea?.PlayLevelSequenceByName("Select"))
    }
}
exports.InteractionSpotView = InteractionSpotView;
//# sourceMappingURL=InteractionSpotView.js.map
