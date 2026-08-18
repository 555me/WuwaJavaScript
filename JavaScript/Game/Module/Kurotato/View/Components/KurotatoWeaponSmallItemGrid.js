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
    constructor(t = !1)
    {
        super();
        this.npy = t;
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
        var t;
        super.OnRegisterComponent();
        this.npy && (0 <= (t = this.ComponentRegisterInfos.findIndex(t => 11 === t[0])) ? this.ComponentRegisterInfos[t] = [11, UE.UINiagara] : this.ComponentRegisterInfos.push([11, UE.UINiagara]))
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0
    }
    OnRefresh(t, i, e)
    {
        this.Data = t;
        this.GridIndex = e;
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
        }) : (0 === t.Type ? this.NdC(t) : this.sbi(t), t.PlayComposeFx && this.inv())
    }
    NdC(t)
    {
        var i = t.Id;
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(i);
        e && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(e.Quality) && (i = {
            Type: 7,
            Id: i,
            Data: t,
            QualityId: e.Quality,
            BottomTextId: e.Name,
            CardType: 0,
            IsReceivedVisible: t.IsReceived
        }; this.Apply(i); this.SetBottomTextVisible(!1); this.SetArrowVisible(!0 === t.ShowArrow))
    }
    sbi(t)
    {
        var i = t.Id;
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(i);
        e && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(e.Quality) && (i = {
            Type: 7,
            Id: i,
            Data: t,
            QualityId: e.Quality,
            BottomTextId: e.Name,
            CardType: 1,
            IsReceivedVisible: t.IsReceived,
            RightTopValue: t.IsShowCount ? "x" + t.Count.toString() : void 0
        }; this.Apply(i); this.SetBottomTextVisible(!1))
    }
    BindCallback(t)
    {
        this.q6e = t
    }
    inv()
    {
        var t, i;
        this.Data && 0 === this.Data.Type && (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(this.Data.Id)) && (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality)) && (t = this.GetUiNiagara(11)) && (t.SetUIActive(!1); i = UE.Color.FromHex(i.ItemGridNiagaraColor); t.SetColor(i); t.SetUIActive(!0))
    }
}
exports.KurotatoWeaponSmallItemGrid = KurotatoWeaponSmallItemGrid;
//# sourceMappingURL=KurotatoWeaponSmallItemGrid.js.map
