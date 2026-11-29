"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomInteractDetailSpecialContent = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
class PhantomInteractDetailSpecialContent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.lpS = !1;
        this._pS = e =>
        {
            var t = this.GetScrollViewWithScrollbar(4);
            t?.IsValid() && t.TriggerScrollEventManually(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIScrollViewWithScrollbarComponent]]
    }
    OnStart()
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "PhantomDisplay_SpecialSkillTitle")
    }
    Refresh(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.SkillDescription), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.SkillName);
        var t = this.GetTexture(1);
        this.SetTextureByPath(e.SkillPicturePath, t)
    }
    SetScrollListenerActive(e)
    {
        var t;
        Info_1.Info.IsPcPlatform() && this.lpS !== e && (t = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem) && ((this.lpS = e) ? t.OnScrollTriggeredDelegate.Bind(this._pS) : t.OnScrollTriggeredDelegate.Unbind())
    }
}
exports.PhantomInteractDetailSpecialContent = PhantomInteractDetailSpecialContent;
//# sourceMappingURL=PhantomInteractDetailSpecialContent.js.map
