"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantLockTipItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class GiantLockTipItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$3y = void 0;
        this.pcr = () =>
        {
            this.$3y?.()
        }
    }
    async Init(e)
    {
        await this.CreateByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.pcr]]
    }
    SetHelpCallback(e)
    {
        this.$3y = e
    }
    SetTipText(e)
    {
        e.length <= 0 || this.GetText(1)?.SetText(e)
    }
}
exports.GiantLockTipItem = GiantLockTipItem;
//# sourceMappingURL=GiantLockTipItem.js.map
