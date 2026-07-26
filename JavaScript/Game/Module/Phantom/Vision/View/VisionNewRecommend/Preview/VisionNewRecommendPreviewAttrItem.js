"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendPreviewAttrItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
AttributeModel_1 = require("../../../../../Attribute/AttributeModel");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class VisionNewRecommendPreviewAttrItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UISprite], [13, UE.UISprite]]
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    PlaySequence(e)
    {
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName(e)
    }
    SetLeftItemAlpha(e)
    {
        this.GetItem(0).SetAlpha(e)
    }
    SetRightItemAlpha(e)
    {
        this.GetItem(11).SetAlpha(e)
    }
    WNe(e)
    {
        e = e % 2 == 0;
        this.GetItem(1).SetUIActive(e);
        this.GetItem(5).SetUIActive(e);
        this.GetSprite(12)?.SetUIActive(this.Pe?.IsHighLight ?? !1);
        this.GetSprite(13)?.SetUIActive(this.Pe?.IsHighLight ?? !1)
    }
    Refresh(e, t, i)
    {
        this.Pe = e;
        this.WNe(i);
        var i = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(e.AttrId);
        r = (this.SetTextureByPath(i.Icon; this.GetTexture(2)); this.GetText(3).ShowTextNew(i.Name), AttributeModel_1.TipsDataTool.GetPropRatioValue(e.CompareValue, e.IfPercentage));
        let s = ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.AttrId, r, e.IfPercentage);
        this.GetText(4).SetText(s.toString());
        var a = e.CompareValue === e.CurrentValue;
        h = e.CompareValue < e.CurrentValue;
        this.GetItem(9).SetUIActive(h && !a);
        this.GetItem(10).SetUIActive(!h && !a);
        this.SetTextureByPath(i.Icon; this.GetTexture(6));
        this.GetText(7).ShowTextNew(i.Name);
        r = AttributeModel_1.TipsDataTool.GetPropRatioValue(e.CurrentValue, e.IfPercentage);
        s = ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.AttrId, r, e.IfPercentage);
        this.GetText(8).SetText(s)
    }
}
exports.VisionNewRecommendPreviewAttrItem = VisionNewRecommendPreviewAttrItem;
//# sourceMappingURL=VisionNewRecommendPreviewAttrItem.js.map
