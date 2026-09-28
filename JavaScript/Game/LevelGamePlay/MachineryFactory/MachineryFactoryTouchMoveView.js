"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MachineryFactoryTouchMoveView = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
class MachineryFactoryTouchMoveView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.NOv = void 0;
        this.VOv = void 0;
        this.HOv = [];
        this.Dw1 = 0;
        this.tfy = void 0;
        this.ify = void 0;
        this.Fr = () =>
        {
            this.Dw1++;
            this.mGe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.Fr]]
    }
    OnBeforeShow()
    {
        this.NOv = this.GetItem(0);
        this.VOv = this.GetText(1);
        this.tfy = this.GetButton(2);
        var e = LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS || LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHT;
        this.NOv?.SetUIActive(e);
        this.HOv = this.OpenParam;
        this.Dw1 = 0;
        this.mGe()
    }
    mGe()
    {
        var e;
        this.Dw1 < this.HOv.length ? (e = this.HOv[this.Dw1], LguiUtil_1.LguiUtil.SetLocalTextNew(this.VOv, e); this.tfy?.SetSelfInteractive(!1); this.ify = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.tfy?.SetSelfInteractive(!0);
            this.ify = void 0
        }, 1e3)) : this.CloseMe()
    }
    OnBeforeDestroy()
    {
        this.ify && (TimerSystem_1.TimerSystem.Remove(this.ify); this.ify = void 0)
    }
}
exports.MachineryFactoryTouchMoveView = MachineryFactoryTouchMoveView;
//# sourceMappingURL=MachineryFactoryTouchMoveView.js.map
