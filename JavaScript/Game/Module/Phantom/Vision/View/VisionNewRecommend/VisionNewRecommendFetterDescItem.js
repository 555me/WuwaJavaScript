"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendFetterDescItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class VisionNewRecommendFetterDescItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.i6v = !1;
        this.Pe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem]]
    }
    Refresh(i, e, t)
    {
        this.Pe = i;
        this.Kbe();
        this.P5e();
        this.Pqe();
        this.GetItem(3)?.SetUIActive(i.IsNeedLine)
    }
    SetSimpleMode(i)
    {
        this.i6v !== i && (this.i6v = i; this.Pqe())
    }
    Kbe()
    {
        var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.Pe.FetterData.GroupId);
        this.TrySetTextureByPath(i?.FetterElementPath; this.GetTexture(0))
    }
    P5e()
    {
        var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterById(this.Pe.FetterData.FetterId);
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "VisionFetterDetailViewName", i; this.Pe.FetterData.Count.toString())
    }
    Pqe()
    {
        var i;
        this.Pe && (i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterById(this.Pe.FetterData.FetterId); this.i6v ? StringUtils_1.StringUtils.IsEmpty(i.SimplyEffectDesc) ? this.GetText(2)?.SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.SimplyEffectDesc) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.EffectDescription, ...i.EffectDescriptionParam))
    }
}
exports.VisionNewRecommendFetterDescItem = VisionNewRecommendFetterDescItem;
//# sourceMappingURL=VisionNewRecommendFetterDescItem.js.map
