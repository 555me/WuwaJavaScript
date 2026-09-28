"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemTipsDescItem = exports.EDescComponent = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
var EDescComponent = exports.EDescComponent || (exports.EDescComponent = {});
EDescComponent[EDescComponent.TxtDesc = 0] = "TxtDesc";
class DangoBrawlItemTipsDescItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EDescComponent.TxtDesc, UE.UIText]]
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(EDescComponent.TxtDesc))
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(EDescComponent.TxtDesc))
    }
    Refresh(e, t, r)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EDescComponent.TxtDesc), e.Desc, ...e.DescParams)
    }
}
exports.DangoBrawlItemTipsDescItem = DangoBrawlItemTipsDescItem;
//# sourceMappingURL=DangoBrawlItemTipsDescItem.js.map
