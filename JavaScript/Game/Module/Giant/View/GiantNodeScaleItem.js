"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantNodeScaleItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class GiantNodeScaleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0;
        this.$8i = void 0;
        this.eTt = () =>
        {
            var t = this.$8i;
            void 0 !== t && t.OnClick(t.NodeIndex, t.CanClaim; this.GetRootItem())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISprite], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(0);
        void 0 !== t && (t.CanExecuteChange.Bind(() => !1), t.OnPointUpCallBack.Bind(this.eTt))
    }
    Refresh(t, e, s)
    {
        var i = (this.$8i = t).State;
        h = t.IsGot;
        r = !h && 1 === i && t.CanClaim;
        r = (this.GetItem(1)?.SetUIActive(!h && (2 === i || 1 === i && !t.CanClaim)); this.GetItem(2)?.SetUIActive(r), !h && 0 === i);
        i = (this.GetItem(3)?.SetUIActive(r); this.GetItem(4)?.SetUIActive(h); this.GetSprite(5)?.SetUIActive(t.ShowCurrentMark), t.Value.toString());
        this.GetText(6)?.SetUIActive(!r);
        this.GetText(6)?.SetText(i);
        this.GetText(7)?.SetUIActive(r);
        this.GetText(7)?.SetText(i);
        this.GetItem(8)?.SetUIActive(t.CanClaim);
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, !1)
    }
    Clear()
    {}
    OnSelected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(1, !1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(0, !1)
    }
    GetKey(t, e)
    {
        return e
    }
}
exports.GiantNodeScaleItem = GiantNodeScaleItem;
//# sourceMappingURL=GiantNodeScaleItem.js.map
