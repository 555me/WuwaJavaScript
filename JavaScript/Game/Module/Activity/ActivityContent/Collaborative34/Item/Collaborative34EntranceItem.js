"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Collaborative34EntranceItem = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class Collaborative34EntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NTt = void 0, this.h8p = void 0, this.l4e = void 0, this.RS = !1, this.yUe = !1, this.Mne = 0, this.nqe = () => {
            this.RS ? this.h8p?.() : this.NTt?.()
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
        this.l4e && (RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(5)), this.l4e = void 0)
    }
    SetOnClick(t) {
        this.NTt = t
    }
    SetOnLockClick(t) {
        this.h8p = t
    }
    SetConfig(t) {
        this.Mne = t.Id
    }
    GetConfigId() {
        return this.Mne
    }
    SetLocked(t) {
        this.RS = t, this.GetItem(1)?.SetUIActive(t), this.l8p()
    }
    SetNumText(i) {
        var e = this.GetText(4);
        if (e) {
            var s = i.split("/");
            if (2 !== s.length) e.SetText(i);
            else {
                var i = s[0],
                    s = s[1],
                    h = parseInt(i, 10),
                    o = parseInt(s, 10);
                let t = "fefe22";
                0 === h ? t = "ffffff" : h === o && (t = "fefe22", this.SetFinished(!0));
                h = `<color=#${t}>${i}</color>/` + s;
                e.SetText(h)
            }
        }
    }
    SetFinished(t) {
        this.yUe = t, this.l8p()
    }
    Refresh(t, i, e) {
        this.SetLocked(t), this.SetFinished(i), this.SetNumText(e)
    }
    BindRedDot(t) {
        this.l4e = t, RedDotController_1.RedDotController.BindRedDot(t, this.GetItem(5))
    }
    l8p() {
        this.RS ? (this.GetItem(1)?.SetUIActive(!0), this.GetItem(2)?.SetUIActive(!1), this.GetItem(3)?.SetUIActive(!1)) : this.yUe ? (this.GetItem(1)?.SetUIActive(!1), this.GetItem(2)?.SetUIActive(!0), this.GetItem(3)?.SetUIActive(!0)) : (this.GetItem(1)?.SetUIActive(!1), this.GetItem(2)?.SetUIActive(!0), this.GetItem(3)?.SetUIActive(!1))
    }
}
exports.Collaborative34EntranceItem = Collaborative34EntranceItem;
//# sourceMappingURL=Collaborative34EntranceItem.js.map