"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarQianXiao = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarQianXiaoSlot_1 = require("./SpecialEnergyBarQianXiaoSlot"),
    CURVE_PATH = "/Game/Aki/UI/UIResources/UiFight/Curve/EnergyBar/Qianxiao/GearRollbackCurve.GearRollbackCurve";
class SpecialEnergyBarQianXiao extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.Rdt = void 0, this._ii = 0, this.DGm = !1, this.Nml = !1, this.xOm = .5, this
            .BOm = -1373839165, this.kOm = -1284882786, this.qOm = 1812379303, this.gSf = new UE.Color(255, 133,
                246, 255), this.OOm = (t, i) => {
                this.Owt(i ? 1 : 0, !1)
            }, this.GOm = (t, i) => {
                this.Owt(i ? 2 : 0, !1)
            }, this.FOm = (t, i) => {
                this.NOm(i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UISliderComponent],
            [23, UE.UITexture],
            [24, UE.UITexture]
        ]
    }
    OnInitData() {
        this.AttributeId = 64, this.MaxAttributeId = 63;
        var t = this.Config?.ExtraFloatParams[0];
        t && (this.xOm = t)
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(this.BOm, this.OOm), this
            .ListenForTagAddOrRemoveChanged(this.kOm, this.GOm), this.ListenForTagAddOrRemoveChanged(this.qOm,
                this.FOm)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.Rdt = new SpecialEnergyBarQianXiaoSlot_1.SpecialEnergyBarQianXiaoSlot, this.Rdt.InitData(this
                .RoleData, this.Config), this.Rdt.ForceHideBottomLine = !0, this.Rdt.GlowItem = this.GetItem(
            21), this.Rdt.GlowSlider = this.GetSlider(22), this.Rdt.SetPointItem(this.GetItem(12)), this.Rdt
            .SetGearItem(this.GetItem(11)), await this.NWr(CURVE_PATH), await this.Rdt.InitByActorAsync(this
                .GetItem(1)
                .GetOwner())
    }
    OnStart() {
        this.InitTweenAnim(13), this.InitTweenAnim(14), this.InitTweenAnim(15), this.InitTweenAnim(16), this
            .InitTweenAnim(17), this.InitTweenAnim(18), this.InitTweenAnim(19), this.InitTweenAnim(20), this
            .GetItem(21)
            ?.SetUIActive(!1), this._Oe(!0), this.OnBarPercentChanged()
    }
    ClearAllTweenAnim() {
        this.StopTweenAnim(19), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged() {
        var t = this.PercentMachine.GetCurPercent();
        switch (this._ii) {
            case 0:
                this.GetTexture(4)
                    ?.SetFillAmount(t);
                break;
            case 1:
                this.GetTexture(6)
                    ?.SetFillAmount(t), this.GetTexture(23)
                    ?.SetFillAmount(t), this.GetTexture(24)
                    ?.SetFillAmount(t);
                break;
            case 2:
                this.GetTexture(8)
                    ?.SetFillAmount(t), this.GetTexture(9)
                    ?.SetFillAmount(t)
        }
    }
    OnBeforeHide() {
        this.Rdt?.StopCoolDownState()
    }
    _Oe(t = !1) {
        this.TagComponent?.HasTag(this.kOm) ? this.Owt(2, t) : this.TagComponent?.HasTag(this.BOm) ? this.Owt(1,
            t) : this.Owt(0, t), t && this.TagComponent?.HasTag(this.qOm) && this.NOm(!0)
    }
    Owt(t, i = !1) {
        if (t !== this._ii || i) {
            i = this._ii;
            switch (this._ii = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "千咲能量条改变状态", ["状态",
                    t]), 2 === i && 2 !== t && (this.StopTweenAnim(20), this.PlayTweenAnim(18), this.Rdt
                    ?.SetState(2), this.NOm(!1)), this._ii) {
                case 0:
                    this.GetItem(3)
                        ?.SetUIActive(!0), this.GetItem(5)
                        ?.SetUIActive(!1), this.GetItem(7)
                        ?.SetUIActive(!1), this.PlayTweenAnim(16);
                    break;
                case 1:
                    this.GetItem(3)
                        ?.SetUIActive(!1), this.GetItem(5)
                        ?.SetUIActive(!0), this.GetItem(7)
                        ?.SetUIActive(!1), this.PlayTweenAnim(15);
                    break;
                case 2:
                    this.GetItem(3)
                        ?.SetUIActive(!1), this.GetItem(5)
                        ?.SetUIActive(!1), this.GetItem(7)
                        ?.SetUIActive(!0), this.PlayTweenAnim(17), this.PlayTweenAnim(20), this.Rdt?.SetState(1)
            }
            this.OnBarPercentChanged()
        }
    }
    NOm(t) {
        this.DGm !== t && (t && !this.Rdt?.IsInSlotState(2) ? (this.DGm = !0, this.Rdt?.SetFullEffectEnable(!0),
            this.PlayTweenAnim(13)) : t || 2 === this._ii || (this.DGm = !1, this.Rdt
            ?.SetFullEffectEnable(!1), this.PlayTweenAnim(14)))
    }
    Tick(t) {
        super.Tick(t), this.Rdt?.Tick(t), 1 === this._ii && this.PercentMachine.GetCurPercent() < this.xOm ?
            this.bMc(!0) : this.bMc(!1)
    }
    bMc(t) {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(19) : (this.StopTweenAnim(19), this.GetTexture(6)
            ?.SetColor(this.gSf), this.GetTexture(24)
            ?.SetAlpha(1)))
    }
    async NWr(i) {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            t ? (this.Rdt?.SetGearRollbackCurve(t), s.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("Battle", 67, "千咲能量条曲线加载失败", ["Path", i]), s.SetResult(!1))
        }), s.Promise
    }
}
exports.SpecialEnergyBarQianXiao = SpecialEnergyBarQianXiao;
//# sourceMappingURL=SpecialEnergyBarQianXiao.js.map
