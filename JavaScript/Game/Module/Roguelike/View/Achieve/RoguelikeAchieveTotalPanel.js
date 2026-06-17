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
        this.GZp = void 0;
        this.OZp = void 0;
        this.FZp = void 0;
        this.NZp = void 0;
        this.dZp = void 0;
        this.HLn = void 0;
        this.LZp = () =>
        {

            this.dZp?.RoguelikeInfo && ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRogueInfoView(this.dZp.RoguelikeInfo, !1, !1)
        };
        this.jli = () => new ElementItem_1.ElementItem;
        this.VZp = () => new RoguelikePhantomAffixStateItem_1.RoguelikePhantomAffixStateItem
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIHorizontalLayout], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.LZp]]
    }
    async OnBeforeStartAsync()
    {

        this.GZp = new RoguelikeAchieveBtnMainRoleItem_1.RoguelikeAchieveBtnMainRoleItem;
        this.OZp = new RoguelikeAchieveTeamRoleItem_1.RoguelikeAchieveTeamRoleItem;
        this.FZp = new RoguelikeAchieveTeamRoleItem_1.RoguelikeAchieveTeamRoleItem, await Promise.all([this.GZp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
this.OZp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.FZp.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())])
    }
    OnStart()
    {

        this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.jli; this.GetItem(2).GetOwner());
        this.NZp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.VZp; this.GetItem(9).GetOwner());
        this.SetUiActive(!1);
        this.HZp(!1);
        this.GetTexture(7).SetUIActive(!1);
        this.GetButton(0)?.SetSelfInteractive(!1)
    }
    OnBeforeDestroy()
    {

        this.dZp = void 0;
        this.Mli = void 0;
        this.GZp = void 0;
        this.OZp = void 0;
        this.FZp = void 0;
        this.NZp = void 0;
        this.HLn = void 0
    }
    SetViewModel(e)
    {

        this.HLn = e;
        this.GetButton(0)?.SetSelfInteractive(void 0 !== this.dZp)
    }
    Refresh(e)
    {

        var i;
        (this.dZp = e)?.HasData ? (i = e.RoguelikeInfo; this.SetUiActive(!0); this.GetButton(0)?.SetSelfInteractive(void 0 !== this.HLn); this.GZp?.Refresh(e); this.OZp?.Refresh(e, 1); this.FZp?.Refresh(e, 2); this.jZp(i); this.$Zp(i)) : this.SetUiActive(!1)
    }
    jZp(e)
    {

        var i = [];
        for (const t of ModelManager_1.ModelManager.RoguelikeModel?.GetParamConfigBySeasonId()?.ElementList ?? []) i.push(new RoguelikeDefine_1.ElementInfo(t, e.ElementDict.get(t) ?? 0));
        this.Mli?.RefreshByData(i)
    }
    WZp(i, e)
    {

        e = e.map(e => (
        {

            AffixEntry: e,
            IsUnlock: i.GetIsUnlock(e)
        }));
        this.NZp?.RefreshByData(e)
    }
    $Zp(e)
    {

        var i = e.PhantomEntry;
        i && 0 !== i.ConfigId ? (this.HZp(!0); this.KZp(i.ConfigId ?? 0); this.WZp(e, i.AffixEntryList ?? [])) : (this.HZp(!1); this.GetTexture(7).SetUIActive(!1); this.NZp?.RefreshByData([]))
    }
    KZp(e)
    {

        var i = this.GetTexture(7);
        e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguePhantomConfig(e);
        t = e?.PokemonIcon;
        e && t ? (i.SetUIActive(!0); this.SetTextureByPath(t, i)) : i.SetUIActive(!1)
    }
    HZp(e)
    {

        this.GetItem(10).SetUIActive(e);
        this.GetItem(11).SetUIActive(!e)
    }
}
exports.RoguelikeAchieveTotalPanel = RoguelikeAchieveTotalPanel;
//# sourceMappingURL=RoguelikeAchieveTotalPanel.js.map
