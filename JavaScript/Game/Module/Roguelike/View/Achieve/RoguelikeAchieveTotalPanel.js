"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoguelikeAchieveTotalPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
RoguelikeDefine_1 = require("../../Define/RoguelikeDefine");
ElementItem_1 = require("../ElementItem");
RoguelikeAchieveBtnMainRoleItem_1 = require("./RoguelikeAchieveBtnMainRoleItem");
RoguelikeAchieveTeamRoleItem_1 = require("./RoguelikeAchieveTeamRoleItem");
RoguelikePhantomAffixStateItem_1 = require("./RoguelikePhantomAffixStateItem");
class RoguelikeAchieveTotalPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Mli = void 0;
        this.$g0 = void 0;
        this.Wg0 = void 0;
        this.Kg0 = void 0;
        this.Qg0 = void 0;
        this.yg0 = void 0;
        this.HLn = void 0;
        this.xg0 = () =>
        {
            this.yg0?.RoguelikeInfo && ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRogueInfoView(this.yg0.RoguelikeInfo, !1, !1)
        };
        this.jli = () => new ElementItem_1.ElementItem;
        this.Xg0 = () => new RoguelikePhantomAffixStateItem_1.RoguelikePhantomAffixStateItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.xg0]]
    }
    async OnBeforeStartAsync()
    {
        this.$g0 = new RoguelikeAchieveBtnMainRoleItem_1.RoguelikeAchieveBtnMainRoleItem;
        this.Wg0 = new RoguelikeAchieveTeamRoleItem_1.RoguelikeAchieveTeamRoleItem;
        this.Kg0 = new RoguelikeAchieveTeamRoleItem_1.RoguelikeAchieveTeamRoleItem, await Promise.all([this.$g0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.Wg0.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.Kg0.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())])
    }
    OnStart()
    {
        this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.jli; this.GetItem(2).GetOwner());
        this.Qg0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.Xg0; this.GetItem(9).GetOwner());
        this.SetUiActive(!1);
        this.Yg0(!1);
        this.GetTexture(7).SetUIActive(!1);
        this.GetButton(0)?.SetSelfInteractive(!1)
    }
    OnBeforeDestroy()
    {
        this.yg0 = void 0;
        this.Mli = void 0;
        this.$g0 = void 0;
        this.Wg0 = void 0;
        this.Kg0 = void 0;
        this.Qg0 = void 0;
        this.HLn = void 0
    }
    SetViewModel(e)
    {
        this.HLn = e;
        this.GetButton(0)?.SetSelfInteractive(void 0 !== this.yg0)
    }
    Refresh(e)
    {
        var i;
        (this.yg0 = e)?.HasData ? (i = e.RoguelikeInfo; this.SetUiActive(!0); this.GetButton(0)?.SetSelfInteractive(void 0 !== this.HLn); this.$g0?.Refresh(e); this.Wg0?.Refresh(e, 1); this.Kg0?.Refresh(e, 2); this.zg0(i); this.Jg0(i)) : this.SetUiActive(!1)
    }
    zg0(e)
    {
        var i = [];
        for (const t of ModelManager_1.ModelManager.RoguelikeModel?.GetParamConfigBySeasonId()?.ElementList ?? []) i.push(new RoguelikeDefine_1.ElementInfo(t, e.ElementDict.get(t) ?? 0));
        this.Mli?.RefreshByData(i)
    }
    Zg0(i, e)
    {
        e = e.map(e => (
        {
            AffixEntry: e,
            IsUnlock: i.GetIsUnlock(e)
        }));
        this.Qg0?.RefreshByData(e)
    }
    Jg0(e)
    {
        var i = e.PhantomEntry;
        i && 0 !== i.ConfigId ? (this.Yg0(!0); this.ef0(i.ConfigId ?? 0); this.Zg0(e, i.AffixEntryList ?? [])) : (this.Yg0(!1); this.GetTexture(7).SetUIActive(!1); this.Qg0?.RefreshByData([]))
    }
    ef0(e)
    {
        var i = this.GetTexture(7);
        e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguePhantomConfig(e);
        t = e?.PokemonIcon;
        e && t ? (i.SetUIActive(!0); this.SetTextureByPath(t, i)) : i.SetUIActive(!1)
    }
    Yg0(e)
    {
        this.GetItem(10).SetUIActive(e);
        this.GetItem(11).SetUIActive(!e)
    }
}
exports.RoguelikeAchieveTotalPanel = RoguelikeAchieveTotalPanel;
//# sourceMappingURL=RoguelikeAchieveTotalPanel.js.map
