"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarSuisui = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot"),
    SpecialEnergyBarSuisuiEnhancedStateSlot_1 = require("./SpecialEnergyBarSuisuiEnhancedStateSlot"),
    ENHANCED_STATE_CONFIG_ID = 111002,
    ENHANCED_STATE_TAG_ID = 1032880671,
    ULT_STATE_TAG_ID = 1993653481,
    ENHANCED_ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2,
    ENHANCED_ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
class SpecialEnergyBarSuisui extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.gav = void 0, this.Rdt = void 0, this.fav = void 0, this.DP_ = !1, this
            .Cav = !1, this._ii = 0, this.pav = 0, this.bst = void 0, this.p2a = 0, this.Nml = !1, this.vav = (
                t, i) => {
                this.Owt(i ? 1 : 0)
            }, this.yav = (t, i, s) => {
                this.Sav(this.Mav(i), !1)
            }, this.Eav = (t, i) => {
                this.Iav(i, !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem]
        ]
    }
    OnInitData() {
        this.gav = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(
            ENHANCED_STATE_CONFIG_ID)
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(ENHANCED_STATE_TAG_ID, this.vav), this
            .ListenForTagAddOrRemoveChanged(ULT_STATE_TAG_ID, this.Eav), this.ListenForAttributeChanged(
                ENHANCED_ENERGY_ATTR_ID, this.yav)
    }
    RemoveEvents() {
        super.RemoveEvents(), this.RemoveListenAttributeChanged(ENHANCED_ENERGY_ATTR_ID, this.yav)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.YiC()), t.push(this.Tav()), await Promise.all(t)
    }
    async YiC() {
        this.Rdt = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, this.Rdt.ForceHideBottomLine = !0, this.Rdt
            .InitData(this.RoleData, this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    async Tav() {
        this.gav && (this.fav = new SpecialEnergyBarSuisuiEnhancedStateSlot_1
            .SpecialEnergyBarSuisuiEnhancedStateSlot, this.fav.ForceHideBottomLine = !0, this.fav.InitData(
                this.RoleData, this.gav, !0), await this.fav.InitByActorAsync(this.GetItem(3)
                .GetOwner()))
    }
    OnStart() {
        this.InitTweenAnim(4), this.InitTweenAnim(5), this.InitTweenAnim(6), this.InitTweenAnim(7), this
            .InitTweenAnim(8), this.InitTweenAnim(9), this.InitTweenAnim(10), this.InitTweenAnim(11), this
            .InitTweenAnim(12), this.InitTweenAnim(13), this.InitTweenAnim(14), this.InitTweenAnim(15), this
            .InitTweenAnim(16), this.InitTweenAnim(17), this.GetItem(2)
            ?.SetAlpha(1), this._Oe(!0)
    }
    ClearAllTweenAnim() {
        this.StopTweenAnim(17), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged() {
        this.kBf(!1)
    }
    _Oe(t = !1) {
        var i = this.TagComponent?.HasTag(ENHANCED_STATE_TAG_ID) ?? !1;
        this.Owt(i ? 1 : 0, t)
    }
    ktl(t = !1) {
        1 === this._ii ? this.Rav(t) : this.kBf(t)
    }
    Rav(t = !1) {
        var i = this.AttributeComponent?.GetCurrentValue(ENHANCED_ENERGY_ATTR_ID) ?? 0;
        this.Sav(this.Mav(i), t)
    }
    Lav(t = !1) {
        var i = this.TagComponent?.HasTag(ULT_STATE_TAG_ID) ?? !1;
        this.Iav(i, t)
    }
    Mav(t) {
        var i = this.AttributeComponent?.GetCurrentValue(ENHANCED_ENERGY_MAX_ATTR_ID) ?? 0;
        return i <= 0 ? 0 : 1 <= (t = t / i) ? 3 : 2 / 3 <= t ? 2 : 1 / 3 <= t ? 1 : 0
    }
    Owt(t, i = !1) {
        this._ii === t && !i || (this._ii = t, 1 === this._ii ? (this.StopTweenAnim(5), this.PlayTweenAnim(4)) :
                (this.StopTweenAnim(4), this.PlayTweenAnim(5), this.bMc(!1)), this.ktl(!0), 1 !== this._ii) ||
            this.Lav(!0)
    }
    kBf(t = !1) {
        var i = 1 <= this.PercentMachine.GetCurPercent();
        this.DP_ === i && !t || ((this.DP_ = i) ? (this.StopTweenAnim(7), this.PlayTweenAnim(6)) : (this
            .StopTweenAnim(6), this.PlayTweenAnim(7)))
    }
    Sav(t, i = !1) {
        if (this.pav !== t || i) switch (this.pav = t) {
            case 0:
                this.PlayTweenAnim(8);
                break;
            case 1:
                this.PlayTweenAnim(9), i || this.PlayTweenAnim(12);
                break;
            case 2:
                this.PlayTweenAnim(10), i || this.PlayTweenAnim(13);
                break;
            case 3:
                this.PlayTweenAnim(11), i || this.PlayTweenAnim(14)
        }
    }
    Iav(t, i = !1) {
        this.Cav === t && !i || ((this.Cav = t) ? (this.StopTweenAnim(16), this.PlayTweenAnim(15)) : (this
            .StopTweenAnim(15), this.PlayTweenAnim(16)))
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t), this.fav?.Tick(t), 0 !== this._ii && (this.bst && this.BuffComponent
            ?.GetBuffByHandle(this.p2a) || this.tst(), this.bst) ? this.bMc(this.bst.GetRemainDuration() <
            this.gav.ExtraFloatParams[0]) : this.bMc(!1)
    }
    tst() {
        this.gav?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.gav.BuffId), this.p2a = this.bst
            ?.Handle ?? 0) : (this.bst = void 0, this.p2a = 0)
    }
    bMc(t) {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(17) : (this.StopTweenAnim(17), this.GetItem(2)
            ?.SetAlpha(1)))
    }
}
exports.SpecialEnergyBarSuisui = SpecialEnergyBarSuisui;
//# sourceMappingURL=SpecialEnergyBarSuisui.js.map
