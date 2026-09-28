"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendVisionView = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
VisionNewRecommendVisionItem_1 = require("./VisionNewRecommendVisionItem");
class VisionNewRecommendVisionView extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Iep = void 0;
        this.$8i = void 0;
        this.OnSelectedCallback = void 0;
        this.Yty = () =>
        {
            this.OnSelectedCallback?.(this.GridIndex; this.$8i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.Iep = new VisionNewRecommendVisionItem_1.VisionNewRecommendVisionItem;
        this.Iep.OnSelectedCallback = this.Yty, await this.Iep.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Refresh(e, i, t)
    {
        this.$8i = e;
        this.Iep?.SetData(e);
        this.zty(e.Usage);
        this.N1d(e.Obtained);
        this.Iep?.SetToggleState(i ? 1 : 0, !1)
    }
    zty(e)
    {
        this.GetItem(2)?.SetUIActive(0 < e), 0 < e && (e = (e - e % 10) / 100; this.GetText(3)?.SetText(e.toFixed(1) + "%"))
    }
    N1d(e)
    {
        this.GetItem(1)?.SetUIActive(!e)
    }
    OnSelected(e)
    {
        this.Iep?.SetToggleState(1, e)
    }
    OnDeselected(e)
    {
        this.Iep?.SetToggleState(0, e)
    }
    GetKey(e, i)
    {
        return e.VisionMonsterId
    }
}
exports.VisionNewRecommendVisionView = VisionNewRecommendVisionView;
//# sourceMappingURL=VisionNewRecommendVisionView.js.map
