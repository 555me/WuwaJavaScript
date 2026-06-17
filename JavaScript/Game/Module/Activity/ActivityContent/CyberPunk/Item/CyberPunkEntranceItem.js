"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkEntranceItem = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class CyberPunkEntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NTt = void 0, this.wKp = void 0, this.vtv = [], this.ytv = new Map, this
            .RS = !1, this.yUe = !1, this.Mne = 0, this.nqe = () => {
                this.RS ? this.wKp?.() : this.NTt?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    OnBeforeDestroy() {
        for (const t of this.vtv) RedDotController_1.RedDotController.UnBindGivenUi(t, this.GetItem(5));
        this.vtv.length = 0, this.ytv.clear()
    }
    SetOnClick(t) {
        this.NTt = t
    }
    SetOnLockClick(t) {
        this.wKp = t
    }
    SetConfig(t) {
        this.Mne = t.Id
    }
    GetConfigId() {
        return this.Mne
    }
    SetLocked(t) {
        this.RS = t, this.GetItem(1)
            ?.SetUIActive(t), this.bKp()
    }
    SetNumText(i) {
        var s = this.GetText(4);
        if (s) {
            var e = i.split("/");
            if (2 !== e.length) s.SetText(i);
            else {
                var i = e[0],
                    e = e[1],
                    h = parseInt(i, 10),
                    o = parseInt(e, 10);
                let t = "fefe22";
                0 === h ? t = "ffffff" : h === o && (t = "29ff98", this.SetFinished(!0));
                h = `<color=#${t}>${i}</color>/` + e;
                s.SetText(h)
            }
        }
    }
    SetFinished(t) {
        this.yUe = t, this.bKp()
    }
    Refresh(t, i) {
        this.SetLocked(t), this.SetNumText(i)
    }
    BindRedDot(i) {
        this.vtv.includes(i) || (this.vtv.push(i), this.ytv.set(i, !1), RedDotController_1.RedDotController
            .BindRedDot(i, this.GetItem(5), t => {
                this.ytv.set(i, t), this.Stv()
            }))
    }
    Stv() {
        let t = !1;
        for (const i of this.ytv.values())
            if (i) {
                t = !0;
                break
            } this.GetItem(5)
            ?.SetUIActive(t)
    }
    bKp() {
        this.RS ? (this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1)) : this.yUe ? (this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!0), this.GetItem(3)
            ?.SetUIActive(!0)) : (this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!0), this.GetItem(3)
            ?.SetUIActive(!1))
    }
}
exports.CyberPunkEntranceItem = CyberPunkEntranceItem;
//# sourceMappingURL=CyberPunkEntranceItem.js.map
