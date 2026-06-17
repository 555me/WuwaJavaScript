"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ClickBtnInsideReleaseComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class ClickBtnInsideReleaseComponent extends HotKeyComponent_1.HotKeyComponent
{

    OnRelease(e)
    {

        ControllerHolder_1.ControllerHolder.UiNavigationNewController.ClickButtonInside(e.BindButtonTag)
    }
    OnRefreshSelfHotKeyState(t)
    {

        var o = this.GetBindButtonTag();
        if (!StringUtils_1.StringUtils.IsEmpty(o))
        {

            t = t.GetFocusListener();
            if (t)
                if (this.IsLinkListener(t.GetOwner()))
                {

                    let e = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetFocusListenerInsideListenerByTag(t, o);
                    e = e || t.GetChildListenerByTag(o);
                    this.SetVisibleMode(2, e?.IsListenerActive() ?? !1)
                }
            else this.SetVisibleMode(2, !1);
            else this.SetVisibleMode(2, !1)
        }
    }
}
exports.ClickBtnInsideReleaseComponent = ClickBtnInsideReleaseComponent;
//# sourceMappingURL=ClickBtnInsideReleaseComponent.js.map
