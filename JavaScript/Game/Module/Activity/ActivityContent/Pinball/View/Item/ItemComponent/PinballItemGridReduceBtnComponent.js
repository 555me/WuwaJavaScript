"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridReduceBtnComponent = void 0;
const UE = require("ue");
LongPressButtonItem_1 = require("../../../../../../Common/Button/LongPressButtonItem");
PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridReduceBtnComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase
{

    constructor()
    {

        super(...arguments);
        this.oft = void 0;
        this.Dwt = void 0;
        this.Rwt = void 0;
        this.Awt = t =>
        {

            this.Rwt && this.Rwt(t)
        };
        this.Pwt = () =>
        {

            this.oft && this.oft()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.Pwt]]
    }
    OnStart()
    {

        this.Dwt = new LongPressButtonItem_1.LongPressButtonItem;
        this.Dwt.Initialize(this.GetButton(0); this.Awt)
    }
    OnGetResourceId()
    {

        return "UiItem_ItemBaseChoose"
    }
    OnRefresh(t)
    {

        this.SetActive(t)
    }
    BindReduceButtonCallback(t)
    {

        this.oft = t
    }
    UnBindReduceButtonCallback()
    {

        this.oft = void 0
    }
    BindLongPressCallback(t)
    {

        this.Rwt = t
    }
    UnBindLongPressCallback()
    {

        this.Rwt = void 0;
        this.Dwt.Deactivate()
    }
}
exports.PinballItemGridReduceBtnComponent = PinballItemGridReduceBtnComponent;
//# sourceMappingURL=PinballItemGridReduceBtnComponent.js.map
