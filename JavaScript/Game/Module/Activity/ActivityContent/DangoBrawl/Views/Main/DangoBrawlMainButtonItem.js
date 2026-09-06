"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMainButtonItem = exports.EComponentDefine = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
var EComponentDefine;
! function (e)
{
    e[e.TxtProgress = 0] = "TxtProgress";
    e[e.RedDot = 1] = "RedDot";
    e[e.Btn = 2] = "Btn"
}(EComponentDefine = exports.EComponentDefine || (exports.EComponentDefine = {}));
class DangoBrawlMainButtonItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.QUc = () =>
        {};
        this.eTt = () =>
        {
            this.QUc()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EComponentDefine.Btn, UE.UIButtonComponent], [EComponentDefine.TxtProgress, UE.UIText], [EComponentDefine.RedDot, UE.UIItem]];
        this.BtnBindInfo = [[EComponentDefine.Btn;
this.eTt]]
    }
    SetOnClick(e)
    {
        this.QUc = e
    }
    SetProgressText(e, ...t)
    {
        0 === t.length ? this.GetText(EComponentDefine.TxtProgress)?.SetText(e) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EComponentDefine.TxtProgress), e, ...t)
    }
    SetRedDotVisible(e)
    {
        this.GetItem(EComponentDefine.RedDot)?.SetUIActive(e)
    }
    BindRedDot(e; t = 0)
    {}
    UnBindRedDot()
    {}
}
exports.DangoBrawlMainButtonItem = DangoBrawlMainButtonItem;
//# sourceMappingURL=DangoBrawlMainButtonItem.js.map
