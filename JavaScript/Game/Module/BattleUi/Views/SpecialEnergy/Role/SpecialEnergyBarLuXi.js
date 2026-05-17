"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarLuXi = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarPercentMachine_1 = require("../SpecialEnergyBarPercentMachine"),
    SpecialEnergyBarLuXiSlot_1 = require("./SpecialEnergyBarLuXiSlot"),
    RED_CONFIG_ID = 151101,
    LINE_FLOW_DENSITY_CURVE = "Curve_LIneFlow01_Luxi",
    LINE_FLOW_INTENSITY_CURVE = "Curve_LIneFlow02_Luxi",
    LINE_FLOW_ANIM_DURATION = 2e3,
    LINE_FLOW_ANIM_TRIGGER_INTERVAL = 2e3,
    normalActivateTag = -1648719323,
    normalActivateTag2 = 482561010,
    redOverclockTag = 897502123,
    redWeakTag = 760549065;
class SpecialEnergyBarLuXi extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.fXp = void 0, this.CXp = void 0, this.pMc = void 0, this.pXp = !1, this.VYp = !1, this.vXp = !1, this.yXp = !1, this.b0n = !1, this._ii = 0, this.SXp = !1, this.MXp = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachinePro, this.EXp = FNameUtil_1.FNameUtil.GetDynamicFName("密度U"), this.IXp = FNameUtil_1.FNameUtil.GetDynamicFName("强度U"), this.TXp = void 0, this.RXp = void 0, this.LXp = LINE_FLOW_ANIM_DURATION, this.wXp = LINE_FLOW_ANIM_TRIGGER_INTERVAL, this.bXp = 0, this.PXp = (t, i) => {
            this.pXp = i, this.b0n = !0
        }, this.HYp = (t, i) => {
            this.VYp = i, this.b0n = !0
        }, this.AXp = (t, i) => {
            this.vXp = i, this.b0n = !0
        }, this.UXp = (t, i) => {
            this.yXp = i, this.b0n = !0
        }, this.DXp = (t, i, s) => {
            this.OnWeakAttributeChanged()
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
            [7, UE.UISprite],
            [8, UE.UITexture],
            [9, UE.UINiagara],
            [10, UE.UINiagara],
            [11, UE.UIItem],
            [12, UE.UINiagara],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ]
    }
    OnInitData() {
        this.fXp = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(RED_CONFIG_ID)
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(normalActivateTag, this.PXp), this.ListenForTagAddOrRemoveChanged(normalActivateTag2, this.HYp), this.ListenForTagAddOrRemoveChanged(redOverclockTag, this.AXp), this.ListenForTagAddOrRemoveChanged(redWeakTag, this.UXp), this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2, this.DXp), this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max, this.DXp)
    }
    RemoveEvents() {
        this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2, this.DXp), this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max, this.DXp)
    }
    OnWeakAttributeChanged() {
        if (this.AttributeComponent) {
            var i = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2),
                s = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max);
            let t = 0 < s ? i / s : 0;
            this.MXp.SetTargetPercent(t), this.OnWeakPercentChanged()
        }
    }
    OnWeakPercentChanged() {
        var t = this.MXp.GetCurPercent();
        this.GetSprite(7)?.SetFillAmount(t)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.CXp = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot, this.CXp.InitData(this.RoleData, this.fXp), this.CXp.ForbidFullEffect = !0, this.CXp.ForceHideBottomLine = !0, await this.CXp.InitByActorAsync(this.GetItem(6).GetOwner()), this.pMc = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot, this.pMc.InitData(this.RoleData, this.Config), this.pMc.ForceHideBottomLine = !0, await this.pMc.InitByActorAsync(this.GetItem(4).GetOwner())
    }
    OnStart() {
        this.MXp.Duration = 1e3 * this.fXp.ExtraFloatParams[0], this.TXp = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_DENSITY_CURVE), UE.CurveFloat), this.RXp = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_INTENSITY_CURVE), UE.CurveFloat), this.InitTweenAnim(13), this.InitTweenAnim(14), this.InitTweenAnim(15), this.InitTweenAnim(16), this.bXp = this.PercentMachine.GetCurPercent(), this.xXp(0), this.pXp = this.TagComponent?.HasTag(normalActivateTag) ?? !1, this.VYp = this.TagComponent?.HasTag(normalActivateTag2) ?? !1, this.vXp = this.TagComponent?.HasTag(redOverclockTag) ?? !1, this.yXp = this.TagComponent?.HasTag(redWeakTag) ?? !1, this._Oe(!0), this.OnWeakAttributeChanged()
    }
    OnBarPercentChanged() {
        super.OnBarPercentChanged();
        var t = this.PercentMachine.GetCurPercent(),
            i = t > this.bXp,
            s = 1 <= t;
        this.SXp !== s && (this.SXp = s, this.jYp(), this.BXp(), this.kXp(), 0 === this._ii) && this.PlayTweenAnim(14), 1 === this._ii && i && !this.SXp && this.qXp(), this.bXp = t
    }
    _Oe(t = !1) {
        this.yXp ? this.Owt(3, t) : this.vXp ? this.Owt(2, t) : this.pXp || this.VYp ? this.Owt(1, t) : this.Owt(0, t)
    }
    Owt(t, i = !1) {
        if (t !== this._ii || i) {
            var s = this._ii;
            switch (this._ii = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "露西能量条改变状态", ["state", t]), this._ii) {
                case 0:
                    this.GetItem(0)?.SetUIActive(!0), this.GetItem(5)?.SetUIActive(!1), this.GetItem(3)?.SetUIActive(!1), this.jYp(), this.BXp(), i || 0 !== s && 1 !== s && this.PlayTweenAnim(16);
                    break;
                case 1:
                    this.GetItem(0)?.SetUIActive(!0), this.GetItem(5)?.SetUIActive(!1), this.GetItem(3)?.SetUIActive(!0), this.jYp(), this.BXp(), i || (0 !== s && 1 !== s && this.PlayTweenAnim(16), this.PlayTweenAnim(14), this.qXp());
                    break;
                case 2:
                    this.GetItem(0)?.SetUIActive(!1), this.GetItem(5)?.SetUIActive(!0), this.GetItem(11)?.SetUIActive(!0), this.GetUiNiagara(12)?.SetUIActive(!1), this.kXp(), i || 2 !== s && 3 !== s && this.PlayTweenAnim(15);
                    break;
                case 3:
                    this.GetItem(0)?.SetUIActive(!1), this.GetItem(5)?.SetUIActive(!0), this.GetItem(11)?.SetUIActive(!1), this.GetUiNiagara(12)?.SetUIActive(!0), this.GetUiNiagara(9)?.SetUIActive(!1), i || 2 !== s && 3 !== s && this.PlayTweenAnim(15)
            }
        }
    }
    BXp() {
        let t = !1;
        0 === this._ii ? t = this.SXp : 1 === this._ii && (t = !0), this.GetItem(2)?.SetUIActive(t), this.pMc?.SetColorState(t ? 1 : 0)
    }
    jYp() {
        var t = 1 === this._ii && !this.SXp;
        this.GetTexture(8)?.SetUIActive(t)
    }
    kXp() {
        this.GetUiNiagara(9)?.SetUIActive(2 === this._ii && this.SXp)
    }
    qXp() {
        this.wXp < LINE_FLOW_ANIM_TRIGGER_INTERVAL || (this.wXp = 0, this.LXp = 0, this.xXp(0), this.PlayTweenAnim(13))
    }
    xXp(t) {
        var i, s = this.GetTexture(8);
        s && (i = this.TXp?.GetFloatValue(t = t / 1e3) ?? 0, t = this.RXp?.GetFloatValue(t) ?? 0, s.SetCustomMaterialScalarParameter(this.EXp, i), s.SetCustomMaterialScalarParameter(this.IXp, t))
    }
    Tick(t) {
        super.Tick(t), this.CXp?.Tick(t), this.pMc?.Tick(t), this.b0n && (this._Oe(), this.b0n = !1), this.MXp.Update(t) && this.OnWeakPercentChanged(), this.wXp < LINE_FLOW_ANIM_TRIGGER_INTERVAL && (this.wXp = Math.min(this.wXp + t, LINE_FLOW_ANIM_TRIGGER_INTERVAL)), this.LXp < LINE_FLOW_ANIM_DURATION && (this.LXp = Math.min(this.LXp + t, LINE_FLOW_ANIM_DURATION), this.xXp(this.LXp))
    }
}
exports.SpecialEnergyBarLuXi = SpecialEnergyBarLuXi;
//# sourceMappingURL=SpecialEnergyBarLuXi.js.map