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
        this.BPv = void 0;
        this.kPv = void 0;
        this.GPv = [];
        this.Dw1 = 0;
        this.wXv = void 0;
        this.bXv = void 0;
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
        this.BPv = this.GetItem(0);
        this.kPv = this.GetText(1);
        this.wXv = this.GetButton(2);
        var e = LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS || LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHT;
        this.BPv?.SetUIActive(e);
        this.GPv = this.OpenParam;
        this.Dw1 = 0;
        this.mGe()
    }
    mGe()
    {
        var e;
        this.Dw1 < this.GPv.length ? (e = this.GPv[this.Dw1], LguiUtil_1.LguiUtil.SetLocalTextNew(this.kPv, e); this.wXv?.SetSelfInteractive(!1); this.bXv = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.wXv?.SetSelfInteractive(!0);
            this.bXv = void 0
        }, 1e3)) : this.CloseMe()
    }
    OnBeforeDestroy()
    {
        this.bXv && (TimerSystem_1.TimerSystem.Remove(this.bXv); this.bXv = void 0)
    }
}
exports.MachineryFactoryTouchMoveView = MachineryFactoryTouchMoveView;
//# sourceMappingURL=MachineryFactoryTouchMoveView.js.map
