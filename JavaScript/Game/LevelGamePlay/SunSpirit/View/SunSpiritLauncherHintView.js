"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritLauncherHintView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    MAX_DELTA_TIME = 200,
    MIN_DELTA_OFFSET = .5,
    MAX_POS_OFFSET = 500;
class SunSpiritLauncherHintView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eCf = void 0, this.tCf = void 0, this.$pt = void 0, this.K0f = () => {
                this.iCf(this.J0f())
            }, this.vK1 = t => {
                "Start" === t ? this.dDg(!0) : "Close" === t && this.SetUiActive(!1)
            }, this.rCf = () => {
                this.Q0f()
            }, this.$0f = () => {
                this.Q0f()
            }, this.z0f = (0, puerts_1.$ref)(void 0), this.veg = Vector2D_1.Vector2D.Create(), this.Hzu =
            Vector2D_1.Vector2D.Create(), this.Lz = Vector_1.Vector.Create()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this
                .vK1), this.GetText(0)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetText(5)
            ?.SetUIActive(!1), this.SetUiActive(!1), this.Ore()
    }
    OnBeforeDestroy() {
        this.oCf(), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.kre()
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this
            .K0f) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnSunSpiritLauncherWatchSelectedChanged, this.K0f), this.iCf(this.J0f())
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this
            .K0f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnSunSpiritLauncherWatchSelectedChanged, this.K0f)
    }
    Tick(t) {
        this.X0f(), this.Swr(t)
    }
    mDg() {
        this.SetUiActive(!0), this.$pt ? this.$pt.IsSequenceFinish("Start") && this.$pt.PlaySequence("Start") :
            this.vK1("Start")
    }
    fDg() {
        this.$pt ? this.$pt.IsSequenceFinish("Close") && (this.dDg(!1), this.$pt.PlaySequence("Close")) : this
            .vK1("Close")
    }
    dDg(t) {
        this.$pt && (this.$pt.IsSequenceFinish("Loop") ? t && this.$pt.PlaySequence("Loop") : t || this.$pt
            .StopSequenceByKey("Loop"))
    }
    J0f() {
        var t = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        if (t?.Valid) return t?.GetComponent(110)
            ?.GetSunSpiritLauncherUiTarget()
    }
    iCf(t) {
        t !== this.eCf && (this.oCf(), t && this.nCf(t), this.X0f(), this.Q0f())
    }
    oCf() {
        this.tCf && EventSystem_1.EventSystem.HasWithTarget(this.tCf.Entity, EventDefine_1.EEventName
                .OnSunSpiritOccupiedByGearChanged, this.rCf) && EventSystem_1.EventSystem
            .RemoveWithTargetUseKey(this, this.tCf.Entity, EventDefine_1.EEventName
                .OnSunSpiritOccupiedByGearChanged, this.rCf), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.OnSunSpiritOccupiedByPlayerChanged, this.$0f) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.$0f), this.eCf = void 0, this
            .tCf = void 0
    }
    nCf(t) {
        t && t.GetTargetGear() && (this.eCf = t, this.tCf = t.GetTargetGear(), EventSystem_1.EventSystem
            .HasWithTarget(this.tCf.Entity, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this
                .rCf) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.tCf.Entity,
                EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this.rCf), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.$0f) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this
                .$0f))
    }
    X0f() {
        this.eCf ? this.RootItem && !this.RootItem.IsUIActiveSelf() && (this.mDg(), this.Q0f()) : this.RootItem
            ?.IsUIActiveSelf() && this.fDg()
    }
    sCf() {
        this.GetItem(2)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!0), this.GetText(5)
            ?.SetUIActive(!0)
    }
    aCf() {
        this.GetItem(4)
            ?.SetUIActive(!1), this.GetText(5)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!0), this.GetText(3)
            ?.SetUIActive(!0)
    }
    Q0f() {
        var t;
        this.eCf && (t = this.eCf.GetNumOfNeededSunSpirit(), this.eCf.GetNumOfSunSpiritRelatedToLauncher(!0, !0,
            !0, !0) < t ? this.aCf() : this.sCf(), this.Z0f(t), this.Swr(0))
    }
    Z0f(t) {
        this.GetText(5)
            ?.SetText(t.toString(), !0), this.GetText(3)
            ?.SetText(t.toString(), !0)
    }
    Swr(t) {
        var e, i, s, h;
        this.eCf?.GetHintViewLocation(this.Lz) && (e = this.Lz, h = Global_1.Global.CharacterController) && (s =
            ModelManager_1.ModelManager.BattleUiModel) && (i = ModelManager_1.ModelManager.SunSpiritModel
            ?.GetSunSpiritConfig()) && UE.GameplayStatics.D_ProjectWorldToScreen(h, e.ToUeVector(), this
            .z0f) && (this.veg.FromUeVector2D((0, puerts_1.$unref)(this.z0f)), this.veg.MultiplyEqual(s
                .ScreenPositionScale)
            .AdditionEqual(s.ScreenPositionOffset), this.veg.Y *= -1, this.veg.AdditionEqual(i
                .LauncherHintUiAnchorOffset), this.RootItem) && (this.Hzu.FromUeVector2D(this.RootItem
                .GetAnchorOffset()), h = this.veg.X - this.Hzu.X, e = this.veg.Y - this.Hzu.Y, Math.abs(h) <
            MIN_DELTA_OFFSET && Math.abs(e) < MIN_DELTA_OFFSET || (t && !i.LauncherHintUiPosLerpSpeed
                .IsNearlyZero() && Math.abs(h) <= MAX_POS_OFFSET && Math.abs(e) <= MAX_POS_OFFSET ? (s = i
                    .LauncherHintUiPosLerpSpeed.X * CommonDefine_1.MILLIONSECOND_PER_SECOND, i = i
                    .LauncherHintUiPosLerpSpeed.Y * CommonDefine_1.MILLIONSECOND_PER_SECOND, t = t >
                    MAX_DELTA_TIME ? MAX_DELTA_TIME : t, s = MathUtils_1.MathUtils.Clamp(Math.abs(s * t /
                        h), 0, 1), h = MathUtils_1.MathUtils.Clamp(Math.abs(i * t / e), 0, 1), this.Hzu.X =
                    MathUtils_1.MathUtils.Lerp(this.Hzu.X, this.veg.X, s), this.Hzu.Y = MathUtils_1
                    .MathUtils.Lerp(this.Hzu.Y, this.veg.Y, h)) : this.Hzu.DeepCopy(this.veg), this.RootItem
                ?.SetAnchorOffset(this.Hzu.ToUeVector2D())))
    }
}
exports.SunSpiritLauncherHintView = SunSpiritLauncherHintView;
//# sourceMappingURL=SunSpiritLauncherHintView.js.map
