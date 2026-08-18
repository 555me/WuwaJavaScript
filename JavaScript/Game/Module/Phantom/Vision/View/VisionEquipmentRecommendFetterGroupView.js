"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionEquipmentRecommendFetterGroupView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class VisionEquipmentRecommendFetterGroupView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Mli = void 0;
        this.NDo = () =>
        {
            return new FetterGroupIcon
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UILayoutBase]]
    }
    OnStart()
    {
        this.Mli = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0); this.NDo)
    }
    Refresh(e)
    {
        this.Mli?.RefreshByData(e)
    }
}
exports.VisionEquipmentRecommendFetterGroupView = VisionEquipmentRecommendFetterGroupView;
class FetterGroupIcon extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [2, UE.UITexture], [1, UE.UIText]]
    }
    Refresh(e, t, r)
    {
        e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e);
        this.TrySetTextureByPath(e?.FetterElementPath; this.GetTexture(2));
        this.GetItem(0)?.SetUIActive(0 !== r)
    }
}
//# sourceMappingURL=VisionEquipmentRecommendFetterGroupView.js.map
