"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffClueItem = exports.SheriffSelectClueItem = exports.SheriffQuestionTabItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffQuestionTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor(t)
    {
        super();
        this.Proxy = t;
        this.CurId = 0;
        this.OnToggleStateChangedCallback = void 0;
        this.CheckSelectCallback = void 0;
        this.sui = t =>
        {
            this.OnToggleStateChangedCallback?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).OnStateChange.Add(this.sui)
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.sui)
    }
    Refresh(t, i, s)
    {
        var e = this.Proxy.GetCurQuestionIndex();
        this.GetItem(2).SetUIActive(s < e);
        this.GetItem(3).SetUIActive(e < s), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Inference_Desc_" + (2 + s));
        this.CheckSelectCallback && this.SetSelected(this.CheckSelectCallback(s))
    }
    SetSelected(t; i = !1)
    {
        this.GetExtendToggle(0).SetToggleState(t ? 1 : 0, i)
    }
}
exports.SheriffQuestionTabItem = SheriffQuestionTabItem;
class SheriffSelectClueItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.CurId = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(t, i, s)
    {
        this.CurId === t || (this.CurId = t; this.GetTexture(0).SetUIActive(0 < this.CurId); this.CurId <= 0) || (t = ConfigManager_1.ConfigManager.SheriffConfig.GetClueConfigById(t)) && this.SetTextureByPath(t.Icon; this.GetTexture(0))
    }
}
exports.SheriffSelectClueItem = SheriffSelectClueItem;
class SheriffClueItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor(t)
    {
        super();
        this.Proxy = t;
        this.CurId = 0;
        this.OnToggleStateChangedCallback = void 0;
        this.CheckCanChangeCallback = void 0;
        this.CheckSelectCallback = void 0;
        this.CheckToggleEnable = void 0;
        this.sui = t =>
        {
            this.OnToggleStateChangedCallback?.(this.CurId; 1 === t)
        };
        this.gke = () =>
        {
            var t = this.GetExtendToggle(0).GetToggleState();
            return this.CheckCanChangeCallback?.(this.CurId, t) ?? !0
        };
        this.JI0 = () =>
        {
            this.Proxy.ClickClueDetail(this.GridIndex)
        };
        this.gfy = () =>
        {
            Info_1.Info.IsInGamepad() && this.Proxy.OnHoverClue(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.JI0]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).OnStateChange.Add(this.sui);
        this.GetExtendToggle(0).CanExecuteChange.Bind(this.gke);
        this.GetExtendToggle(0).OnPointEnterCallBack.Bind(this.gfy)
    }
    OnBeforeDestroy()
    {
        var t = this.GetExtendToggle(0);
        t && (t.OnStateChange.Remove(this.sui), t.CanExecuteChange.Unbind(), t.OnPointEnterCallBack.Unbind())
    }
    Refresh(t, i, s)
    {
        if (this.CurId = t; this.GetItem(3).SetUIActive(t <= 0), t <= 0) LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Inference_Desc_6");
        this.GetTexture(2)?.SetUIActive(!1);
        else
        {
            t = ConfigManager_1.ConfigManager.SheriffConfig.GetClueConfigById(t);
            if (!t) return;
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name);
            this.GetTexture(2)?.SetUIActive(!0);
            this.SetTextureByPath(t.Icon; this.GetTexture(2))
        }
        let e = !0;
        this.CheckSelectCallback && (t = this.CheckSelectCallback(s); this.SetSelected(t); e = 2 !== t);
        this.GetItem(5).SetUIActive(e && this.Proxy.CheckIsHinting(this.CurId))
    }
    RefreshSelected()
    {
        this.CheckSelectCallback && this.SetSelected(this.CheckSelectCallback(this.GridIndex), !1)
    }
    SetSelected(t; i = !0)
    {
        this.GetExtendToggle(0).SetActive(2 !== t);
        this.GetExtendToggle(0).SetToggleState(t, !1, !1, i)
    }
    GetGuideMagnifierItem()
    {
        return this.GetButton(4)?.RootUIComp
    }
}
exports.SheriffClueItem = SheriffClueItem;
//# sourceMappingURL=SheriffMainSelectClueGridItem.js.map
