"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootCardItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../../../Core/Utils/StringUtils");
LevelGeneralCommons_1 = require("../../../../../../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeLootStarItem_1 = require("./RoverlikeLootStarItem");
class RoverlikeLootCardItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$be = void 0;
        this.zbe = () => new RoverlikeLootStarItem_1.RoverlikeLootStarItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem]]
    }
    OnStart()
    {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.zbe; this.GetItem(5).GetOwner())
    }
    Refresh(e)
    {
        var t;
        i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetLootConfig(e.ConfigId);
        i && (this.SetTextureByPath(i.Icon; this.GetTexture(2)); t = !0 === this.CNe?.IsLootUnlocked(e.ConfigId); this.C4e(t), e.Unlock ? this.PNv(e, i) : this.ANv(e, i))
    }
    ResetView()
    {
        this.$be?.RefreshByData([]);
        this.GetItem(8)?.SetUIActive(!1);
        this.GetItem(11)?.SetUIActive(!1);
        this.GetText(7)?.SetUIActive(!1)
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    C4e(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e ? "RoverRogue_LootUpgradeText" : "RoverRogue_LootUnlockText")
    }
    PNv(e, t)
    {
        this.GetTexture(3)?.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name);
        var
        {
            Desc: i,
            Params: r
        } = this._Jv(t, e.LootLv);
        i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i, ...r); this.GetText(7)?.SetUIActive(!1); this.UNv(e.LootLv, t.MaxLevel), e.LootLv >= t.MaxLevel);
        this.GetItem(8)?.SetUIActive(!i);
        this.GetItem(11)?.SetUIActive(i), i || (r = t.RoomPassedRequired[e.LootLv - 1] ?? 0; i = Math.max(0, r - e.LootRoomPassedCounter), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "RoverRogue_LootUpGradeCondition", i))
    }
    ANv(e, t)
    {
        this.GetTexture(3)?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "RoverRogue_LootUnlockDesc");
        var i = t.OutGameUnlockConditionId;
        r = this.GetText(10);
        0 < i && (i = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i) ?? ""; i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? ""; e = 0 < e.Target ? StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RoverRogueLoot_UnlockProgressShow") ?? "", e.Progress.toString(), e.Target.toString()) : "", r?.SetText("" + i + e));
        this.UNv(0, t.MaxLevel);
        this.GetItem(8)?.SetUIActive(!0);
        this.GetItem(11)?.SetUIActive(!1)
    }
    UNv(t, i)
    {
        var r = [];
        for (let e = 0; e < i; e++) r.push(e < t);
        this.$be.RefreshByData(r)
    }
    _Jv(e, t)
    {
        var t = Math.max(0, t - 1);
        i = e.LevelDesc;
        e = e.LevelDescParams;
        return {
            Desc: t < i.length ? i[t] : "",
            Params: t < e.length ? e[t].ArrayInt : []
        }
    }
}
exports.RoverlikeLootCardItem = RoverlikeLootCardItem;
//# sourceMappingURL=RoverlikeLootCardItem.js.map
