"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlConfirmBoxView = void 0;
const UE = require("ue");
ConfirmBoxView_1 = require("../../../../../ConfirmBox/New/ConfirmBoxView");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlConfirmBoxView extends ConfirmBoxView_1.ConfirmBoxView
{
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([11, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e = this.GetExtendToggle(6)?.RootUIComp;
        this.GetItem(11)?.SetUIActive(!(e && e.bIsUIActive))
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.ConfirmBoxTitle)
    }
}
exports.DangoBrawlConfirmBoxView = DangoBrawlConfirmBoxView;
//# sourceMappingURL=DangoBrawlConfirmBoxView.js.map
