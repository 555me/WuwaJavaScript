"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeUnlockView = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class RoverlikeTalentTreeUnlockView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.I5t]]
    }
    OnStart()
    {
        var e = this.OpenParam;
        e?.DescTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.DescTextId, ...e.DescParams)
    }
}
exports.RoverlikeTalentTreeUnlockView = RoverlikeTalentTreeUnlockView;
//# sourceMappingURL=RoverlikeTalentTreeUnlockView.js.map
