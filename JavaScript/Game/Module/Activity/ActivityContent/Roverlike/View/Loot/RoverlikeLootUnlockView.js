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
        this.Joy = void 0;
        this.nAl = void 0;
        this.ULv = () => new RoverlikeLootItem_1.RoverlikeLootItem;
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
        this.Joy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.ULv; this.GetItem(2).GetOwner());
        this.Zoy()
    }
    OnBeforeDestroy()
    {
        var e = this.nAl;
        this.nAl = void 0, e?.()
    }
    Zoy()
    {
        var e = this.VLv();
        this.Joy.RefreshByData(e, void 0, !0)
    }
    VLv()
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
