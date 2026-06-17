"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VisionRefineRefineTabData = exports.VisionRefineRefineTab = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionRefineRefineTab extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.eZs = void 0;
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0;
        this.eTt = () =>
        {

            this.eZs?.OnClick?.()
        };
        this.uWg = () => !this.eZs?.CanChangeExecute || this.eZs.CanChangeExecute(this.eZs.RefineType)
    }
    Refresh(i, e, s)
    {

        void 0 !== (this.eZs = i).TabTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.TabTextId);
        var t = this.GetExtendToggle(0);
        void 0 !== t && (t.CanExecuteChange.IsBound() || t.CanExecuteChange.Bind(this.uWg); t.SetToggleStateForce(i.IsChosen ? 1 : 0, !1))
    }
    Clear()
    {

        this.eZs = void 0;
        this.DisplayIndex = 0;
        this.GridIndex = 0
    }
    OnSelected(i)
    {

        void 0 !== this.eZs && (this.eZs.IsChosen = !0);
        var e = this.GetExtendToggle(0);
        void 0 !== e && e.SetToggleStateForce(1, i)
    }
    OnDeselected(i)
    {

        void 0 !== this.eZs && (this.eZs.IsChosen = !1);
        var e = this.GetExtendToggle(0);
        void 0 !== e && e.SetToggleStateForce(0, i)
    }
    GetKey(i, e)
    {

        return i
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    CheckChosen(i)
    {

        return i === this.eZs?.RefineType
    }
}
exports.VisionRefineRefineTab = VisionRefineRefineTab;
class VisionRefineRefineTabData
{

    constructor()
    {

        this.IsChosen = !1;
        this.RefineType = 0;
        this.TabTextId = void 0;
        this.OnClick = void 0;
        this.CanChangeExecute = void 0
    }
}
exports.VisionRefineRefineTabData = VisionRefineRefineTabData;
//# sourceMappingURL=VisionRefineRefineTab.js.map
