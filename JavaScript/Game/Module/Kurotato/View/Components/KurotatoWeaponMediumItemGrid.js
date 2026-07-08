"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWeaponMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class KurotatoWeaponMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.GridIndex = 0;
        this.IsShowItemCount = !0;
        this.IsShowLock = !1;
        this.IsShowNew = !1;
        this.q6e = void 0;
        this.OnExtendToggleStateChanged = t =>
        {
            this.q6e && this.q6e(t)
        }
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0
    }
    OnRefresh(t, e, i)
    {
        this.Data = t;
        this.Refresh(t)
    }
    Refresh(t, e)
    {
        0 === (this.Data = t).Type ? this.NdC(t) : 1 === t.Type ? this.sbi(t) : this.Apply(
        {
            Type: 6
        }), void 0 !== e && this.SetSelected(e, !0)
    }
    NdC(t)
    {
        var e;
        i = t.Id;
        r = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(i);
        r && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(r.Quality) && (e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetKurotatoWeaponData(i); i = {
            Type: 7,
            Id: i,
            Data: t,
            QualityId: r.Quality,
            BottomTextId: r.Name,
            CardType: 0,
            IsNewVisible: this.IsShowNew && e.HasRedDot,
            IsDisable: this.IsShowLock && !e.IsUnLock
        }; this.Apply(i))
    }
    sbi(t)
    {
        var e;
        i = t.Id;
        r = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(i);
        r && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(r.Quality) && (e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetKurotatoItemData(i); i = {
            Type: 7,
            Id: i,
            Data: t,
            QualityId: r.Quality,
            BottomTextId: r.Name,
            RightTopValue: this.IsShowItemCount ? "x" + t.Count.toString() : void 0,
            CardType: 1,
            IsNewVisible: this.IsShowNew && e.HasRedDot,
            IsDisable: this.IsShowLock && !e.IsUnLock
        }; this.Apply(i))
    }
    BindCallback(t)
    {
        this.q6e = t
    }
    OnSelected(t)
    {
        this.SetSelected(!0, !0);
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData();
        (0 === this.Data.Type ? e.GetKurotatoWeaponData(this.Data.Id) : e.GetKurotatoItemData(this.Data.Id)).ReadRedDot();
        this.SetNewVisible(!1)
    }
    OnDeselected(t)
    {
        this.SetSelected(!1, !0)
    }
    GetKey(t, e)
    {
        return t.Id
    }
}
exports.KurotatoWeaponMediumItemGrid = KurotatoWeaponMediumItemGrid;
//# sourceMappingURL=KurotatoWeaponMediumItemGrid.js.map
