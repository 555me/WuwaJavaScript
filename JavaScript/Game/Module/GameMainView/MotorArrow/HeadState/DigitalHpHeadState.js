"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DigitalHpHeadStateHeadState = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    DigitScroll_1 = require("../Utilities/DigitScroll"),
    MotorcycleUtil_1 = require("../Utilities/MotorcycleUtil"),
    DAMAGEABSORPTION_PERCELL = 5,
    MIN_CELL_COUNT = 1,
    SCROLL_DURATION = 500,
    DEFAULT_SCALE = 2.5;
class DigitalHpHeadStateHeadState extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ZAg = -1, this.eDg = -1, this.HpText = void 0, this.ShieldBarLine = void 0,
            this.ShieldBar = void 0, this.ShieldBarDivider = void 0, this.DividerCount = 0, this
            .MaxDamageAbsorptionCount = 0, this.SequencePlayer = void 0, this.hOg = new DigitScroll_1
            .DigitScroll
    }
    GetResourceId() {
        return "UiItem_BattleHpMonster"
    }
    CreateHeadStateView(t, i) {
        var e = this.GetResourceId(),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.DividerCount = Math.max(MIN_CELL_COUNT, Math.ceil(i.Shield / DAMAGEABSORPTION_PERCELL)), this
            .MaxDamageAbsorptionCount = this.DividerCount * DAMAGEABSORPTION_PERCELL, this.ZAg = i.CurHp, this
            .eDg = i.Shield, this.CreateThenShowByPathAsync(e, t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIArtText],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootItem
            .SetUIItemScale(new UE.Vector(DEFAULT_SCALE, DEFAULT_SCALE, DEFAULT_SCALE))
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.HpText = this.GetArtText(2), this.ShieldBarLine = this.GetItem(
            3), this.ShieldBar = this.GetSprite(1), this.ShieldBarDivider = this.GetSprite(4), this
            .RefreshHeadStateRotation(), this.HpText?.SetText(MotorcycleUtil_1.MotorcycleUtil
                .CompactNumberFormat(this.ZAg)), 0 < this.eDg ? (this.GetItem(5)
                .SetUIActive(!0), this.InitShieldBarDivider(), this.ShieldBar?.SetFillAmount(Math.min(this.eDg /
                    this.MaxDamageAbsorptionCount, 1))) : this.GetItem(5)
            .SetUIActive(!1), this.hOg.Init(this.ZAg, this.ZAg, SCROLL_DURATION)
    }
    OnBeforeShow() {
        this.SequencePlayer.PlaySequencePurely("Start")
    }
    async OnBeforeHideAsync() {
        await this.SequencePlayer.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnAfterHide() {
        UiManager_1.UiManager.RemoveTickView(this)
    }
    InitShieldBarDivider() {
        if (this.ShieldBarDivider && !(this.DividerCount <= 1)) {
            var t = this.ShieldBarDivider.GetWidth();
            let i = .5 * t;
            var e = this.GetItem(3),
                s = (e.GetWidth() - t) / this.DividerCount;
            for (let t = 1; t < this.DividerCount; t++) i += s, LguiUtil_1.LguiUtil.CopyItem(this
                    .ShieldBarDivider, e)
                .SetAnchorOffsetX(i)
        }
    }
    UpdateByHeadInfo(t) {
        this.LCg(t.Location), this.UpdateHpText(t.CurHp), this.UpdateShieldBar(t.Shield)
    }
    UpdateHpText(t) {
        t = this.hOg.SetTarget(t);
        0 !== t && UiManager_1.UiManager.AddTickView(this), t < 0 && this.SequencePlayer.PlaySequencePurely(
            "Hit")
    }
    UpdateShieldBar(t) {
        this.eDg !== t && (this.eDg = t, this.ShieldBar?.SetFillAmount(Math.min(t / this
                .MaxDamageAbsorptionCount, 1)), t <= 0) && this.GetItem(5)
            .SetUIActive(!1)
    }
    LCg(t) {
        var i = MathUtils_1.MathUtils.CommonTempVector;
        i.FromUeVector(t), this.RootItem?.SetUIRelativeLocation(i.ToUeVectorOld())
    }
    RefreshHeadStateRotation() {
        var t = CameraController_1.CameraController.MainModel.CameraRotator,
            i = MathUtils_1.MathUtils.CommonTempRotator;
        i.Yaw = t.Yaw + 90, i.Roll = t.Pitch - 90, i.Pitch = 0, this.RootItem.SetUIRelativeRotation(i
            .ToUeRotator())
    }
    Tick(t) {
        this.hOg.IsFinished() ? UiManager_1.UiManager.RemoveTickView(this) : (t = this.hOg.Tick(t), this.HpText
            ?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(Math.floor(t))))
    }
    AfterTick() {}
}
exports.DigitalHpHeadStateHeadState = DigitalHpHeadStateHeadState;
//# sourceMappingURL=DigitalHpHeadState.js.map
