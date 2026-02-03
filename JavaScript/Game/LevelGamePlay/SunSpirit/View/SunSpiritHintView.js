"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritHintView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    SunSpiritOccupiedByPlayerState_1 = require("../SunSpiritState/SunSpiritOccupiedByPlayerState"),
    MAX_DELTA_TIME = 200,
    MIN_DELTA_OFFSET = .5,
    MAX_POS_OFFSET = 500;
class SunSpiritHintView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.vK1 = t => {
            "Start" === t ? this.aDg(!0) : "Close" === t && this.SetUiActive(!1)
        }, this.P0f = () => {
            var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig().CharacterHintUiShowDurationWhenUpdate;
            t && this.A0f(t * CommonDefine_1.MILLIONSECOND_PER_SECOND), this.D0f()
        }, this.U0f = () => {
            this.x0f()
        }, this.B0f = 0, this.k0f = (0, puerts_1.$ref)(void 0), this.peg = Vector2D_1.Vector2D.Create(), this.Hzu = Vector2D_1.Vector2D.Create(), this.lLo = Vector2D_1.Vector2D.Create()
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
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this.vK1), this.GetText(0)?.SetUIActive(!0), this.GetItem(1)?.SetUIActive(!0), this.GetItem(2)?.SetUIActive(!1), this.GetText(3)?.SetUIActive(!1), this.GetItem(4)?.SetUIActive(!1), this.GetText(5)?.SetUIActive(!1), this.SetUiActive(!1), this.Ore()
    }
    OnBeforeDestroy() {
        this.kre()
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.P0f) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.P0f), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.U0f) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.U0f)
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.P0f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged, this.P0f), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.U0f) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, this.U0f)
    }
    Tick(t) {
        this.B0f -= t, this.x0f(), this.Swr(t)
    }
    q0f() {
        var t = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        if (t?.Valid) return t?.GetComponent(107)?.GetSunSpiritLauncherUiTarget()
    }
    x0f() {
        this.B0f <= 0 && (this.B0f = 0), 0 < this.B0f || this.q0f() ? this.RootItem?.IsUIActiveSelf() || (this.hDg(), this.D0f()) : this.RootItem?.IsUIActiveSelf() && this.lDg()
    }
    hDg() {
        this.SetUiActive(!0), this.$pt ? this.$pt.IsSequenceFinish("Start") && this.$pt.PlaySequence("Start") : this.vK1("Start")
    }
    lDg() {
        this.$pt ? this.$pt.IsSequenceFinish("Close") && (this.aDg(!1), this.$pt.PlaySequence("Close")) : this.vK1("Close")
    }
    aDg(t) {
        this.$pt && (this.$pt.IsSequenceFinish("Loop") ? t && this.$pt.PlaySequence("Loop") : t || this.$pt.StopSequenceByKey("Loop"))
    }
    A0f(t) {
        t <= 0 || (this.RootItem?.IsUIActiveSelf() || this.hDg(), this.B0f = t)
    }
    D0f() {
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritNumByPlayerIdAndAreaId(ModelManager_1.ModelManager.CreatureModel?.GetPlayerId(), ModelManager_1.ModelManager.AreaModel?.GetCurrentAreaId(), !0, t => {
            t = t.GetSunSpiritState();
            return t instanceof SunSpiritOccupiedByPlayerState_1.SunSpiritOccupiedByPlayerState && !t.IsFinished
        }) ?? 0;
        this.O0f(t), this.Swr(0)
    }
    O0f(t) {
        this.GetText(0)?.SetText(t.toString(), !0)
    }
    Swr(t) {
        var e, i, s, h = Global_1.Global.BaseCharacter?.D_K2_GetActorLocation();
        h && (s = Global_1.Global.CharacterController) && (e = ModelManager_1.ModelManager.BattleUiModel) && (i = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig()) && UE.GameplayStatics.D_ProjectWorldToScreen(s, h, this.k0f) && (this.peg.FromUeVector2D((0, puerts_1.$unref)(this.k0f)), this.peg.MultiplyEqual(e.ScreenPositionScale).AdditionEqual(e.ScreenPositionOffset), this.peg.Y *= -1, this.peg.AdditionEqual(i.CharacterHintUiAnchorOffset), this.RootItem) && (Math.abs(this.peg.X - this.Hzu.X) > MAX_POS_OFFSET || Math.abs(this.peg.Y - this.Hzu.Y) > MAX_POS_OFFSET ? (this.Hzu.X = this.peg.X, this.Hzu.Y = this.peg.Y, this.RootItem?.SetAnchorOffset(this.Hzu.ToUeVector2D())) : (this.lLo.X = this.jii(t, this.peg.X, this.Hzu.X, this.lLo.X), this.lLo.Y = this.jii(t, this.peg.Y, this.Hzu.Y, this.lLo.Y), s = this.lLo.X * t, h = this.lLo.Y * t, Math.abs(s) < MIN_DELTA_OFFSET && Math.abs(h) < MIN_DELTA_OFFSET || (this.Hzu.X += s, this.Hzu.Y += h, this.RootItem?.SetAnchorOffset(this.Hzu.ToUeVector2D()))))
    }
    jii(t, e, i, s) {
        let h = e - i,
            r = !1;
        if (h < 0 && (h = -h, r = !0), h < 1) return 0;
        let _ = 0;
        return _ = t >= MAX_DELTA_TIME ? h / t : h / MAX_DELTA_TIME, r && (_ = -_), MathUtils_1.MathUtils.Lerp(s, _, .5)
    }
}
exports.SunSpiritHintView = SunSpiritHintView;
//# sourceMappingURL=SunSpiritHintView.js.map