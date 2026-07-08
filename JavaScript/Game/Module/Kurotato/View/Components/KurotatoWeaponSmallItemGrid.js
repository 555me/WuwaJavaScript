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
        this.OnExtendToggleStateChanged = e =>
        {
            this.q6e && this.q6e(this.Data, e; this.GridIndex)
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
    OnRefresh(e, t, i)
    {
        this.Data = e;
        this.GridIndex = i;
        this.Refresh(e)
    }
    Refresh(e)
    {
        this.Data = e;
        this.GetUiNiagara(11)?.SetUIActive(!1);
        0 === e.Id ? this.Apply(
        {
            Type: 4,
            Data: e,
            IsQualityHidden: !0
        }) : (0 === e.Type ? this.NdC(e) : this.sbi(e), e.PlayComposeFx && this.uov())
    }
    NdC(e)
    {
        var t = e.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(t);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (t = {
            Type: 7,
            Id: t,
            Data: e,
            QualityId: i.Quality,
            BottomTextId: i.Name,
            CardType: 0,
            IsReceivedVisible: e.IsReceived
        }; this.Apply(t); this.SetBottomTextVisible(!1); this.SetArrowVisible(!0 === e.ShowArrow))
    }
    sbi(e)
    {
        var t = e.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (t = {
            Type: 7,
            Id: t,
            Data: e,
            QualityId: i.Quality,
            BottomTextId: i.Name,
            CardType: 1,
            IsReceivedVisible: e.IsReceived,
            RightTopValue: e.IsShowCount ? "x" + e.Count.toString() : void 0
        }; this.Apply(t); this.SetBottomTextVisible(!1))
    }
    BindCallback(e)
    {
        this.q6e = e
    }
    uov()
    {
        var e, t;
        this.Data && 0 === this.Data.Type && (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(this.Data.Id)) && (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(t.Quality)) && (e = this.GetUiNiagara(11)) && (e.SetUIActive(!1); t = UE.Color.FromHex(t.ItemGridNiagaraColor); e.SetColor(t); e.SetUIActive(!0))
    }
}
exports.KurotatoWeaponSmallItemGrid = KurotatoWeaponSmallItemGrid;
//# sourceMappingURL=KurotatoWeaponSmallItemGrid.js.map
