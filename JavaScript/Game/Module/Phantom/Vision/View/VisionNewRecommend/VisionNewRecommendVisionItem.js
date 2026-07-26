"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendVisionItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
VisionFetterSuitItem_1 = require("../VisionFetterSuitItem");
class VisionNewRecommendVisionItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnSelectedCallback = void 0;
        this.bxt = void 0;
        this.N8e = () =>
        {
            this.OnSelectedCallback?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIDraggableComponent], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    async OnBeforeStartAsync()
    {
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem, await this.bxt.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    SetData(e)
    {
        var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(e.VisionMonsterId)[0];
        i = (this.TrySetTextureByPath(i.IconMiddle; this.GetTexture(2)); this.GetText(5).SetText(e.Cost.toString()), ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterGroupId));
        this.bxt.Update(i)
    }
    SetToggleState(e, i)
    {
        this.GetExtendToggle(0).SetToggleStateForce(e, i)
    }
}
exports.VisionNewRecommendVisionItem = VisionNewRecommendVisionItem;
//# sourceMappingURL=VisionNewRecommendVisionItem.js.map
