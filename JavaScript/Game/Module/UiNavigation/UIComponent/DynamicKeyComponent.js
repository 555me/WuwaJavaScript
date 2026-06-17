"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DynamicKeyComponent = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
IconKeyComponent_1 = require("../KeyComponent/IconKeyComponent");
class DynamicKeyComponent extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.HEe = "";
        this._qo = !1;
        this.CurComponent = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.GetText(0).SetText("+");
        this.CurComponent = new IconKeyComponent_1.IconKeyComponent;
        this.CurComponent.SetIsNeedLongPress(this._qo);
        this.CurComponent.SetKeyName(this.HEe);
        var e = this.GetItem(1);
        await this.CurComponent.CreateThenShowByActorAsync(e.GetOwner())
    }
    SetKeyName(e)
    {

        this.HEe = e
    }
    SetIsNeedLongPress(e)
    {

        this._qo = e
    }
    RefreshKeyIcon(e)
    {

        this.CurComponent.RefreshKeyIcon(e)
    }
    RefreshNameText(e)
    {

        this.CurComponent.RefreshNameText(e)
    }
    RefreshPcAndGamepad()
    {

        this.CurComponent.RefreshPcAndGamepad()
    }
    SetNameText(e)
    {

        this.CurComponent.SetNameText(e)
    }
    SetLongPressState(e)
    {

        this.CurComponent.SetLongPressState(e)
    }
    SetLongPressItemAlpha(e)
    {

        this.CurComponent.SetLongPressItemAlpha(e)
    }
}
exports.DynamicKeyComponent = DynamicKeyComponent;
//# sourceMappingURL=DynamicKeyComponent.js.map
