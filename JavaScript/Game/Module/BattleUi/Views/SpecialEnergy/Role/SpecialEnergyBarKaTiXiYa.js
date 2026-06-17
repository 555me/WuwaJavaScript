"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarKaTiXiYa = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarKaTiXiYaAdultSlot_1 = require("./SpecialEnergyBarKaTiXiYaAdultSlot"),
    SpecialEnergyBarKaTiXiYaSlot_1 = require("./SpecialEnergyBarKaTiXiYaSlot"),
    SpecialEnergyBarKaTiXiYaStar_1 = require("./SpecialEnergyBarKaTiXiYaStar"),
    ULTRA_CONFIG_ID = 140901,
    ANIM_DURATION = 500;
class SpecialEnergyBarKaTiXiYa extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.yIu = void 0, this.SIu = void 0, this.MIu = void 0, this.FA_ = [], this
            .EIu = !1, this.IIu = !1, this.rxu = !1, this.ac = 0, this.Gtr = 0, this.TIu = 0, this.bst = void 0,
            this.p2a = 0, this.Nml = !1, this.bIu = !1, this.Zyn = (i, t) => {
                this.RIu(t)
            }, this.wIu = (i, t) => {
                this.LIu(t)
            }, this.oxu = (i, t) => {
                this.nxu(t)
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
        this.yIu = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(
                ULTRA_CONFIG_ID), this.AttributeId = this.yIu.AttributeId, this.MaxAttributeId = this.yIu
            .MaxAttributeId
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(1907158625, this.Zyn), this
            .ListenForTagAddOrRemoveChanged(328684835, this.wIu), this.ListenForTagAddOrRemoveChanged(
                1623495273, this.oxu)
    }
    async OnBeforeStartAsync() {
        var i = [];
        i.push(this.InitBarItem()), await Promise.all(i)
    }
    async InitBarItem() {
        this.SIu = new SpecialEnergyBarKaTiXiYaSlot_1.SpecialEnergyBarKaTiXiYaSlot, this.SIu.InitData(this
                .RoleData, this.Config), this.SIu.UiKeyItem = this.GetItem(6), await this.SIu.InitByActorAsync(
                this.GetItem(0)
                .GetOwner()), this.MIu = new SpecialEnergyBarKaTiXiYaAdultSlot_1
            .SpecialEnergyBarKaTiXiYaAdultSlot, this.MIu.InitData(this.RoleData, this.yIu), this.MIu
            .ForceHideBottomLine = !0, await this.MIu.InitByActorAsync(this.GetItem(3)
                .GetOwner());
        var i = new SpecialEnergyBarKaTiXiYaStar_1.SpecialEnergyBarKaTiXiYaStar,
            i = (await i.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.FA_.push(i), new SpecialEnergyBarKaTiXiYaStar_1
                .SpecialEnergyBarKaTiXiYaStar);
        await i.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner()), this.FA_.push(i)
    }
    OnStart() {
        this.InitTweenAnim(7), this.InitTweenAnim(8), this.InitTweenAnim(9), this.InitTweenAnim(10), this
            .InitTweenAnim(11), this.InitTweenAnim(12), this.InitTweenAnim(13), this.InitTweenAnim(14), this
            .InitTweenAnim(15), this.InitTweenAnim(16), this.GetItem(0)
            ?.SetAlpha(1), this.GetItem(1)
            ?.SetAlpha(1), this.GetItem(17)
            ?.SetAlpha(1), this.GetItem(2)
            ?.SetAlpha(1), this.RIu(this.TagComponent?.HasTag(1907158625) ?? !1, !0), this.LIu(this.TagComponent
                ?.HasTag(328684835) ?? !1, !0), this.nxu(this.TagComponent?.HasTag(1623495273) ?? !1, !0), this
            ._Oe(!0)
    }
    ClearAllTweenAnim() {
        this.StopTweenAnim(15), super.ClearAllTweenAnim()
    }
    RIu(i, t = !1) {
        i === this.EIu && !t || (this.EIu = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
            "[SpecialEnergyBarKaTiXiYa]卡提希娅凭依状态", ["状态", i]), t) || this._Oe()
    }
    LIu(i, t = !1) {
        i === this.IIu && !t || (this.IIu = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
            "[SpecialEnergyBarKaTiXiYa]卡提希娅大小形态", ["大形态", i]), t) || this._Oe()
    }
    nxu(i, t = !1) {
        i === this.rxu && !t || (this.rxu = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
            "[SpecialEnergyBarKaTiXiYa]卡提希娅大招变身技能期间", ["状态", i]), t) || this._Oe()
    }
    _Oe(i = !1) {
        let t = 0;
        if (this.IIu || this.rxu && this.EIu ? t = 1 : this.EIu && (t = 2), this.ac !== t || i) {
            if (this.ac = t, i) {
                switch (this.ac) {
                    case 0:
                        this.PlayTweenAnim(12);
                        break;
                    case 1:
                        this.PlayTweenAnim(13);
                        break;
                    case 2:
                        this.PlayTweenAnim(14)
                }
                this.Gtr = this.ac
            }
            this.GetItem(6)
                ?.SetUIActive(1 !== this.ac), this.GetItem(0)
                ?.SetUIActive(1 !== this.ac)
        }
    }
    AIu() {
        if (!(this.Gtr === this.ac || Time_1.Time.WorldTime < this.TIu)) {
            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                    "[SpecialEnergyBarKaTiXiYa]卡提希娅播放状态切换动画", ["当前状态", this.ac], ["旧状态", this.Gtr]), this.ac) {
                case 0:
                    1 === this.Gtr ? this.PlayTweenAnim(8) : this.PlayTweenAnim(11);
                    break;
                case 1:
                    0 === this.Gtr ? this.PlayTweenAnim(7) : this.PlayTweenAnim(10);
                    break;
                case 2:
                    0 === this.Gtr ? this.PlayTweenAnim(14) : this.PlayTweenAnim(9)
            }
            this.Gtr = this.ac, this.TIu = Time_1.Time.WorldTime + ANIM_DURATION
        }
    }
    Tick(i) {
        if (super.Tick(i), this.SIu?.Tick(i), this.MIu?.Tick(i), this.AIu(), this.EIu)
            if (this.bst && this.BuffComponent?.GetBuffByHandle(this.p2a) || this.tst(), this.bst) {
                var t = this.bst.GetRemainDuration(),
                    s = Math.ceil(t / this.bst.Duration * SpecialEnergyBarKaTiXiYaStar_1
                        .SpecialEnergyBarKaTiXiYaStar.StarTotalNum);
                this.bMc(this.IIu && t < this.yIu.ExtraFloatParams[0] && s <= 1);
                for (const h of this.FA_) h.SetStarNum(s)
            } else {
                this.bMc(!1);
                for (const a of this.FA_) a.SetStarNum(0)
            }
        else {
            this.bMc(!1);
            for (const e of this.FA_) e.SetStarNum(0)
        }
        for (const r of this.FA_) r.Tick(i)
    }
    tst() {
        this.yIu?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.yIu.BuffId), this.p2a = this.bst
            ?.Handle ?? 0) : (this.bst = void 0, this.p2a = 0)
    }
    bMc(i) {
        this.Nml !== i && ((this.Nml = i) ? this.PlayTweenAnim(15) : (this.StopTweenAnim(15), this.GetItem(17)
            ?.SetAlpha(1), this.GetItem(2)
            ?.SetAlpha(1)))
    }
    OnBarPercentChanged() {
        var i = this.PercentMachine.GetCurPercent();
        this.PIu(1 <= i)
    }
    PIu(i) {
        this.bIu !== i && (this.bIu = i) && 1 === this.ac && this.PlayTweenAnim(16)
    }
}
exports.SpecialEnergyBarKaTiXiYa = SpecialEnergyBarKaTiXiYa;
//# sourceMappingURL=SpecialEnergyBarKaTiXiYa.js.map
