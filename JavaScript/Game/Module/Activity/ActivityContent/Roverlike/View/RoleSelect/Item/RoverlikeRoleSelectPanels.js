"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeRoleEelmentTagPanel = exports.RoverlikeRoleSelectUnlockPanel = exports.RoverlikeRoleSelectTitlePanel = exports.RoverlikeRoleSelectElementTogglePanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeRoleSelectElementTogglePanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UISprite]]
    }
    SetLocked(e)
    {
        this.GetItem(0)?.SetUIActive(e);
        var t = this.GetTexture(1);
        t = (t && (t.useChangeColor = e); this.GetTexture(2));
        t = (t && (t.useChangeColor = e); this.GetTexture(3));
        t = (t && (t.useChangeColor = e); this.GetTexture(4));
        t = (t && (t.useChangeColor = e); this.GetSprite(5));
        t && (t.useChangeColor = e)
    }
}
exports.RoverlikeRoleSelectElementTogglePanel = RoverlikeRoleSelectElementTogglePanel;
class RoverlikeRoleSelectTitlePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.aly = void 0;
        this.hly = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.aly = new RoverlikeRoleEelmentTagPanel;
        this.hly = new RoverlikeRoleEelmentTagPanel, await Promise.all([this.aly.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.hly.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())])
    }
    OnBeforeDestroy()
    {
        this.aly = void 0;
        this.hly = void 0
    }
    RefreshElement(e, t)
    {
        this.GetSprite(1)?.SetUIActive(e);
        this.GetSprite(2)?.SetUIActive(!e);
        var i = this.GetText(0);
        i = (i && (t?.Element ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Element) : i.SetText(""); 1 === t.Id ? i.useChangeColor = !1 : i.useChangeColor = !0), t ? Array.from(t.Tag.entries()) : []);
        t = e ? this.aly : this.hly;
        s = e ? this.hly : this.aly;
        this.lly(t, i[0]);
        this.lly(s, i[1]);
        this.GetItem(3)?.SetUIActive(e);
        this.GetItem(4)?.SetUIActive(!e)
    }
    lly(e, t)
    {
        e && (t ? (e.SetActive(!0), e.Refresh(t[0], t[1])) : e.SetActive(!1))
    }
}
exports.RoverlikeRoleSelectTitlePanel = RoverlikeRoleSelectTitlePanel;
class RoverlikeRoleSelectUnlockPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Xqv = void 0;
        this.GGt = () =>
        {
            this.Xqv?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.GGt]]
    }
    SetFunctionCallback(e)
    {
        this.Xqv = e
    }
    SetFunctionButtonActive(e)
    {
        (this.GetButton(2)?.GetOwner())?.GetUIItem()?.SetUIActive(e)
    }
    RefreshUnlockDesc(e)
    {
        var t = this.GetText(1);
        t && (e ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, e) : t.SetText(""))
    }
}
exports.RoverlikeRoleSelectUnlockPanel = RoverlikeRoleSelectUnlockPanel;
class RoverlikeRoleEelmentTagPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIText]]
    }
    Refresh(e, t)
    {
        var i = this.GetSprite(1);
        e = (this.TrySetSpriteByPath(e, i, !1); this.GetText(2));
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, t)
    }
    SetTagBgColor(e)
    {
        this.GetSprite(0)?.SetColor(e)
    }
}
exports.RoverlikeRoleEelmentTagPanel = RoverlikeRoleEelmentTagPanel;
//# sourceMappingURL=RoverlikeRoleSelectPanels.js.map
