"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootUnlockView = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
RoverlikeLootGainEntry_1 = require("../../Data/RoverlikeLootGainEntry");
RoverlikeLootItem_1 = require("./Item/RoverlikeLootItem");
class RoverlikeLootUnlockView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Cky = void 0;
        this.nAl = void 0;
        this.vxv = () => new RoverlikeLootItem_1.RoverlikeLootItem;
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    get pDe()
    {
        return this.OpenParam
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.I5t]]
    }
    OnStart()
    {
        this.nAl = this.pDe?.OnClosed;
        this.Cky = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.vxv; this.GetItem(2).GetOwner());
        this.pky()
    }
    OnBeforeDestroy()
    {
        var e = this.nAl;
        this.nAl = void 0, e?.()
    }
    pky()
    {
        var e = this.bxv();
        this.Cky.RefreshByData(e, void 0, !0)
    }
    bxv()
    {
        var e = [];
        for (const i of this.pDe?.Loots ?? [])
        {
            var t = new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(i);
            t.Unlock = !0, e.push(t)
        }
        return e
    }
}
exports.RoverlikeLootUnlockView = RoverlikeLootUnlockView;
//# sourceMappingURL=RoverlikeLootUnlockView.js.map
