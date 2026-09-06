"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFuncButtonItem = exports.EComponentDefine = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
var EComponentDefine;
! function (e)
{
    e[e.RedDot = 0] = "RedDot";
    e[e.Btn = 1] = "Btn"
}(EComponentDefine = exports.EComponentDefine || (exports.EComponentDefine = {}));
class DangoBrawlFuncButtonItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.awi = 0;
        this.QUc = () =>
        {};
        this.eTt = () =>
        {
            this.QUc()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EComponentDefine.RedDot, UE.UIItem], [EComponentDefine.Btn, UE.UIButtonComponent]];
        this.BtnBindInfo = [[EComponentDefine.Btn;
this.eTt]]
    }
    SetOnClick(e)
    {
        this.QUc = e
    }
    SetFunctionId(e)
    {
        this.awi = e
    }
    SetButtonState()
    {
        this.awi <= 0 ? this.SetUiActive(!0) : this.SetUiActive(ModelManager_1.ModelManager.FunctionModel?.IsOpen(this.awi) ?? !1)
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
exports.DangoBrawlFuncButtonItem = DangoBrawlFuncButtonItem;
//# sourceMappingURL=DangoBrawlFuncButtonItem.js.map
