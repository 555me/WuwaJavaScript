"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlAchievementTips = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlOccupationWeaponItem_1 = require("../HandBook/DangoBrawlOccupationWeaponItem");
class DangoBrawlAchievementTips extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText], [3, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.Lio();
        this.fcl = new DangoBrawlOccupationWeaponItem_1.DangoBrawlOccupationWeaponItem, await this.fcl.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnBeforeDestroy()
    {
        this.jyr()
    }
    Lio()
    {
        this.jyr();
        this.GetRootItem() && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem()))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    ShowTips(e)
    {
        var a;
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(e);
        i && ((a = new DangoBrawlInterface_1.DangoBrawlOccupationWeaponItemData).WeaponId = e; this.fcl?.Refresh(a), (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(i.Quality)) && this.SetTextureByPath(e.CombineAchievementBgIcon; this.GetTexture(3)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), DangoBrawlDefine_1.EDangoBrawlTextKey.FirstCombineTipsTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name); this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackAchievenmentTips))
    }
    static PnM(e)
    {
        e = 0 < e.SpeEffectDescParam.length ? e.SpeEffectDescParam[0] : void 0;
        return e ? [...e.ArrayString] : []
    }
}
exports.DangoBrawlAchievementTips = DangoBrawlAchievementTips;
//# sourceMappingURL=DangoBrawlAchievementTips.js.map
