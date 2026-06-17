"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleAttributeTabItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballRoleAttributeTabItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.OnSelectedDelegate = void 0;
        this.weg = () =>
        {

            var e = this.Data?.TabIndex;
            void 0 !== e && this.OnSelectedDelegate?.(e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]];
        this.BtnBindInfo = [[0;
this.weg]]
    }
    Refresh(e)
    {

        this.Data = e;
        this.OnSelectedDelegate = e.OnSelectedDelegate;
        this.RefreshSelectState(!0)
    }
    RefreshSelectState(e)
    {

        var t = this.Data?.IsSelected ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(t, !1, !1, e)
    }
}
exports.PinballRoleAttributeTabItem = PinballRoleAttributeTabItem;
//# sourceMappingURL=PinballRoleAttributeTabItem.js.map
