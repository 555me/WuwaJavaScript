"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWeaponSmallItemGrid = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class KurotatoWeaponSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.GridIndex = 0;
        this.q6e = void 0;
        this.OnExtendToggleStateChanged = t =>
        {
            this.q6e && this.q6e(this.Data, t; this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([11, UE.UINiagara])
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0
    }
    OnRefresh(t, e, i)
    {
        this.Data = t;
        this.GridIndex = i;
        this.Refresh(t)
    }
    Refresh(t)
    {
        this.Data = t;
        this.GetUiNiagara(11)?.SetUIActive(!1);
        0 === t.Id ? this.Apply(
        {
            Type: 4,
            Data: t,
            IsQualityHidden: !0
        }) : (0 === t.Type ? this.NdC(t) : this.sbi(t), t.PlayComposeFx && this.uov())
    }
    NdC(t)
    {
        var e = t.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(e);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (e = {
            Type: 7,
            Id: e,
            Data: t,
            QualityId: i.Quality,
            BottomTextId: i.Name,
            CardType: 0
        }; this.Apply(e); this.SetBottomTextVisible(!1); this.SetArrowVisible(!0 === t.ShowArrow))
    }
    sbi(t)
    {
        var e = t.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(e);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (e = {
            Type: 7,
            Id: e,
            Data: t,
            QualityId: i.Quality,
            BottomTextId: i.Name,
            CardType: 1
        }; this.Apply(e); this.SetBottomTextVisible(!1))
    }
    BindCallback(t)
    {
        this.q6e = t
    }
    uov()
    {
        var t, e;
        this.Data && 0 === this.Data.Type && (e = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(this.Data.Id)) && (e = ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(e.Quality)) && (t = this.GetUiNiagara(11)) && (t.SetUIActive(!1); e = UE.Color.FromHex(e.ItemGridNiagaraColor); t.SetColor(e); t.SetUIActive(!0))
    }
}
exports.KurotatoWeaponSmallItemGrid = KurotatoWeaponSmallItemGrid;
//# sourceMappingURL=KurotatoWeaponSmallItemGrid.js.map
