"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChangeActionRowView = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class ChangeActionRowView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.uPi = void 0;
        this.IsRevert = !1;
        this.q6e = void 0;
        this.Jgt = i =>
        {
            1 === i && this.q6e && this.q6e(this; this.IsRevert)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [2, UE.UIText], [0, UE.UIExtendToggle]];
        this.BtnBindInfo = [[0;
this.Jgt]]
    }
    OnBeforeDestroy()
    {
        this.uPi = void 0
    }
    Refresh(i, e, t)
    {
        this.uPi = i;
        this.IsRevert = t;
        var i = this.uPi.GetDisplayKeyName(e) ?? [];
        s = i[0];
        i = i[1];
        h = this.uPi.GetSettingName();
        h = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), h), t ? [i, s] : [s, i]);
        t = this.uPi.GetKeyNameRichTextByKeyNameList(e, h, "/");
        this.GetText(2)?.SetText(t)
    }
    BindOnSelected(i)
    {
        this.q6e = i
    }
    SetSelected(i)
    {
        i ? this.GetExtendToggle(0)?.SetToggleState(1) : this.GetExtendToggle(0)?.SetToggleState(0)
    }
}
exports.ChangeActionRowView = ChangeActionRowView;
//# sourceMappingURL=ChangeActionRowView.js.map
