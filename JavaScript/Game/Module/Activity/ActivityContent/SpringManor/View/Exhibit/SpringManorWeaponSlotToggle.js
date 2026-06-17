"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorWeaponSlotToggle = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
class SpringManorWeaponSlotToggle extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.wVi = -1;
        this.q6e = void 0;
        this.Wmg = 0;
        this.$pt = void 0;
        this.hxg = void 0;
        this.Qmg = () =>
        {

            this.wVi < 0 || this.q6e?.(this.wVi)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Qmg]]
    }
    async OnBeforeStartAsync()
    {

        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {

        this.$pt?.Clear();
        this.$pt = void 0
    }
    Setup(e, t)
    {

        this.wVi = e;
        this.q6e = t
    }
    SetSelected(e)
    {

        var t = this.GetExtendToggle(0);
        t && t.SetToggleStateForce(e ? 1 : 0, !1)
    }
    SetWeaponItemId(e)
    {

        this.Wmg = e;
        this.Kmg()
    }
    GetWeaponItemId()
    {

        return this.Wmg
    }
    Kmg()
    {

        var e = 0 !== this.Wmg;
        void 0 !== this.hxg && this.$pt && (!this.hxg && e ? this.$pt.PlaySequence("Assembled") : this.hxg && !e && this.$pt.PlaySequence("Unassembled"));
        this.hxg = e;
        this.GetItem(1)?.SetUIActive(!e);
        this.GetItem(2)?.SetUIActive(e)
    }
}
exports.SpringManorWeaponSlotToggle = SpringManorWeaponSlotToggle;
//# sourceMappingURL=SpringManorWeaponSlotToggle.js.map
