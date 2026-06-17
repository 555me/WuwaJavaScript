"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarKaTiXiYaSlot = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    normalTagIds = [-365754222, -1911043416, 1499871730],
    collectTagIds = [1020759813, 560609209, 1725788623],
    SLOT_NUM = 3,
    COLLECT_EFFECT_DURATION = 800,
    COLLECT_IN_EFFECT_DURATION = 1e3,
    COLLECT_OUT_EFFECT_DURATION = 500;
class SpecialEnergyBarKaTiXiYaSlot extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.xIu = [], this.UIu = [], this.DIu = [], this.BIu = [], this.kIu = [], this
            .OIu = [0, 0, 0, 0, 0, 0, 0, 0, 0], this.Fdt = !1, this.UiKeyItem = void 0, this.qIu = (t, s) => {
                t = normalTagIds.indexOf(t);
                t < 0 || this.xIu[t] === s || (this.xIu[t] = s, this._Oe(!1), s ? this.FIu(3 + t,
                    COLLECT_IN_EFFECT_DURATION) : this.FIu(6 + t, COLLECT_OUT_EFFECT_DURATION))
            }, this.GIu = (t, s) => {
                t = collectTagIds.indexOf(t);
                t < 0 || this.UIu[t] === s || (this.UIu[t] = s, this._Oe(!1), s && this.FIu(t,
                    COLLECT_EFFECT_DURATION))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UINiagara],
            [4, UE.UINiagara],
            [5, UE.UINiagara],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UINiagara],
            [16, UE.UINiagara],
            [17, UE.UINiagara],
            [18, UE.UINiagara],
            [19, UE.UINiagara],
            [20, UE.UINiagara],
            [21, UE.UINiagara],
            [22, UE.UINiagara],
            [23, UE.UINiagara],
            [24, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.UiKeyItem && await this.InitKeyItem(this.UiKeyItem)
    }
    OnStart() {
        super.OnStart(), this.DIu.push([this.GetItem(0), this.GetItem(1), this.GetItem(2)]), this.DIu.push([this
                .GetUiNiagara(3), this.GetUiNiagara(4), this.GetUiNiagara(5)
            ]), this.DIu.push([this.GetItem(12), this.GetItem(13), this.GetItem(14)]), this.BIu.push([this
                .GetItem(6), this.GetItem(7), this.GetItem(8)
            ]), this.BIu.push([this.GetItem(9), this.GetItem(10), this.GetItem(11)]), this.kIu.push(this
                .GetUiNiagara(15)), this.kIu.push(this.GetUiNiagara(16)), this.kIu.push(this.GetUiNiagara(17)),
            this.kIu.push(this.GetUiNiagara(18)), this.kIu.push(this.GetUiNiagara(20)), this.kIu.push(this
                .GetUiNiagara(22)), this.kIu.push(this.GetUiNiagara(15)), this.kIu.push(this.GetUiNiagara(16)),
            this.kIu.push(this.GetUiNiagara(17)), this._Oe(!0), this.NIu()
    }
    NIu() {
        for (const t of normalTagIds) this.ListenForTagAddOrRemoveChanged(t, this.qIu);
        for (const s of collectTagIds) this.ListenForTagAddOrRemoveChanged(s, this.GIu)
    }
    _Oe(s = !1) {
        if (this.TagComponent) {
            if (s) {
                for (const i of normalTagIds) this.xIu.push(this.TagComponent.HasTag(i));
                for (const E of collectTagIds) this.UIu.push(this.TagComponent.HasTag(E))
            }
            let t = !1,
                h = !0;
            for (let i = 0; i < SLOT_NUM; i++) {
                var e = this.xIu[i];
                let s = 0;
                this.UIu[i] ? s = 2 : e ? (s = 1, t = !0) : h = !1;
                for (let t = 0; t < 3; t++) this.DIu[t][i].SetUIActive(t === s);
                this.BIu[0][i].SetUIActive(0 === s), this.BIu[1][i].SetUIActive(0 !== s)
            }
            this.KeyItem?.RefreshKeyEnable(t, s), this.GetItem(24)
                ?.SetUIActive(h)
        }
    }
    FIu(t, s) {
        var i = this.kIu[t];
        i && (i.SetUIActive(!0), this.OIu[t] = Time_1.Time.Now + s, this.Fdt = !0)
    }
    RefreshVisible() {}
    Tick(t) {
        if (super.Tick(t), this.Fdt) {
            this.Fdt = !1;
            for (let t = 0; t < this.OIu.length; t++) {
                var s = this.OIu[t];
                0 < s && s < Time_1.Time.Now ? (this.kIu[t].SetUIActive(!1), this.OIu[t] = 0) : this.Fdt = !0
            }
        }
    }
}
exports.SpecialEnergyBarKaTiXiYaSlot = SpecialEnergyBarKaTiXiYaSlot;
//# sourceMappingURL=SpecialEnergyBarKaTiXiYaSlot.js.map
