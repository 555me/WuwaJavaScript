"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendFetterDescItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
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
    Refresh(e, i, t)
    {
        this.Pe = e;
        this.Kbe();
        this.P5e();
        this.Pqe();
        this.GetItem(3)?.SetUIActive(e.IsNeedLine)
    }
    SetSimpleMode(e)
    {
        this.i6v !== e && (this.i6v = e; this.Pqe())
    }
    Kbe()
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.Pe.FetterData.GroupId);
        this.TrySetTextureByPath(e?.FetterElementPath; this.GetTexture(0))
    }
    P5e()
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterById(this.Pe.FetterData.FetterId);
        e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "VisionFetterDetailViewName", e; this.Pe.FetterData.Count.toString())
    }
    Pqe()
    {
        var e;
        this.Pe && (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomFetterById(this.Pe.FetterData.FetterId); this.i6v ? this.GetText(2)?.ShowTextNew(e.SimplyEffectDesc) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.EffectDescription, ...e.EffectDescriptionParam))
    }
}
exports.VisionNewRecommendFetterDescItem = VisionNewRecommendFetterDescItem;
//# sourceMappingURL=VisionNewRecommendFetterDescItem.js.map
