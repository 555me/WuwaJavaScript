"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeConfirmBoxView = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
ConfirmBoxButton_1 = require("../../../../ConfirmBox/New/ConfirmBoxButton");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class MatchThreeConfirmBoxView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Het = [];
        this.Rn0 = [];
        this.Lo = void 0;
        this.wbu = void 0;
        this.j5e = void 0;
        this.hLt = 0;
        this.m2e = () =>
        {
            this.hLt = -1;
            this.oIM()
        };
        this.N8e = t =>
        {
            this.j5e?.(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIExtendToggle], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIText]];
        this.BtnBindInfo = [[1;
this.m2e], [3;
this.N8e]]
    }
    async OnBeforeStartAsync()
    {
        this.Rn0.push(this.GetButton(4));
        this.Rn0.push(this.GetButton(5));
        var t = this.OpenParam;
        i = (this.wbu = t; this.Lo = ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetConfirmBoxConfig(t.ConfigId), StringUtils_1.StringUtils.IsBlank(t.GetTitle()) ? ConfigManager_1.ConfigManager.ConfirmBoxConfig.GetTitle(this.Lo.Title) : t.GetTitle());
        this.GetText(0).SetText(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2); this.Lo.Content, ...t.TextArgs ?? []), await this.GPd();
        this.Mqt()
    }
    OnBeforeShow()
    {
        var t = this.QxM();
        this.GetButton(1)?.RootUIComp.SetUIActive(t);
        this.ChildPopView?.SetBackBtnShowState(t);
        this.ChildPopView?.PopItem.SetMaskResponsibleState(this.Lo.NeedMaskClose);
        this.ChildPopView?.PopItem.OverrideBackBtnCallBack(this.m2e)
    }
    QxM()
    {
        return !(!this.Lo.NeedClose || !this.wbu) && 566 !== this.wbu.ConfigId && 565 !== this.wbu.ConfigId
    }
    OnAfterShow()
    {
        this.wbu.GetAfterShowFunction()?.()
    }
    OnBeforeHide()
    {
        this.LastHide && this.wbu?.BeforePlayCloseFunction?.()
    }
    OnBeforeDestroy()
    {
        this.dbt();
        this.vqt();
        this.wbu?.FunctionMap.get(this.hLt)?.();
        this.wbu?.DestroyFunction?.()
    }
    oIM()
    {
        var t = this.wbu?.CanExecuteCloseFunc;
        t && !t(this.hLt) ? this.wbu?.FunctionMap.get(this.hLt)?.() : this.CloseMe(this.wbu.GetCloseFunction())
    }
    vqt()
    {
        -1 === this.hLt && (this.hLt = 1 === this.Lo?.ButtonText.length || this.wbu.IsEscViewTriggerCallBack ? 1 : 0)
    }
    async GPd()
    {
        if (!(this.Lo.ButtonText.length <= 0))
        {
            var s = [];
            for (let t = 0; i = this.Rn0.length; t < i;
                ++t)
            {
                var e = this.Rn0[t];
                s.push(this.i3e(e.RootUIComp, t, () =>
                {
                    this.hLt = t + 1;
                    this.oIM()
                }))
            }
            this.Het = await Promise.all(s)
        }
    }
    async i3e(t, i, s)
    {
        var e = new ConfirmBoxButton_1.ConfirmBoxButton;
        return await e.CreateByActorAsync(t.GetOwner());
        this.Lo.ButtonText.length > i && (e.SetClickFunction(s), i + 1 === this.Lo.DelayButtonIndex && 0 < this.Lo.DelayTime ? e.SetTimer(this.Lo.ButtonText[i]; this.Lo.DelayTime; this.wbu.CanClickDuringTimer) : (t = this.wbu.GetBtnText(i), StringUtils_1.StringUtils.IsBlank(t) ? e.SetTextById(this.Lo.ButtonText[i]) : e.SetText(t)));
        this.wbu.InteractionMap.has(i) && e.SetBtnCanClick(this.wbu.InteractionMap.get(i));
        this.Lo.ButtonText.length >= i + 1 && await e.ShowAsync(), e
    }
    dbt()
    {
        for (let t = 0; i = this.Het.length; t < i;
            ++t) this.Het[t].Destroy();
        this.Het = []
    }
    Mqt()
    {
        var t;
        i = this.GetExtendToggle(3);
        this.j5e = void 0;
        const s = this.wbu;
        s ? (s.HasToggle || 1 !== this.Lo?.ToggleType || (s.HasToggle = !0; s.ToggleTextKey = "Text_Confirmation_Box_Prompt"; s.SetToggleFunction(t =>
        {
            var i = ModelManager_1.ModelManager.ConfirmBoxModel;
            t ? i?.NotShowAgainSet.add(s.ConfigId) : i?.NotShowAgainSet.delete(s.ConfigId)
        })); t = s.HasToggle && (!StringUtils_1.StringUtils.IsBlank(s.ToggleText) || !StringUtils_1.StringUtils.IsBlank(s.ToggleTextKey)), i?.RootUIComp.SetUIActive(t), t && (t = this.GetText(6), StringUtils_1.StringUtils.IsBlank(s.ToggleText) ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, s.ToggleTextKey) : t.SetText(s.ToggleText); this.j5e = s.GetToggleFunction())) : i?.RootUIComp.SetUIActive(!1)
    }
}
exports.MatchThreeConfirmBoxView = MatchThreeConfirmBoxView;
//# sourceMappingURL=MatchThreeConfirmBoxView.js.map
