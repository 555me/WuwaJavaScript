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
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    MAX_DELTA_TIME = 200,
    MIN_DELTA_OFFSET = .5,
    MAX_POS_OFFSET = 500;
class SunSpiritLauncherHintView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.$lf = void 0, this.Wlf = void 0, this.$pt = void 0, this.Nlf = () => {
            this.Qlf(this.jlf())
        }, this.vK1 = t => {
            "Start" === t ? this.btg(!0) : "Close" === t && this.SetUiActive(!1)
        }, this.BZm = () => {
            this.kZm()
        }, this.NZm = () => {
            this.kZm()
        }, this.qZm = (0, puerts_1.$ref)(void 0), this.X9f = Vector2D_1.Vector2D.Create(), this.Hzu = Vector2D_1.Vector2D.Create(), this.Lz = Vector_1.Vector.Create()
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
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this.vK1), this.GetText(0)?.SetUIActive(!1), this.GetItem(1)?.SetUIActive(!0), this.GetItem(2)?.SetUIActive(!1), this.GetText(3)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!1), this.GetText(5)?.SetUIActive(!1), this.SetUiActive(!1)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.Nlf) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.Nlf), this.Qlf(this.jlf())
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.Nlf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.Nlf)
    }
    OnTick(t) {
        this.Vlf(), this.Swr(t)
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.NZm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.NZm), this.kZm()
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.NZm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.NZm)
    }
    Rtg() {
        this.SetUiActive(!0), this.$pt ? this.$pt.IsSequenceFinish("Start") && this.$pt.PlaySequence("Start") : this.vK1("Start")
    }
    Ltg() {
        this.$pt ? this.$pt.IsSequenceFinish("Close") && (this.btg(!1), this.$pt.PlaySequence("Close")) : this.vK1("Close")
    }
    btg(t) {
        this.$pt && (this.$pt.IsSequenceFinish("Loop") ? t && this.$pt.PlaySequence("Loop") : t || this.$pt.StopSequenceByKey("Loop"))
    }
    jlf() {
        var t = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        if (t?.Valid) return t?.GetComponent(105)?.GetSunSpiritLauncherUiTarget()
    }
    Qlf(t) {
        t !== this.$lf && (this.Klf(), t && this.Xlf(t), this.Vlf(), this.kZm())
    }
    Klf() {
        this.Wlf && EventSystem_1.EventSystem.HasWithTarget(this.Wlf.Entity, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this.BZm) && EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, this.Wlf.Entity, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this.BZm), this.$lf = void 0, this.Wlf = void 0
    }
    Xlf(t) {
        t && t.GetTargetGear() && (this.$lf = t, this.Wlf = t.GetTargetGear(), EventSystem_1.EventSystem.HasWithTarget(this.Wlf.Entity, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this.BZm) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Wlf.Entity, EventDefine_1.EEventName.OnSunSpiritOccupiedByGearChanged, this.BZm))
    }
    Vlf() {
        this.$lf ? this.RootItem?.IsUIActiveSelf() || (this.Rtg(), this.kZm()) : this.RootItem?.IsUIActiveSelf() && this.Ltg()
    }
    OZm() {
        this.GetItem(2)?.SetUIActive(!1), this.GetText(3)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!0), this.GetText(5)?.SetUIActive(!0)
    }
    GZm() {
        this.GetItem(4)?.SetUIActive(!1), this.GetText(5)?.SetUIActive(!1), this.GetItem(2)?.SetUIActive(!0), this.GetText(3)?.SetUIActive(!0)
    }
    kZm() {
        var t;
        this.$lf && (t = this.$lf.GetNumOfNeededSunSpirit(), this.$lf.GetNumOfSunSpiritRelatedToLauncher(!0, !0, !0, !0) < t ? this.GZm() : this.OZm(), this.FZm(t), this.Swr(0))
    }
    FZm(t) {
        this.GetText(5)?.SetText(t.toString(), !0), this.GetText(3)?.SetText(t.toString(), !0)
    }
    Swr(t) {
        var e, i, s, h;
        this.$lf?.GetHintViewLocation(this.Lz) && (e = this.Lz, h = Global_1.Global.CharacterController) && (s = ModelManager_1.ModelManager.BattleUiModel) && (i = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig()) && UE.GameplayStatics.D_ProjectWorldToScreen(h, e.ToUeVector(), this.qZm) && (this.X9f.FromUeVector2D((0, puerts_1.$unref)(this.qZm)), this.X9f.MultiplyEqual(s.ScreenPositionScale).AdditionEqual(s.ScreenPositionOffset), this.X9f.Y *= -1, this.X9f.AdditionEqual(i.LauncherHintUiAnchorOffset), this.RootItem) && (this.Hzu.FromUeVector2D(this.RootItem.GetAnchorOffset()), h = this.X9f.X - this.Hzu.X, e = this.X9f.Y - this.Hzu.Y, Math.abs(h) < MIN_DELTA_OFFSET && Math.abs(e) < MIN_DELTA_OFFSET || (t && !i.LauncherHintUiPosLerpSpeed.IsNearlyZero() && Math.abs(h) <= MAX_POS_OFFSET && Math.abs(e) <= MAX_POS_OFFSET ? (s = i.LauncherHintUiPosLerpSpeed.X * CommonDefine_1.MILLIONSECOND_PER_SECOND, i = i.LauncherHintUiPosLerpSpeed.Y * CommonDefine_1.MILLIONSECOND_PER_SECOND, t = t > MAX_DELTA_TIME ? MAX_DELTA_TIME : t, s = MathUtils_1.MathUtils.Clamp(Math.abs(s * t / h), 0, 1), h = MathUtils_1.MathUtils.Clamp(Math.abs(i * t / e), 0, 1), this.Hzu.X = MathUtils_1.MathUtils.Lerp(this.Hzu.X, this.X9f.X, s), this.Hzu.Y = MathUtils_1.MathUtils.Lerp(this.Hzu.Y, this.X9f.Y, h)) : this.Hzu.DeepCopy(this.X9f), this.RootItem?.SetAnchorOffset(this.Hzu.ToUeVector2D())))
    }
}
exports.SunSpiritLauncherHintView = SunSpiritLauncherHintView;
//# sourceMappingURL=SunSpiritLauncherHintView.js.map